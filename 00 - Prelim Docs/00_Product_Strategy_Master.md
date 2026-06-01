# Product Strategy — Master Document

**Application name:** Hatua (Swahili: "step" / "stage")
**Project:** Real-time parent-teacher visibility platform for Tanzanian private nurseries
**Status:** Pre-build blueprint, in active deliberation
**Last updated:** Active conversation, May 2026

---

## 0. Naming

The application is named **Hatua** — Swahili for "step" or "stage." The name carries developmental connotations appropriate to the product's purpose: each photo, observation, milestone, and growth metric represents a step in the child's developmental journey. The naming also signals local market intent — a Swahili name for a product built first for the East African context.

---

## 1. The Thesis

A single integrated platform for Tanzanian private nurseries (Early Childhood Development, ECD), built as one system with two surfaces:

1. A **mobile-first native parent app** (iOS and Android from day one) that is purely a consumption interface for parents
2. A **fully integrated web dashboard control center** for teachers, directors, school admins, accounts, librarians, and other school roles

Families pay a **unified monthly subscription tiered by child count**. Schools onboard at zero financial cost during the launch and traction phase. Once meaningful market traction is achieved (year 2–3), schools pay an annual certification fee to become "platform-enabled" — positioned as a quality and trust mark, analogous to Cambridge certification or IB authorisation. High-performing schools have the certification fee waived; under-performing schools pay it.

WhatsApp serves as the **notification and re-engagement layer**, not a primary surface — carrying new-content alerts, daily digests, fee reminders, and urgent communications, all with deep links into the app.

The product is offline-tolerant, **English-only at launch** with the data model and UI architected from day one to accept Swahili as a parallel language layer in a later phase. Billing is **mobile-money-native** (M-Pesa, Tigo Pesa, Airtel Money, Halotel) and **bank-enabled** (Selcom, DPO, Pesapal, Flutterwave gateway aggregation, plus direct debit where supported).

The data architecture is **family-centric**, organised around a unified ChildObject model.

---

## 2. The Competitive Moat

The moat compounds across four layers:

1. **School-incentive alignment** — deliberate teacher UX, director health dashboards, private commercial incentives to school ownership, and the certification-status pathway that converts free adoption into branded affiliation
2. **WhatsApp distribution depth** — the notification engine that no global incumbent operates at this fluency in East Africa
3. **Mobile-money rails for parent subscription billing** — frictionless mobile money payment for the parent subscription itself, removing a major adoption barrier in the African market. School tuition fee collection is explicitly out of scope for v1 and v2; Hatua does not process school tuition. This may be added as a separate service in year 2-3 once core platform adoption is established.
4. **Swahili AI translation quality** — a future-phase moat built into the language architecture from day one

None of these is achievable through clever code alone; all require local presence, time, and operational execution. This is the kind of moat AI commoditisation does not erode.

---

## 3. Target Market

**Geography:** Tanzania first (Dar es Salaam and Arusha as initial focus), with Kenya, Uganda, Rwanda on the roadmap.

**Segment:** Private nurseries serving children aged 2–5, both:
- **Premium tier**: USD 200–400/term tuition, expat and upper-middle-class families
- **Mid-market tier**: USD 80–200/term tuition, urban professional families

Both segments served from day one. Design optimises for the harder constraints (mid-market: low-end Android, intermittent connectivity) with premium experience layered on.

**Initial scale ambition:** 100–500 nurseries in year one, not 10,000. Quality of integration matters more than volume in launch phase.

---

## 4. Business Model

### Revenue model (locked in principle, numbers deferred)

**Primary revenue: parent subscription**, billed monthly, tiered by child count:
- 1 child
- 2 children
- 3 children
- 4+ children (flat ceiling)

Specific TZS pricing deferred until cost sizing is complete (storage, WhatsApp API, LLM, gateway fees, CS staffing).

**Secondary revenue: extended guardian premium**, per additional guardian beyond the 6 included in base subscription — for diaspora grandparents, aunts, uncles, godparents who want full visibility but exceed the family quota.

