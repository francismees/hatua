# Hatua — Master Build Status

_Snapshot of the current **local** build. Generated for full scrutiny. Screenshots are
full-resolution captures of the live local servers (dashboard on `:3000`, parent app on
`:8081`, teacher app on `:8082`)._

> **How to read this doc:** open in VS Code (⇧⌘V for preview) or on GitHub so the images
> render. Status flags below every feature: **✅ Working** (interactive on demo data) ·
> **🟡 Mocked** (renders real-looking demo data, no backend) · **🔴 Not built yet**.

---

## 1. What Hatua is

A real-time **parent–school visibility platform for Tanzanian nurseries**. Teachers
capture classroom moments on a phone; parents see their child's day (photos, growth,
messages) in a mobile app; directors oversee the school from a web dashboard; Hatua staff
run billing/support from an internal admin surface. Revenue is **parent-paid monthly
subscriptions** via mobile money (M-Pesa, Tigo Pesa…), schools onboard free.

**Five surfaces, one coherent world.** Everything below is built around one demo school —
**Jemadel Cuddles** (our lead pilot prospect) — so a demo is internally consistent: what
the teacher publishes is exactly what the parent sees and what the director counts.

---

## 2. Overall maturity — the honest one-liner

**All five product surfaces are fully built as high-fidelity, interactive experiences on a
single shared mock-data layer. The backend (database, security, auth, payments,
messaging) is designed and partially built but not yet connected to what you see.**

| Layer | State |
|---|---|
| Product design & specs (14 blueprint docs) | ✅ Done |
| Database schema + row-level security (28 tables, 50+ policies, tested) | ✅ Done (not connected to demo) |
| Web dashboards — Director / Teacher / Internal (23 pages) | 🟡 Built on demo data |
| Parent mobile app (~20 screens) | 🟡 Built on demo data |
| Teacher mobile app (~6 screens) | 🟡 Built on demo data |
| Shared design system + AI-generated imagery | ✅ Done |
| Auth (phone OTP) | 🔴 UI only, no backend |
| Live Supabase queries powering the demo | 🔴 Gated off (`HATUA_DEMO_MODE=live`) |
| Offline sync / camera (mobile) | 🔴 Not built |
| WhatsApp / SMS / mobile-money integration | 🔴 Not built |

**Deployment note:** `demo.hatua.co.tz` is live on Vercel, but the deployed site is from an
earlier session. **This session's work — AI imagery, density refinement, turquoise
buttons, child switcher, demo-mode gate — is local only** and ships with one run of
`scripts/deploy-demo.sh`.

---

## 3. Architecture & data logic

**Monorepo** (npm workspaces): three apps + five shared packages.

```
apps/          dashboard-web (Next.js 16) · parent-mobile (Expo) · teacher-mobile (Expo)
packages/      demo-data · mobile-ui · shared-types · shared-utils · shared-validation ·
               design-tokens · ui-guidelines
supabase/      28-table schema, RLS policies, pilot seed, boundary tests
```

**The single source of truth: `@hatua/demo-data`.** One package defines the whole demo
world and every surface reads from it through **typed selector functions**
(`getParentApp()`, `getTeacherMobile()`, `getDirectorOverview()`, …). This is the key
architectural decision:

- **Coherence** — the teacher's published tower story _is_ the parent's hero feed card _is_
  the director's "content posted" count. No contradictions in a demo.
- **Future-proofing** — those selector signatures are the contract the real Supabase query
  layer will implement. Swapping mock → live is a resolver change, **not** a screen
  rewrite. On the web dashboard this is already wired: a `HATUA_DEMO_MODE=live` flag flips
  the director data layer from demo-data to live Supabase queries.

**Two-school world:** **Jemadel Cuddles** (hero — Sunflowers & Sunbeams classes, 6
children, director Neema Joseph, lead teacher Ms. Sarah Komba) and **Bumblebees Nursery**
(second school, proves multi-tenancy on the internal admin surface).

**Media:** AI-generated (Higgsfield / Nano Banana 2 Lite), all subjects Tanzanian, stored
under `packages/demo-data/assets/` with **backend-style naming that mirrors the future
Supabase Storage layout** (`avatars/{entity-id}.png`, `child-objects/{object-id}/slide-NN.png`).

---

## 4. Web dashboards (`dashboard-web`, Next.js)

One codebase, three role-based portals behind a shared rounded "workspace" shell (soft
canvas, integrated sidebar, inset content panel). Recently refined to a **~25% denser**
scale for a calmer, more premium feel.

