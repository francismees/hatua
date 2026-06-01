# RLS Matrix

This is the Phase 2 access contract for Supabase policies.

## Parent And Guardian

- Can read their own family record through `guardian_family_memberships`.
- Can read children in their family.
- Can read published Feed-safe `child_objects` only when they have `viewDailyContent`.
- Can read their own direct message threads only.
- Can read and manage subscription/payment records only when they have `manageHatuaSubscription`.
- Can manage pickup contacts only when they have `pickupChild`.
- Cannot see other families.
- Cannot see queued or draft content.
- Cannot see other guardians' private direct message threads.

## Teacher

- Can read their school and assigned classes.
- Can read children in their school context needed for classroom work.
- Can create content for assigned classes.
- Can update draft/queued content for assigned classes.
- Can read direct message threads for the school, subject to school safeguarding rules.
- Can create pickup events for children at their school.
- Cannot read parent subscription/payment records.
- Cannot read Hatua internal admin records.

## Director

- Can read all school data needed for operational oversight.
- Can manage staff, class assignments, children, classes, and school content.
- Can read safeguarding threads and incident/pickup audit data.
- Cannot edit guardian permissions.
- Cannot mutate parent subscription/payment records.
- Cannot impersonate teachers or parents.

## Hatua Internal Admin

- Can read billing/support context across families.
- Billing department and super admin can manage subscriptions, payment methods, and payment attempts.
- Can manage support tickets.
- Cannot read child content by default.
- Can read parent-view content only during an active, time-limited, audited support impersonation session.
- Internal admin surface is Hatua-side only and has no school-tuition features.

## System And Service Role

- Service role is expected to run migrations, seed data, payment webhooks, notification dispatch, scheduled jobs, image processing, and AI background work.
- Client sessions should not insert audit rows directly. Audit rows are produced by triggers and service-side operations.

