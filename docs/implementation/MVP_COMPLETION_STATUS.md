# MVP Completion Status

Hatua now has concrete V1 surfaces across the monorepo:

- Director dashboard: setup, classes, teachers, children/families, safeguarding, communications, reports, settings.
- Teacher web: today, lesson plans, class roster/attendance, inbox, content capture/review, reports.
- Parent mobile: Feed, School, Messages, Family permissions, trial/subscription state.
- Teacher mobile: Today, Capture, Class, Queue with local-first sync states.
- Internal admin: overview, Hatua subscription billing, family lookup, support queue, audit, internal controls.
- Supabase: schema, RLS contract, seed SQL, RLS boundary test contract, service-role integration scaffolding.

## Remaining Production Work

These items require live credentials, devices, or provider decisions:

- Apply migrations and seed data to a real Supabase project.
- Replace seed repositories with generated Supabase types and live queries across mobile and web.
- Add authentication, OTP/session handling, and role-aware routing.
- Implement mobile offline persistence and background sync.
- Connect WhatsApp/SMS provider dispatch.
- Connect mobile money payment provider and webhook reconciliation.
- Add CI, automated route tests, RLS tests against a local Supabase runtime, and device smoke tests.

The V1 product boundary remains intact: Hatua supports parent-paid subscriptions only and has no school tuition, fee invoice, bursar, or school-finance surface.
