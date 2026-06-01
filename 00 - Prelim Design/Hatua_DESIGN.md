# Hatua DESIGN.md

## 1. Product and Brand Context

Hatua is a real-time parent-school visibility platform built first for Tanzanian private nurseries. It helps parents see their child’s daily life at school through photos, observations, milestones, school updates, direct messages, and developmental progress.

Hatua serves three core user groups: parents, teachers, and school directors. Parents use Hatua to feel connected, reassured, and informed about their child’s day. Teachers use Hatua to capture and share school moments faster than existing WhatsApp and paper workflows. Directors use Hatua to oversee content quality, parent engagement, communication, safeguarding, and school operations.

The product must feel trustworthy, warm, premium, and locally relevant. It should never feel like a generic school ERP, a childish toy app, or a cold enterprise dashboard. The design must balance emotional connection with operational clarity and child-safety seriousness.

---

## 2. Design North Star

Hatua should feel like a warm, intelligent, and deeply trustworthy school-life companion.

The parent experience should feel emotionally rewarding, calm, private, and premium. It should make parents feel close to their child’s school day without overwhelming them.

The teacher experience should feel fast, simple, and practical. It should help teachers capture, tag, and share moments in seconds, with less friction than WhatsApp.

The director and school dashboard experience should feel structured, clear, and operationally powerful. It should help school leaders quickly understand what is healthy, what needs attention, and what action to take.

Across every surface, Hatua should feel like one coherent product world: warm enough for families, fast enough for teachers, serious enough for safeguarding, and polished enough for premium private nurseries.

---

## 3. Taste Calibration

### Density: 5.5 / 10

Hatua should not feel empty or overly minimal. Parents need emotional breathing room, teachers need fast action clarity, and dashboards need enough density to be operational. Density should flex by surface.

- Parent app: 4.5 / 10
- Teacher mobile: 5.5 / 10
- Director dashboard: 7 / 10
- Hatua internal admin surface: 7 / 10

### Variance: 5 / 10

Layouts should feel polished and designed, but not chaotic. Parent screens can have more expressive composition. Teacher and dashboard surfaces should be more predictable.

- Parent app: 6 / 10
- Teacher mobile: 4 / 10
- Director dashboard: 4.5 / 10
- Hatua internal admin surface: 4 / 10

### Motion: 4 / 10

Motion should be subtle and purposeful. No flashy app animations. Use motion to support confidence: story transitions, state changes, queue approval, confirmation, loading, and pickup authorization.

### Creativity: 6 / 10

Hatua must not feel generic, but it also cannot feel experimental. The design should be ownable, premium, and locally resonant, without becoming decorative or gimmicky.

---

## 4. Visual Personality

Hatua should feel:

- Warm
- Trustworthy
- Premium
- Human
- Clear
- Locally grounded
- Softly intelligent
- Safeguarding-aware
- Operationally competent

Hatua should not feel:

- Childish
- Corporate cold
- Generic SaaS
- Overly playful
- Over-designed
- Western ed-tech template
- Like a social network
- Like a banking app
- Like a school ERP

---

## 5. Visual Atmosphere

Hatua should live in a calm, warm, premium interface world built around trust, clarity, and gentle emotional connection.

The visual atmosphere should feel soft and spacious, with light backgrounds, rounded surfaces, clean cards, generous breathing room, and carefully controlled accent moments. The interface should feel polished and cohesive across mobile and web, but never sterile or overly corporate.

The parent app should feel like a private, protected family story space: warm, emotional, simple, and reassuring. Content should feel precious without becoming decorative. The Feed and Story surfaces should use soft layering, clear hierarchy, and gentle visual cues that make the child’s day feel easy to enter.

The teacher mobile app should use the same visual language but become more action-oriented: larger touch targets, clearer buttons, stronger action zones, and less decorative softness. It should still feel calm, but its priority is speed.

The director, teacher web, and Hatua internal admin surfaces should feel more structured and operational. They should use the same rounded cards, restrained palette, clean typography, and subtle accent system, but with tighter grids, clearer data hierarchy, and more disciplined information density.

