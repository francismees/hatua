# Hatua Supabase Infrastructure

This folder contains the launch data platform:

- `migrations/` for PostgreSQL schema, indexes, triggers, and RLS policies.
- `functions/` for Edge Functions such as payment webhooks, WhatsApp webhooks, hourly publishing, AI jobs, and notification dispatch.
- `seed/` for local development seed data.
- `tests/` for database and RLS tests.

## Phase 2 Priorities

1. Expand the foundation migration into field-complete schemas.
2. Add role-specific RLS policies for parents, teachers, directors, and Hatua internal staff.
3. Add audit triggers for sensitive tables.
4. Add seed data for one pilot school with classes, staff, children, families, and captures.
5. Add database tests that prove cross-family and cross-school reads fail.

## Scope Guard

The database must not include school tuition, school invoice, bursar, or school-fee notification tables for v1/v2.

