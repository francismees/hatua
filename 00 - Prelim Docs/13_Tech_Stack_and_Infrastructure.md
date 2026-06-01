# Hatua — Tech Stack and Infrastructure Build Guide

**Document:** 13 of blueprint series
**Status:** First-take recommendations, subject to team review and commercial negotiation
**Resolves:** Open architectural questions from Document 01, Section 11

---

## 1. Design Constraints That Drive Stack Decisions

The tech stack must serve every decision locked across Documents 00-12. The following constraints are non-negotiable and drive every recommendation below:

**Two native mobile apps.**
- Parent app: iOS and Android, consumer-grade UX, stories-first Feed, offline reading, mobile-money subscription payment
- Teacher capture app: Android-first (iOS secondary), sandboxed in-app camera with watermarking, voice recording and real-time transcription, offline capture with deferred sync, image processing for work scans

**Three Progressive Web Apps.**
- Teacher web dashboard, Director dashboard, Hatua internal admin surface
- All PWA-installable to home screen, offline-capable for recent views, responsive across desktop/tablet/phone

**Real-time and near-real-time requirements.**
- Hourly content publishing batches (not truly real-time, but the publish-now track is immediate)
- Pickup authorisation must propagate to the school instantly (ad-hoc same-day flow)
- Direct messages must deliver promptly
- WhatsApp notifications triggered by content events

**Offline-first for both teacher and parent apps.**
- Teachers capture photos, voice notes, text observations, and attendance without network
- Parents browse cached stories and recent content offline
- Sync on reconnect with conflict resolution

**AI pipeline.**
- Voice transcription (English, real-time during capture)
- Grammar polish (conservative, preserves teacher voice)
- Category suggestion (12 sub-categories across 4 developmental domains)
- Growth synthesis (weekly highlights, pattern detection, gap identification)

**Image processing.**
- Sandboxed camera with watermarking at capture time
- Work scan processing (auto-crop, perspective correction, colour enhancement, shadow removal)
- Image compression for bandwidth-constrained environments
- CDN delivery for parent app consumption

**Mobile money integration.**
- Parent subscription billing only (NOT school tuition processing)
- M-Pesa, Tigo Pesa, Airtel Money, Halotel via payment aggregator
- Recurring monthly billing, pause/resume, cancellation

**WhatsApp Business API.**
- School-branded sender accounts
- Template messages for notifications
- Deep-link delivery for app re-engagement
- Conversation cost optimisation via hourly batching

**Tanzania-specific infrastructure considerations.**
- Network quality varies significantly (strong in central Dar, patchy in periurban areas)
- Device profile skews mid-range Android with limited storage
- Data costs are meaningful to users — the app must be bandwidth-efficient
- Power reliability varies — the app must handle interrupted sync gracefully
- PDPA compliance requires careful data residency decisions

---

## 2. Recommended Stack Overview

| Layer | Recommendation | Rationale |
|-------|---------------|-----------|
| Mobile framework | **React Native** (Expo managed workflow) | Cross-platform iOS + Android from one codebase; large talent pool in East Africa; Expo simplifies camera, notifications, offline storage; parent and teacher mobile apps share design tokens and behaviour rules (not literal components) with the web dashboards |
| Mobile styling | **NativeWind** (Tailwind-style utility classes for React Native) | Mobile apps use native React Native primitives (`View`, `Text`, `Pressable`, `FlatList`) styled through NativeWind utility classes that consume the shared design tokens; same mental model as web Tailwind, with a shadcn-inspired component structure where useful |
| PWA framework | **Next.js** (React-based) | Server-side rendering for fast initial load; excellent PWA support via next-pwa; strong TypeScript ecosystem; one codebase serves all three web dashboards (teacher web, director, Hatua internal admin) via role-based routing, with the internal admin under a separate elevated-auth boundary |
| Web UI library | **shadcn/ui** + **Tailwind CSS** | Copy-in component primitives (Button, Dialog, Sheet, Form, Table, Toast, etc.) styled with Tailwind; consumed by all three web dashboards from a shared internal app component layer. **shadcn/ui is web-only and is not consumed inside React Native.** Mobile uses native React Native primitives with NativeWind, following a shadcn-inspired component *structure* (composable, headless, behaviour-first) — not the shadcn web components themselves |
| Shared design system | **Design tokens + TypeScript + validation logic** (no shared rendered UI) | Web and mobile share: colour tokens, spacing scale, typography scale, radius and elevation tokens, copy rules, TypeScript types, API client typing, Zod validation schemas, and component behaviour contracts. Web renders these via shadcn + Tailwind; mobile renders these via React Native + NativeWind. There is **one design system, two implementation layers** |
| Backend API | **Node.js** (Express or Fastify) with **TypeScript** | Full-stack TypeScript across mobile, web, and backend; largest talent pool globally and in East Africa; excellent async I/O for real-time features; strong library ecosystem |
| Database | **PostgreSQL** (via Supabase) | Relational model fits the family-centric schema perfectly; JSONB for flexible ChildObject payloads; Row Level Security for multi-tenant data isolation; Supabase provides auth, real-time subscriptions, storage, and edge functions in one platform |
| Real-time | **Supabase Realtime** (WebSocket-based) | Built on PostgreSQL's replication; real-time subscriptions for pickup authorisation, direct messages, content publishing; no separate real-time infrastructure to manage |
| Authentication | **Supabase Auth** with OTP via email (staff) and phone/WhatsApp (parents) | OTP flows built-in; session management; role-based access; integrates directly with Row Level Security |
| Object storage | **Supabase Storage** (backed by S3-compatible storage) + **CDN** (Cloudflare or BunnyCDN) | Photos, work scans, voice notes stored as objects; CDN for global delivery with African edge nodes; signed URLs for access control; automatic image transformation (resize, compress) |
| Mobile money | **Payment aggregator** (Selcom or DPO Group) | Tanzanian-native aggregators with M-Pesa, Tigo Pesa, Airtel Money, Halotel integration; subscription billing APIs; STK push support; reconciliation webhooks |
| WhatsApp | **WhatsApp Business API** via official BSP (360dialog, MessageBird/Vonage, or Twilio) | Template message sending; webhook-based delivery receipts; deep-link support; conversation management; Meta-approved for Tanzania |
| SMS fallback | **Africa's Talking** or **Beem Africa** | Tanzanian SMS coverage; competitive per-message pricing; API-based delivery |
| Voice transcription | **Deepgram** (Nova-2 model) | Best price-performance for real-time English transcription; <300ms latency; WebSocket streaming; handles Tanzanian English accents well; pay-per-minute pricing fits variable volume |
| LLM (grammar + categorisation) | **Anthropic Claude Haiku** (primary) with **Claude Sonnet** (fallback for ambiguous cases) | Haiku: fast, cheap, excellent for structured tasks (grammar polish, category classification); Sonnet: higher quality for edge cases; structured output via JSON mode; multi-model routing reduces cost without sacrificing quality |
| Image processing | **Sharp** (Node.js library) for server-side + on-device preprocessing | Sharp: fast, memory-efficient image manipulation (resize, compress, watermark); on-device preprocessing via React Native Image Manipulator for immediate watermarking before upload |
| Work scan processing | **OpenCV.js** or **React Native Vision Camera** with ML Kit | Edge detection, perspective correction, document scanning; ML Kit provides on-device document scanning for Android/iOS; server-side enhancement via Sharp |
| Hosting | **Supabase Cloud** (database, auth, storage, realtime, edge functions) + **Vercel** (Next.js PWAs) + **Render** or **Railway** (Node.js API if needed beyond Supabase edge functions) | Supabase handles the data layer comprehensively; Vercel handles PWA deployment with global edge network; additional API hosting only if edge functions are insufficient |
| CI/CD | **GitHub Actions** | Industry standard; integrates with Vercel and Supabase deployments; mobile builds via EAS (Expo Application Services) |
| Monitoring | **Sentry** (error tracking) + **PostHog** (product analytics) + **Grafana Cloud** (infrastructure monitoring) | Sentry: real-time error tracking across mobile and web; PostHog: open-source-friendly product analytics with event tracking, funnels, session recording; Grafana: infrastructure health |
| Email | **Resend** or **Postmark** | Transactional email for OTP delivery; high deliverability; simple API |