Accent color should be used sparingly and deliberately: for primary actions, important progress, special moments, selected states, and urgent but non-alarming highlights. Hatua should avoid loud color blocks, excessive gradients, and decorative UI elements that do not help the user understand or act.

The overall feeling should be: light, warm, trustworthy, refined, locally grounded, and quietly intelligent.

---

## 6. Color System

### Locked Palette: Arctic Sanctuary

This is Hatua's final, approved colour palette. It supersedes the earlier Summer Sandcastle palette and the interim Arctic Ocean Gradient working direction. All product surfaces, marketing surfaces, and design tokens must derive from Arctic Sanctuary.

Arctic Sanctuary is a four-colour system: two cool brand anchors, one warm support accent, and one neutral base. Each anchor colour has a tonal ramp (darker to lighter) available for use in hierarchy, states, and surfaces.

- `#1E3C72` — **Primary.** Deep trust navy.
- `#3B93B0` — **Secondary.** System blue / Boston Blue.
- `#F7DBBC` — **Tertiary.** Warm sanctuary accent (soft peach-cream).
- `#F8FAFC` — **Neutral.** Pale blue-tinted off-white base.

### Semantic Roles

- **Primary brand anchor:** `#1E3C72`
  Use for Hatua identity, main navigation, selected states, high-trust headers, key dashboard structure, and important system framing.

- **Secondary action and system blue:** `#3B93B0`
  Use for secondary actions, active highlights, progress indicators, story rings, informational states, links, and soft system accents.

- **Tertiary warm sanctuary accent:** `#F7DBBC`
  Use sparingly for milestones, gentle celebration, positive emphasis, growth highlights, and warm human moments. The tertiary accent should never dominate the interface and should never compete with the primary or secondary brand colours. It is the warmth note in an otherwise cool, calm palette.

  **Contrast and surface discipline:** `#F7DBBC` is intentionally a soft, low-contrast tint. It must be used as a **background, surface, card fill, or chip fill only** — never as text colour, never as icon fill on a white background, and never as a stroke or hairline border on white, where it would fall below accessible contrast and disappear visually. When `#F7DBBC` is used as a surface (a milestone card, a growth highlight chip, a celebratory empty state, a positive-moment callout), pair it with **deep navy text (`#1E3C72` or a darker tone from the primary ramp)**. Navy-on-warm is the canonical Tertiary pairing — it produces high contrast, reads as intentional warmth, and visually anchors the warm accent inside the cool brand system. Light text on Tertiary, Tertiary text on white, and Tertiary strokes on white are all incorrect uses.

- **Neutral base:** `#F8FAFC`
  Use as the primary app background and as the base for very pale surface treatments. Pure white (`#FFFFFF`) remains available for elevated cards where a crisper surface contrast is needed against the neutral background.

- **Primary background:** use `#F8FAFC` neutral and white as the dominant surface tones, with very pale blue-tinted neutrals derived from the primary and secondary tonal ramps where additional surface variation is needed.
  Backgrounds should remain light, clean, calm, and premium. Avoid heavy dark blocks outside navigation, selected states, or strong dashboard framing.

- **Surface cards:** use white or very pale blue-grey surfaces (lightest tones from the primary or secondary ramp) with subtle borders and soft shadows.
  Cards should feel calm, crisp, and trustworthy.

- **Text:** use deep navy/charcoal tones (darkest tones from the primary ramp) for primary text, with softer blue-grey for secondary text.
  Avoid low-contrast grey text.

### Usage Direction

- Use `#1E3C72` (Primary) as the main Hatua trust colour across product identity, navigation, selected tabs, important headers, and high-authority dashboard elements.
- Use `#3B93B0` (Secondary) as the lighter active system colour for progress, informational highlights, story rings, links, and secondary actions.
- Use `#F7DBBC` (Tertiary) sparingly as the warm accent — for milestone cards, gentle celebration moments, growth highlights, positive empty states, and human warmth touches. Never use Tertiary for navigation, primary actions, or system status.
- Use `#F8FAFC` (Neutral) as the canvas — app backgrounds, large surface fills, and the resting state of most screens.
- Keep most product surfaces light, airy, and calm. The palette should feel premium, trustworthy, fresh, and operationally clear.
- Parent surfaces should feel softer and warmer — lean on Neutral backgrounds, generous spacing, rounded cards, warm Tertiary accents on milestone and growth moments, and warm imagery. Do not add unrelated colours.
- Teacher mobile should use stronger contrast for fast action recognition — Primary on key action buttons, Secondary on active states, Neutral surfaces.
- Director and Hatua internal admin dashboards should use colour mainly for hierarchy, status, attention items, selected states, and progress. Tertiary should appear rarely in dashboards — mostly reserved for positive metric callouts or celebratory operational moments.
- No critical information should be communicated by colour alone.

