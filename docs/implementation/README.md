# Hatua Implementation Notes

This directory contains implementation-facing decisions derived from the preliminary blueprint.

## Phase Order

1. Scope lock and monorepo foundation.
2. Supabase schema, RLS, seed data, and local test harness.
3. Director setup flow and dashboard shell.
4. Teacher mobile capture loop.
5. Parent onboarding, Feed, School, and subscription trial.
6. Communications and WhatsApp event pipeline.
7. Subscription billing and Hatua internal admin.
8. Director operational dashboards.
9. Pickup and extended care network.
10. AI-assisted polish, categorisation, synthesis, and media processing.

## Architecture Commitments

- TypeScript throughout.
- One design system, two rendering layers.
- Web dashboards: Next.js, Tailwind CSS, shadcn/ui.
- Mobile apps: Expo React Native, NativeWind.
- Shared packages contain tokens, types, validation, utilities, copy, and behaviour contracts.
- Shared packages do not contain rendered UI components.
- Supabase is the launch data platform.
- School tuition remains completely outside Hatua.

