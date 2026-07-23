# Hatua Product Reference

A complete description of the Hatua product as built for the early-years pilot (Jemadel Cuddles nursery), every feature it contains, and why each one matters. This document is the contextual reference for building **Hatua Primary**, the primary-school version of the platform. The final section calls out what carries forward unchanged and what has to adapt for older children.

Live demo: https://demo.hatua.co.tz

---

## 1. What Hatua is

Hatua is a school-to-home communication and child-development platform for African early-years settings, built mobile-first for Tanzania. It gives every person around a child one honest, warm view of that child's day.

The problem it solves: nursery and primary teachers already do the emotional labour of noticing a child grow, but that noticing evaporates. Parents get a tired child at 5pm and a WhatsApp group full of noise. Directors cannot see whether their school is healthy until something goes wrong. Hatua turns the teacher's everyday observation into a living record that the parent treasures, the director can oversee, and the school can stand behind.

It is delivered as **five coordinated surfaces around one shared data world**:

| Surface | Who uses it | Primary job |
| --- | --- | --- |
| Teacher mobile | Classroom teachers | Capture the day in seconds, run the hourly review ritual, communicate sensitively |
| Parent app | Guardians | Follow their child, celebrate growth, manage family, pay for Hatua |
| Director web | School directors | Oversee school health, safeguarding, staff, communications, reports |
| Teacher web | Teachers at a desk | Plan lessons, set homework, run the class, write reports |
| Internal admin | Hatua staff | Support parent subscriptions only, never school operations |

The single most important design fact: **what the teacher captures is exactly what the parent sees and what the director oversees.** There is one world, viewed from different seats.

---

## 2. Foundational principles

These principles govern every feature. They are the "why" behind the "what", and they must survive into Hatua Primary.

### 2.1 One source of truth, coherent across every surface
Every surface reads from a single shared data model. A moment a teacher captures, an incident they file, a pickup a parent authorises, or a homework task set once for a class, appears identically and immediately wherever it is relevant. There is never a version of the truth that only one role can see and the others cannot reconcile.

**Why it matters:** trust. A parent who spots a contradiction between what the teacher said and what the app shows stops believing the app. Coherence is the product.

### 2.2 The safeguarding boundary is absolute
Sensitive content (incidents, injuries, health concerns, behaviour notes, pickup arrangements) is **private to the guardian and the director, and never appears in the public parent Feed.** This is enforced structurally, not by convention: sensitive items travel on a separate "Direct message" track and are filed as private events; the Feed only ever renders positive, shareable moments. A teacher cannot accidentally broadcast a child's injury to a class gallery.

**Why it matters:** child protection and dignity. A scraped knee is between a family and the school, not a group chat. Getting this wrong once destroys a school's confidence in the platform.

### 2.3 Hatua's subscription is never school tuition
Hatua charges families a small monthly subscription for the app. Hatua **never** handles, invoices, or represents school fees. Every billing surface states this plainly, and the internal admin is explicitly barred from becoming a bursar tool.

**Why it matters:** it keeps Hatua a neutral, low-friction utility rather than a financial intermediary in the fraught parent-school fee relationship. It also keeps regulatory and trust surface area small.

### 2.4 The permission model is real, not binary
Guardians are not simply "full access" or "view only". Each guardian has a granular matrix across three groups: **what they can see** (daily content, incidents, growth, attendance, announcements), **what they can do** (notify, react, message, manage subscription, sign slips, collect the child), and **their authority** (invite or remove guardians, change subscription settings). Relationship templates (parent, grandparent, nanny, relative) pre-populate sensible defaults but everything stays editable.

**Why it matters:** real families are complex. A grandmother who collects on Wednesdays should see photos and do pickups but not change billing. A nanny should message teachers but not remove a parent. Binary permissions force families to over-share or under-serve.

