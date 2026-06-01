create extension if not exists "pgcrypto";

create type public.guardian_role as enum ('parent', 'guardian');
create type public.subscription_status as enum ('trial', 'active', 'in_grace', 'paused', 'cancelled', 'lapsed');
create type public.subscription_tier as enum ('one_child', 'two_children', 'three_children', 'four_plus');
create type public.payment_method_type as enum ('mpesa', 'tigo_pesa', 'airtel_money', 'halotel_pesa', 'bank');
create type public.school_role as enum ('director', 'lead_teacher', 'assistant_teacher', 'admin', 'gate', 'librarian');
create type public.internal_role as enum ('super_admin', 'billing_department', 'customer_success');
create type public.child_object_type as enum (
  'text_observation',
  'photo',
  'work_scan',
  'daily_report',
  'routine_card',
  'incident_report',
  'health_concern',
  'pickup_request',
  'school_announcement',
  'system_notification'
);
create type public.development_category as enum (
  'kindness',
  'social_engagement',
  'emotional_regulation',
  'manners',
  'participation',
  'independence',
  'language_and_literacy',
  'numeracy_and_reasoning',
  'creative_expression',
  'motor_skills',
  'hygiene_and_self_care',
  'health_and_routine',
  'general_observation'
);
create type public.publish_status as enum ('draft', 'queued', 'published', 'archived', 'deleted');
create type public.publish_track as enum ('hourly_queue', 'publish_now_to_feed', 'direct_message');
create type public.pickup_contact_type as enum ('guardian_with_pickup', 'pickup_only');
create type public.pickup_authorisation_type as enum ('permanent', 'day_restricted', 'ad_hoc');

create table public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null,
  certification_status text not null default 'not_certified',
  branding jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  name text not null,
  age_range text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.staff_members (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  auth_user_id uuid,
  name text not null,
  email text not null,
  role public.school_role not null,
  deactivated_at timestamptz,
  created_at timestamptz not null default now(),
  unique (school_id, email)
);

create table public.teacher_class_assignments (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  staff_id uuid not null references public.staff_members(id) on delete cascade,
  role public.school_role not null,
  starts_on date not null default current_date,
  ends_on date,
  created_at timestamptz not null default now()
);

