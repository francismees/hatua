# Data Model and Architecture

**Document:** 01 of blueprint series
**Status:** Top-level model agreed; field-level schemas to be refined during build

---

## 1. Architectural Principles

1. **Family-centric data model** — billing is a family-level concept; access is guardian-level; content attaches to children.
2. **Unified content type** — all child-related content (text observations, photos, work scans, daily reports, incidents, fee receipts) lives as facets of a single `ChildObject`. Views (Feed, Growth, archive) are projections, not separate stores.
3. **Lesson plan as structural spine** — the school day is structured as timed activities, not sessions. Captured content auto-attributes to the activity running at the capture timestamp.
4. **Always-on teacher application** — no session start/end. Lesson plan provides context; teacher captures throughout the day without re-establishing state.
5. **Sandboxed teacher camera** — photos captured in-app only, watermarked, no device-gallery write-through, encrypted in transit and at rest.
6. **Multi-language ready** — English at launch, but every text field architected with a `language` attribute and parallel translations stored as separate records, ready for Swahili in a later phase.
7. **Audit everything** — every guardian permission change, every content edit, every publication, every removal is logged with timestamp, actor, and diff.
8. **Offline-first** — both teachers and parents can read and capture without network. Conflicts resolved on sync via last-write-wins for content edits and explicit conflict resolution for permission changes.

---

## 2. Family-Side Entities

### Family

The billing unit and the membership root.

Conceptual fields:
- `family_id`
- `created_at`
- `subscription` reference
- `audit_log` reference
- `billing_status` (active, paused, suspended)

A family has 1–N children, 2 default Parent slots, plus Guardian slots up to a configured ceiling (6 included; additional via premium add-on).

### Guardian

The access unit. Each individual person with access to family content has a Guardian record.

Conceptual fields:
- `guardian_id`
- `family_id`
- `relationship` (mother, father, step-mother, step-father, grandmother, grandfather, aunt, uncle, godparent, sibling, family-friend, nanny-caregiver, other)
- `role` (Parent, Guardian) — Parents have full administrative authority; Guardians have configurable permissions
- `permissions` (matrix of toggles, see Guardian Permissions document)
- `contact` (phone, email, WhatsApp number)
- `notification_preferences`
- `app_session` reference
- `invited_by` (guardian_id of inviter)
- `created_at`
- `removed_at` (nullable; preserved for audit when access revoked)

