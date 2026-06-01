# Hatua V1 Scope Contract

This file converts the preliminary blueprint into an implementation boundary for the first build.

## Product Intent

Hatua is a parent-paid, school-enabled visibility platform for Tanzanian private nurseries. The core loop is:

1. A director sets up the school, classes, staff, children, and parent invitations.
2. Teachers capture school-day moments faster than WhatsApp and publish through controlled tracks.
3. Parents consume a private, emotionally safe Feed and receive WhatsApp deep links.
4. Parent subscriptions fund the platform through mobile-money-native billing.
5. Directors monitor content quality, safeguarding, pickup, and school communication health.
6. Hatua internal staff support parent subscription billing only.

## V1 Must Ship

- Director onboarding and school setup checklist.
- Teacher mobile capture loop: lesson plan context, attendance, photo/text/voice/work capture, queue review, publishing tracks.
- Parent onboarding with deferred invitation context, 15-day free access, Feed, School tab, messages, Family/Circle basics, and Hatua subscription billing.
- Three publishing tracks: hourly queue, publish-now-to-feed for celebratory content, and direct message for sensitive content.
- Director dashboard for content health, classes, teachers, families, safeguarding read-access, communications, and audit.
- Hatua internal admin at `/internal` for Hatua subscription support only.
- Guardian permission matrix and audit trail.
- Pickup contacts, ad-hoc pickup, pickup console, and pickup audit once the core capture/feed loop is stable.
- WhatsApp notification abstraction with SMS fallback for critical messages.
- Supabase-backed data model with strict Row Level Security.
- Offline-tolerant teacher capture and parent read cache.

## Explicitly Out Of Scope For V1 And V2

- School tuition processing.
- School tuition communication.
- School fee invoice notifications.
- Bursar, finance, or accounts role on the school side.
- Fee invoice `ChildObject` records.
- Parent app school-fee surfaces.
- Public school ranking or public leaderboard.
- Face recognition.
- Video cards.
- Certification-fee billing.
- Public-school deployments.
- Multi-country expansion.

## Stale Blueprint Note

`00 - Prelim Docs/11_Skip_and_Return_Protocol.md` still references optional fee invoice notification setup. That conflicts with the later scope lock in:

- `00 - Prelim Docs/00_Product_Strategy_Master.md`
- `00 - Prelim Docs/01_Data_Model_and_Architecture.md`
- `00 - Prelim Docs/02_Parent_Experience.md`
- `00 - Prelim Docs/09_Hatua_Internal_Admin_Surface.md`
- `00 - Prelim Design/Hatua_DESIGN.md`

Implementation follows the later lock: Hatua has zero school-tuition involvement at any product, data, or communication layer.

## First Pilot MVP

The first real school pilot should validate only the highest-risk assumptions:

- Teachers capture and publish consistently.
- Parents open and value the Feed.
- Directors act on content-health gaps.
- Parents convert after the 15-day full-access experience.
- Billing support can resolve failed mobile-money cases without exposing child content.