### 2.5 Warmth and plain language, always
Copy is supportive, never clinical or alarming. Growth "gap areas" are framed as "areas we are working on" with a home action, not deficiencies. Trial and billing are explained in plain sentences. British-leaning spelling (authorised, behaviour, colour). No em dashes anywhere.

**Why it matters:** the audience is parents who love their children and teachers who are stretched thin. Tone is not decoration; it is what makes a worried parent feel held rather than judged.

### 2.6 The capture loop and the hourly review ritual
Teaching is relentless. Hatua is built so a teacher can capture a moment in seconds during the day, and those captures land in an **hourly queue**. Once an hour the teacher reviews the batch, approves all with one tap, and the moments publish. Approved items have a **30-second edit window** in case something needs pulling back.

**Why it matters:** it respects the reality of a classroom. Capture must cost nothing in the moment; curation happens in a natural pause. The hourly rhythm turns "I should post something" guilt into a calm ritual.

### 2.7 AI as a gentle assistant, never the author
AI drafts and suggests (a category for a capture, a weekly summary, a term report, a transcription of a voice note), but the teacher always reviews and owns the words. The stated rule is "polish, never elevate the register" so a summary still sounds like the teacher.

**Why it matters:** authenticity. Parents can tell when a report was generated. AI removes the blank-page tax without replacing the teacher's voice.

### 2.8 Offline-first and forgiving
Captures made without signal are held safely on the device and sync automatically when connectivity returns. The queue shows sync state honestly.

**Why it matters:** Tanzanian classrooms do not have reliable connectivity. A tool that loses a teacher's work when the network drops will not be trusted or used.

---

## 3. Surface by surface, feature by feature

Each feature is listed as **What** it does and **Why** it matters.

### A. Teacher mobile (the highest-frequency surface)

Five-tab navigation (Today, Capture, Day, Class, Queue) plus a persistent floating Inbox reachable from every tab.

**Today (class pulse)**
- What: at-a-glance metrics (attendance marked, items in queue, published today, waiting to sync), the current activity with a capture prompt, the day plan, and an end-of-day wrap-up.
- Why: the teacher opens to a single screen that tells them the state of their class and what to do next.

**Capture (real device capture)**
- What: genuine in-app camera (opens the device camera, takes a photo) with a file-picker fallback if the camera is unavailable; work-scan mode with a framing guide; voice notes; text notes. Captures are watermarked with the school name and time. The teacher tags which children it is about (with a one-tap "group activity" that tags everyone present), adds a caption, picks a track (hourly queue, straight to Feed, or private direct message), and saves. An AI chip suggests a developmental category.
- Why: capture is the atomic act of the whole product. It must be fast, must genuinely work on a real phone, and must never dead-end. The watermark protects provenance; tagging drives every downstream view.

**Day (lesson-plan spine)**
- What: the day's activities as a vertical timeline; an edit mode with time steppers, rename, add and delete; a hand-over control that reassigns the lead teacher from a chosen activity onward (attribution follows); and a publish action that pushes the plan to the parents' "today's schedule" strip.
- Why: the lesson plan is the scaffolding that makes captures specific and valuable ("Leo during building blocks studio" beats "Leo today"). Hand-over reflects how classrooms actually run with rotating staff.

**Queue (the hourly ritual)**
- What: drafts awaiting review, an "Approve all" action, per-item track change and delete, and a 30-second edit window countdown after publishing. Sensitive items are visibly routed to Direct message, never the Feed. Offline items show their sync state.
- Why: this is where curation happens. The 30-second window is a safety valve; the visible sensitive-routing reassures the teacher that the safeguarding boundary is being honoured.

**Class (roster and per-child care)**
- What: the roster with attendance marking and a per-child content count, a "no moments captured yet" hint for children going unseen, and a per-child detail sheet with **two deliberately separated action groups**: "Share to the feed" (capture a moment, add a note) and "Communicate privately" (report an incident, log a health concern, pickup arrangement, call a guardian). Recent private activity for that child is shown with its acknowledgement status.
- Why: the visual separation makes it almost impossible to confuse a warm public moment with a sensitive private message. The "no moments yet" hint fights the natural bias toward photogenic children.

