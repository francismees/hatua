insert into public.schools (id, name, location, certification_status, branding)
values (
  '00000000-0000-4000-8000-000000000001',
  'Bumblebees Nursery',
  'Dar es Salaam, Masaki',
  'not_certified',
  '{"primaryColor":"#1E3C72","secondaryColor":"#3B93B0","watermark":"Bumblebees Nursery"}'::jsonb
);

insert into public.internal_admins (id, auth_user_id, email, display_name, role)
values (
  '00000000-0000-4000-8000-000000000011',
  '30000000-0000-4000-8000-000000000001',
  'billing@hatua.test',
  'Hatua Billing',
  'billing_department'
);

insert into public.classes (id, school_id, name, age_range)
values
  ('00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000000001', 'Bumblebees', '3-4 years'),
  ('00000000-0000-4000-8000-000000000102', '00000000-0000-4000-8000-000000000001', 'Butterflies', '4-5 years');

insert into public.staff_members (id, school_id, auth_user_id, name, email, role)
values
  ('00000000-0000-4000-8000-000000000201', '00000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', 'Grace Mrema', 'director@bumblebees.test', 'director'),
  ('00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000002', 'Sarah John', 'sarah@bumblebees.test', 'lead_teacher'),
  ('00000000-0000-4000-8000-000000000203', '00000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000003', 'Mary Peter', 'mary@bumblebees.test', 'assistant_teacher');