### 4.0 Landing / entry

Five entry points — the three web dashboards plus links into the two mobile web apps.
Demo-only, no auth gate.

![Landing](status/web/landing.png)

---

### 4.1 Director dashboard — _the school command centre_

**Who:** the nursery director (Neema Joseph). **Logic:** surface launch-readiness and the
few actions that unblock going live; then day-to-day oversight of classes, staff,
families, safeguarding, comms, reports.

#### Overview — launch readiness
Hero panel frames the single blocker (parent activation); 4 KPI cards; a **setup
checklist** (4/6 complete, progress bar) beside an **attention panel** (pending invites,
trials ending, queued items, safeguarding-clear). Every row deep-links to the relevant
page. **🟡 Mocked** (data from demo-data; links route correctly).

![Director overview](status/web/director-overview.png)

#### Classes
Per-class cards — Sunflowers & Sunbeams — with age range, lead/assistant staff, enrolment,
content-today, queued items, attendance, parent-activation. **🟡 Mocked.**

![Director classes](status/web/director-classes.png)

#### Teachers
Staff table (name, role, class, activation, content-today, last-active) with the
**turquoise "Invite teacher"** CTA. Framed as a launch blocker ("parents only see value
once content flows"). **🟡 Mocked.**

![Director teachers](status/web/director-teachers.png)

#### Invite teacher (form)
Name/email/role/class assignment; enforces class-assignment-before-invite rule in copy.
**🟡 Form renders; submit is a stubbed server action, no email sent.**

![Invite teacher](status/web/director-teachers-invite.png)

#### Children & Families
Roster with class, guardians, subscription status, invite status (incl. the pending
`BARA26` code), content-today. **🟡 Mocked.**

![Director families](status/web/director-families.png)

#### Add child (form)
Child + class + guardian details. **🟡 Form only, stubbed submit.**

![Add child](status/web/director-families-add.png)

#### Safeguarding
Incident/pickup-verification queue with owner, status, and metric row (open sensitive
threads, pending acknowledgements, pickup alerts). Reinforces the "sensitive content never
in Feed" rule. **🟡 Mocked.**

![Safeguarding](status/web/director-safeguarding.png)

#### Communications
Scheduled/queued announcements (audience, channel — WhatsApp + app inbox, send time) and
delivery metrics. **🟡 Mocked; no real send.**

![Communications](status/web/director-communications.png)

#### Reports
Content coverage per class + trial→paid conversion breakdown. **🟡 Mocked.**

![Reports](status/web/director-reports.png)

#### Settings
School profile, certification (optional, non-gating), content policy, launch controls.
**🟡 Mocked / read-only.**

![Settings](status/web/director-settings.png)

---

### 4.2 Teacher web dashboard — _seated planning surface_

**Who:** Ms. Sarah at a desktop. **Logic:** the planning/review counterpart to the capture
phone — today's attendance & activity, lesson plans, class roster, parent inbox, content
review, teaching reports. Coherent with the teacher mobile app (same class, same queue).

#### Today
Attendance + current activity + capture prompts + queue status. **🟡 Mocked.**

![Teacher today](status/web/teacher-today.png)

#### Lesson plans
![Teacher lesson plans](status/web/teacher-lesson-plans.png)

#### Class roster
![Teacher class](status/web/teacher-class.png)

#### Inbox
Parent–teacher threads (director-visible for safeguarding). **🟡 Mocked.**

![Teacher inbox](status/web/teacher-inbox.png)

#### Content
Capture/review surface with publish tracks. **🟡 Mocked.**

![Teacher content](status/web/teacher-content.png)

#### Reports
![Teacher reports](status/web/teacher-reports.png)

---

### 4.3 Internal admin — _Hatua staff, billing & support only_

**Who:** Hatua's own team. **Logic:** deliberately narrow — parent-subscription billing and
support, **never** school tuition. Shows **both** schools (multi-tenant). Marked with a red
"Internal" badge.

#### Overview
Both-school roster + metrics (active subscriptions, failed payments, open tickets,
impersonation sessions). **🟡 Mocked.**

![Internal overview](status/web/internal-overview.png)

#### Billing & Payments
Subscriptions across Jemadel + Bumblebees (family, guardian, school, status, amount TZS,
next billing, support state) and payment attempts by provider. **🟡 Mocked.**

![Internal billing](status/web/internal-billing.png)

#### Families
![Internal families](status/web/internal-families.png)

#### Support queue
Tickets (trial conversion, payment-method setup, receipts) with status. **🟡 Mocked.**

![Internal support](status/web/internal-support.png)

#### Audit log
Actor/action/target/time trail across both schools. **🟡 Mocked.**

![Internal audit](status/web/internal-audit.png)

#### Settings
Internal access, impersonation (ticket-bound), billing boundary. **🟡 Read-only.**

![Internal settings](status/web/internal-settings.png)

---

## 5. Parent mobile app (`parent-mobile`, Expo)

**Who:** Sarah Mwangi, following Leo (Sunflowers) and Maya (Sunbeams). **Logic:** a calm,
private window into the child's day — Feed, Growth, Inbox, School — with a warm Arctic-
gradient identity. Four bottom tabs; **Instagram-style child switching** between siblings.

### 5.1 Onboarding (8 linear steps)

Phone-first sign-up. **🟡 Fully interactive UI; no real OTP/auth backend.**

| | | |
|---|---|---|
| **Welcome** — butterfly mark, value props | **Login** — +255 phone | **OTP** — 6-digit |
| ![](status/parent/01-welcome.png) | ![](status/parent/02-login.png) | ![](status/parent/03-otp.png) |
| **Confirm children** — multi-select, both pre-checked | **Notifications** — WhatsApp/push | **Trial** — 30 days |
| ![](status/parent/04-confirm-child.png) | ![](status/parent/05-notifications.png) | ![](status/parent/06-trial.png) |
| **Mobile money** — M-Pesa/Tigo/Airtel/Halotel | **Complete** — what's next | |
| ![](status/parent/07-mobile-money.png) | ![](status/parent/08-complete.png) | |

### 5.2 Feed — _today's story_

Story circles (Today / Yesterday / Mon, each tappable with its own photo set), hero story
card, "earlier this week" cards. All imagery is the real AI-generated set; the child chip
carries the child's portrait. **✅ Interactive** (story navigation, tab nav).

![Feed](status/parent/10-feed-loaded.png)

### 5.3 Story viewer

Full-screen, multi-slide (Leo's tower = 4 slides), progress bars, tap-to-advance, per-slide
captions, Love/Save/Share actions, safeguarding note. **✅ Interactive.**

![Story view](status/parent/11-story-view.png)

### 5.4 Growth

Weekly highlight (gradient card), horizontally-scrolling development areas with progress,
recent milestones → milestone detail with teacher note + photo. **✅ Navigable.**

| Growth overview | Milestone detail |
|---|---|
| ![](status/parent/12-growth-overview.png) | ![](status/parent/13-milestone-detail.png) |

### 5.5 Inbox

Mixed feed (teacher messages, pickup notice, announcement, billing, system) → message
thread with gradient parent bubbles, safeguarding banner, quick replies, composer.
**✅ Navigable; composer is UI-only.**

| Inbox | Message thread |
|---|---|
| ![](status/parent/14-inbox-home.png) | ![](status/parent/15-message-thread.png) |

### 5.6 School

Hub (school identity with entrance photo, recent messages, action grid) → Family & Privacy
(guardians with photos, permission toggles) → Pickup authorisations (photo-ID list). Also:
announcements, schedule, live pickup request (confirm/deny), guardian invite, audit log.
**✅ Navigable; toggles interactive in-memory.**

| School hub | Family & privacy | Pickup auth |
|---|---|---|
| ![](status/parent/16-school-hub.png) | ![](status/parent/17-family-privacy.png) | ![](status/parent/18-pickup-auth.png) |

### 5.7 Child switching (Instagram-style)

Bottom sheet lists both children with photos + active check, "Link another child",
"Account & settings". Switching re-renders the **entire app** around the selected child —
Maya has her own feed (Sensory Play, Mrs. Ndono), growth, and Sunbeams school context.
**✅ Fully working.**

| Switcher | Maya's feed after switch |
|---|---|
| ![](status/parent/19-child-switcher.png) | ![](status/parent/20-feed-maya.png) |

---

## 6. Teacher mobile app (`teacher-mobile`, Expo)

**Who:** Ms. Sarah in the classroom. **Logic:** fast capture + class management in the same
design language as the parent app. Four tabs: Today, Capture, Class, Inbox.

### 6.1 Today
Live metric grid (attendance, queue, published, offline), "Happening now" capture prompt,
day plan. **✅ Metrics react to live app state.**

![Today](status/teacher/01-today.png)

### 6.2 Capture (the core flow)
New observation: child multi-select, capture type (photo/text/scan/voice), title + note,
**publish track** (hourly queue / publish to Feed / direct message) with the safeguarding
boundary, "Save to queue". **✅ Fully interactive** — saving really adds to the queue.

![Capture](status/teacher/02-capture.png)

### 6.3 Class
Roster with child portraits; **tap-to-mark attendance** (Present/Late/Absent/Picked up),
pickup notes. **✅ Attendance state is live** (updates the Today metric).

![Class](status/teacher/03-class.png)

### 6.4 Inbox
Guardian threads with parent portraits → thread view (teacher side of the parent's
conversation). **✅ Navigable.**

| Inbox | Thread |
|---|---|
| ![](status/teacher/04-inbox.png) | ![](status/teacher/05-inbox-thread.png) |

### 6.5 Queue (offline-first concept)
Captured items with sync states — **draft on device → waiting to sync → in hourly queue →
published to Feed** — plus photo thumbnails and the "sensitive → direct message" reminder.
Demonstrates the offline capture model. **✅ Reflects live queue** (new captures appear).

![Queue](status/teacher/06-queue.png)

---

## 7. Backend (`supabase/`) — built, not connected

- **28 tables** across 3 migrations: schools, classes, staff, families, guardians,
  children, subscriptions, `child_objects` (the central content table with a check
  constraint keeping sensitive types out of the Feed), messaging, pickup, audit, plus
  operational tables (invitations, onboarding, attendance, payments, notifications,
  support, impersonation).
- **50+ RLS policies** with 12 security-definer helper functions — proper per-role
  row-level security for parents, staff, directors, internal admins (incl. ticket-bound
  impersonation).
- **Audit triggers** on 8 sensitive tables (before/after state).
- **Pilot seed + RLS boundary tests** validating that a parent can't see other children,
  a teacher can't see subscriptions, etc.

**Status: 🟡 exists and is well-architected, but the running demo does not query it.** The
web dashboard has the live-query path written and gated behind `HATUA_DEMO_MODE=live`;
turning it on today would surface the older Bumblebees-only pilot seed, not the richer
Jemadel demo world — so demo mode is the intended default until the seed is regenerated
from `@hatua/demo-data`.

---

## 8. What is genuinely interactive vs. mocked

**Genuinely interactive (works without a backend):** teacher capture → queue; attendance
marking → live metrics; parent child-switching → whole-app re-render; story navigation;
all tab/screen navigation across both apps and all dashboard routing; onboarding flow;
in-memory toggles.

**Mocked (renders real demo data, no persistence/backend):** every web dashboard table &
metric; form submits (invite teacher, add child); messaging composers; billing/payments;
announcements; anything requiring a server round-trip.

**Not built:** authentication, live database reads/writes for the demo, offline
persistence, device camera, WhatsApp/SMS, mobile-money charging, CI/tests.

---

## 9. Recommended focus (my advice for scrutiny)

1. **Scrutinise the flows, not the plumbing.** The value to validate now is
   experience/IA/copy across the five surfaces — that's what's real. Backend correctness is
   proven separately by the schema + RLS tests.
2. **Decide the demo-vs-live seam per surface.** The web dashboard already has the
   `HATUA_DEMO_MODE` gate; the mobile apps don't yet. Before beta, regenerate the Supabase
   seed **from `@hatua/demo-data`** so "flip to live" shows the same Jemadel world you're
   demoing — then the swap is invisible.
3. **Beta blockers, in order:** (a) phone-OTP auth, (b) point the selector layer at live
   Supabase, (c) offline capture persistence + camera on teacher-mobile, (d) WhatsApp
   invite + mobile-money charge, (e) app distribution (Expo Go / TestFlight / Play
   internal). Everything else (design, IA, content, multi-tenancy) is done.
4. **Ship this session's local work.** Imagery, density, buttons, child switcher and the
   demo-mode fix are local only — run `scripts/deploy-demo.sh` so `demo.hatua.co.tz`
   matches what's in these screenshots.
5. **Known demo imperfections (acceptable for presentation):** AI faces vary slightly
   between a child's portrait and some scenes; Maya reuses a couple of Leo's scene photos;
   dashboards intentionally keep initials, not photos.

---

_Screenshots: `docs/status/` — 23 web · 19 parent · 6 teacher. Regenerate with
`node scripts/capture-status.mjs` (requires the three local servers running)._