**Future revenue: school certification fee**, year 2–3, applied to new schools joining the platform, structured as a one-off fee renewed every 5 years with performance review. High-performing schools have the fee waived. Architecture supports certification status flags from day one; billing logic does not ship in v1.

### School-side economics

**Schools pay nothing in v1.** Their only obligation is operational — populate the platform with student data, photos, daily reports, attendance, behavioural notes, work scans.

**Private commercial incentive to school ownership** as the active content-quality incentive in years 1–2: a share of parent subscription revenue from a school's enrolled families is paid to the school's designated ownership contact, gated on hitting content-quality thresholds. This arrangement is handled entirely outside the product — configured on Hatua's internal master dashboard, never surfaced to school-facing users or parents. The school's ownership becomes economically aligned with platform success.

### Why this model

- The school-side procurement barrier is the biggest blocker in African ed-tech. Removing it accelerates adoption dramatically.
- Parents at this segment are already paying USD 600–800/term in tuition. A USD 5–15/month subscription is 1–3% of existing education spend for the most emotionally valuable category (their child's wellbeing during the school day).
- The flywheel is parent-pull: parents demand content, schools post to retain parents, teachers narrate the day to keep schools competitive.
- Schools never compete with us for parent revenue. Financial incentive arrangements between Hatua and school ownership are handled privately outside the product, never surfaced to school-facing users or parents.

---

## 5. Architecture (Top-Level)

### Surfaces

- **Parent native mobile app** (iOS + Android) — primary consumption interface
- **Teacher mobile capture app** — in-class capture surface (sandboxed camera, voice notes, text observations, work scanning)
- **Web dashboard for school staff** — teachers, directors, admins, accounts staff, librarians, role-based views
- **WhatsApp Business API integration** — notification and re-engagement layer
- **Lightweight SMS fallback** — for genuinely urgent messages when WhatsApp is unreachable

### Data model (top-level, family-centric)

**Family-side entities:** Family (billing unit), Guardian (access unit, fully configurable per parent), Child, Subscription, GuardianFamilyMembership.

**School-side entities:** School, Class, Teacher (with role: lead/assistant), TeacherClassAssignment, LessonPlan (with timed activities and per-activity teacher attribution).

**Content entity:** unified `ChildObject` carrying child_id(s), captured_by_teacher_id, lesson_plan_activity_id (for time-band attribution), class_id, content_type (text/photo/work-scan/etc.), category (developmental categorisation), payload, visibility_rules, audit_log, created_at.

Detailed data model lives in a separate document.

### Core architectural principles

- **Always-on application** for teachers — no session start/end taps; lesson plan provides structural context
- **Offline-first** for both teachers and parents — captures and reads work without network, sync on reconnect
- **Sandboxed teacher camera** — photos taken in-app, watermarked, never written to device gallery
- **Family-centric data model** — billing at family level, access at guardian level, content at child level
- **Three publishing tracks** — hourly queue (default), publish-now to feed (celebratory), direct message (sensitive/private)
- **Director read-access** on parent-teacher messages, mandatory and disclosed (safeguarding default)

---

## 6. What V1 Ships With

**Parent app:**
- Three-tab navigation: Feed, Growth, School
- Stories-first Feed (Instagram-style stories tray + chronological archive below)
- Growth synthesis tab (metrics, gap areas, suggested home actions, work portfolio, milestones)
- School tab (highlights at top, card-based navigation: Messages, Billing, Family, Settings)
- Direct teacher messaging with mandatory director read-access
- Mobile-money and bank-enabled subscription billing
- Multi-guardian support (6 included, premium add-ons beyond)

**Teacher experience:**
- Mobile capture app with sandboxed camera, voice notes, text observations, work scanning
- Templated lesson plans (default week, daily instances, drift protection)
- Always-on operation, no session taps
- Hourly publishing windows with teacher review
- Publish-now override for celebratory urgency
- Direct messaging with parents, with phone-call escalation via OS dialer
- Multi-teacher attribution per lesson-plan activity row
- AI grammar polish (conservative, preserves teacher voice)
- Invisible AI categorisation across 12 sub-categories in 4 developmental domains

**School-side:**
- Director publication-health dashboard with daily digest
- Class management, enrolment, teacher accounts
- Audit logs for guardian and content actions

**Hatua-side (internal operations):**
- Hatua internal admin surface with billing & payments tab — used by Hatua super admins (and, later, a dedicated billing department) to help parents resolve subscription issues, failed mobile-money remittances, refunds, payment-method updates, and pause/cancel exceptions. See `09_Hatua_Internal_Admin_Surface.md`.

**Cross-cutting:**
- WhatsApp Business API notifications with deep links
- SMS fallback for critical urgent messages
- PDPA-compliant data architecture (Tanzania PDPA registered as data controller)
- English-only UI, Swahili-ready data layer
- M-Pesa, Tigo Pesa, Airtel Money, Halotel, plus bank rails

---

## 7. Deferred Items

**Tuition fee payment processing and any school-side fee involvement:** Hatua has **zero involvement** with school tuition in v1 and v2 — not just at the payment-processing layer, but at the UI surface layer. Hatua does not collect, process, remit, or *communicate about* school tuition. Schools continue to handle tuition entirely through their existing channels (direct M-Pesa, bank transfer, cash, third-party platforms), outside Hatua. No bursar/finance role exists in the school-side product. No invoice surface appears in the parent app. No fee invoice ChildObject exists in the data model. This is a deliberate scope decision that significantly reduces v1 regulatory complexity (no payment-services compliance), engineering complexity (no fee data model, no school-side invoice UI), and product surface area. Full tuition payment processing — *if* it ever ships — would be a year 3-4 separate service offering with explicit school agreements; it is not architected for in v1.

**Pricing:** specific TZS numbers wait for storage, WhatsApp API, LLM, gateway, and CS cost sizing.

**Swahili language layer:** architected for, ships in a later phase (probably v2).

**School certification fee billing logic:** ships year 2–3 once parent demand for certified schools is established.

**Peer benchmarking on director dashboard:** v1.5, requires density of 20+ schools.

**Content-threshold automation:** internal contractual KPI in v1, not a parent-visible mechanism. Real distributions data informs whether automation is added in v2.

**Video card type:** v1.5, after storage cost data is sized.

**Milestone card type as standalone:** in v1, "milestone" is just any card pinned by teacher or parent. Standalone milestone composition deferred.

**Face recognition for child auto-tagging:** deferred to year 3 minimum, only after rigorous testing and PDPA precedent clarity.

**Public school deployments via Mastercard Foundation / GPE / World Bank funding:** post year 2.

**Geography expansion (Kenya, Uganda, Rwanda, Nigeria, South Africa):** roadmap, not v1.

---

## 8. Strategic Risks and Mitigations

**Risk: Schools don't post consistently because they pay nothing.**
Mitigation: private commercial incentives to school ownership (handled outside the product), director publication-health dashboard, peer benchmarking (v1.5), school showcase pages for enrolment marketing, eventual certification status as reputational layer.

**Risk: Parents subscribe, content thins, parents churn angrily and damage word-of-mouth.**
Mitigation: content-quality metrics tracked from day one, customer success function actively monitors and intervenes high-touch in v1; school-onboarding probation potentially added in v1.5; threshold conversion to KPI when data is sufficient.

**Risk: Teacher workflow is too slow and they revert to WhatsApp groups.**
Mitigation: voice-as-dominant-input, lesson plan auto-attribution (no per-capture context), bulk-by-default composition, AI grammar polish, deferred batch tagging for class moments. Every teacher action must be faster than the WhatsApp-group equivalent.

**Risk: PDPA exposure on children's biometric and photographic data.**
Mitigation: data controller registration, sandboxed in-app camera architecture (no device-gallery write-through), watermarked photos, no face recognition in v1/v2, explicit consent at parent and director onboarding, audit trail for every data action.

**Risk: WhatsApp Business API conversation costs blow unit economics.**
Mitigation: notification volume controlled per-guardian preferences, hourly batched notifications instead of per-event, telco partnerships explored for bundled pricing, parent-paid model recovers channel cost.

**Risk: Apple Intelligence / Meta AI / Gemini "good enough" baseline rises.**
Mitigation: own East African language quality (Swahili roadmap), own multi-guardian family graph specific to African family structure, own WhatsApp channel relationship, own M-Pesa and local school integrations. None of these is what global incumbents will prioritise.

---

## 9. Document Index

This master document references the following modular blueprint documents:

- `00_Product_Strategy_Master.md` — this document
- `01_Data_Model_and_Architecture.md` — data entities, system architecture, integrations
- `02_Parent_Experience.md` — parent app full design specification
- `03_Teacher_Mobile_Capture_App.md` — Hatua teacher mobile in-class capture surface
- `04_Guardian_and_Permissions_Model.md` — enabler approach, roles, permissions matrix, extended care network (open container)
- `05_School_Engagement_Mechanisms.md` — five mechanisms, certification, private commercial incentives to school ownership
- `06_Communications_Architecture.md` — three publishing tracks, message types, notification strategy
- `07_Teacher_Web_Dashboard.md` — desktop/tablet companion to the teacher mobile app, PWA-installable
- `08_Director_Web_Dashboard.md` — school director command center, PWA-installable
- `09_Hatua_Internal_Admin_Surface.md` — Hatua-side internal admin dashboard (billing & payments tab for parent subscription support; not a school-side surface)
- `10_Onboarding_Flows.md` — first-time sign-in for parents, directors, teachers
- `11_Skip_and_Return_Protocol.md` — skip behaviour, resume experience, incomplete states, re-engagement strategy
- `12_Extended_Care_Network_and_Pickup.md` — circle-building, pickup authorisation (pre-authorised, ad-hoc, non-authorised verification), emergency contacts, pickup console
- `13_Tech_Stack_and_Infrastructure.md` — full stack recommendations, architecture, hosting, security, CI/CD, cost estimates

## 10. Cross-Cutting Architectural Decisions

### Progressive Web App (PWA) for all staff dashboards
Both school-side web surfaces (teacher web, director) are built as Progressive Web Apps with home-screen installability. The Hatua-side internal admin surface is also a PWA, but accessed only by Hatua staff (see `09_Hatua_Internal_Admin_Surface.md`). PWA installability means:
- No app-store friction (no Google Play or App Store review process)
- One codebase serves Android, iOS, Windows, macOS, Chromebook
- Offline-capable caching for recent views
- Browser-level push notifications
- Updates ship without app-store delays

The parent app remains a native mobile app (iOS and Android) because the parent experience requires native camera access, deeper notifications integration, and persistent foreground presence that PWAs cannot match.

### OTP authentication via school email for all staff
Both school-side dashboards authenticate via one-time password (OTP) sent to the user's school email address. Rationale:
- Schools control which email addresses are valid staff accounts (institutional authorisation)
- No SMS infrastructure required for staff (parents use WhatsApp; staff are different)
- Email is universal and active in target market
- Provides audit trail of sign-ins

The Hatua-side internal admin surface authenticates against Hatua-internal email (not school email), with mandatory MFA and shorter session windows — see `09_Hatua_Internal_Admin_Surface.md`.

Session cadence:
- Teachers: weekly or biweekly sign-in
- Directors: weekly sign-in, with fresh OTP required for sensitive operations
- Hatua internal admin staff: daily sign-in with mandatory MFA, fresh re-auth required for sensitive operations (refunds, account impersonation, manual subscription changes) — full detail in `09_Hatua_Internal_Admin_Surface.md`

Forthcoming documents (to be added when designed):
- Onboarding flows (parent, teacher, school)
- Tech stack and infrastructure
- Compliance and legal posture
- Cost sizing and pricing model