---

## 3. Why React Native Over Flutter or Full Native

This is the single most consequential framework decision. Three options were on the table:

**React Native (Expo) — recommended.**

Strengths for Hatua:
- One codebase produces both iOS and Android parent apps and teacher apps
- React + TypeScript skillset transfers between mobile (React Native) and web (Next.js), giving the team one language and one mental model across all surfaces — though **the rendered UI components are not shared** between web and mobile (see Section 3a, Design System and UI Architecture)
- Expo managed workflow simplifies camera access, push notifications, local storage, and OTA updates (no app store review for non-native changes)
- TypeScript throughout the entire stack — mobile, web, backend — means one language for the whole team, with shared types, validation, and business logic in monorepo packages
- Largest talent pool globally and in the East African developer community
- Expo's EAS Build handles native compilation for both platforms without maintaining native build environments locally
- The teacher app's sandboxed camera is achievable via expo-camera and expo-image-manipulator with custom native modules if needed
- NativeWind brings Tailwind-style utility classes to React Native, so designers and engineers think in one styling vocabulary across web and mobile even though the rendered output is different

Weaknesses acknowledged:
- Camera performance for the teacher app's sandboxed capture may need custom native modules (expo-camera covers most cases but watermarking at capture-time may require a thin native bridge)
- Animation performance is good but not native-grade for complex gesture interactions — acceptable for Hatua's use case (the app is content-consumption and capture, not a game)
- Bundle size is larger than Flutter — manageable with Expo's tree-shaking and Hermes engine

**Flutter — considered but not recommended.**

Flutter would produce excellent native-feel apps with strong camera control. However:
- Dart is a smaller talent pool than JavaScript/TypeScript, especially in East Africa
- No code sharing with web dashboards (Flutter Web exists but is not production-grade for complex PWAs)
- The team would need to maintain two separate UI frameworks (Flutter for mobile, React for web) instead of one
- The ecosystem for WhatsApp API, Supabase, and mobile money integrations is more mature in the Node.js/TypeScript world

**Full native (Swift + Kotlin) — rejected.**

Would give the best possible camera and performance control but doubles the mobile engineering cost. Two separate codebases, two separate teams, no code sharing with web. Not viable for a startup shipping v1 with resource constraints.

---

## 3a. Design System and UI Architecture

Hatua runs five frontend surfaces (parent mobile app, teacher mobile app, teacher web dashboard, director web dashboard, Hatua internal admin surface). All five must feel like one product. **None of them share rendered UI components directly.**

The approved direction is **one shared design system, two separate implementation layers.**

### Approved platform direction

| Surface | Framework | UI library / styling |
|---------|-----------|----------------------|
| Director dashboard | Next.js | shadcn/ui + Tailwind CSS |
| Hatua internal admin surface | Next.js | shadcn/ui + Tailwind CSS |
| Teacher web dashboard | Next.js | shadcn/ui + Tailwind CSS |
| Parent mobile app | Expo React Native | Native RN primitives + NativeWind |
| Teacher mobile app | Expo React Native | Native RN primitives + NativeWind |
| Shared UI logic | TypeScript + shared design tokens | (monorepo packages) |
| Shared styling approach | NativeWind / Tailwind-style tokens | (monorepo packages) |

