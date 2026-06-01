create type public.invitation_channel as enum ('whatsapp', 'sms', 'printed_code', 'email');
create type public.invitation_status as enum ('pending', 'accepted', 'expired', 'revoked');
create type public.onboarding_subject_type as enum ('guardian', 'staff', 'school', 'internal_admin');
create type public.payment_attempt_status as enum ('pending', 'processing', 'succeeded', 'failed', 'refunded', 'partially_refunded');
create type public.notification_channel as enum ('whatsapp', 'push', 'sms', 'email');
create type public.notification_status as enum ('queued', 'sent', 'delivered', 'read', 'failed', 'cancelled');
create type public.support_impersonation_status as enum ('active', 'ended', 'expired', 'revoked');
create type public.pickup_verification_status as enum ('pending', 'approved', 'denied', 'expired');
create type public.attendance_status as enum ('present', 'absent', 'late', 'picked_up', 'early_departure');

create table public.internal_admins (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null unique,
  email text not null unique,
  display_name text not null,
  role public.internal_role not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  deactivated_at timestamptz
);

create table public.invitation_codes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references public.schools(id) on delete cascade,
  family_id uuid references public.families(id) on delete cascade,
  child_id uuid references public.children(id) on delete cascade,
  staff_id uuid references public.staff_members(id) on delete cascade,
  invited_guardian_relationship text,
  code text not null unique check (code ~ '^[A-Z0-9]{6}$'),
  channel public.invitation_channel not null,
  status public.invitation_status not null default 'pending',
  expires_at timestamptz not null,
  accepted_at timestamptz,
  created_by_staff_id uuid references public.staff_members(id),
  created_at timestamptz not null default now(),
  check (
    (child_id is not null and family_id is not null)
    or staff_id is not null
    or school_id is not null
  )
);

create table public.onboarding_states (
  id uuid primary key default gen_random_uuid(),
  subject_type public.onboarding_subject_type not null,
  subject_id uuid not null,
  state_key text not null,
  step_key text not null,
  data jsonb not null default '{}'::jsonb,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  unique (subject_type, subject_id, state_key)
);

create table public.attendance_records (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  class_id uuid not null references public.classes(id) on delete cascade,
  child_id uuid not null references public.children(id) on delete cascade,
  date date not null,
  status public.attendance_status not null,
  marked_by_staff_id uuid references public.staff_members(id),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (child_id, date)
);

create table public.payment_methods (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  guardian_id uuid references public.guardians(id) on delete set null,
  method_type public.payment_method_type not null,
  display_label text not null,
  token_reference text not null,
  is_default boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.payment_attempts (
  id uuid primary key default gen_random_uuid(),
  subscription_id uuid not null references public.subscriptions(id) on delete cascade,
  family_id uuid not null references public.families(id) on delete cascade,
  payment_method_id uuid references public.payment_methods(id) on delete set null,
  amount_tzs integer not null check (amount_tzs >= 0),
  status public.payment_attempt_status not null default 'pending',
  provider text not null,
  provider_reference text,
  provider_failure_code text,
  provider_failure_message text,
  attempted_at timestamptz not null default now(),
  settled_at timestamptz,
  raw_provider_payload jsonb not null default '{}'::jsonb
);

create table public.notification_events (
  id uuid primary key default gen_random_uuid(),
  school_id uuid references public.schools(id) on delete cascade,
  family_id uuid references public.families(id) on delete cascade,
  guardian_id uuid references public.guardians(id) on delete cascade,
  child_id uuid references public.children(id) on delete cascade,
  channel public.notification_channel not null,
  status public.notification_status not null default 'queued',
  template_key text not null,
  deep_link text,
  payload jsonb not null default '{}'::jsonb,
  provider_reference text,
  error_message text,
  queued_at timestamptz not null default now(),
  sent_at timestamptz,
  delivered_at timestamptz,
  read_at timestamptz
);

create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  guardian_id uuid references public.guardians(id) on delete set null,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  assigned_internal_admin_id uuid references public.internal_admins(id) on delete set null,
  category text not null,
  status text not null default 'open',
  summary text not null,
  resolution_summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  closed_at timestamptz
);