A guardian can theoretically belong to multiple families (divorced parents in blended families, godparents to multiple children's families). The `GuardianFamilyMembership` join entity handles this.

### Child

Belongs to a family; enrolled in a class.

Conceptual fields:
- `child_id`
- `family_id`
- `class_id`
- `school_id` (denormalised)
- `name`
- `date_of_birth`
- `enrolled_at`
- `withdrew_at` (nullable)
- `medical_notes` reference (allergies, conditions, emergency info)
- `pickup_authorisations` reference (which guardians are pre-approved to collect)

### Subscription

Per-family billing relationship.

Conceptual fields:
- `subscription_id`
- `family_id`
- `tier` (1-child, 2-child, 3-child, 4-plus)
- `extra_guardian_count` (number of guardian slots beyond the included ceiling)
- `monthly_amount_tzs`
- `next_billing_date`
- `payment_method` (M-Pesa, Tigo Pesa, Airtel Money, Halotel, bank direct debit)
- `status` (active, paused, lapsed, cancelled)
- `payment_history` reference

---

## 3. School-Side Entities

### School

The institutional account.

Conceptual fields:
- `school_id`
- `name`
- `location`
- `branding` (logo, colours, custom watermark settings)
- `staff_roster` reference
- `class_roster` reference
- `subscription_status` (free in v1; certification status flag for year 2–3)
- `incentive_remittance_config` (Hatua-internal only; configured on Hatua master dashboard, not visible to any school-facing user — stores remittance method, recipient identity, account details as set by Hatua operations team)
- `default_lesson_plan_template` reference

### Class

A grouping of children with a teaching team.

Conceptual fields:
- `class_id`
- `school_id`
- `name` (e.g., "Bumblebees", "Kindergarten A")
- `lead_teacher_id`
- `assistant_teacher_ids` (array)
- `child_roster` (array of child_ids)
- `default_lesson_plan_template_id`
- `created_at`

### Teacher

Individual staff member.

Conceptual fields:
- `teacher_id`
- `school_id`
- `name`
- `role` (lead, assistant, head, admin, accounts, librarian, etc.)
- `class_assignments` reference
- `contact`
- `device_sessions` reference
- `audit_log` reference

### LessonPlanTemplate

Reusable weekly schedule template.

Conceptual fields:
- `template_id`
- `class_id`
- `name`
- `weekday_activities` (array per weekday, each activity has start_time, end_time, name, category, default_lead_teacher_id)
- `created_at`
- `last_used_at`

### LessonPlanInstance

The actual schedule for a specific day, derived from a template but editable per-day.

Conceptual fields:
- `instance_id`
- `class_id`
- `date`
- `template_id` (template it was derived from)
- `activities` (array of activity instances, each with start_time, end_time, name, category, lead_teacher_id, status)
- `published_to_parents_at`
- `last_edited_at`

Activity-level attribution (which teacher led which activity row) lives here. Content captured during a given time band auto-attributes to the lead teacher of that activity.

---

## 4. The Unified ChildObject

The core content entity. Every photo, text observation, work scan, daily report, message, fee receipt, or incident is a `ChildObject` with a discriminating `content_type`.

Conceptual fields:

```
ChildObject {
  object_id
  content_type (enum: text_observation, photo, work_scan, daily_report,
                routine_card, incident_report, health_concern,
                pickup_request,
                school_announcement, system_notification)

  child_ids (array — most ChildObjects are about one child;
             class moments are about many)
  family_ids (derived from child_ids — array)
  class_id
  school_id

  captured_by_teacher_id
  lesson_plan_activity_id (nullable; for content captured during an activity)
  captured_at (timestamp)

  payload {
    // type-specific structure
    // e.g., for text_observation: { text, voice_note_url, polished, raw }
    // for photo: { image_url, thumbnail_url, watermark_metadata }
    // for work_scan: { scanned_image_url, processed_image_url, work_type }
    // for incident_report: { description, severity, action_taken,
    //                        body_diagram, parent_acknowledgement_required }
  }

  category (nullable; one of 12 sub-categories across 4 developmental domains)

  visibility_rules {
    // who can see this; for content this is usually "all guardians of the
    // attached child(ren) per their permission matrix"
    // for incidents and other sensitive content, may be restricted to Parent-role only
  }

  publish_status (enum: draft, queued, published, archived, deleted)
  published_at (nullable)
  publish_track (enum: hourly_queue, publish_now_to_feed, direct_message)

  audit_log [
    { timestamp, actor_id, action, diff }
  ]

  reactions [
    { guardian_id, reaction_type (heart, like, voice_note),
      content (for voice notes), created_at }
  ]

  pinned_as_milestone {
    pinned_by_guardian_id (nullable)
    pinned_by_teacher_id (nullable)
    pinned_at
  }
}
```

### Why a unified model

- A teacher narrates a moment ("Aisha helped Daniel with his shoes") — that's a text_observation ChildObject with category=Kindness.
- The same moment, photographed — that's a separate photo ChildObject linked to the same lesson_plan_activity_id and the same captured_at minute.
- A scan of Aisha's letter S practice — that's a work_scan ChildObject.
- A fever report — that's an incident_report ChildObject, but with publish_track=direct_message instead of hourly_queue.

All four live in the same table, indexed the same way, projected differently per surface (Feed, Growth, School inbox). Adding a new content type is adding a new payload variant, not a new schema.

**Out of scope:** There is no ChildObject for school tuition or fee invoice information. Hatua does not surface, communicate, or carry any school tuition data. School fees are entirely outside Hatua — see `00_Product_Strategy_Master.md` Section 7 (Deferred Items).

---

## 5. The 12 Developmental Categories

For categorisation of text_observation and photo content, supporting Growth tab synthesis.

Categories grouped into 4 developmental domains. Refined as we go based on real teacher usage.

### Social-Emotional
- Kindness
- Social engagement
- Emotional regulation

### Behavioural-Conduct
- Manners
- Participation
- Independence

### Learning-Cognitive
- Language and literacy
- Numeracy and reasoning
- Creative expression

### Physical-Practical
- Motor skills
- Hygiene and self-care
- Health and routine

A 13th implicit category, `general_observation`, is used when a moment doesn't fit any of the above. Parents never see category labels on individual cards; categorisation powers the Growth synthesis layer in the background.

---

## 6. Three Publishing Tracks

Every ChildObject is assigned to exactly one publish track at creation:

### Track 1: Hourly Queue (default)
Regular day content. Captured throughout the day, accumulated as drafts, reviewed and published on the hour. The teacher gets an hourly prompt to review and approve. Content publishes to relevant child Feeds at the next hour boundary.

### Track 2: Publish Now to Feed (celebratory only)
Specifically for breakthrough moments — first time tying shoes, first complete sentence, led the class in song. Bypasses the queue. Content goes to the child's Feed immediately. Parent receives a positive WhatsApp notification.

### Track 3: Direct Message (sensitive)
Incidents, injuries, illness, behavioural concerns, pickup requests. Never appears on the Feed. Goes through the messaging system (with director read-access for safeguarding). Can escalate to phone call via OS dialer with one tap.

The teacher's composition UI visually separates these three tracks. Track choice is part of the composition flow, not a hidden setting.

---

## 7. Audit Log

A first-class system feature, not an afterthought. Every significant action produces an audit record:

- Guardian invitations, permission changes, removals
- Content captures, edits, deletions, publications
- Billing transactions, subscription changes
- Class structure changes, teacher reassignments
- Director read-access events on parent-teacher messages

Audit records are immutable, timestamped, and attributed. They are visible to:
- Both Parent-role guardians of a family (full visibility)
- The school director (school-side actions only)
- Internal CS team (for support and dispute resolution)

The audit log serves three purposes: trust between co-parents, liability protection for us, and dispute resolution clarity.

---

## 8. Integration Layers

### Mobile money for parent subscription billing only

Hatua's mobile money integration in v1 is exclusively for processing the parent's Hatua subscription payment — not for school tuition fees.

- M-Pesa (Vodacom Tanzania)
- Tigo Pesa
- Airtel Money
- Halotel Pesa
- Aggregation via Selcom, DPO, Pesapal, or Flutterwave (specific aggregator selection pending commercial terms)

Subscription billing handles: monthly subscription charge, automated recurring billing, refunds on cancellation, subscription pause/resume.

**Explicitly out of scope for v1 (and v2) — zero school-side fee involvement at any layer:** processing school tuition fees, communicating about school tuition fees (no invoice notifications, no payment instructions, no fee acknowledgement tracking), auto-reconciliation, school-side payment intake, refunds on school tuition, payment-services-provider compliance for school fee flows, any bursar / accounts / finance role on the school side, any fee-related ChildObject type. The school's tuition workflow runs entirely outside Hatua. If full tuition payment processing ever ships, it is a year 3-4 separate service offering, not a v1/v2 architectural concern.

### WhatsApp Business API

- Sender: school-branded business account per school
- Receiver: parent guardians
- Message types: text, image (deep-link card), interactive list/button (where applicable for actions like "view today's story")
- Notification triggers: hourly publish events, urgent messages, parent subscription billing events (payment success, failed payment, expiring payment method), scheduled digests
- Conversation cost optimisation: hourly batching reduces conversation count vs. per-event notifications

### SMS fallback

- For genuinely urgent messages when WhatsApp is unreachable for >48 hours
- Critical incidents, school closures, child illness only
- Plain-text deep links

### Cloud storage

- Photos and work scans: object storage with CDN, image compression on capture
- Voice notes: object storage with separate transcription pipeline
- Encrypted at rest; signed URLs for retrieval; expiry on signed URLs

### LLM API

- Multi-model routing layer (cheaper model for grammar polish and categorisation; frontier model for ambiguous cases)
- Avoid single-vendor lock-in; design for swap
- Structured output (JSON schema enforced) for category classification
- No user data used for model training (publicly committed)

---

## 9. Compliance Architecture

### Tanzania PDPA (Personal Data Protection Act 2022, in force May 2023)

- Register as data controller before launch
- Mandatory consent flows at parent and director onboarding
- Children's data treated as special-category sensitive data
- Right-to-erasure honoured: when a guardian or family is removed, their data export is offered, then removed within the regulatory window
- Audit logs retained per regulatory requirements
- Data residency: investigate Tanzania-hosted vs. regional cloud presence; final architecture decision pending

### Future: Kenya DPA, Uganda, Rwanda

- Architecture supports per-jurisdiction data residency if required
- Compliance per-country deferred to expansion phase

---

## 10. Offline-First Behaviour

### Teacher app
- Captures (photos, voice, text, work scans) work without network — saved locally, queued for upload
- Lesson plan cached locally; can edit time bands without network
- Attendance can be marked offline
- Sync on reconnect; conflicts resolved by capture timestamp
- Local cache cleared after successful upload (sandboxed photo retention rule)

### Parent app
- Most recent stories cached for offline viewing
- Direct messages cached locally with sync on reconnect
- Billing, family management require network
- Reactions and comments queued offline, synced on reconnect

### Sync conflict resolution
- Content edits: last-write-wins per-field
- Permission changes: explicit conflict resolution UI ("two changes were made to this guardian; choose which to keep")
- Audit log: append-only; no conflict possible

---

## 11. Open Architectural Questions — RESOLVED

These questions have been resolved in Document 13 (Tech Stack and Infrastructure Build Guide):

- Cloud provider and data residency: **Supabase Cloud (AWS-backed) for launch; migration path to self-hosted Supabase on AWS Africa (Cape Town) if data residency requires it. CDN via Cloudflare for African edge delivery.**
- Real-time sync protocol: **Supabase Realtime (WebSocket-based, built on PostgreSQL replication)**
- Image processing pipeline: **On-device via expo-image-manipulator (watermarking, compression) + server-side via Sharp (thumbnails, CDN-optimised versions) + ML Kit for work scan document detection**
- Voice transcription provider: **Deepgram Nova-2 (real-time English, <300ms latency, pay-per-minute) with Whisper API as fallback**
- LLM provider routing: **Claude Haiku for grammar polish and categorisation; Claude Sonnet for Growth synthesis; multi-model by task type**
- Mobile framework: **React Native (Expo managed workflow) — cross-platform iOS + Android, TypeScript, styled via NativeWind. Mobile and web share design tokens, TypeScript types, validation schemas, and component behaviour rules — but not rendered UI components. See Document 13, Section 3a.**
- Backend stack: **Node.js/TypeScript via Supabase Edge Functions (serverless); dedicated API server only if Edge Functions prove insufficient**
- Data warehouse for Growth synthesis: **Nightly batch processing via Claude Sonnet API; no separate data warehouse in v1 — PostgreSQL handles aggregation queries directly**