insert into public.teacher_class_assignments (id, school_id, class_id, staff_id, role)
values
  ('00000000-0000-4000-8000-000000000301', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000000202', 'lead_teacher'),
  ('00000000-0000-4000-8000-000000000302', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000000203', 'assistant_teacher');

insert into public.families (id, billing_status)
values
  ('00000000-0000-4000-8000-000000000401', 'trial'),
  ('00000000-0000-4000-8000-000000000402', 'active'),
  ('00000000-0000-4000-8000-000000000403', 'trial');

insert into public.guardians (id, auth_user_id, display_name, relationship, phone, whatsapp_number, email)
values
  ('00000000-0000-4000-8000-000000000501', '20000000-0000-4000-8000-000000000001', 'Maria Mwangi', 'mother', '+255712000001', '+255712000001', 'maria@example.test'),
  ('00000000-0000-4000-8000-000000000502', '20000000-0000-4000-8000-000000000002', 'Daniel Mwangi', 'father', '+255712000002', '+255712000002', 'daniel@example.test'),
  ('00000000-0000-4000-8000-000000000503', '20000000-0000-4000-8000-000000000003', 'Neema Kato', 'mother', '+255713000001', '+255713000001', 'neema@example.test'),
  ('00000000-0000-4000-8000-000000000504', null, 'Bibi Anna', 'grandmother', '+255713000002', '+255713000002', null);

insert into public.guardian_family_memberships (id, family_id, guardian_id, role, permissions)
values
  (
    '00000000-0000-4000-8000-000000000601',
    '00000000-0000-4000-8000-000000000401',
    '00000000-0000-4000-8000-000000000501',
    'parent',
    '{"viewDailyContent":true,"viewGrowthTracking":true,"manageHatuaSubscription":true,"pickupChild":true,"inviteOrModifyGuardians":true}'::jsonb
  ),
  (
    '00000000-0000-4000-8000-000000000602',
    '00000000-0000-4000-8000-000000000401',
    '00000000-0000-4000-8000-000000000502',
    'parent',
    '{"viewDailyContent":true,"viewGrowthTracking":true,"manageHatuaSubscription":true,"pickupChild":true,"inviteOrModifyGuardians":true}'::jsonb
  ),
  (
    '00000000-0000-4000-8000-000000000603',
    '00000000-0000-4000-8000-000000000402',
    '00000000-0000-4000-8000-000000000503',
    'parent',
    '{"viewDailyContent":true,"viewGrowthTracking":true,"manageHatuaSubscription":true,"pickupChild":true,"inviteOrModifyGuardians":true}'::jsonb
  ),
  (
    '00000000-0000-4000-8000-000000000604',
    '00000000-0000-4000-8000-000000000402',
    '00000000-0000-4000-8000-000000000504',
    'guardian',
    '{"viewDailyContent":true,"viewGrowthTracking":true,"reactToContent":true,"pickupChild":false}'::jsonb
  );

insert into public.children (id, family_id, school_id, class_id, name, date_of_birth, enrolled_at)
values
  ('00000000-0000-4000-8000-000000000701', '00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', 'Aisha Mwangi', '2022-02-14', '2026-01-08'),
  ('00000000-0000-4000-8000-000000000702', '00000000-0000-4000-8000-000000000402', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', 'Daniel Kato', '2022-06-02', '2026-01-08'),
  ('00000000-0000-4000-8000-000000000703', '00000000-0000-4000-8000-000000000403', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000102', 'Zara Said', '2021-11-19', '2026-01-08');

insert into public.subscriptions (id, family_id, tier, extra_guardian_count, monthly_amount_tzs, next_billing_date, payment_method, status)
values
  ('00000000-0000-4000-8000-000000000801', '00000000-0000-4000-8000-000000000401', 'one_child', 0, 1800000, current_date + interval '15 days', null, 'trial'),
  ('00000000-0000-4000-8000-000000000802', '00000000-0000-4000-8000-000000000402', 'one_child', 0, 1800000, current_date + interval '1 month', 'mpesa', 'active');

insert into public.payment_methods (id, family_id, guardian_id, method_type, display_label, token_reference, is_default)
values (
  '00000000-0000-4000-8000-000000000901',
  '00000000-0000-4000-8000-000000000402',
  '00000000-0000-4000-8000-000000000503',
  'mpesa',
  'M-Pesa ending 0001',
  'seed-token-mpesa-neema',
  true
);

insert into public.lesson_plan_templates (id, class_id, name, weekday_activities)
values (
  '00000000-0000-4000-8000-000000001001',
  '00000000-0000-4000-8000-000000000101',
  'Default Bumblebees Week',
  '{"monday":[{"startTime":"08:30","endTime":"09:00","name":"Arrival and free play"},{"startTime":"09:00","endTime":"09:30","name":"Morning circle"},{"startTime":"09:30","endTime":"10:15","name":"Literacy play"},{"startTime":"10:15","endTime":"10:45","name":"Outdoor play"}]}'::jsonb
);

insert into public.lesson_plan_instances (id, class_id, date, template_id, activities, published_to_parents_at)
values (
  '00000000-0000-4000-8000-000000001101',
  '00000000-0000-4000-8000-000000000101',
  current_date,
  '00000000-0000-4000-8000-000000001001',
  '[
    {"activityId":"00000000-0000-4000-8000-000000001201","startTime":"08:30","endTime":"09:00","name":"Arrival and free play","leadTeacherId":"00000000-0000-4000-8000-000000000202","status":"completed"},
    {"activityId":"00000000-0000-4000-8000-000000001202","startTime":"09:00","endTime":"09:30","name":"Morning circle","leadTeacherId":"00000000-0000-4000-8000-000000000202","status":"active"},
    {"activityId":"00000000-0000-4000-8000-000000001203","startTime":"09:30","endTime":"10:15","name":"Literacy play","leadTeacherId":"00000000-0000-4000-8000-000000000202","status":"planned"}
  ]'::jsonb,
  now()
);

insert into public.attendance_records (id, school_id, class_id, child_id, date, status, marked_by_staff_id)
values
  ('00000000-0000-4000-8000-000000001301', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000000701', current_date, 'present', '00000000-0000-4000-8000-000000000202'),
  ('00000000-0000-4000-8000-000000001302', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000000702', current_date, 'late', '00000000-0000-4000-8000-000000000202');

insert into public.child_objects (id, content_type, child_ids, family_ids, class_id, school_id, captured_by_teacher_id, lesson_plan_activity_id, captured_at, payload, category, publish_status, publish_track, published_at)
values
  (
    '00000000-0000-4000-8000-000000001401',
    'text_observation',
    array['00000000-0000-4000-8000-000000000701']::uuid[],
    array['00000000-0000-4000-8000-000000000401']::uuid[],
    '00000000-0000-4000-8000-000000000101',
    '00000000-0000-4000-8000-000000000001',
    '00000000-0000-4000-8000-000000000202',
    '00000000-0000-4000-8000-000000001202',
    now() - interval '30 minutes',
    '{"text":"Aisha helped Daniel find his water bottle during morning circle.","polished":true}'::jsonb,
    'kindness',
    'published',
    'hourly_queue',
    now() - interval '15 minutes'
  ),
  (
    '00000000-0000-4000-8000-000000001402',
    'photo',
    array['00000000-0000-4000-8000-000000000701','00000000-0000-4000-8000-000000000702']::uuid[],
    array['00000000-0000-4000-8000-000000000401','00000000-0000-4000-8000-000000000402']::uuid[],
    '00000000-0000-4000-8000-000000000101',
    '00000000-0000-4000-8000-000000000001',
    '00000000-0000-4000-8000-000000000203',
    '00000000-0000-4000-8000-000000001202',
    now() - interval '10 minutes',
    '{"imageUrl":"seed://morning-circle.jpg","thumbnailUrl":"seed://morning-circle-thumb.jpg","caption":"Morning circle song time"}'::jsonb,
    'social_engagement',
    'queued',
    'hourly_queue',
    null
  );

insert into public.message_threads (id, school_id, child_id, guardian_id, staff_id, thread_type)
values (
  '00000000-0000-4000-8000-000000001501',
  '00000000-0000-4000-8000-000000000001',
  '00000000-0000-4000-8000-000000000701',
  '00000000-0000-4000-8000-000000000501',
  '00000000-0000-4000-8000-000000000202',
  'standard'
);

insert into public.messages (id, thread_id, sender_type, sender_id, body)
values (
  '00000000-0000-4000-8000-000000001601',
  '00000000-0000-4000-8000-000000001501',
  'staff',
  '00000000-0000-4000-8000-000000000202',
  'Aisha settled well after drop-off today.'
);

insert into public.pickup_contacts (id, child_id, family_id, name, relationship, phone_number, photo_url, contact_type, authorisation_type, created_by_guardian_id, notes)
values (
  '00000000-0000-4000-8000-000000001701',
  '00000000-0000-4000-8000-000000000701',
  '00000000-0000-4000-8000-000000000401',
  'Fatma Mwangi',
  'aunt',
  '+255712000003',
  'seed://pickup-fatma.jpg',
  'pickup_only',
  'permanent',
  '00000000-0000-4000-8000-000000000501',
  'Usually collects on Fridays.'
);

insert into public.invitation_codes (id, school_id, family_id, child_id, code, channel, status, expires_at, created_by_staff_id, invited_guardian_relationship)
values (
  '00000000-0000-4000-8000-000000001801',
  '00000000-0000-4000-8000-000000000001',
  '00000000-0000-4000-8000-000000000403',
  '00000000-0000-4000-8000-000000000703',
  'ZARA26',
  'whatsapp',
  'pending',
  now() + interval '7 days',
  '00000000-0000-4000-8000-000000000201',
  'mother'
);