create table public.families (
  id uuid primary key default gen_random_uuid(),
  billing_status public.subscription_status not null default 'trial',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.guardians (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid,
  display_name text not null,
  relationship text not null,
  phone text,
  email text,
  whatsapp_number text,
  created_at timestamptz not null default now(),
  removed_at timestamptz
);

create table public.guardian_family_memberships (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  guardian_id uuid not null references public.guardians(id) on delete cascade,
  role public.guardian_role not null,
  permissions jsonb not null default '{}'::jsonb,
  invited_by_guardian_id uuid references public.guardians(id),
  created_at timestamptz not null default now(),
  removed_at timestamptz,
  unique (family_id, guardian_id)
);

create table public.children (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  school_id uuid not null references public.schools(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete restrict,
  name text not null,
  date_of_birth date not null,
  enrolled_at date not null default current_date,
  withdrew_at date,
  medical_notes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  tier public.subscription_tier not null,
  extra_guardian_count integer not null default 0 check (extra_guardian_count >= 0),
  monthly_amount_tzs integer not null check (monthly_amount_tzs >= 0),
  next_billing_date date,
  payment_method public.payment_method_type,
  status public.subscription_status not null default 'trial',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (family_id)
);

create table public.lesson_plan_templates (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  name text not null,
  weekday_activities jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  last_used_at timestamptz
);

create table public.lesson_plan_instances (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes(id) on delete cascade,
  date date not null,
  template_id uuid references public.lesson_plan_templates(id),
  activities jsonb not null default '[]'::jsonb,
  published_to_parents_at timestamptz,
  last_edited_at timestamptz not null default now(),
  unique (class_id, date)
);

create table public.child_objects (
  id uuid primary key default gen_random_uuid(),
  content_type public.child_object_type not null,
  child_ids uuid[] not null,
  family_ids uuid[] not null,
  class_id uuid not null references public.classes(id) on delete cascade,
  school_id uuid not null references public.schools(id) on delete cascade,
  captured_by_teacher_id uuid references public.staff_members(id),
  lesson_plan_activity_id uuid,
  captured_at timestamptz not null,
  payload jsonb not null default '{}'::jsonb,
  category public.development_category,
  publish_status public.publish_status not null default 'draft',
  publish_track public.publish_track not null default 'hourly_queue',
  published_at timestamptz,
  created_at timestamptz not null default now(),
  check (
    (publish_track in ('hourly_queue', 'publish_now_to_feed') and content_type not in ('incident_report', 'health_concern', 'pickup_request'))
    or publish_track = 'direct_message'
  )
);

create table public.message_threads (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  child_id uuid references public.children(id) on delete cascade,
  guardian_id uuid references public.guardians(id) on delete cascade,
  staff_id uuid references public.staff_members(id) on delete set null,
  thread_type text not null default 'standard',
  director_read_access_disclosed boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.message_threads(id) on delete cascade,
  sender_type text not null check (sender_type in ('guardian', 'staff', 'internal_admin', 'system')),
  sender_id uuid,
  body text,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.pickup_contacts (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  family_id uuid not null references public.families(id) on delete cascade,
  name text not null,
  relationship text not null,
  phone_number text not null,
  photo_url text not null,
  contact_type public.pickup_contact_type not null,
  authorisation_type public.pickup_authorisation_type not null,
  day_restrictions text[],
  notes text,
  created_by_guardian_id uuid not null references public.guardians(id),
  expires_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.pickup_events (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  pickup_contact_id uuid references public.pickup_contacts(id),
  confirmed_by_staff_id uuid not null references public.staff_members(id),
  authorisation_type text not null check (authorisation_type in ('pre_authorised', 'ad_hoc', 'real_time_parent_verified')),
  notes text,
  created_at timestamptz not null default now()
);

create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  actor_type text not null check (actor_type in ('guardian', 'staff', 'internal_admin', 'system')),
  action text not null,
  target_type text not null,
  target_id uuid,
  before_state jsonb,
  after_state jsonb,
  reason text,
  session_metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index child_objects_school_created_idx on public.child_objects (school_id, created_at desc);
create index child_objects_class_created_idx on public.child_objects (class_id, created_at desc);
create index child_objects_child_ids_idx on public.child_objects using gin (child_ids);
create index child_objects_family_ids_idx on public.child_objects using gin (family_ids);
create index messages_thread_created_idx on public.messages (thread_id, created_at);
create index children_school_class_idx on public.children (school_id, class_id);
create index pickup_contacts_child_active_idx on public.pickup_contacts (child_id, is_active);
create index audit_events_target_idx on public.audit_events (target_type, target_id, created_at desc);

alter table public.schools enable row level security;
alter table public.classes enable row level security;
alter table public.staff_members enable row level security;
alter table public.teacher_class_assignments enable row level security;
alter table public.families enable row level security;
alter table public.guardians enable row level security;
alter table public.guardian_family_memberships enable row level security;
alter table public.children enable row level security;
alter table public.subscriptions enable row level security;
alter table public.lesson_plan_templates enable row level security;
alter table public.lesson_plan_instances enable row level security;
alter table public.child_objects enable row level security;
alter table public.message_threads enable row level security;
alter table public.messages enable row level security;
alter table public.pickup_contacts enable row level security;
alter table public.pickup_events enable row level security;
alter table public.audit_events enable row level security;

-- Phase 2 adds explicit RLS policies for:
-- - parent/guardian family membership access
-- - teacher assigned-class access
-- - director school-wide access
-- - Hatua internal billing-only access
-- - support impersonation audited access

