# Parent Experience

**Document:** 02 of blueprint series
**Status:** Navigation and tab structure locked; detailed screen design forthcoming

---

## 1. Design Philosophy

The parent app is a **consumption interface**. It is not a productivity tool, not a CRM, not a school operations system. Its job is to make a paying parent feel deeply connected to their child's day and confident in the school.

The design anchor is **familiar social media patterns** — Instagram and Snapchat — because parents already know how to consume content in those formats. Stories at the top, scrolling chronological archive below, simple navigation, minimal admin chrome.

The product targets parents who:
- Open the app in 30-second windows throughout the day
- Are commuting, in meetings, between tasks
- Want immediate emotional reassurance and connection
- Tolerate notification volume only if signal-to-noise is high
- Use mid-range to high-end smartphones (iOS and Android)

---

## 2. Three-Tab Navigation

The parent app has three primary tabs at the bottom of the screen:

### Feed
The daily content surface. Stories tray at the top, chronological archive below. Where 80%+ of parent time is spent.

### Growth
The synthesis layer. Metrics, patterns, gap areas, achievements, work portfolio over time. Where parents go for the longitudinal view.

### School
Communications, action items, billing, family/guardian management, settings. Where parents go for administrative and operational matters.

**Account does not exist as a separate tab.** Settings, billing, family management are nested inside School.

The three tabs map to three distinct emotional registers: Feed is *reassurance and connection*; Growth is *understanding and pride*; School is *coordination and control*.

---

## 3. The Twelve Real Parent Moments

The app is designed around 12 specific moments a Tanzanian premium-nursery parent finds themselves in:

**High-frequency daily**
1. "I just dropped Aisha off, I want to see what she's doing right now."
2. "I just got a notification — what is it?"
3. "I have 5 minutes between meetings, let me catch up on her day."
4. "Wait, what was that thing the teacher mentioned about her behaviour?"

**Medium-frequency weekly**
5. "I want to show Aisha's grandmother a video of her singing."
6. "How is Aisha actually progressing this term?"
7. "School just sent a notice, I need to respond."
8. "It's the end of the month, I need to check what's owed and how to pay the school."

**Low-frequency high-stakes**
9. "I just got an emergency notification — what happened?"
10. "I'm thinking of withdrawing — I want to gather Aisha's records."
11. "I'm onboarding to the platform for the first time."
12. "I need to talk to the teacher about something specific."

Every screen and feature in the parent app traces back to one or more of these moments.

---

## 4. The Feed Tab

### Stories-first home screen

When a parent taps Feed (or opens the app), they see:

**Top section — Today's Story**
- A horizontal stories tray, Instagram-style, with a circle per child
- Each child's circle has a visual indicator (ring colour or pulse) showing whether there's new content the parent hasn't viewed
- Tap → enters full-screen tap-through story view, swipe down to exit

For families with multiple children: one circle per child. (Option A — unified-style for v1, since most families have 1–2 preschool children.)

**Quick glance line (optional in design)**
- "Aisha had 6 updates today — last update 12 minutes ago"
- Useful metadata before tapping into the story

**Lower section — Recent Days**
- Calendar-aware list: yesterday, day before, last week
- Each entry is a tappable past story for that day
- Folds into "older" with month/year navigation eventually

**Floating elements**
- Urgent banner at the top if there's a non-incident urgent communication that the parent hasn't acknowledged
- Bottom navigation: Feed (current), Growth, School

### Story content types

Each story is composed of cards in chronological order through the day. Card types in v1:

**Photo card** — full-screen photo, optional caption, teacher attribution at bottom.

**Text card / Behavioural moment** — typography-driven, optional emoji and category icon, optional background colour. Captures observations like "Aisha helped Daniel find his water bottle today." Polished by AI grammar layer (conservative — preserves teacher voice).

**Work scan card** — scanned and processed image of the child's actual work (drawings, handwriting, coloring sheets). Auto-cropped and enhanced. Tagged to the child whose work it is.

**Routine card** — auto-generated from daily report data. Visualises attendance status, meal completion, nap times, basic logistics with iconography.

Card types deferred to v1.5: video, milestone-as-distinct-card-type. (Milestones in v1 are simply any card pinned by teacher or parent.)

### Class gallery within the child's story

Within the day's story for any child, parents can also access "What else happened in [Class] today" — a gallery of class-wide untagged photos and moments. This means children who are camera-shy or photographed less don't get a thinner story than their classmates; the broader visual texture of the day is available to every parent.

### Lesson plan visibility

The day's lesson plan is accessible from the Feed home screen — probably as a "Today's schedule" entry near the stories tray. Parents can see what activity is currently running ("Aisha is in: Outdoor play, 10:00–10:45") and what's coming next. Exact placement to be finalised during screen design.