create table public.support_impersonation_sessions (
  id uuid primary key default gen_random_uuid(),
  internal_admin_id uuid not null references public.internal_admins(id) on delete restrict,
  guardian_id uuid not null references public.guardians(id) on delete cascade,
  family_id uuid not null references public.families(id) on delete cascade,
  support_ticket_id uuid references public.support_tickets(id) on delete set null,
  reason text not null,
  status public.support_impersonation_status not null default 'active',
  started_at timestamptz not null default now(),
  expires_at timestamptz not null,
  ended_at timestamptz
);

create table public.pickup_verification_requests (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  school_id uuid not null references public.schools(id) on delete cascade,
  requesting_staff_id uuid not null references public.staff_members(id) on delete restrict,
  person_description text not null,
  status public.pickup_verification_status not null default 'pending',
  responded_by_guardian_id uuid references public.guardians(id),
  responded_at timestamptz,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index internal_admins_auth_user_idx on public.internal_admins (auth_user_id) where is_active;
create index invitation_codes_code_idx on public.invitation_codes (code) where status = 'pending';
create index onboarding_states_subject_idx on public.onboarding_states (subject_type, subject_id);
create index attendance_records_class_date_idx on public.attendance_records (class_id, date);
create index payment_methods_family_idx on public.payment_methods (family_id);
create index payment_attempts_family_attempted_idx on public.payment_attempts (family_id, attempted_at desc);
create index notification_events_guardian_status_idx on public.notification_events (guardian_id, status, queued_at desc);
create index support_tickets_family_status_idx on public.support_tickets (family_id, status);
create index support_impersonation_active_idx on public.support_impersonation_sessions (internal_admin_id, status, expires_at);
create index pickup_verification_child_status_idx on public.pickup_verification_requests (child_id, status);

alter table public.internal_admins enable row level security;
alter table public.invitation_codes enable row level security;
alter table public.onboarding_states enable row level security;
alter table public.attendance_records enable row level security;
alter table public.payment_methods enable row level security;
alter table public.payment_attempts enable row level security;
alter table public.notification_events enable row level security;
alter table public.support_tickets enable row level security;
alter table public.support_impersonation_sessions enable row level security;
alter table public.pickup_verification_requests enable row level security;

create or replace function public.current_auth_user_id()
returns uuid
language sql
stable
as $$
  select auth.uid()
$$;

create or replace function public.current_guardian_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select id
  from public.guardians
  where auth_user_id = public.current_auth_user_id()
    and removed_at is null
  limit 1
$$;

create or replace function public.current_staff_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select id
  from public.staff_members
  where auth_user_id = public.current_auth_user_id()
    and deactivated_at is null
  limit 1
$$;

create or replace function public.current_internal_admin_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select id
  from public.internal_admins
  where auth_user_id = public.current_auth_user_id()
    and is_active
  limit 1
$$;

create or replace function public.current_internal_role()
returns public.internal_role
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.internal_admins
  where auth_user_id = public.current_auth_user_id()
    and is_active
  limit 1
$$;

create or replace function public.guardian_can_access_family(target_family_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.guardian_family_memberships gfm
    join public.guardians g on g.id = gfm.guardian_id
    where g.auth_user_id = public.current_auth_user_id()
      and g.removed_at is null
      and gfm.removed_at is null
      and gfm.family_id = target_family_id
  )
$$;

create or replace function public.guardian_has_permission(target_family_id uuid, permission_key text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.guardian_family_memberships gfm
    join public.guardians g on g.id = gfm.guardian_id
    where g.auth_user_id = public.current_auth_user_id()
      and g.removed_at is null
      and gfm.removed_at is null
      and gfm.family_id = target_family_id
      and (
        gfm.role = 'parent'
        or coalesce((gfm.permissions ->> permission_key)::boolean, false)
      )
  )
$$;

create or replace function public.staff_school_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select school_id
  from public.staff_members
  where auth_user_id = public.current_auth_user_id()
    and deactivated_at is null
  limit 1
$$;

create or replace function public.staff_can_access_school(target_school_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.staff_members sm
    where sm.auth_user_id = public.current_auth_user_id()
      and sm.deactivated_at is null
      and sm.school_id = target_school_id
  )
$$;

create or replace function public.staff_can_access_class(target_class_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.staff_members sm
    left join public.teacher_class_assignments tca
      on tca.staff_id = sm.id
      and tca.class_id = target_class_id
      and (tca.ends_on is null or tca.ends_on >= current_date)
    where sm.auth_user_id = public.current_auth_user_id()
      and sm.deactivated_at is null
      and (
        sm.role in ('director', 'admin')
        or tca.id is not null
      )
  )
$$;

create or replace function public.internal_admin_active()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.current_internal_admin_id() is not null
$$;

create or replace function public.internal_admin_can_manage_billing()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.current_internal_role() in ('super_admin', 'billing_department')
$$;

create or replace function public.active_support_impersonation_for_family(target_family_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.support_impersonation_sessions sis
    join public.internal_admins ia on ia.id = sis.internal_admin_id
    where ia.auth_user_id = public.current_auth_user_id()
      and ia.is_active
      and sis.family_id = target_family_id
      and sis.status = 'active'
      and sis.expires_at > now()
  )
$$;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger schools_touch_updated_at before update on public.schools
for each row execute function public.touch_updated_at();
create trigger classes_touch_updated_at before update on public.classes
for each row execute function public.touch_updated_at();
create trigger families_touch_updated_at before update on public.families
for each row execute function public.touch_updated_at();
create trigger subscriptions_touch_updated_at before update on public.subscriptions
for each row execute function public.touch_updated_at();
create trigger onboarding_states_touch_updated_at before update on public.onboarding_states
for each row execute function public.touch_updated_at();
create trigger attendance_records_touch_updated_at before update on public.attendance_records
for each row execute function public.touch_updated_at();
create trigger payment_methods_touch_updated_at before update on public.payment_methods
for each row execute function public.touch_updated_at();
create trigger support_tickets_touch_updated_at before update on public.support_tickets
for each row execute function public.touch_updated_at();

create or replace function public.audit_row_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  action_name text;
  row_id uuid;
begin
  action_name := lower(tg_op);
  row_id := coalesce(new.id, old.id);

  insert into public.audit_events (
    actor_id,
    actor_type,
    action,
    target_type,
    target_id,
    before_state,
    after_state,
    session_metadata
  )
  values (
    public.current_auth_user_id(),
    case
      when public.current_internal_admin_id() is not null then 'internal_admin'
      when public.current_staff_id() is not null then 'staff'
      when public.current_guardian_id() is not null then 'guardian'
      else 'system'
    end,
    action_name,
    tg_table_name,
    row_id,
    case when tg_op in ('UPDATE', 'DELETE') then to_jsonb(old) else null end,
    case when tg_op in ('INSERT', 'UPDATE') then to_jsonb(new) else null end,
    jsonb_build_object('source', 'trigger')
  );

  return coalesce(new, old);
end;
$$;

create trigger audit_guardian_memberships after insert or update or delete on public.guardian_family_memberships
for each row execute function public.audit_row_change();
create trigger audit_child_objects after insert or update or delete on public.child_objects
for each row execute function public.audit_row_change();
create trigger audit_messages after insert or update or delete on public.messages
for each row execute function public.audit_row_change();
create trigger audit_subscriptions after insert or update or delete on public.subscriptions
for each row execute function public.audit_row_change();
create trigger audit_payment_attempts after insert or update or delete on public.payment_attempts
for each row execute function public.audit_row_change();
create trigger audit_pickup_contacts after insert or update or delete on public.pickup_contacts
for each row execute function public.audit_row_change();
create trigger audit_pickup_events after insert or update or delete on public.pickup_events
for each row execute function public.audit_row_change();
create trigger audit_support_impersonation after insert or update or delete on public.support_impersonation_sessions
for each row execute function public.audit_row_change();

-- Schools and classes
create policy "staff can read own school" on public.schools
for select using (public.staff_can_access_school(id));

create policy "internal admins can read schools for support context" on public.schools
for select using (public.internal_admin_active());

create policy "staff can read classes in own school" on public.classes
for select using (public.staff_can_access_school(school_id));

create policy "directors and admins can manage classes in own school" on public.classes
for all using (
  public.staff_can_access_school(school_id)
  and exists (
    select 1 from public.staff_members sm
    where sm.auth_user_id = public.current_auth_user_id()
      and sm.role in ('director', 'admin')
      and sm.school_id = classes.school_id
      and sm.deactivated_at is null
  )
) with check (
  public.staff_can_access_school(school_id)
  and exists (
    select 1 from public.staff_members sm
    where sm.auth_user_id = public.current_auth_user_id()
      and sm.role in ('director', 'admin')
      and sm.school_id = classes.school_id
      and sm.deactivated_at is null
  )
);

-- Staff and assignments
create policy "staff can read staff in own school" on public.staff_members
for select using (public.staff_can_access_school(school_id));

create policy "directors can manage staff in own school" on public.staff_members
for all using (
  exists (
    select 1 from public.staff_members director
    where director.auth_user_id = public.current_auth_user_id()
      and director.school_id = staff_members.school_id
      and director.role in ('director', 'admin')
      and director.deactivated_at is null
  )
) with check (
  exists (
    select 1 from public.staff_members director
    where director.auth_user_id = public.current_auth_user_id()
      and director.school_id = staff_members.school_id
      and director.role in ('director', 'admin')
      and director.deactivated_at is null
  )
);

create policy "staff can read class assignments in own school" on public.teacher_class_assignments
for select using (public.staff_can_access_school(school_id));

create policy "directors can manage class assignments in own school" on public.teacher_class_assignments
for all using (
  exists (
    select 1 from public.staff_members sm
    where sm.auth_user_id = public.current_auth_user_id()
      and sm.school_id = teacher_class_assignments.school_id
      and sm.role in ('director', 'admin')
      and sm.deactivated_at is null
  )
) with check (
  exists (
    select 1 from public.staff_members sm
    where sm.auth_user_id = public.current_auth_user_id()
      and sm.school_id = teacher_class_assignments.school_id
      and sm.role in ('director', 'admin')
      and sm.deactivated_at is null
  )
);

-- Family graph
create policy "guardians can read own family" on public.families
for select using (public.guardian_can_access_family(id));

create policy "staff can read families through children at own school" on public.families
for select using (
  exists (
    select 1 from public.children c
    where c.family_id = families.id
      and public.staff_can_access_school(c.school_id)
  )
);

create policy "internal admins can read families for billing support" on public.families
for select using (public.internal_admin_active());

create policy "guardians can read self and family guardians" on public.guardians
for select using (
  id = public.current_guardian_id()
  or exists (
    select 1
    from public.guardian_family_memberships mine
    join public.guardian_family_memberships other_member
      on other_member.family_id = mine.family_id
    where mine.guardian_id = public.current_guardian_id()
      and mine.removed_at is null
      and other_member.guardian_id = guardians.id
      and other_member.removed_at is null
  )
);

create policy "staff can read guardians for children at own school" on public.guardians
for select using (
  exists (
    select 1
    from public.guardian_family_memberships gfm
    join public.children c on c.family_id = gfm.family_id
    where gfm.guardian_id = guardians.id
      and gfm.removed_at is null
      and public.staff_can_access_school(c.school_id)
  )
);

create policy "internal admins can read guardian contact for billing support" on public.guardians
for select using (public.internal_admin_active());

create policy "parents can manage non-parent family memberships" on public.guardian_family_memberships
for all using (
  public.guardian_has_permission(family_id, 'inviteOrModifyGuardians')
) with check (
  public.guardian_has_permission(family_id, 'inviteOrModifyGuardians')
);

create policy "guardians can read memberships in own family" on public.guardian_family_memberships
for select using (public.guardian_can_access_family(family_id));

create policy "staff can read memberships for own school children" on public.guardian_family_memberships
for select using (
  exists (
    select 1 from public.children c
    where c.family_id = guardian_family_memberships.family_id
      and public.staff_can_access_school(c.school_id)
  )
);

-- Children, attendance, and lesson plans
create policy "guardians can read own children" on public.children
for select using (public.guardian_can_access_family(family_id));

create policy "staff can read assigned school children" on public.children
for select using (public.staff_can_access_school(school_id));

create policy "directors and admins can manage children in own school" on public.children
for all using (
  exists (
    select 1 from public.staff_members sm
    where sm.auth_user_id = public.current_auth_user_id()
      and sm.school_id = children.school_id
      and sm.role in ('director', 'admin')
      and sm.deactivated_at is null
  )
) with check (
  exists (
    select 1 from public.staff_members sm
    where sm.auth_user_id = public.current_auth_user_id()
      and sm.school_id = children.school_id
      and sm.role in ('director', 'admin')
      and sm.deactivated_at is null
  )
);

create policy "guardians can read own child attendance" on public.attendance_records
for select using (public.guardian_can_access_family((select c.family_id from public.children c where c.id = child_id)));

create policy "staff can manage assigned class attendance" on public.attendance_records
for all using (public.staff_can_access_class(class_id))
with check (public.staff_can_access_class(class_id));

create policy "guardians can read lesson plans for own children" on public.lesson_plan_instances
for select using (
  exists (
    select 1 from public.children c
    where c.class_id = lesson_plan_instances.class_id
      and public.guardian_can_access_family(c.family_id)
  )
);

create policy "staff can manage assigned lesson plans" on public.lesson_plan_instances
for all using (public.staff_can_access_class(class_id))
with check (public.staff_can_access_class(class_id));

create policy "staff can manage lesson templates for assigned classes" on public.lesson_plan_templates
for all using (public.staff_can_access_class(class_id))
with check (public.staff_can_access_class(class_id));

-- Content
create policy "guardians can read published own child content" on public.child_objects
for select using (
  publish_status = 'published'
  and exists (
    select 1
    from unnest(child_objects.family_ids) family_id
    where public.guardian_has_permission(family_id, 'viewDailyContent')
  )
);

create policy "staff can read content in own school" on public.child_objects
for select using (public.staff_can_access_school(school_id));

create policy "teachers can create content for assigned classes" on public.child_objects
for insert with check (public.staff_can_access_class(class_id));

create policy "teachers can update draft or queued content for assigned classes" on public.child_objects
for update using (
  publish_status in ('draft', 'queued')
  and public.staff_can_access_class(class_id)
) with check (
  public.staff_can_access_class(class_id)
);

create policy "directors can manage school content" on public.child_objects
for all using (
  exists (
    select 1 from public.staff_members sm
    where sm.auth_user_id = public.current_auth_user_id()
      and sm.school_id = child_objects.school_id
      and sm.role in ('director', 'admin')
      and sm.deactivated_at is null
  )
) with check (
  exists (
    select 1 from public.staff_members sm
    where sm.auth_user_id = public.current_auth_user_id()
      and sm.school_id = child_objects.school_id
      and sm.role in ('director', 'admin')
      and sm.deactivated_at is null
  )
);

create policy "internal admins can read content only during support impersonation" on public.child_objects
for select using (
  exists (
    select 1 from unnest(child_objects.family_ids) family_id
    where public.active_support_impersonation_for_family(family_id)
  )
);

-- Messaging
create policy "guardians can read own message threads" on public.message_threads
for select using (guardian_id = public.current_guardian_id());

create policy "staff can read school message threads" on public.message_threads
for select using (public.staff_can_access_school(school_id));

create policy "guardians can create own message threads" on public.message_threads
for insert with check (
  guardian_id = public.current_guardian_id()
  and director_read_access_disclosed
);

create policy "staff can create school message threads" on public.message_threads
for insert with check (
  public.staff_can_access_school(school_id)
  and director_read_access_disclosed
);

create policy "guardians can read messages in own threads" on public.messages
for select using (
  exists (
    select 1 from public.message_threads mt
    where mt.id = messages.thread_id
      and mt.guardian_id = public.current_guardian_id()
  )
);

create policy "staff can read messages in school threads" on public.messages
for select using (
  exists (
    select 1 from public.message_threads mt
    where mt.id = messages.thread_id
      and public.staff_can_access_school(mt.school_id)
  )
);

create policy "thread participants can send messages" on public.messages
for insert with check (
  exists (
    select 1 from public.message_threads mt
    where mt.id = messages.thread_id
      and (
        mt.guardian_id = public.current_guardian_id()
        or public.staff_can_access_school(mt.school_id)
        or public.internal_admin_active()
      )
  )
);

-- Billing and support
create policy "guardians can read own subscriptions" on public.subscriptions
for select using (public.guardian_has_permission(family_id, 'manageHatuaSubscription'));

create policy "internal admins can read subscriptions" on public.subscriptions
for select using (public.internal_admin_active());

create policy "internal billing can manage subscriptions" on public.subscriptions
for all using (public.internal_admin_can_manage_billing())
with check (public.internal_admin_can_manage_billing());

create policy "guardians can read own payment methods" on public.payment_methods
for select using (public.guardian_has_permission(family_id, 'manageHatuaSubscription'));

create policy "internal billing can manage payment methods" on public.payment_methods
for all using (public.internal_admin_can_manage_billing())
with check (public.internal_admin_can_manage_billing());

create policy "guardians can read own payment attempts" on public.payment_attempts
for select using (public.guardian_has_permission(family_id, 'manageHatuaSubscription'));

create policy "internal billing can manage payment attempts" on public.payment_attempts
for all using (public.internal_admin_can_manage_billing())
with check (public.internal_admin_can_manage_billing());

create policy "guardians can read own support tickets" on public.support_tickets
for select using (public.guardian_can_access_family(family_id));

create policy "guardians can create own support tickets" on public.support_tickets
for insert with check (public.guardian_can_access_family(family_id));

create policy "internal admins can manage support tickets" on public.support_tickets
for all using (public.internal_admin_active())
with check (public.internal_admin_active());

create policy "internal admins can manage own impersonation sessions" on public.support_impersonation_sessions
for all using (internal_admin_id = public.current_internal_admin_id())
with check (internal_admin_id = public.current_internal_admin_id());

-- Notifications
create policy "guardians can read own notifications" on public.notification_events
for select using (
  guardian_id = public.current_guardian_id()
  or (family_id is not null and public.guardian_can_access_family(family_id))
);

create policy "staff can read notifications for own school" on public.notification_events
for select using (school_id is not null and public.staff_can_access_school(school_id));

create policy "internal admins can manage notifications" on public.notification_events
for all using (public.internal_admin_active())
with check (public.internal_admin_active());

-- Pickup
create policy "guardians can read own pickup contacts" on public.pickup_contacts
for select using (public.guardian_can_access_family(family_id));

create policy "guardians can manage own pickup contacts" on public.pickup_contacts
for all using (public.guardian_has_permission(family_id, 'pickupChild'))
with check (public.guardian_has_permission(family_id, 'pickupChild'));

create policy "staff can read pickup contacts for own school children" on public.pickup_contacts
for select using (
  exists (
    select 1 from public.children c
    where c.id = pickup_contacts.child_id
      and public.staff_can_access_school(c.school_id)
  )
);

create policy "staff can create pickup events for own school children" on public.pickup_events
for insert with check (
  exists (
    select 1 from public.children c
    where c.id = pickup_events.child_id
      and public.staff_can_access_school(c.school_id)
  )
);

create policy "guardians can read own pickup events" on public.pickup_events
for select using (
  exists (
    select 1 from public.children c
    where c.id = pickup_events.child_id
      and public.guardian_can_access_family(c.family_id)
  )
);

create policy "staff can read own school pickup events" on public.pickup_events
for select using (
  exists (
    select 1 from public.children c
    where c.id = pickup_events.child_id
      and public.staff_can_access_school(c.school_id)
  )
);

create policy "staff can manage pickup verification requests" on public.pickup_verification_requests
for all using (public.staff_can_access_school(school_id))
with check (public.staff_can_access_school(school_id));

create policy "guardians can read and respond to own pickup verification requests" on public.pickup_verification_requests
for all using (
  exists (
    select 1 from public.children c
    where c.id = pickup_verification_requests.child_id
      and public.guardian_can_access_family(c.family_id)
  )
) with check (
  exists (
    select 1 from public.children c
    where c.id = pickup_verification_requests.child_id
      and public.guardian_can_access_family(c.family_id)
  )
);

-- Invitations and onboarding
create policy "staff can manage invitations in own school" on public.invitation_codes
for all using (school_id is null or public.staff_can_access_school(school_id))
with check (school_id is null or public.staff_can_access_school(school_id));

create policy "internal admins can read invitations for support" on public.invitation_codes
for select using (public.internal_admin_active());

create policy "users can read own onboarding state" on public.onboarding_states
for select using (
  (subject_type = 'guardian' and subject_id = public.current_guardian_id())
  or (subject_type = 'staff' and subject_id = public.current_staff_id())
  or (subject_type = 'internal_admin' and subject_id = public.current_internal_admin_id())
  or public.internal_admin_active()
);

create policy "users can update own onboarding state" on public.onboarding_states
for all using (
  (subject_type = 'guardian' and subject_id = public.current_guardian_id())
  or (subject_type = 'staff' and subject_id = public.current_staff_id())
  or (subject_type = 'internal_admin' and subject_id = public.current_internal_admin_id())
  or public.internal_admin_active()
) with check (
  (subject_type = 'guardian' and subject_id = public.current_guardian_id())
  or (subject_type = 'staff' and subject_id = public.current_staff_id())
  or (subject_type = 'internal_admin' and subject_id = public.current_internal_admin_id())
  or public.internal_admin_active()
);

-- Audit
create policy "guardians can read own family audit" on public.audit_events
for select using (
  exists (
    select 1 from public.guardian_family_memberships gfm
    where gfm.family_id = audit_events.target_id
      and public.guardian_can_access_family(gfm.family_id)
      and gfm.role = 'parent'
  )
);

create policy "staff can read own school audit" on public.audit_events
for select using (
  exists (
    select 1 from public.schools s
    where s.id = audit_events.target_id
      and public.staff_can_access_school(s.id)
  )
  or actor_id = public.current_auth_user_id()
);

create policy "internal admins can read audit events" on public.audit_events
for select using (public.internal_admin_active());

-- Internal admin directory is only visible to internal admins.
create policy "internal admins can read internal admin directory" on public.internal_admins
for select using (public.internal_admin_active());

create policy "super admins can manage internal admins" on public.internal_admins
for all using (public.current_internal_role() = 'super_admin')
with check (public.current_internal_role() = 'super_admin');
