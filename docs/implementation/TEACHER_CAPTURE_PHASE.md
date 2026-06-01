# Teacher Capture Phase

This phase makes the teacher workflow concrete before the Expo teacher app is built.

## Implemented Web Surface

- `/teacher`: today overview, classroom moment, publish-track education, balanced coverage list.
- `/teacher/content`: text observation capture form, child selection, category selection, publish-track selection, review queue.
- `/teacher/class`: roster, attendance status, pickup readiness, content coverage, attendance marking action.
- `/teacher/lesson-plans`: daily activity timeline with capture prompts.

## Data Boundary

The current teacher web surface uses seed-backed contracts in `apps/dashboard-web/lib/teacher-data.ts`.

Server actions are Supabase-aware:

- Without `SUPABASE_SERVICE_ROLE_KEY`, actions validate input and redirect in fallback mode.
- With `SUPABASE_SERVICE_ROLE_KEY`, observation capture writes to `child_objects`, and attendance writes to `attendance_records`.

## Next Mobile Step

Mirror the same contracts into the Expo teacher app:

- offline queue for captured objects,
- camera/work-scan capture,
- voice-to-text note draft,
- local attendance marking,
- sync status and conflict handling.