### What the Feed never shows

- Sensitive content: incidents, injuries, illness, behavioural concerns. These exist exclusively in direct messages.
- Activity from other parents at other schools (no social network layer)
- Curriculum content for children (this is not Khan Academy Kids)
- Generic school-life feature streams (newsletters, events) — these belong in School inbox

---

## 5. The Growth Tab

The Growth tab is a synthesis layer, not a chronological archive.

### What lives here

**Weekly highlights** — the past week's notable moments synthesised at the top. Pattern-aware (participation increasing, kindness moments accumulating, hygiene improving).

**Metrics over time** — visualisations of progression in each developmental domain (Social-Emotional, Behavioural-Conduct, Learning-Cognitive, Physical-Practical) drawn from the categorised text card data.

**Gap areas** — where the system or teacher has flagged something needing attention. Examples: "Aisha is working on letter S formation — practice at home could help." "Attendance has trended down this month — check in with the school."

**Suggested home actions** — parent-facing recommendations derived from gap areas and patterns. Conservative tone, optional suggestions, never prescriptive.

**Work portfolio** — chronological gallery of scanned work, organised by date, type (drawings, writing, math), and category. The actual cognitive output of the child over time, which no parent currently has access to without our scanning facility.

**Pinned milestones** — moments either teacher or parent has flagged as significant, surfaced as a celebratory wall.

### Why this works

Categories are applied invisibly at composition (by AI with teacher confirmation). Parents never see category labels on individual cards. But the categorisation powers the Growth synthesis automatically. The teacher's daily workflow doesn't change; the Growth tab emerges from the data.

This is the long-term retention engine. Parents stay subscribed because no school newsletter, WhatsApp group, or global incumbent provides this longitudinal developmental view.

---

## 6. The School Tab

### Hybrid structure: highlights at top, cards below

**Top section — Important highlights (Approach A):**

- School identity strip (name, logo, term/calendar status)
- Pinned action items immediately below — pending permissions to sign, fees due, RSVPs needed, urgent acknowledgements. Time-sensitive, visually distinct, can't be missed.
- Recent unread messages — direct teacher messages and school announcements, threaded, chronologically newest first

**Lower section — Card-based navigation (Approach B):**

A structured set of cards giving access to the rest of School:

- **Messages** — full inbox of all message history (the highlights above show only recent/unread; this card opens the complete archive)
- **Billing** — Hatua subscription status, next payment, payment history, payment methods, pause/cancel
- **Family** — guardians, permissions, invitations, audit log
- **Settings** — notifications, privacy, language (deferred), export data, help

Each card shows a small status indicator where relevant (e.g., Billing shows "Next payment: TZS 18,000 due 3 Nov"; Family shows "5 guardians active"; Messages shows total unread count).

### Inbox structure

Direct teacher messages and school announcements are combined in one inbox with visual differentiation per thread type (icon or colour band). WhatsApp-style — one place to look, visual treatment surfaces priority.

### Director read-access disclosure

Every direct teacher message thread carries a small persistent banner or icon: "Visible to school director for safeguarding." Standard part of the thread UI, never hidden. This is mandatory and not parent-configurable.

### Hatua subscription self-service (Billing card)

The Billing card on the School tab is the parent's self-service home for managing their Hatua subscription. **Hatua subscription is the only payment relationship Hatua processes — there is no school-tuition or school-fee surface inside Hatua.** Tuition is between the parent and the school, handled entirely outside Hatua, and never appears anywhere in the parent app.

The Billing card supports the following parent-facing flows:

- **Current status** — active / trial / paused / cancelled / in-grace, with plain-language explanation of what each state means and what happens next
- **Next payment** — amount, date, payment method on file
- **Payment history** — chronological list of successful charges, failed attempts, refunds, with downloadable receipts
- **Payment method** — add, change, or remove M-Pesa, Tigo Pesa, Airtel Money, Halotel, or bank-rail payment instruments; set a default
- **Tier and child count** — view the tier, see what tier covers, change child count (which adjusts the tier if needed)
- **Pause** — pause for school holidays or temporary absences; sets a pause-until date; reactivates automatically
- **Cancel** — cancel the subscription with a clear explanation of consequences (content access ends after a grace window, family audit log retained per retention policy)
- **Get help** — a one-tap "Contact billing support" action that opens a direct messaging thread to Hatua's internal billing team. This is the entry point parents use when a payment didn't go through, a refund is needed, or anything else billing-related needs human attention. The support team handles the issue through the Hatua internal admin surface (see `09_Hatua_Internal_Admin_Surface.md`).