### What is shared (the design system)

Everything below lives in monorepo packages and is consumed by both web and mobile:

- **Design tokens** — colour palette (semantic and raw), spacing scale, typography scale (font families, sizes, line heights, weights), radius scale, elevation/shadow scale, motion timings
- **TypeScript types** — every domain entity (ChildObject, Family, Guardian, Child, School, Class, Teacher, PickupContact, PickupEvent, audit records, invoice records) defined once
- **API client typing** — Supabase response shapes, RPC signatures, error shapes
- **Validation logic** — Zod (or equivalent) schemas for every form payload, used identically by mobile, web, and Edge Functions
- **Copy rules** — the canonical voice and microcopy library (button labels, empty states, error messages, confirmation prompts, sensitive-content disclosures, director-read-access banner text)
- **Component behaviour contracts** — how a "danger confirm" dialog must behave, how a "publish-now vs. queue" toggle must behave, how a "direct message vs. feed post" track-selector must behave. These are behaviour specifications, not rendered components
- **Iconography** — a single icon set used by both implementations (e.g. Lucide, which has both web and React Native bindings)

### What is not shared (the implementation layers)

**Web implementation layer:**
- Next.js application
- shadcn/ui component primitives (Button, Dialog, Sheet, Form, Table, Toast, Command, DropdownMenu, etc.) copied into the codebase and themed against the shared design tokens
- Tailwind CSS configured to read the shared token package
- React Server Components and route handlers where appropriate
- Browser-specific concerns (cursor states, focus rings, keyboard shortcuts, hover states, responsive breakpoints)

**Mobile implementation layer:**
- Expo React Native application
- Native React Native primitives only (`View`, `Text`, `Pressable`, `FlatList`, `ScrollView`, `Image`, `TextInput`, etc.) — **never shadcn/ui web components**
- NativeWind configured to read the same shared token package, so utility classes like `bg-surface-primary` or `text-body-lg` mean the same thing on both platforms
- shadcn-*inspired* component composition (headless, behaviour-first, composable primitives that wrap RN components) where it helps consistency — but the actual rendered output is RN, not DOM
- Mobile-specific concerns (gesture handlers, safe areas, haptics, keyboard avoidance, OS-level navigation, offline state UI)

### Why this separation

- **shadcn/ui is built on Radix UI and renders DOM elements.** It cannot run inside React Native. Attempting to share these components across platforms is a category error.
- **NativeWind gives mobile the same styling vocabulary as web Tailwind**, so a designer specifying `px-4 py-3 rounded-2xl bg-surface-primary` produces the equivalent result on both platforms even though the rendered primitive differs.
- **The shared *design system* (tokens, types, behaviour, copy) is where consistency comes from** — not from literal component reuse. Two well-disciplined implementations of one design system look like one product. One shared component library that compromises both platforms looks like neither.
- **shadcn's compositional philosophy (headless primitives, behaviour over chrome, copy-in not install) translates cleanly to React Native**, even though the components themselves don't. That structural influence is worth keeping; the rendered output is not.

### Practical implications

- When a designer introduces a new component (e.g. "TrackSelector" for queue vs. publish-now vs. direct-message), it is specified once as a behaviour contract in `packages/ui-guidelines`, implemented twice: once in the web codebase against shadcn primitives, once in the mobile codebase against RN primitives. Both implementations consume the same tokens and the same TypeScript types.
- When the brand colour palette changes, only `packages/design-tokens` is edited. Both implementations rebuild and reflect the change.
- When a ChildObject field is added, only `packages/shared-types` and `packages/shared-validation` are edited. Both implementations get the new type and the new validation rule for free.
- Engineers can move between web and mobile work without re-learning the design language, only the implementation primitives.

---

## 4. Why Supabase as the Core Platform

Supabase provides five critical capabilities in one platform:

**1. PostgreSQL database.**
The family-centric data model (Families, Guardians, Children, Schools, Classes, Teachers, ChildObjects, PickupContacts, PickupEvents) is inherently relational. PostgreSQL handles this natively. JSONB columns handle the flexible ChildObject payload without schema migration for each new content type. Full-text search for content and message search.

**2. Row Level Security (RLS).**
Multi-tenant data isolation is critical — families must never see other families' data, schools must never see other schools' data, teachers must only see their assigned classes. RLS policies enforce this at the database level, not the application level. This means even if there's a bug in the API layer, data doesn't leak.

**3. Realtime subscriptions.**
WebSocket-based real-time updates for: pickup authorisation propagation (ad-hoc authorisation → school sees it immediately), direct messages, content publish events. Built on PostgreSQL's replication stream — no separate real-time infrastructure.

**4. Storage.**
S3-compatible object storage for photos, work scans, voice notes. Signed URLs for access control (time-limited, per-user). Image transformations (resize, compress, format conversion) built in. Integrates directly with the database for access control.

**5. Auth.**
Email OTP (for staff), phone OTP (for parents), session management, token-based authentication, role-based access control. Integrates directly with RLS policies.

**6. Edge Functions.**
Serverless functions for: webhook handlers (mobile money payment confirmations, WhatsApp delivery receipts), scheduled jobs (hourly publish window triggers, trial expiry), background processing (image enhancement, AI pipeline calls).

Using Supabase as the core platform means the team manages one platform instead of stitching together five separate services (database, auth, storage, real-time, serverless). This significantly reduces operational complexity for a small team.