### The Arctic Gradient (Signature Brand Element)

The Arctic Gradient is Hatua's signature visual identity element. It is the two-stop sweep from Primary `#1E3C72` to Secondary `#3B93B0` — the cool, calm, trustworthy gradient that makes a Hatua surface instantly recognisable as Hatua.

The gradient is not decorative chrome. It is a deliberate identity mark, used in a controlled set of branded moments to anchor the product's visual personality across mobile, web, app icon, and marketing. Every time a user encounters the Arctic Gradient, they should feel they are stepping into a Hatua identity moment rather than an operational surface.

#### Gradient Specification

- **Stops:** `#1E3C72` (Primary) → `#3B93B0` (Secondary)
- **Default angle:** `135deg` (top-left to bottom-right) — the canonical Hatua sweep
- **Vertical variant:** `180deg` (top to bottom) — for tall hero panels and onboarding columns
- **Horizontal variant:** `90deg` (left to right) — for wide banners and narrow accent bands
- **Token name:** `brand.gradient.arctic`
- **Soft variant:** `brand.gradient.arctic.soft` — same stops at reduced opacity (typically 8–15%) over Neutral, for subtle background washes in empty states and onboarding cards

CSS reference: `linear-gradient(135deg, #1E3C72 0%, #3B93B0 100%)`

The gradient should always travel cleanly between the two stops. Do not add intermediate stops, do not introduce a third colour, and do not use multi-hue rainbow sweeps. The Arctic Gradient is defined by its two-stop simplicity.

#### Where the Arctic Gradient Belongs

The Arctic Gradient is the identity mark. It belongs in moments that are about Hatua-the-product rather than the day-to-day operational content inside it:

- **App icon background** — the Arctic Gradient is the foundation of the Hatua app icon on iOS, Android, and PWA installs.
- **Splash and loading screens** — first impression at app launch.
- **Onboarding hero panels** — parent, teacher, and director onboarding heroes.
- **Login and authentication screens** — OTP request screen, sign-in landing.
- **Premium and presentation surfaces** — trial-start welcome, subscription paywall hero, school certification announcement, premium feature unlocks.
- **Empty states for first-time experiences** — the soft variant as a subtle wash behind the empty Feed before any content has been posted, behind the empty Class roster before any children are enrolled, behind the empty inbox.
- **Special celebratory moments** — milestone unlocks, term-end celebrations, certification badges, growth highlights at the year boundary.
- **Marketing surfaces** — landing pages, brand collateral, App Store / Play Store screenshots, social media headers.
- **Brand identity lockups** — wherever the Hatua logo appears against a branded background rather than a neutral surface.

#### Where the Arctic Gradient Does Not Belong

The gradient is a signature, not a wallpaper. It must never appear in the following surfaces, where it would compete with content, damage legibility, or read as generic SaaS chrome:

- Dense dashboard backgrounds (director, teacher web, Hatua internal admin)
- Body content cards and feed cards
- Buttons — use solid Primary or solid Secondary instead; gradient buttons read as SaaS-y
- Form fields, input controls, dropdowns
- Tables, lists, and data-dense rows
- Operational alert surfaces (incidents, urgent items)
- Notification badges and status chips
- Modal and dialog body backgrounds
- Behind body text of any length

If a gradient is appearing on more than a small handful of surfaces in a given app, it has stopped being a signature.

#### Why the Arctic Gradient Matters

A design system becomes identifiable when it has one or two memorable visual signatures used consistently across every brand surface. For Hatua, the Arctic Gradient is that signature. It is the navy-to-blue sweep parents see on the splash screen, on the app icon on their phone home screen, behind the trial-start welcome message, behind the onboarding hero, on the Play Store listing, and in the marketing site hero.

