# Parent Experience Phase

This phase starts the Expo parent app with the V1 parent journey.

## Implemented Mobile Surface

- Feed: private child updates with category, teacher source, and safe emotional framing.
- School: attendance, daily routine, and pickup readiness.
- Messages: teacher and school previews with unread state.
- Family: guardian permissions and family-control boundary.
- Trial: 15-day full-access subscription state and Hatua-only billing boundary.

## Data Boundary

The first app screen is backed by typed seed data in `apps/parent-mobile/src/parent-data.ts`.

The scope remains clear:

- Hatua subscription billing is shown.
- School tuition, fee invoices, and bursar workflows are not present.
- Guardian permissions remain family-controlled.

## Next Parent Step

Connect the Expo app to Supabase after live project credentials and migrations are available:

- deferred invitation code lookup,
- guardian onboarding state,
- parent Feed from `child_objects`,
- message previews from `message_threads`,
- subscription state from `subscriptions`,
- cached read mode for unreliable connectivity.