**Risk acknowledgement:** Supabase is a relatively young platform (founded 2020, Series C in 2024). Vendor lock-in risk exists. Mitigation: Supabase is open-source; the database is standard PostgreSQL; storage is S3-compatible; auth tokens are standard JWTs. Migration away from Supabase would require work but is not a rewrite.

---

## 5. Mobile Money Integration Architecture

### Parent subscription billing flow

```
Parent selects M-Pesa → 
  Hatua backend calls payment aggregator API →
    Aggregator sends STK push to parent's phone →
      Parent enters PIN on phone →
        Aggregator confirms payment to Hatua via webhook →
          Hatua backend updates subscription status →
            Parent sees confirmation in app →
              WhatsApp receipt sent
```

### Aggregator selection

**Recommended: Selcom (primary) or DPO Group (alternative)**

Both are established Tanzanian payment aggregators with:
- M-Pesa, Tigo Pesa, Airtel Money, Halotel integration
- STK push support for frictionless payment
- Webhook-based payment confirmation
- Subscription/recurring billing APIs
- Refund support
- Dashboard for operations team

The specific aggregator will be selected based on commercial terms (transaction fees, monthly minimums, contract flexibility) and API quality during the pre-build evaluation phase.

### Subscription billing logic

Managed in Hatua's backend (not outsourced to a subscription platform):
- Monthly billing cycle per family
- Tiered pricing by child count
- Auto-retry on failed payments (up to 3 attempts over 48 hours)
- Grace period before access pauses (24 hours)
- Pause/resume/cancel managed via the parent app
- Payment receipts generated as system notifications
- Revenue-share calculations run as scheduled backend jobs (Hatua-internal only)

### Why not Stripe, Paystack, or Flutterwave for billing

- Stripe does not support M-Pesa STK push in Tanzania
- Paystack is Nigeria-focused; Tanzania coverage is limited
- Flutterwave has Tanzanian coverage but Selcom and DPO have deeper local relationships and better M-Pesa integration
- The aggregator handles the mobile money rails; Hatua handles the subscription logic

---

## 6. WhatsApp Business API Architecture

### Setup

Each school on Hatua gets a WhatsApp Business account registered through an official Business Solution Provider (BSP). Recommended BSPs: 360dialog (best API, good pricing) or Twilio (broader global coverage, more expensive).

The school's WhatsApp number is their existing school phone number registered as a WhatsApp Business account. Parents see messages from the school's recognised number, not a generic Hatua number.

### Message types and templates

All proactive messages (Hatua → parent) must use pre-approved Meta templates. Template categories:

- **Content notification:** "Hi {{parent_name}}, {{child_name}} has new updates from {{school_name}}. Tap to see: {{deep_link}}"
- **Celebratory publish-now:** "Hi {{parent_name}}, {{child_name}} had a special moment at school! Tap to see: {{deep_link}}"
- **Direct message alert:** "Hi {{parent_name}}, {{teacher_name}} from {{school_name}} has sent you a message about {{child_name}}. Tap to read: {{deep_link}}"
- **Pickup authorisation request:** "Hi {{parent_name}}, someone at {{school_name}} is requesting to pick up {{child_name}}. Please confirm or deny in the app: {{deep_link}}"
- **Pickup confirmation:** "{{child_name}} was picked up at {{time}} by {{person_name}}, confirmed by {{teacher_name}}."
- **Subscription reminder:** "Hi {{parent_name}}, your free access to {{child_name}}'s daily updates continues for {{days_remaining}} days. Set up your subscription: {{deep_link}}"
- **Subscription payment success:** "Hi {{parent_name}}, your Hatua payment of {{amount}} for {{child_name}} was successful. Next payment {{next_date}}."
- **Subscription payment failed:** "Hi {{parent_name}}, your Hatua payment didn't go through. Tap to retry or update payment method: {{deep_link}}"
- **Subscription grace period:** "Hi {{parent_name}}, your Hatua subscription needs attention. You have {{grace_days}} days before access pauses. Get help: {{deep_link}}"

### Conversation cost optimisation

WhatsApp charges per 24-hour conversation window. Optimisation strategies:
- **Hourly batching:** Instead of one notification per content item, one notification per hour per child. Reduces conversation count by 5-10x.
- **Service conversation windows:** When a parent opens the app from a notification (user-initiated), subsequent messages within 24 hours are free.
- **Template reuse:** Same template used for content notifications reduces approval overhead.

### Webhook handling

Inbound WhatsApp events (delivery receipts, read receipts, user replies) are received via webhook to a Supabase Edge Function or dedicated API endpoint. Events are processed and logged for:
- Delivery confirmation (notification was received)
- Read receipts (parent opened the message)
- Reply routing (if parent replies to a WhatsApp notification, the reply routes to the direct messaging system)

---

## 7. AI Pipeline Architecture

### Three AI workloads

**1. Voice transcription (real-time)**
- Provider: Deepgram Nova-2 (or Whisper via API as fallback)
- Trigger: teacher records a voice note in the capture app
- Flow: audio streams via WebSocket to Deepgram → transcription returns in <300ms → displayed as editable text in the composer
- Latency requirement: <500ms end-to-end for real-time feel
- Cost: approximately $0.0043/minute (Deepgram Nova-2 pay-as-you-go)
- Volume estimate: 15-30 voice notes per teacher per day × 5-15 seconds each = approximately 5-10 minutes of transcription per teacher per day

**2. Grammar polish (near-real-time)**
- Provider: Claude Haiku via Anthropic API
- Trigger: after transcription or text composition, before teacher confirms
- Flow: raw text → Haiku API call with system prompt enforcing conservative polish → polished text returned → displayed as editable suggestion
- Latency requirement: <2 seconds
- System prompt principle: "Correct spelling and grammar. Smooth sentence flow. Do not change the meaning, tone, or voice. Do not add words or ideas the teacher did not express. Do not elevate the register."
- Cost: approximately $0.00025 per request (Haiku, ~200 input tokens + ~200 output tokens per observation)