Because it is reserved for identity moments rather than spread across operational surfaces, it accumulates meaning rather than diluting. Over time, users come to associate the Arctic Gradient specifically with Hatua — the way certain other products are recognisable by a single, disciplined gradient mark. This is the intent.

The Arctic Gradient also solves a real tension in the design system: Hatua's operational surfaces are light, airy, and Neutral-dominated for legibility and calm, but the product still needs an emotionally distinctive identity. The gradient supplies that emotional, branded warmth without intruding on the operational clarity of the dashboards and the parent Feed.

### Color Behavior

- Color should support hierarchy, trust, and clarity, not decorate the interface.
- The product should feel calm and premium rather than playful or overly warm.
- Avoid bright kindergarten palettes, generic blue-purple SaaS gradients, excessive glow, or random accent colors.
- Maintain disciplined contrast across mobile and web.

---

## 7. Typography System

Hatua uses the Poppins font family across all product surfaces.

Poppins should be used for:

- Parent mobile app
- Teacher mobile app
- Director dashboard
- Teacher web dashboard
- Hatua internal admin surface
- Onboarding flows
- Pickup and safeguarding surfaces

### Typography Personality

The typography should feel:

- Warm
- Clear
- Modern
- Premium
- Friendly but not childish
- Structured enough for dashboards
- Legible enough for fast teacher workflows

### Usage Direction

- Use heavier Poppins weights for clear headings and important labels.
- Use regular or medium weights for body text and explanatory copy.
- Use semibold for buttons, tabs, navigation items, and status labels.
- Avoid overly thin weights in functional UI.
- Avoid playful typography treatments, excessive letter spacing, or decorative text styling.

---

## 8. Layout and Spacing

Hatua should use a clean, card-based layout system with generous breathing room on parent-facing screens and tighter operational grids on teacher and school-facing dashboards.

### Core Layout Principles

- Use clear visual hierarchy on every screen.
- Keep parent app screens soft, spacious, and emotionally calm.
- Keep teacher mobile screens thumb-first, fast, and action-oriented.
- Keep dashboard screens structured, scannable, and data-efficient.
- Use rounded cards, consistent spacing, and disciplined alignment across all surfaces.
- Avoid clutter, cramped layouts, decorative filler, and inconsistent spacing.

### Mobile Layout

Parent app:

- Spacious vertical rhythm.
- Large content cards.
- Clear bottom navigation.
- Story-led hierarchy.
- Important actions should be visible without hunting.

Teacher app:

- Larger tap targets.
- Fewer elements per screen.
- Capture actions must be immediately reachable.
- Status and queue information should stay visible but not distracting.

### Web Dashboard Layout

Director, teacher web, and Hatua internal admin surfaces:

- Left navigation rail.
- Top utility bar.
- Card-based content areas.
- Clear metric rows.
- Tables and lists with strong spacing discipline.
- Filters should be visible but not visually dominant.

### Spacing Personality

The layout should feel calm, premium, and organized. Hatua should never feel cramped, noisy, or randomly assembled.

---

## 9. Component Language

Hatua uses a consistent component system across parent, teacher mobile, director, teacher web, and Hatua internal admin surfaces. Components should share the same visual DNA: soft rounded cards, calm surfaces, Poppins typography, restrained accent use, clear hierarchy, and trustworthy interaction behavior.

### Parent Components

- Story circle
- Story ring states: new, seen, muted, urgent
- Feed day card
- Full-screen story card
- Photo story card
- Text observation card
- Work scan card
- Routine card
- Growth insight card
- Milestone card
- School action item
- Message thread preview
- Family circle card
- Subscription prompt card
- Pickup authorization card
- Empty feed state

### Teacher Mobile Components

- Now activity strip
- Large capture button
- Voice recording control
- Photo capture preview
- Child tagging chips
- Group activity button
- Queue count badge
- Queue draft card
- Publish Now action
- Direct message action
- Sensitive action block
- Child roster tile
- Pickup verification card
- Offline/sync indicator

### Director Dashboard Components