**Sensitive communication composers**
- What: structured forms for incident (category, factual description, time, body area, actions taken, current state, acknowledgement-required toggle), health concern (symptoms, temperature, action, guidance), pickup arrangement (who, relationship, window), and call a guardian (dials from the teacher's own phone). Filing an incident notifies the guardian privately and asks them to acknowledge.
- Why: sensitive events need structure so nothing important is omitted, and a clear private channel so they never leak. The acknowledgement requirement closes the loop that a parent has actually seen it.

**End-of-day wrap-up**
- What: the teacher picks a few highlights, Hatua drafts a warm class-wide summary, the teacher edits, and it publishes to every family with a closing card.
- Why: it ends the parent's day with a gentle, human sign-off and gives the teacher a one-tap way to close the loop across the whole class.

**Floating inbox**
- What: guardian message threads reachable from anywhere, with an unread badge, carrying a persistent "visible to your director for safeguarding" banner.
- Why: messaging must always be one tap away, and the safeguarding banner sets honest expectations.

### B. Parent app (the retention engine)

Five bottom tabs (Feed, Growth, Gallery, Inbox, School) with an Instagram-style child switcher so a parent with siblings re-renders every tab around the selected child.

**Feed**
- What: the stories tray, a "today's schedule" strip driven by the teacher's published plan (now and next), stories the teacher published today, a routine card, work-scan cards in a paper-like frame, a homework card near the top, and a "see what else happened in the class" entry into the class gallery. The hero story and earlier moments follow.
- Why: the Feed is the daily dopamine that makes a parent open the app. The schedule strip answers "what is my child doing right now"; the class-gallery entry ensures even a camera-shy child's parent has something to see.

**Growth (the developmental record)**
- What: a highlight card, development areas, milestones, plus the completions: **gap areas** ("working on letter S formation") each with a dismissible **suggested home action** ("trace the letter S together after dinner"), **domain trends** shown as warm progress arcs across four domains (social-emotional, behaviour, learning, physical), a **work portfolio** of scanned work grouped by month with the teacher's note on tap, and a **homework** section with per-child done-toggles and a photo-of-work action.
- Why: Growth is why a parent stays subscribed after the novelty of photos fades. It reframes school from "did they behave" to "how are they developing", and the home actions make the parent a partner rather than a spectator.

**Gallery**
- What: the child's photos in a clean chronological grid with month headers and a full-screen viewer (caption, date, teacher, love and save), plus a **class gallery toggle** showing class-wide and untagged moments.
- Why: parents want the album, not just the timeline. The class toggle guarantees no child ever has a thin week.

**School tab**
- What: pinned, time-sensitive items at the top that cannot be missed (a permission slip to review and sign, and any incident awaiting acknowledgement), the school identity, recent messages, and hubs for announcements, schedule, family, and pickup.
- Why: the things a parent must act on (sign consent, acknowledge an incident) must be impossible to miss; everything else is progressive disclosure.

**Settings > Billing (self-service)**
- What: the full subscription surface: status with a plain-language 30-day trial explanation and days remaining, next payment amount and date, payment-method management across M-Pesa, Tigo Pesa, Airtel Money and Halotel (add, set default), payment history with receipts, pause and cancel with clear consequence copy, and a Hatua-branded billing support thread that is explicitly not visible to the director.
- Why: billing self-service reduces support load and builds trust; the not-director-visible support line respects that money is between the family and Hatua, not the school.

**Family & Privacy (the permission matrix)**
- What: per-guardian grouped permission toggles (see 2.4), relationship templates, a co-parent notification when one parent changes another guardian's permissions, a consent flow when a change would demote a parent, and a read-only family audit log.
- Why: it lets a family model itself honestly and keeps changes accountable between co-parents.

**Pickup**
- What: pickup-only contacts (badged as not consuming a guardian seat), **ad-hoc same-day authorisation** with a mandatory photo, phone and relationship that auto-expires end of day and notifies the co-parent, a promote-to-recurring offer after a one-off, and an ordered emergency-contact hierarchy (parents first) that the parent can reorder.
- Why: pickup is a safety-critical, high-anxiety moment. The mandatory photo and expiry make ad-hoc collection safe; the ordered contacts tell the school exactly who to call and in what order.

**Onboarding resume**
- What: leaving mid-setup and returning lands the parent on the same step with their data intact.
- Why: onboarding on a phone is interrupted constantly; losing progress kills activation.

### C. Director web (attention-first oversight)

Design stance: answer "is my school healthy and where do I intervene", surface only exceptions, deep-link everywhere. Left-nav portal: Overview, Classes, Teachers, Children & Families, Safeguarding, Communications, Reports, Settings.

**Overview**
- What: a launch-readiness hero, headline metrics, a 14-day posting-trend sparkline, a satisfaction movement indicator, an attention panel that names exceptions (including children with no content this week), and a preview of the morning digest the director would receive at 07:30.
- Why: a director should be able to glance and know whether to relax or act. Naming the specific children with no content turns a vague worry into a concrete follow-up.

**Classes**
- What: per-class detail: the teaching team with hand-over history, a read-only view of the lesson plan, content output by type (a segmented bar), parent engagement (opened and reacted), incidents this term with acknowledgement status, and a satisfaction trend.
- Why: it lets a director understand a class's health and coverage without walking into the room.

**Teachers**
- What: per-teacher detail with a **posting-frequency-versus-school-average** chart, satisfaction, hand-over count, and session activity, plus simulated management actions: change role, reassign class, **revoke session** (red treatment, requires a fresh one-time code), and deactivate (preserving all content attribution).
- Why: it gives a director a fair, data-grounded view of staff and safe, reversible controls. Preserving attribution on deactivation keeps children's history complete.

**Children & Families**
- What: per-child detail (portfolio read-only, communications via safeguarding, incidents, subscription), a family view, and **bulk enrolment**: a CSV template download, a paste or upload step, a genuine parse and preview, and a commit.
- Why: onboarding a cohort one child at a time does not scale; bulk enrolment with a preview makes a school launch a five-minute job.

**Safeguarding (the oversight surface)**
- What: a read-only thread browser filterable by type, with a persistent "read-only: safeguarding oversight, you cannot reply" banner; an incident detail view with the full structured report, acknowledgement status, a directors-only internal-notes field, and an escalate-to-formal-review action; a pickup audit that includes today's ad-hoc authorisations; and configurable alert thresholds.
- Why: a director must be able to see everything for child protection, but must not interpose in the parent-teacher relationship. Read-only-with-oversight is the exact right posture. Internal notes and escalation give a safeguarding lead a real workflow.

**Communications**
- What: an announcement composer (audience, channel, schedule, pin-until-acknowledged) with an acknowledgement-rate column on sent items, and an **approval queue** where teacher-initiated bulk messages await director sign-off with approve and request-changes actions.
- Why: it lets a school speak with one controlled voice and gives the director a lightweight gate on mass messages without becoming a bottleneck for everyday teacher-parent chat.

**Reports**
- What: a sectioned, navigable weekly health digest (content, satisfaction, attendance, incidents, communications), month-over-month comparisons, and an export-to-PDF via a print stylesheet.
- Why: directors and owners need a defensible, shareable record of school health for boards, inspectors, and their own planning.

### D. Teacher web (planning and depth at a desk)

The same teacher, seated, doing the work that is awkward on a phone.

**Lesson Plans**
- What: a **This Week** five-column view (Monday to Friday, activities by time band, the current day highlighted), a Templates tab (list, duplicate, set default, and a visual editor with time steppers), bulk-publish for the week, and an **Assign homework** composer that sets one task for the whole class and feeds it to every family's app.
- Why: planning is a weekly, structured act better done on a keyboard. Templates remove repetition; class-wide homework set once is the founder's efficiency decision made real.

**Homework**
- What: an assignments list showing per-family done-state.
- Why: the teacher can see at a glance which families have engaged, and follow up gently.

**Class**
- What: an editable attendance week grid (tap a cell to cycle present, late, absent, clear) with a pattern hint ("Zawadi has been late twice this week"), alongside the roster.
- Why: patterns matter more than single marks; surfacing "late twice this week" prompts a caring conversation rather than a punitive one.

**Inbox**
- What: a structured message composer with type options (standard, incident, health concern, pickup request) reusing the mobile sensitive forms.
- Why: the same safeguarding structure and privacy guarantees, available where a teacher writes longer messages.

**Content**
- What: an archive with real search and filters (child, type, category), a list and grid toggle, and an item detail with reactions, an audit trail, and the 30-second-window rule reflected.
- Why: the archive is the school's institutional memory and the teacher's evidence base for reports.

**Reports**
- What: a weekly-summary composer (AI drafts from the week, teacher edits, send to all) and a per-child term-report composer structured by the four developmental domains (AI draft, edit, publish or print).
- Why: reports are high-stakes and time-consuming; the AI draft removes the blank page while the teacher keeps the voice and the final say.

**Today**
- What: an open-action-items row (drafts awaiting review, unread messages, pending acknowledgements) with deep links.
- Why: it turns a vague sense of "things to do" into a concrete, one-click worklist.

### E. Internal admin (Hatua staff, tightly bounded)
- What: supports parent Hatua subscriptions only, with an explicit standing boundary that it must never become a school tuition or bursar surface.
- Why: it keeps Hatua's own operations aligned with the no-tuition principle and small in scope.

---

## 4. The cross-surface coherence layer

A small set of shared objects is what makes the five surfaces feel like one world. Each object is authored on one surface and read, in agreement, on the others.

| Object | Authored on | Seen on |
| --- | --- | --- |
| Published story | Teacher (capture, approve) | Parent Feed and Gallery, director content stats |
| Incident | Teacher (file) | Parent (acknowledge), director Safeguarding (with internal notes, escalate) |
| Lesson plan | Teacher (Day / This Week) | Parent schedule strip, director class detail |
| Homework | Teacher web / Day | Parent Growth and Feed, teacher per-family state |
| Pickup authorisation | Parent (ad-hoc) | Teacher class view, director pickup audit |
| Permission matrix | Parent (Family & Privacy) | Co-parent notification, family audit log |
| Billing state | Parent (Settings) | Parent only; never the director |

In the demo, these are carried between surfaces by an append-only live event bus so an action on one surface appears live on the others when they share an origin (the deployed demo, where all five run under one domain). In production this becomes a real backend; the object contracts stay the same.

---

## 5. Technical shape (for context)

- A single monorepo with three apps (parent mobile, teacher mobile, one web app hosting both the director and teacher portals) and shared packages (a single demo-data source of truth, shared UI, shared types, validation, and utilities).
- Mobile is React Native via Expo, exported to web for the demo. Web is Next.js App Router with server components and small client islands for the interactive pieces.
- The demo runs entirely on a seeded, single-source data model with an in-memory live bus, deliberately with no backend, auth, or payments wired, so the whole experience can be shown safely with no real families or money.
- Charts are lightweight and warm (progress arcs and mini bars on mobile, small server-rendered SVG sparklines and segment bars on web), never clinical dashboards.

For Hatua Primary this architecture holds. The work is new data models, new surfaces within the same shells, and a real backend behind the same object contracts.

---

## 6. Considerations for Hatua Primary

Primary school is the same trust-and-warmth product for an older child, but several assumptions change. This section is the starting brief for the primary build.

### 6.1 What carries forward unchanged
- Every foundational principle in section 2. The safeguarding boundary, the no-tuition boundary, the permission matrix, the warm plain-language tone, the capture-and-review loop, AI-as-assistant, and offline-first are all as true at age 9 as at age 3.
- The five-surface structure and the single-source-of-truth, cross-surface coherence model.
- Pickup, family and permissions, billing, communications, safeguarding, and the director oversight posture are broadly reusable with copy and threshold tweaks.

### 6.2 What has to change or expand
- **From domains to subjects.** Early years tracks four developmental domains. Primary tracks named subjects (literacy, numeracy, science, Kiswahili, social studies, and so on) with curriculum strands and, eventually, assessment against learning objectives or the national curriculum. Growth becomes an academic-plus-wellbeing record, not only developmental.
- **Grades, marks, and assessment.** Primary needs a real assessment model: continuous assessment, tests and exams, marks or competency levels, term averages, and rank or banding where culturally expected. Reports shift from narrative-only to narrative-plus-results. This is the single largest new area.
- **Homework becomes core, not a founder add-on.** Primary homework is frequent, subject-specific, sometimes graded, and often per-child rather than only class-wide. The done-toggle grows into submission, marking, and feedback.
- **Timetable, not a single day plan.** Primary runs a weekly subject timetable across periods, often with specialist and rotating teachers. The Day tab and This Week view expand into a genuine period-based timetable with per-subject teachers.
- **Multiple classes and streams, and larger schools.** Primary schools have more classes, streams, and staff. Director oversight, bulk enrolment, and staff management must scale from a two-class nursery to a multi-stream school, with class-and-stream navigation and per-subject teacher assignment.
- **The child gains a voice and agency.** Older children may have limited app presence (see homework, submit work, read messages from teachers). Capture may include child-produced work at higher volume. Privacy and safeguarding rules for a child-facing surface need careful design.
- **Attendance and behaviour grow up.** Attendance may become period-level. Behaviour and conduct become a more formal, sometimes points-based, record, still framed supportively but with more structure than a nursery note.
- **Reports and transitions.** Primary needs formal termly reports, progress across years, and eventually transition and transfer records. The report composer must produce a defensible school report card, not only a warm summary.
- **Fees pressure will be stronger, and the boundary must hold harder.** Primary schools have larger, more contentious fee relationships. The temptation to make Hatua a fees tool will be greater. The no-tuition boundary in section 2.3 must be defended even more firmly, and stated even more plainly.
- **Communication volume rises.** More subjects, teachers, and events mean more announcements and messages. The approval queue, audiences, and pinning become more important, and threading and filtering must scale.

### 6.3 Open questions to resolve early for primary
- Which assessment model (continuous, exam-based, competency, national-curriculum-aligned) and how much is configurable per school.
- Whether children get their own authenticated surface, and if so with what safeguarding envelope.
- How timetables, periods, and rotating subject teachers map onto the existing lesson-plan and hand-over concepts.
- How term reports reconcile warm narrative with hard results without losing the Hatua tone.
- How class-and-stream structure changes navigation and permissions across all five surfaces.

---

## 7. Demo personas and world (reference)

The pilot world, useful as a consistent cast when prototyping primary:

- **School:** Jemadel Cuddles, Dar es Salaam (Mikocheni). Two classes: Sunflowers (pre-K, ages 4 to 5) and Sunbeams (toddler, ages 2 to 3).
- **Director:** Neema Joseph.
- **Lead teachers:** Sarah Komba (Sunflowers), Beatrice Ndono (Sunbeams). Assistant: Peter Mushi.
- **Hero family:** the Mwangi family. Parent Sarah Mwangi, co-parent David Mwangi, grandmother Fatuma Mwangi. Children Leo (Sunflowers) and Maya (Sunbeams).
- **Subscription:** 30-day free trial, then TZS 25,000 per month, paid by mobile money (M-Pesa and alternatives). This is a Hatua subscription only, never school fees.

---

*This document describes the product as shipped for the early-years pilot. Treat it as the source of intent for Hatua Primary: keep the principles, extend the surfaces, and defend the boundaries.*