**3. Category suggestion (near-real-time)**
- Provider: Claude Haiku via Anthropic API (same call as grammar polish — batched)
- Trigger: after text composition, alongside grammar polish
- Flow: polished text → Haiku API call with structured output (JSON) → returns one of 13 categories (12 sub-categories + general_observation) → displayed as a suggested category chip the teacher confirms
- Structured output enforcement: JSON schema with enum validation
- Cost: included in the grammar polish API call (batched as one request)

**4. Growth synthesis (batch, nightly or weekly)**
- Provider: Claude Sonnet via Anthropic API
- Trigger: nightly batch job aggregating the day's or week's categorised content per child
- Flow: all categorised ChildObjects for a child in the period → Sonnet API call with synthesis prompt → returns structured weekly highlights, pattern observations, gap areas, suggested actions
- Latency requirement: none (batch processing, results available by morning)
- Cost: approximately $0.015-0.03 per child per synthesis (Sonnet, ~2000 input tokens + ~500 output tokens)

### Multi-model routing

Grammar polish and categorisation use Haiku (fast, cheap, reliable for structured tasks). Growth synthesis uses Sonnet (deeper reasoning, pattern detection, nuanced recommendations). The routing is hardcoded by task type, not dynamic — each task knows which model it calls.

### Fallback and error handling

- If Deepgram is unavailable: fall back to Whisper API (OpenAI), which is slower but reliable
- If Haiku is unavailable: queue the grammar polish for retry; display raw text to teacher with a "polish unavailable, showing your original text" indicator
- If Sonnet is unavailable: Growth synthesis is delayed to the next batch window; parent sees "This week's highlights are being prepared"
- No AI call ever blocks the teacher's workflow — if AI is slow or down, the teacher can still capture, tag, and publish without polish or categorisation

---

## 8. Image Processing Pipeline

### On-device processing (teacher mobile app)

At the moment of photo capture:
1. Photo captured via expo-camera
2. Immediately watermarked with school branding, timestamp, teacher ID, class/activity (via expo-image-manipulator or a custom native module)
3. Compressed to a target quality (80% JPEG, max 1920px on longest edge) to reduce upload size
4. Saved to app's sandboxed storage (NOT device gallery)
5. Queued for upload

### On-device work scan processing

1. Camera opens in document-scanning mode (via ML Kit document scanner or custom OpenCV integration)
2. Edge detection identifies the document boundaries
3. Perspective correction straightens the image
4. Colour enhancement and shadow removal applied
5. Result saved as a high-quality PNG or JPEG
6. Queued for upload

### Server-side processing (post-upload)

1. Photo arrives at Supabase Storage
2. Edge Function triggered on upload:
   - Generate thumbnails (3 sizes: 150px, 400px, 800px)
   - Generate a CDN-optimised version (WebP format where supported, JPEG fallback)
   - Verify watermark integrity
   - Strip EXIF data except essential metadata (timestamp, orientation)
   - Store originals and derivatives
3. CDN URLs generated with signed access tokens
4. ChildObject record updated with image URLs

### Bandwidth optimisation

This matters in Tanzania where data costs are real:
- Thumbnails load first in feeds and stories (150px for story circles, 400px for feed cards)
- Full-resolution loads only on tap-to-view
- WebP format reduces file size by 25-35% vs JPEG with equivalent quality
- Progressive JPEG loading for slow connections
- Aggressive client-side caching (stories cached for offline viewing)
- Upload compression on teacher side reduces upload data by 60-70% vs raw capture

---

## 9. Offline-First Architecture

### Teacher app offline behaviour

**Captures work without network:**
- Photos, voice recordings, text observations, work scans all save to local SQLite database and local file storage
- Lesson plan cached locally and editable offline
- Attendance markable offline
- Each capture gets a local UUID; server assigns the canonical UUID on sync

**Sync on reconnect:**
- Background sync process detects network availability
- Uploads queued items in chronological order
- Handles interruptions (upload resumes from last successful item, not from scratch)
- Sync status visible to teacher (icon in top bar: synced / pending / offline)

**Conflict resolution:**
- Content edits: last-write-wins per field (timestamp-based)
- Lesson plan changes: last-write-wins per activity row
- Attendance: last-write-wins per child per day
- Permission changes: flagged for manual resolution (rare in practice)

### Parent app offline behaviour

**Read access:**
- Most recent 7 days of stories cached locally
- Direct messages cached locally
- Child profile and circle information cached
- Growth tab summary cached (latest synthesis)

**Write access offline:**
- Reactions (hearts, etc.) queued locally, synced on reconnect
- Message replies queued locally, synced on reconnect

**What requires network:**
- Subscription management and payment
- Guardian permission changes
- Pickup authorisation (safety-critical — must be online to propagate to school)
- Initial onboarding and child linking

### Local storage technology

**SQLite** (via expo-sqlite or WatermelonDB) for structured data on mobile. WatermelonDB is preferred because it provides:
- Lazy loading (only loads records that are needed)
- Observable queries (UI updates automatically when data changes)
- Sync primitives (built-in sync adapter pattern for server sync)
- Excellent performance on mid-range Android devices

---

## 10. Data Residency and Hosting

### The decision

Tanzania's PDPA requires careful handling of children's data. The options:

**Option A: AWS Africa (Cape Town) region.**
- Closest AWS region to Tanzania (latency: ~50-80ms from Dar)
- Full AWS service availability
- South Africa has its own data protection regime (POPIA) but Tanzanian PDPA does not mandate in-country hosting

