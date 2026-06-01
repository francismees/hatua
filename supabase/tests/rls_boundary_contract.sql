-- RLS boundary contract for the seed data in supabase/seed/0001_pilot_school.sql.
--
-- These checks are written as plain SQL so they can be promoted to pgtap or
-- Supabase CLI tests later. In Supabase, auth.uid() reads the request JWT sub.

begin;

-- Parent Maria can see her own child Aisha and cannot see Daniel.
select set_config('request.jwt.claim.sub', '20000000-0000-4000-8000-000000000001', true);

select 'maria_can_read_aisha' as check_name, count(*) = 1 as passes
from public.children
where id = '00000000-0000-4000-8000-000000000701';

select 'maria_cannot_read_daniel' as check_name, count(*) = 0 as passes
from public.children
where id = '00000000-0000-4000-8000-000000000702';

select 'maria_can_read_published_own_content' as check_name, count(*) = 1 as passes
from public.child_objects
where id = '00000000-0000-4000-8000-000000001401';

select 'maria_cannot_read_queued_content' as check_name, count(*) = 0 as passes
from public.child_objects
where id = '00000000-0000-4000-8000-000000001402';

select 'maria_can_read_own_subscription' as check_name, count(*) = 1 as passes
from public.subscriptions
where family_id = '00000000-0000-4000-8000-000000000401';

select 'maria_cannot_read_other_subscription' as check_name, count(*) = 0 as passes
from public.subscriptions
where family_id = '00000000-0000-4000-8000-000000000402';

-- Teacher Sarah can see her assigned class and queued content.
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000002', true);

select 'sarah_can_read_assigned_class_children' as check_name, count(*) = 2 as passes
from public.children
where class_id = '00000000-0000-4000-8000-000000000101';

select 'sarah_can_read_queued_class_content' as check_name, count(*) = 1 as passes
from public.child_objects
where id = '00000000-0000-4000-8000-000000001402';

select 'sarah_cannot_read_parent_subscription' as check_name, count(*) = 0 as passes
from public.subscriptions;

-- Director Grace can read school content and safeguarding threads, but cannot
-- mutate parent subscription records through school-side authority.
select set_config('request.jwt.claim.sub', '10000000-0000-4000-8000-000000000001', true);

select 'director_can_read_school_threads' as check_name, count(*) = 1 as passes
from public.message_threads
where school_id = '00000000-0000-4000-8000-000000000001';

select 'director_cannot_read_subscriptions' as check_name, count(*) = 0 as passes
from public.subscriptions;

-- Internal billing admin should see billing but not child content unless an
-- active impersonation session exists. Seed data does not create one.
select set_config('request.jwt.claim.sub', '30000000-0000-4000-8000-000000000001', true);

select 'internal_billing_can_read_subscriptions' as check_name, count(*) = 2 as passes
from public.subscriptions;

select 'internal_billing_cannot_read_child_content_without_impersonation' as check_name, count(*) = 0 as passes
from public.child_objects;

rollback;