### Subscription payment flow

When subscription payment is due, Hatua initiates the mobile-money charge via the parent's chosen payment method. STK push lands on their phone; they confirm with PIN. On success, the Billing card updates and a WhatsApp confirmation lands. On failure, the parent sees a friendly error explaining what happened (insufficient funds, expired authorisation, network issue), with a one-tap retry and a clear path to update payment method or contact billing support.

A short grace period (configurable, typically 3–7 days) follows a failed payment before content access pauses. During grace, the parent sees a soft prompt in-app and receives one WhatsApp reminder. After grace, access pauses gently — they are not locked out of family management or audit log, but Feed content is not delivered until billing is restored. This is the path that drives traffic to the internal billing team for support.

### No school tuition inside Hatua

Parents will not see any tuition information, invoice notifications, fee acknowledgement requests, or payment instructions for school tuition inside Hatua. The School tab is for parent-teacher visibility and Hatua's own subscription billing — nothing about school fees. School tuition is the school's matter, handled through whatever channels the school already uses, outside Hatua.

---

## 7. Multi-Guardian Experience

### Per-guardian app instance

Each Guardian has their own login, their own app, their own notification preferences. A grandmother in Mwanza has the same app the mother in Dar uses — but configured to her own permissions and preferences.

### Reactions

Reactions to content (hearts, voice notes back to family) are shared across all guardians who have visibility, with attribution. If Mom hearts a photo, other guardians see "Mom hearted this." This creates family connection without enabling surveillance.

### Direct messages

Direct messages between an individual guardian and the school are private to that guardian. Other guardians don't see them. The school director has read-access (mandatory).

### Family audit log

Both Parent-role guardians can access the family's audit log — a complete record of guardian invitations, permission changes, content actions, billing transactions. Visible to Parents, hidden from other Guardians.

### Co-parent notifications

When one Parent-role guardian makes a structural change (adds a guardian, modifies permissions, removes a guardian), the other Parent receives a notification of the change. Changes affecting a Parent's own standing require explicit consent from the affected Parent.

---

## 8. Onboarding Flow (forthcoming)

The detailed onboarding flow is not yet designed. Anchor decisions:

- Onboarding happens in the app, with WhatsApp as a fallback channel for invitation receipt
- Parent first receives a school invitation (link, code, or QR) → installs app → signs up → links to child via the school's enrolment record → configures guardians (Mom, Dad, others) → activates subscription via mobile money → first content reveal
- Should complete within 5 minutes including subscription payment
- Must work on low-bandwidth connections
- Must clearly establish privacy expectations before subscription activation
- Mobile-money payment flow must feel native (not a webview to a payment gateway)

---

## 9. Notifications Strategy (forthcoming)

The detailed notifications strategy is not yet designed. Anchor decisions:

- WhatsApp is the primary notification surface (not in-app push)
- Hourly batched notifications for hourly-queue content (one "Aisha has new updates" per hour, not per item)
- Immediate WhatsApp notification for publish-now-to-feed (celebratory) content
- Immediate WhatsApp notification for direct messages
- Phone call escalation for genuinely urgent matters via the school's choice
- Parent has per-category notification controls (mute hourly updates, only urgent, etc.)
- Critical safeguarding messages bypass mute settings
- SMS fallback only when WhatsApp is genuinely unreachable (>48 hours)

---

## 10. Cross-Cutting UX Principles

- **Familiarity over novelty** — the app should feel like Instagram or Snapchat, not invent new patterns
- **Speed over completeness** — the app must work in 30-second windows; deep features must not slow daily use
- **Emotion over data** — content presentation prioritises feeling (warmth, pride, connection) over information density
- **Local relevance** — Tanzanian visual language, English-first with Swahili coming, mobile-money-native flows that feel local
- **Trust over surveillance** — every privacy and visibility implication is made explicit at the moment of choice
- **Respect for parent attention** — proactive notifications are limited and signal-rich; passive consumption is welcomed

---

## 11. Open Design Questions for Detailed Screen Work

These will be resolved when we sketch screens in detail:

- Exact placement of "Today's schedule" lesson plan visibility on the Feed home screen
- How Growth tab metrics are visualised (charts, summaries, narrative)
- Story tap-through controls (taps to advance, swipes, holds)
- Class gallery placement within the child's story
- Onboarding screen sequence and copy
- Notification preference granularity
- Story persistence policy (how far back does the chronological archive go before consolidation)
- Visual differentiation between story card types (photo, text, work scan, routine)
- Empty states (school just joined, no content yet, weekend, holidays)
- Accessibility (font scaling, screen-reader compatibility, colour-blind safe palette)