**Option B: Supabase Cloud (AWS us-east-1 or eu-west-1 as backend).**
- Supabase's managed platform currently runs on AWS in US and EU regions
- Higher latency from Tanzania (~150-300ms)
- Simplest operational model (fully managed)

**Option C: Self-hosted Supabase on AWS Africa (Cape Town).**
- Supabase is open-source and can be self-hosted
- Deployed on AWS Africa for low latency
- More operational overhead (we manage the infrastructure)

**Recommendation: Option B (Supabase Cloud) for launch, with a migration path to Option C if latency or data residency requirements demand it.**

Rationale:
- V1 priority is speed to market, not infrastructure optimisation
- Supabase Cloud is the fastest path to a working product
- Latency of 150-300ms is acceptable for all Hatua use cases (none are sub-100ms critical — even pickup authorisation can tolerate 300ms)
- If PDPA enforcement develops to require Tanzanian or East African data residency, we migrate to self-hosted Supabase on AWS Cape Town or a future AWS Nairobi region
- CDN (Cloudflare) provides edge caching in Africa regardless of origin server location, so photo/content delivery is fast

### CDN

**Cloudflare** (free tier covers most needs; Pro tier for image optimisation):
- African edge nodes (Nairobi, Johannesburg, Lagos, Cairo, and growing)
- Image optimisation (automatic WebP conversion, resizing, compression)
- DDoS protection
- SSL termination
- Caching for static assets and API responses where appropriate

---

## 11. Security Architecture

### Authentication flows

**Parents (mobile app):**
- Phone number verification via OTP (SMS or WhatsApp)
- Session token stored in secure device storage (expo-secure-store)
- Biometric re-authentication for sensitive operations (payment, permission changes)
- Session duration: persistent until explicit logout or revocation

**Staff (PWA dashboards):**
- Email OTP at each sign-in
- Session duration: 7-14 days (configurable per role)
- Fresh OTP required for sensitive operations (staff revocation, invoice modification)
- Fallback: WhatsApp OTP if email delivery fails

**Teacher (mobile capture app):**
- Initial sign-in via email OTP
- Session persists through school day with biometric re-auth between sessions
- Forced logout on device loss or staff departure (centrally controlled)

### Data encryption

- **In transit:** TLS 1.3 for all API calls, WebSocket connections, and CDN delivery
- **At rest:** AES-256 encryption for database (Supabase default), object storage (S3 default)
- **Photo encryption:** photos encrypted in the app's local sandbox before upload; decrypted only in the app or via signed URL
- **Sensitive fields:** additional application-level encryption for phone numbers, email addresses, medical notes (using libsodium or similar)

### Row Level Security (RLS)

PostgreSQL RLS policies enforce data isolation at the database level:
- Parents can only read ChildObjects for children in their family
- Teachers can only read/write ChildObjects for children in their assigned classes
- Directors can read all data for their school
- Hatua internal admin staff can read parent subscription and billing data across all families (Hatua-side operational role); cannot read child content, captures, or parent-teacher messages without an explicit support-impersonation flow with full audit logging
- No cross-school data access is possible, even with a compromised API token

### API security

- Rate limiting on all endpoints (especially auth, payment, and pickup)
- Input validation and sanitisation on all user-provided data
- CORS policies restricting origins to Hatua domains
- Content Security Policy headers on all web responses
- No sensitive data in URL parameters
- Audit logging on all write operations

### Device security (teacher app)

- Photos in sandboxed storage, inaccessible to other apps
- Remote session revocation on device loss
- Local data wipe on revocation
- Screenshot prevention flags on sensitive screens (incidents, pickup console)
- No clipboard access for sensitive data

---

## 12. Monitoring and Observability

### Error tracking — Sentry

- Integrated into both mobile apps and all PWA dashboards
- Real-time error alerting
- Source map support for debugging minified code
- Release tracking (errors attributed to specific versions)
- User context (which school, which role, which device — no PII in Sentry)

### Product analytics — PostHog

- Self-hosted option available if data residency requires it
- Event tracking for all user actions (captures, views, reactions, messages, payments)
- Funnel analysis (onboarding completion, trial-to-paid conversion, first-capture time)
- Session recording for UX debugging (with PII masking)
- Feature flags for gradual rollout
- A/B testing for onboarding copy and payment flows

### Infrastructure monitoring — Grafana Cloud

- Supabase database metrics (query performance, connection count, storage usage)
- API latency and error rates
- CDN performance (cache hit rates, edge node latency from Tanzania)
- Mobile money webhook reliability
- WhatsApp API delivery rates
- AI pipeline latency and error rates

### Alerting

- PagerDuty or Grafana OnCall for critical alerts:
  - Database down or degraded
  - Payment processing failures above threshold
  - WhatsApp API errors above threshold
  - Pickup authorisation system unavailable
  - Authentication system errors
- Slack integration for non-critical alerts (high error rates, slow queries, storage thresholds)

---

## 13. Development Workflow

### Repository structure

Monorepo (recommended) using Turborepo or Nx. The structure reflects the **one design system, two implementation layers** principle established in Section 3a — apps are split by platform, packages hold only the shared foundation (tokens, types, validation, behaviour rules), never rendered UI.

