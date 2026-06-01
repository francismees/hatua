# Teacher Mobile Phase

This phase starts the Expo teacher app with the classroom capture loop.

## Implemented Mobile Surface

- Today: attendance, offline queue count, published count, current lesson activity, fast capture modes.
- Capture: local-first observation form with child selection, title, teacher note, and safeguarding boundary.
- Class: roster, attendance state, pickup readiness, and quick attendance actions.
- Queue: local and synced content items with publish track and sync status.

## Data Boundary

The first app screen is backed by typed seed data in `apps/teacher-mobile/src/teacher-data.ts`.

The app is intentionally local-first in this phase. Supabase sync is represented as state, not live network behavior, until credentials and migrations are connected.

## Next Teacher Step

Add the real mobile capture engine:

- camera capture and work-scan capture,
- persisted offline queue,
- retry and conflict handling,
- background sync into `child_objects`,
- attendance sync into `attendance_records`,
- direct-message branch for incidents, health concerns, and pickup issues.
