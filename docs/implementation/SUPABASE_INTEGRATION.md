# Supabase Integration

Hatua dashboard web can run in two modes:

- Seed fallback mode: no service role key is configured, so Director pages use local pilot seed data and setup actions redirect without writing records.
- Supabase mode: `SUPABASE_SERVICE_ROLE_KEY` is configured, so Director pages read from Supabase and setup actions create operational records.

## Environment

Create `apps/dashboard-web/.env.local` or root `.env.local` with:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_PROJECT_REF=
```

Do not expose `SUPABASE_SERVICE_ROLE_KEY` to client components. It is only consumed by server-side repository functions and server actions.

## Current Writes

The Director setup flow now writes these records when the service role key is present:

- Teacher invite: `staff_members`, `teacher_class_assignments`, `invitation_codes`.
- Child onboarding: `families`, `guardians`, `guardian_family_memberships`, `children`, `subscriptions`, `invitation_codes`, `notification_events`.
- Parent invite resend: `notification_events`.

## Local Verification

Run:

```bash
npm run typecheck --workspace @hatua/dashboard-web
npm run typecheck
```

The SQL migrations still need to be applied to a real Supabase project or a local Supabase runtime before live writes can be exercised end to end.

## Connection Status

As of June 1, 2026, the local project has been linked to Supabase project `ofbkzqwzezbenhlsdljo`.

Applied remotely:

- `0001_foundation.sql`
- `0002_rls_and_operational_tables.sql`
- `0003_pilot_seed.sql`

Local runtime env files are present at:

- `.env.local`
- `apps/dashboard-web/.env.local`

Do not commit either file.