```
hatua/
├── apps/
│   ├── dashboard-web/        # Next.js + shadcn/ui + Tailwind — single web app serving
│   │                         #   teacher web, director, and Hatua internal admin surfaces
│   │                         #   via role-based routes (e.g. /teacher, /director,
│   │                         #   /internal). The /internal route is the Hatua internal
│   │                         #   admin surface, gated by an elevated auth boundary
│   │                         #   (Hatua email + mandatory MFA, NOT school email).
│   │                         #   School staff cannot reach /internal under any role.
│   ├── parent-mobile/        # Expo React Native + NativeWind — parent mobile app (iOS + Android)
│   └── teacher-mobile/       # Expo React Native + NativeWind — teacher capture app (iOS + Android)
├── packages/
│   ├── design-tokens/        # Colour palette, spacing, typography, radius, elevation,
│   │                         #   motion timings. Consumed by Tailwind config (web) and
│   │                         #   NativeWind config (mobile).
│   ├── shared-types/         # All domain TypeScript types (ChildObject, Family, Guardian,
│   │                         #   Child, School, Class, Teacher, PickupContact, PickupEvent,
│   │                         #   audit records, invoice records, API request/response shapes).
│   ├── shared-utils/         # Date/time, currency formatting, content-type handling,
│   │                         #   Supabase client wrappers, AI pipeline client (transcription,
│   │                         #   polish, categorisation), feature flags.
│   ├── shared-validation/    # Zod schemas for every form payload and Edge Function input.
│   │                         #   Used identically by mobile, web, and backend.
│   └── ui-guidelines/        # Behaviour contracts (not rendered components): how a
│                             #   danger-confirm dialog must behave, how the publish-now /
│                             #   queue / direct-message track selector must behave, copy
│                             #   rules, microcopy library, iconography references, accessibility
│                             #   rules. Implemented twice — once in dashboard-web against
│                             #   shadcn primitives, once in the mobile apps against RN primitives.
└── supabase/
    ├── migrations/           # Database migrations
    ├── functions/            # Edge Functions (webhooks, scheduled jobs, background processing)
    ├── seed/                 # Seed data for development
    └── tests/                # Database and RLS tests
```

**Notes on the structure:**

- **Three web surfaces, one Next.js app.** Teacher web, director, and the Hatua internal admin surface share the same Next.js codebase under `apps/dashboard-web` and are differentiated by role-based routing and role-based access. They share the same shadcn/ui primitives, the same Tailwind config, the same layout shell, and the same design system. School staff (teachers and directors) authenticate against school email and reach `/teacher` or `/director`. Hatua internal staff authenticate against Hatua email with mandatory MFA and reach `/internal` — an elevated-auth boundary that no school-side user can cross. The Hatua internal admin surface is Hatua-side only; **there is no school-side finance, bursar, or fee surface in v1 or v2**, and Hatua has zero involvement with school tuition (see `00_Product_Strategy_Master.md` Section 7 and `09_Hatua_Internal_Admin_Surface.md`).
- **No `packages/ui` with rendered components.** There is deliberately no shared *rendered* UI package. shadcn/ui components live inside `apps/dashboard-web`. React Native components live inside each mobile app (or in mobile-only internal modules). The shared layer is tokens, types, validation, and behaviour rules — not JSX.
- **Supabase folder is a sibling of `apps/` and `packages/`.** Database, RLS, Edge Functions, and seed data are not a package and not an app — they are infrastructure-as-code, version-controlled alongside the rest of the monorepo.

### Why monorepo

- Shared TypeScript types ensure mobile, web, and backend never disagree on data shapes
- Shared design tokens ensure web (via Tailwind) and mobile (via NativeWind) render the same brand language even though they use different primitives
- Shared validation schemas mean form rules are defined once and enforced identically on mobile, web, and Edge Function input
- Shared utility functions (date formatting, currency formatting, content type handling, AI client wrappers)
- Single CI/CD pipeline
- Atomic changes across multiple apps (a data model change that affects mobile and web ships together)
- One language (TypeScript) and one mental model across every surface

### CI/CD pipeline

```
Push to main →
  TypeScript compilation check (all packages) →
    Unit tests →
      Integration tests (Supabase local) →
        Lint and format check →
          Build all apps →
            Deploy:
              - Supabase migrations → Supabase Cloud
              - Edge Functions → Supabase Cloud
              - PWA dashboards → Vercel
              - Mobile apps → EAS Build (Expo) → TestFlight / Play Store internal track
```

### Branching strategy

- `main` — production-ready, auto-deploys
- `staging` — pre-production testing, auto-deploys to staging environment
- Feature branches from `staging`
- Pull requests require: passing CI, code review, and (for data model changes) migration review

### Environment management

- **Development:** local Supabase (supabase start), local Next.js dev servers, Expo Go on device
- **Staging:** Supabase staging project, Vercel preview deployments, EAS development builds
- **Production:** Supabase production project, Vercel production, EAS production builds published to App Store and Play Store

---

## 14. Estimated Infrastructure Costs (Monthly, at Launch Scale)

Launch scale assumption: 20-50 schools, 500-2000 families, 50-100 teachers.

| Service | Estimated monthly cost | Notes |
|---------|----------------------|-------|
| Supabase Pro | $25-75 | Database, auth, storage, realtime, edge functions |
| Vercel Pro | $20-40 | Three PWA deployments |
| Cloudflare Pro | $20-25 | CDN, image optimisation, DDoS protection |
| Deepgram | $50-150 | Voice transcription (~500-2000 minutes/month) |
| Anthropic API (Haiku + Sonnet) | $30-100 | Grammar polish, categorisation, Growth synthesis |
| Payment aggregator (Selcom/DPO) | Per-transaction | ~2-3% per subscription payment |
| WhatsApp BSP | $100-300 | Template messages, conversation fees |
| SMS fallback | $10-30 | Emergency-only SMS |
| Email (Resend/Postmark) | $0-20 | OTP emails, low volume |
| Sentry | $0-26 | Error tracking (free tier may suffice at launch) |
| PostHog | $0-50 | Product analytics (free tier generous) |
| Grafana Cloud | $0-30 | Infrastructure monitoring (free tier available) |
| **Total estimated** | **$275-850/month** | Scales with usage; major cost drivers are WhatsApp and AI |