- Left navigation rail
- Top bar
- School context switcher
- Metric card
- Attention item card
- Setup checklist
- Class card
- Teacher card
- Content health chart
- Safeguarding alert card
- Incident acknowledgement row
- Search and filters
- Audit log row
- Export action

### Hatua Internal Admin Components

The Hatua internal admin surface is a **Hatua-side operational dashboard**, not a school-side surface. It is used by Hatua super admins (and, in time, a dedicated Hatua billing department) to help parents resolve subscription issues: failed mobile-money remittances, payment-method updates, manual retries, refunds, pause/cancel exceptions. **Hatua has zero involvement with school tuition** — there is no school-side bursar/finance role and no invoice/fee surface anywhere in v1 or v2. The internal admin surface is the only billing surface in the entire Hatua product, and it is Hatua-internal only. See `09_Hatua_Internal_Admin_Surface.md` for full scope.

Visual personality: structured, operational, calm, high-trust. Tighter information density than the director dashboard (the staff using it work in it for hours, not glances). Tertiary `#F7DBBC` appears rarely — mostly reserved for positive operational moments (successful recovery of a failed payment, a refund issued cleanly).

- Subscription status chip (active / trial / paused / cancelled / in-grace / failed-payment)
- Failed payment queue row
- Manual payment retry control
- Refund issuance form
- Payment method on file card
- Payment history table row
- Family / parent lookup search
- Parent subscription detail card
- Support-impersonation banner (mandatory, persistent, with timer when staff is viewing a parent's view for support)
- Audit log row (every internal admin action logged with timestamp, actor, and diff)
- Sensitive action confirmation dialog (refunds, manual subscription state changes, support impersonation start/stop)
- Billing health metric card (failed payment rate, recovery rate, refund volume, churn rate)
- Internal staff role chip (super admin / billing department / read-only support)
- MFA prompt and re-auth dialog

### Parent Subscription Components (parent app)

Components used inside the parent app's Billing card on the School tab. **This is the only billing surface the parent encounters; there is no school-tuition surface inside Hatua.**

- Subscription status card (current state, plain-language explanation)
- Next-payment card (amount, date, payment method)
- Payment history list row
- Payment method tile (add, change, remove M-Pesa / Tigo Pesa / Airtel Money / Halotel / bank)
- Tier and child-count selector
- Pause subscription control
- Cancel subscription flow card
- "Contact billing support" button (one-tap to direct message thread with Hatua internal billing team)
- Failed-payment banner with retry CTA
- Grace-period banner with countdown and recovery CTA
- Trial countdown card

### Component Behavior

- Parent-facing components should feel softer and more emotional.
- Teacher components should feel larger, faster, and more action-first.
- Dashboard components should feel structured, scannable, and operational.
- All components must maintain consistent radius, spacing logic, icon scale, and typography behavior.

---

## 10. Imagery and Iconography

Hatua’s imagery system should feel warm, private, human, and safeguarding-aware. The product should rely on real school-life content where appropriate, but always treat child imagery with restraint, privacy, and care.

### Photography

Real child and school content should be the emotional center of the parent experience. Photos should appear inside Feed cards, story cards, work-scan cards, class galleries, growth portfolios, and milestone moments.

Child imagery should feel protected, never public or promotional. Avoid layouts that make the app feel like a public social network. Photos should sit inside calm rounded containers, with clear teacher attribution, time context, and privacy-safe framing.

For concept mockups, use warm, natural, realistic nursery-life photography: children learning, drawing, playing, eating, reading, building, or interacting kindly. The tone should feel local, premium, authentic, and calm.

### Illustration

Illustration should be used sparingly for:

- Onboarding screens
- Empty states
- Privacy explanations
- Setup guidance
- Success confirmations
- Gentle educational cues

Illustrations should be soft, abstract, warm, and simple. They should suggest growth, steps, care, connection, and school life without becoming cartoonish or childish.

Avoid overly playful mascot characters, cartoon children, exaggerated school icons, and decorative illustrations that distract from trust.

### Iconography

Icons should be simple, rounded, line-based, and highly legible. They should feel calm and practical rather than playful or decorative.

Use icons to support:

- Navigation
- Status states
- Story ring states
- Pickup authorization
- Permissions
- Safeguarding
- Notifications
- Teacher capture actions
- Dashboard attention items

Icons must be consistent in stroke weight, corner softness, and visual scale across all surfaces.

### Avatars

Use circular avatars for children, parents, guardians, teachers, and school staff. Child avatars should be used carefully and only after access is verified.

For privacy-sensitive flows, such as onboarding before verification, avoid showing a child’s face. Use initials, abstract child profile placeholders, or school-safe identity cards until verification is complete.

### Data Visuals

Charts and progress indicators should be minimal, soft, and easy to read. Use color sparingly. Avoid overly technical, finance-like, or corporate analytics visuals.

Growth data should feel encouraging and supportive, not like performance scoring.

Director and Hatua internal admin dashboards can use more structured data visuals, but they should still remain calm and clear.

### Visual No-Gos

Avoid:

- Stock-photo families that feel foreign or generic
- Cartoonish nursery graphics
- Mascot-heavy visuals
- Public social media aesthetics
- Overly polished influencer-style child photography
- Harsh corporate icon packs
- Fake AI sparkle graphics
- Loud illustration scenes
- Visuals that make children feel exposed or commercialized

---

## 11. Primary Visual Route

### Route A: Warm Premium Family Companion

Route A is the preferred first visual route for Hatua, especially for the parent experience.

Best for emotional parent experience.

Feels like:

- Private family journal
- Calm premium nursery
- Gentle warmth
- Beautiful but not decorative
- Parent-first

Use this route to test:

- Feed Home
- Child Story View
- Growth Tab
- School Tab

---

## 12. Interaction and Motion

Hatua motion should be subtle, purposeful, and confidence-building.

Use motion for:

- Story transitions
- Button press feedback
- Queue approval
- Loading states
- Confirmation states
- Offline/sync status
- Pickup authorization updates
- Gentle onboarding progress

Avoid:

- Flashy animations
- Overly playful transitions
- Decorative motion
- Bouncy children’s-app behavior
- Anything that slows teacher workflows

Motion should feel calm, premium, and useful.

---

## 13. Accessibility Rules

Hatua must be highly readable and easy to operate across mid-range Android phones, iPhones, tablets, and web dashboards.

Rules:

- Strong text contrast on all surfaces.
- Avoid low-contrast grey body text.
- Use comfortable mobile tap targets.
- Use clear focus states on web.
- Use large, legible teacher action buttons.
- Forms should be one decision at a time where possible.
- Error states must explain what happened and what to do next.
- Support reduced-motion compatibility.
- Do not show critical information through color alone.

Accessibility should support trust, not feel like an afterthought.

---

## 14. Copy and Microcopy Tone

Hatua’s voice should be warm, clear, honest, and respectful.

The tone should feel like a thoughtful school partner, not a chatbot, not a bank, and not a playful kids’ app.

### Copy Rules

- Clear before clever.
- Warm but not sugary.
- Direct but not cold.
- Reassuring without over-explaining.
- No guilt language.
- No dark-pattern urgency.
- No fake excitement.
- No confusing payment language.
- Always distinguish Hatua subscription from school tuition.
- Sensitive messages should be calm, factual, and private.

### Example Tone

- “Your free access continues for 5 days.”
- “Visible to the school director for safeguarding.”
- “Payment happens outside Hatua.”
- “Co-parent invitation is ready when you are.”

---

## 15. Screen State Doctrine

Every major screen must be designed with these states:

1. Ideal loaded state
2. Empty state
3. First-time state
4. Loading state
5. Offline state
6. Sync pending state
7. Error state
8. Permission-limited state
9. Sensitive/urgent state
10. Confirmation state

For Hatua, empty states are not secondary. They are core trust moments. The Feed empty state after onboarding, for example, must create anticipation rather than anxiety.

---

## 16. Strict Anti-Patterns

Avoid these across all Stitch prompts and future build prompts:

- Generic blue-purple SaaS gradients
- Random glassmorphism
- Overused 3-card startup layouts
- Fake inflated metrics
- Emoji-heavy UI
- Childish cartoon overload
- Overly corporate dashboards
- Dense forms during onboarding
- Low-contrast grey text
- Tiny mobile tap targets
- Confusing payment language
- Any UI implying Hatua processes school tuition
- Any Feed treatment that shows incidents, illness, injuries, or behavioural concerns
- Any teacher UI that takes more steps than WhatsApp
- Any dashboard that hides urgent items below decorative content
- Any dark-pattern subscription language
- Any “AI magic” visual cliché
- Any overly Western school-app template feel

---

## 17. Stitch Prompting Rules

Every Stitch prompt must reference this Hatua DESIGN.md as the visual source of truth.

Prompting rules:

- One screen or one flow section per prompt.
- Do not ask Stitch to design the whole product at once.
- Use realistic Hatua content, not lorem ipsum.
- Always specify the user type.
- Always specify the screen objective.
- Always include relevant component requirements.
- Always include visual anti-patterns.
- Always include state requirements where relevant.
- For parent app prompts, prioritize Route A: Warm Premium Family Companion.
- For teacher prompts, prioritize speed, thumb reach, and fewer steps than WhatsApp.
- For dashboards, prioritize structure, visibility, and operational clarity.

---

## 18. Build Handoff Rules

When moving from Stitch to Antigravity or another coding agent, this DESIGN.md becomes the source of truth.

Build handoff must preserve:

- Arctic Sanctuary palette
- The Arctic Gradient as the signature brand element (`#1E3C72` → `#3B93B0`, default 135°), reserved for identity moments and never used as decorative chrome
- Tertiary `#F7DBBC` usage discipline (surfaces only, paired with deep navy text — see Section 6)
- Poppins typography
- Card-based layout system
- Parent, teacher, and dashboard density rules
- Component inventory
- Screen state doctrine
- Anti-pattern rules
- Payment language separation
- Feed privacy rules
- Teacher speed requirement
- Director safeguarding visibility
- Warm Premium Family Companion direction for parent surfaces
- **Platform implementation rules as defined in Section 19** — the visual system and the platform stack must be preserved together

No coding agent should reinterpret Hatua visually without explicit instruction. Equally, no coding agent should reinterpret Hatua's platform implementation — frameworks, styling layers, or the shared foundation — without explicit instruction. See Section 19 for the binding rules.

---

## 19. Platform Implementation Rules

Hatua's design system is **one system, implemented across two platforms with two distinct rendering stacks.** This section is the binding rulebook for any coding agent translating Hatua mockups, prompts, or specifications into running code. The visual system in Sections 1–18 and the platform stack defined below must be preserved together — neither can be substituted without explicit instruction.

### Approved Platform Stack

| Surface | Framework | UI library / styling layer |
|---------|-----------|----------------------------|
| Director dashboard | Next.js | shadcn/ui + Tailwind CSS |
| Hatua internal admin surface | Next.js | shadcn/ui + Tailwind CSS |
| Teacher web dashboard | Next.js | shadcn/ui + Tailwind CSS |
| Parent mobile app | Expo React Native | Native RN primitives + NativeWind |
| Teacher mobile app | Expo React Native | Native RN primitives + NativeWind |

All three web dashboards share one Next.js application differentiated by role-based routing and role-based access. Both mobile apps are separate Expo React Native applications.

### Shared Foundation

All five surfaces consume the same foundation from monorepo packages:

- **TypeScript** across every surface, backend, and shared package
- **Shared design tokens** (colour, spacing, typography, radius, elevation, motion) derived from this DESIGN.md and consumed by both the web Tailwind config and the mobile NativeWind config
- **Shared TypeScript types** for every domain entity (ChildObject, Family, Guardian, Child, School, Class, Teacher, PickupContact, PickupEvent, audit records, invoice records, API request/response shapes)
- **Shared validation schemas** (Zod or equivalent), used identically by mobile, web, and Edge Functions
- **Shared copy rules and microcopy library** (Sections 14 and 16 of this document)
- **Shared component behaviour contracts** — how a danger-confirm dialog must behave, how the publish-now / queue / direct-message track selector must behave, how the director-read-access banner must read on every sensitive message, etc.

**The shared foundation is the design system. The two implementation layers — web and mobile — are how the design system is rendered.**

### Hard Implementation Rules

**shadcn/ui is web-only.**

- shadcn/ui is built on Radix UI and renders DOM elements. It cannot run inside React Native.
- Do not import shadcn web components into Expo React Native code. Do not attempt to use React Native Web as a workaround to share rendered shadcn components across platforms.
- Mobile apps use native React Native primitives only (`View`, `Text`, `Pressable`, `FlatList`, `ScrollView`, `Image`, `TextInput`, `KeyboardAvoidingView`, etc.) styled through NativeWind utility classes.
- A shadcn-*inspired* component **structure** (composable, headless, behaviour-first primitives that wrap RN components) is welcome and encouraged on mobile. shadcn's actual web components are not.

**NativeWind is the mobile styling layer.**

- All mobile styling uses Tailwind-style utility classes via NativeWind, consuming the same shared design token package as the web Tailwind config.
- A designer specifying `px-4 py-3 rounded-2xl bg-surface-primary text-text-primary` should produce the equivalent rendered result on both platforms, even though the rendered primitives differ underneath.
- Do not bypass NativeWind with ad-hoc `StyleSheet.create({...})` calls except where genuinely unavoidable (complex animations, performance-critical lists with deep memoisation). When you do, the styles must still consume the shared design tokens — never inline raw hex codes.

**Tailwind CSS is the web styling layer.**

- All web styling uses Tailwind CSS configured to read the shared design tokens.
- shadcn primitives are themed against the shared tokens, not against ad-hoc Tailwind values.
- Do not introduce a separate CSS-in-JS solution (styled-components, Emotion, vanilla-extract, etc.) alongside Tailwind without explicit approval.

**Tokens, types, validation, and behaviour rules are shared. Rendered UI components are not.**

- Rendered JSX/TSX components live inside `apps/dashboard-web` (web) and inside each mobile app (`apps/parent-mobile`, `apps/teacher-mobile`).
- There is deliberately no `packages/ui` containing rendered shared components.
- Shared packages contain only: tokens, types, validation, utilities, behaviour contracts.
- Two disciplined implementations of one design system look like one product. One shared component library that compromises both platforms looks like neither.

**No silent platform substitutions.**

- Do not swap Next.js for another web framework (Remix, Astro, SvelteKit, etc.) without explicit approval.
- Do not swap Expo React Native for another mobile framework (Flutter, native Swift/Kotlin, Ionic, Capacitor, etc.) without explicit approval.
- Do not introduce additional UI libraries alongside shadcn/ui or NativeWind (Chakra UI, Material UI, NativeBase, Tamagui, React Native Paper, Gluestack, etc.) without explicit approval.
- Do not introduce a different state library, form library, or icon set without explicit approval. The blueprint defaults (TanStack Query for server state, React Hook Form + Zod for forms, Lucide for icons) should hold unless deliberately overridden.

### Why This Discipline Matters

- **Visual consistency across five surfaces** without locking either platform into compromises that come from forcing shared rendered components into incompatible runtimes.
- **Portable design system** — a token change rebuilds both platforms; a brand colour change touches one file; a new component specification produces one behaviour contract and two well-fitted native implementations.
- **Operational realism** — matches the talent pool and build velocity of a small team shipping in Tanzania: one language (TypeScript), one mental model, two implementation layers, one design system.
- **Platform-native UX** — mobile gets RN gestures, haptics, safe areas, keyboard avoidance, OS navigation, and native scroll physics; web gets shadcn keyboard handling, focus rings, hover states, and responsive breakpoints. Neither is compromised in service of fake portability.

### Related Documentation

- `13_Tech_Stack_and_Infrastructure.md` Section 3a — full architectural rationale for the one-design-system / two-implementations principle
- `13_Tech_Stack_and_Infrastructure.md` Section 13 — canonical monorepo layout (`apps/dashboard-web`, `apps/parent-mobile`, `apps/teacher-mobile`, `packages/design-tokens`, `packages/shared-types`, `packages/shared-utils`, `packages/shared-validation`, `packages/ui-guidelines`)
- `01_Data_Model_and_Architecture.md` Section 11 — resolved architectural questions, including the mobile framework decision

If any coding agent encounters apparent conflict between this section and an instruction received elsewhere, this section governs. Request explicit human override before deviating.