These are pre-revenue infrastructure costs. At 500 families paying TZS 18,000/month (~$7), monthly subscription revenue is approximately $3,500. At 2000 families, approximately $14,000. Infrastructure costs are well within margin.

### Cost scaling notes

- **Supabase** scales with database size and function invocations; the Pro plan handles launch comfortably
- **Deepgram** scales linearly with voice transcription volume; controllable by teacher behaviour
- **Anthropic API** scales with content volume; Haiku is extremely cost-efficient for structured tasks
- **WhatsApp** scales with conversation count; hourly batching is the primary cost control
- **Storage** (photos) is the long-term cost escalator — approximately 200-500MB per child per term at expected capture volumes; CDN costs scale with read volume

---

## 15. Pre-Build Technical Decisions Still Required

These require team discussion and possibly prototyping before committing:

- **Payment aggregator selection:** Selcom vs DPO — requires commercial conversations and API evaluation
- **WhatsApp BSP selection:** 360dialog vs Twilio vs MessageBird — pricing, API quality, support
- **Deepgram vs Whisper:** prototype both with Tanzanian English accent samples; compare latency, accuracy, cost
- **Supabase Edge Functions vs dedicated API server:** determine whether Edge Functions handle all API logic or whether a separate Node.js API is needed for complex operations (likely Edge Functions suffice for v1)
- **WatermelonDB vs expo-sqlite:** prototype offline sync with both; WatermelonDB is preferred but requires more setup
- **Work scan quality:** prototype the document scanning pipeline (ML Kit vs OpenCV) with real children's work samples from partner nurseries
- **Camera watermarking performance:** prototype the on-device watermarking pipeline to ensure it doesn't introduce lag on mid-range Android devices
- **CDN edge performance from Dar es Salaam:** measure actual latency to Cloudflare edge nodes from target user locations
- **Supabase Realtime performance under load:** test WebSocket connection reliability and message latency with simulated pickup authorisation scenarios

---

## 16. Technology Risk Register

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Supabase platform outage | Low | High (database and auth unavailable) | Offline-first architecture means teachers and parents can still read cached content; payment processing paused but resumable; daily database backups for disaster recovery |
| M-Pesa API instability | Medium | High (subscription payments fail) | Auto-retry logic (3 attempts over 48 hours); 24-hour grace period before access pauses; alternative payment methods offered |
| WhatsApp Business API rate limiting | Medium | Medium (notifications delayed) | Hourly batching reduces API call volume; fallback to in-app push notifications; SMS for critical messages |
| Deepgram service disruption | Low | Medium (voice transcription unavailable) | Teachers can type instead of voice-recording; queue voice notes for transcription when service recovers; Whisper API as hot-standby fallback |
| Anthropic API outage | Low | Low (grammar polish and categorisation paused) | Teacher sees raw text with "polish unavailable" indicator; categorisation skipped and backfilled later; Growth synthesis delayed to next batch |
| React Native performance on low-end Android | Medium | Medium (teacher app feels slow) | Hermes engine for faster JS execution; aggressive image compression; lazy loading; performance profiling on target devices during development |
| Data residency regulatory change | Low | High (forced infrastructure migration) | Architecture is portable (standard PostgreSQL, S3-compatible storage); migration to self-hosted Supabase on AWS Cape Town is a planned fallback |
| CDN edge node unavailability in East Africa | Low | Medium (slow content delivery) | Multiple CDN providers evaluated; Cloudflare has the best African coverage; fallback to direct origin delivery |

---

## 17. Scaling Considerations (Post-Launch)

V1 infrastructure is designed for 20-50 schools and up to 2000 families. When scaling beyond this:

**Database:**
- Supabase Pro handles significant scale (100k+ rows easily)
- Connection pooling via Supabase's built-in PgBouncer
- Read replicas when query load demands it (Supabase supports this)
- Partitioning ChildObjects table by school_id if table size exceeds performance thresholds

**Storage:**
- Object storage scales horizontally (S3-compatible, no practical limit)
- CDN caching reduces origin load
- Consider lifecycle policies (compress older photos further, archive content beyond 2 years)

**Real-time:**
- Supabase Realtime handles thousands of concurrent WebSocket connections
- If scaling beyond this, consider dedicated real-time infrastructure (e.g., Ably, Pusher) or self-hosted Supabase with dedicated Realtime nodes

**AI pipeline:**
- Voice transcription scales linearly with cost
- LLM costs scale linearly; consider fine-tuned smaller models for grammar polish if Haiku costs become significant at scale
- Growth synthesis can be parallelised across multiple batch workers

**Multi-region:**
- When expanding to Kenya, Uganda, Rwanda, consider regional Supabase instances with cross-region replication
- CDN already serves these regions
- WhatsApp BSP and payment aggregator may need per-country configuration

---

## 18. Document Status

This is a first-take technology recommendation. It assumes a small team (3-5 engineers) shipping v1 within 4-6 months. The stack prioritises:

1. **Speed to market** over architectural perfection
2. **Operational simplicity** (managed services) over cost optimisation
3. **TypeScript throughout** for team velocity and code sharing
4. **Supabase as platform** to avoid stitching together multiple services
5. **Offline-first** as a non-negotiable for the Tanzanian context
6. **AI as a utility** (API calls, not self-hosted models) for cost efficiency and quality

Every recommendation is replaceable. The architecture is designed with clean interfaces between layers so that any individual technology can be swapped without rewriting the adjacent layers. React Native can be replaced with Flutter. Supabase can be replaced with a custom PostgreSQL stack. Deepgram can be replaced with Whisper. The interfaces remain stable.
