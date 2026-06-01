# Hatua — Teacher Mobile Capture App Build Guide

**Document:** 03 of blueprint series
**Status:** Foundational architecture and UX structure locked
**Application name:** Hatua (Swahili: "step" / "stage" — signalling a developmental journey)

---

## 1. Design Philosophy

Hatua's teacher mobile app is the **load-bearing surface** of the entire product. Everything we promise parents — rich stories, real-time updates, work scans, AI-assisted summaries, multi-teacher attribution — is delivered (or fails) here.

The design imperative is: **every teacher action must take less time than the equivalent action in the current paper-and-WhatsApp workflow.** If a task takes longer through Hatua, it does not get done, and content quality collapses.

The app targets:
- A teacher in active class supervision, mobile, with seconds of attention at a time
- A class of 15–30 children, supported by 1–2 assistants
- A 7–8 hour workday with very few breaks
- Variable English-writing fluency (high speaking, more hesitant writing)
- Mid-range Android phones predominantly; some iPhones for senior staff
- Limited storage and sometimes intermittent connectivity

---

## 2. Architectural Principles

### Always-on, no sessions
The app is always available during the school day. There is no "start session" or "end session" tap. The lesson plan provides structural context; the teacher captures throughout the day.

### Lesson plan as structural spine
The teacher's day is structured by a templated lesson plan with timed activities. Captured content auto-attributes to whichever activity is running at the capture timestamp.

### Sandboxed in-app camera
Photos and work scans are captured by an in-app camera, not the device's native camera. Watermarked at capture time with school branding, timestamp, teacher ID, and class/activity context. Stored within the app's encrypted sandbox, uploaded to cloud storage. They never appear in the device's photo gallery, camera roll, or any system-level media store.

### Voice as dominant input mode
Text composition defaults to voice dictation. The teacher speaks; AI transcribes; AI grammar layer polishes for spelling and clarity (conservative — preserves teacher voice). Typing is available as an alternative but not the default.

### Hourly publishing windows
Captured content accumulates as drafts. At each hour boundary, the teacher reviews and approves. Content publishes to parents at the hour. A publish-now override exists for celebratory urgency.

### Three publishing tracks (visually distinct)
- **Hourly queue** (default) — regular day content
- **Publish now to feed** — celebratory urgent moments only
- **Direct message** — sensitive matters (incidents, illness), with phone call escalation

### Multi-teacher attribution per activity row
Each row of the lesson plan has a "led by" field. The lead teacher is the default. If the lead is absent or hands over mid-day, the assistant updates the relevant rows. Content captured during those rows attributes to the row's leader.

---

## 3. Navigation Structure

**Four-tab bottom bar:**
- **Now** — active capture surface, default home view during the school day
- **Day** — lesson plan timeline view, schedule management
- **Children** — class roster and per-child detail surface
- **Queue** — draft review and publish surface

**Floating top-of-screen icon — Inbox**
Direct messages from parents. Persistent across all tabs. Unread badge. Messages are urgent when they arrive but not constantly engaged with, so a persistent badge is the right pattern rather than competing for primary tab space.

This four-tab structure maps to the teacher's actual mental modes during the day:
- "Right now" → Now tab
- "The arc of the day" → Day tab
- "Specific children" → Children tab
- "What goes to parents this hour" → Queue tab

---

## 4. The "Now" Surface — Detailed

The most-used screen during the school day. The default home view.

### Top strip — context
- Current activity name and time band (e.g., "Outdoor play, 10:00–10:45")
- Visual progress indicator (bar or remaining minutes)
- Tap to jump to Day tab for full lesson plan view

### Middle — primary capture actions
Four large, thumb-reachable capture buttons, single-tap entry into each:
- **Photo** — opens sandboxed camera immediately
- **Voice** — starts recording on tap-and-hold, or tap to start/stop
- **Text** — opens composer with voice-mode default
- **Scan** — opens scanning camera optimised for paper documents

These are the actions the teacher takes dozens of times per day. One tap away, no submenus.

### Below capture — secondary actions
- **Group activity** — one-tap button that captures and tags to all currently-present children, useful for class-wide moments
- **Message a parent** — opens child picker → message composer for direct message flow

### Bottom — queue indicator
- "7 items waiting for review at 11:00"
- Tap to jump to Queue tab
- As the hour boundary approaches, elevates visually to prompt review

### Floating — urgent action
- **Publish Now** — visually distinct (celebratory styling, different from regular capture buttons)
- For breakthrough moments only

---

## 5. The "Day" Surface — Detailed

The arc-of-day view. Where we've been, where we are, where we're going.

### Vertical timeline of activities
- Each activity is a row showing: time band, name, lead teacher assigned, count of content items captured during it
- Past activities show what was captured (greyed slightly)
- Current activity is highlighted
- Future activities are editable

### Edit mode
- Drag boundaries between activities to extend one and shorten the next
- Tap an activity to change name, lead teacher, or category
- Add or delete activity rows

### Hand-over controls
- Tap an activity row → "Change lead teacher for this and following activities"
- Pick from class teaching team
- All content captured from that point forward attributes to the new lead

### Template management
- Save today's plan as a new template
- Load a different template (Monday, Tuesday, etc.)
- Edit the master template separately from today's instance (prevents drift)

### Publishing the day's plan
- Once configured, publish the lesson plan — parents can now see today's schedule
- Republishing pushes updates if the plan changes mid-day

---

## 6. The "Children" Surface — Detailed

The per-child pivot. Where the teacher goes when a specific child needs attention.

### Top of tab — class roster
- All enrolled children as avatar tiles
- Each tile shows current status (present, absent, late, picked up)
- Each tile shows a small content-volume indicator for the day (helps spot children who've had less captured)

### Tap a child — child detail card

**Today's captures featuring this child** — chronological list of content captured involving them

**Reactions from guardians** — Mom hearted this photo, Dad voice-replied to this observation

**Quick action buttons — visually separated into two groups:**

**"Share to feed" actions (positive, light visual treatment):**
- Add individual observation
- Take a photo of this child
- Scan their work

**"Communicate privately" actions (sensitive, more serious visual treatment):**
- Message parent
- Call parent (opens guardian list, taps hand off to OS dialer)
- Log incident (opens structured incident report)
- Note health concern (opens structured health concern message)

**Attendance actions:**
- Mark late
- Mark picked up
- Mark early departure

The visual separation between "share to feed" and "communicate privately" actions is deliberate. It should be impossible to send an incident report to the feed instead of as a direct message — the visual treatment, button positioning, and confirmation flows reinforce the distinction at every step.

---

## 7. The "Queue" Surface — Detailed

The hourly review and publish surface.

### What the teacher sees
- All drafts captured in the current hour
- Grouped by activity (showing where in the day they were captured)
- Each draft card shows: thumbnail / text snippet, tagged children, current category, current track (queue / publish-now / direct-message)
- "Approve all" at the top (default action — one tap publishes everything)
- Per-item edit, delete, retag, change track

### What the teacher does
- Scans the queue (typically 5–10 seconds for 5–8 items)
- Edits anything needing adjustment
- Taps Approve All
- Content publishes to parents at the hour boundary

### Edge cases
- **Empty queue:** no prompt, silent skip
- **Missed hour:** drafts roll over to the next window, no data lost
- **Post-publication issues:** 30-second edit window after publication during which the teacher can fix or unpublish without parents seeing the change

### Past hours (read-only)
- Previously-published content from earlier hours accessible for reference
- Cannot be edited (beyond the 30-second window already expired)
- Provides continuity and audit visibility

---

## 8. Capture Flows — Detailed

### Photo capture
1. Tap Photo from Now → sandboxed camera opens
2. Frame and capture (auto-watermark applied at capture)
3. Land on tagging screen: photo on top, present-children chips below (recently-tagged children priority-ordered)
4. Tap one or more children (or tap "all present" / "group activity")
5. Optional caption (voice or text)
6. Choose track: queue (default) / publish now / direct message
7. Save → return to Now

**Total time for common case (one child, queue track):** 5–10 seconds, 3–4 taps.

### Voice capture
1. Tap Voice from Now → voice mode opens, recording starts on tap
2. Speak observation (10–30 seconds)
3. Stop recording → transcription appears immediately
4. Optional edit, AI grammar polish applied (conservative)
5. Tap children to tag (or "group activity")
6. AI suggests category, teacher confirms with one tap
7. Choose track (queue default)
8. Save → return to Now

**Total time including 10-second observation:** 20–30 seconds.

### Text capture
1. Tap Text from Now → composer opens, voice-mode default
2. Either speak (voice-to-text) or tap typing mode
3. Compose
4. AI grammar polish, category suggestion
5. Tag children
6. Choose track
7. Save

### Work scan
1. Tap Scan from Now → scanning camera opens
2. Frame child's work, auto-detection of edges
3. Auto-crop, perspective correction, colour enhancement
4. Review processed image
5. Tag child(ren) whose work it is
6. Optional caption
7. Save to queue or publish

---

## 9. Tagging Logic

### Three tagging modes

**Immediate tagging for individual moments.** Teacher captures one child raising their hand. After capture, sees photo + roster chips. Taps the child. Saves. 5 seconds.

**Deferred batch tagging for class moments.** Teacher captures multiple photos during free play without tagging. Taps "save untagged." End of activity or end of day, system shows photos in a grid for batch processing. Or leaves them as class-level untagged moments.

**Bulk class moment tagging.** Class-wide moment ("morning circle, all engaged"). "All present" or "group activity" button tags every child currently checked-in for the day.

### Multi-tag per image
A single photo can be tagged to multiple children. Roster chips toggle on/off; no confirm tap needed per child. Swipe up to publish when done.

### Class gallery for untagged photos
Photos that remain untagged become part of the **class gallery** — visible to parents from within their child's daily story as "What else happened in Bumblebees today." Teachers aren't forced to tag every photo; class life is captured even without per-child attribution.

---

## 10. AI Assistance

### Voice transcription
- Whisper or equivalent for English in v1
- Swahili added in later phase
- Transcription real-time during voice capture
- Output is editable text flowing into the composer

### Grammar polish (conservative)
- Corrects spelling and grammatical errors from dictation
- Smooths sentence flow without changing meaning
- **Does not change the teacher's voice or rewrite the substance**
- Principle: polish, do not elevate the register
- Example: "Aisha was very kind today helping Daniel with his shoes" should NOT become "Aisha demonstrated remarkable empathy and assistance toward Daniel during a moment of difficulty"

### Category suggestion
- After text composition, AI suggests one of the 12 sub-categories
- Teacher confirms with one tap or changes via category picker
- Categorisation is invisible to parents; powers Growth synthesis in the background

### End-of-day summary assistance
- At end of day, teacher gets prompt: "Want to add a daily summary?"
- Teacher writes bullet points or voice-records key moments
- AI synthesises into 2–3 short paragraphs, maintaining teacher's voice
- Teacher reviews, edits, publishes — becomes closing card of each child's story for the day

---

## 11. Hourly Publishing Workflow

### Capture phase (throughout the day)
Teacher captures content. Each capture goes into the current hour's draft queue. The teacher can:
- Add to the queue (default capture behaviour)
- Edit, retag, or delete drafts in the queue
- Mark a draft for "publish now" (celebratory) or "direct message" (sensitive)

### Hourly review prompt (every hour)
At each hour boundary, the system prompts: "You have N items ready to publish. Review and approve?" If queue is empty, no prompt — silent skip.

The teacher takes 30–60 seconds to scan the queue, taps approve, content publishes to relevant parents.

### Edit window (post-publication safety)
Once published, content has a 30-second edit window. Teacher can edit, retag, or unpublish during this window. After 30 seconds, content is committed to parents' feeds.

### End-of-day window
Final publication of the day, including the daily summary. Cleans up any remaining drafts. Teacher signs off the day.

### Handling missed windows
If the teacher misses an hour boundary (busy with children), drafts roll over to the next window. No data lost.

### Urgent overrides
- **Publish now to feed (celebratory):** teacher composes, taps publish-now-to-feed, content goes to parents immediately with positive WhatsApp notification framing
- **Direct message (sensitive):** teacher composes a direct message to a specific parent, sends immediately, bypasses feed entirely
- **Phone call:** from any direct message thread or child detail view, tap to call via OS dialer with multi-guardian contact selection

---

## 12. Multi-Teacher Attribution Flow

### Default state
Each lesson plan activity row has a default lead teacher (usually the class lead). At start of day, pre-populated. Content captured during these rows attributes to the lead.

### Hand-over flow
If a teacher is absent or hands over mid-day:
1. Assistant (or director) opens the lesson plan
2. Taps the relevant rows from hand-over time onward
3. Taps "I'm leading from now" (or selects a different teacher)
4. Those rows now attribute to that teacher
5. Content captured from that time onward shows "Captured by Teacher Mary"

### Parent-facing display
Parents see "Captured by Teacher [name]" on every piece of content. When the lead teacher is absent, contextual note: "Today's class is led by Teacher Mary in Sarah's absence." Plain language, no organisational jargon.

When the lead is back, normal attribution resumes without historical reference to the absence.

### Director-facing display
Director sees full attribution audit trail: filter by teacher, by activity, by class. Can see content posting frequency per teacher, attendance patterns of teachers themselves, which teachers are systematically posting more or less than peers.

---

## 13. Direct Messaging and Phone Calls

### Quick access to message a parent
From the child detail view (tap a child's avatar from any tab):
- Recent updates for that child
- Action buttons (visually separated into share-to-feed vs. communicate-privately groups)
- Quick access to message, call, log incident, mark unwell

### Multi-guardian contact selection
When initiating a call, the teacher sees the list of guardians for the child with their relationships and any preferred-contact indicators. Teacher picks. Call goes via OS dialer.

In an emergency, the teacher should not waste seconds calling a grandfather in London when there are two parents reachable in Dar. Surfacing the right contact for the right moment is the unlock.

### Structured direct message types
- **Standard direct message** — informal teacher-parent conversation
- **Incident report** — structured form (what happened, when, where, action taken, child's current state, recommended next steps), surfaces in parent's messaging thread as a special card type, requires acknowledgement
- **Health concern** — similar structure for illness, fever, behavioural concerns
- **Pickup request** — "please collect Aisha early" with context

Each typed message has its own composition template, visual treatment in parent's inbox, and back-end record. Director gets read-access for safeguarding (mandatory).

---

## 14. Security and Privacy in UX

### Authentication
- Teacher logs in once at start of shift (SSO from school accounts, or phone-OTP if simpler)
- Session persists through school day (not repeatedly re-entering credentials)
- Auto-logout after end-of-day or configurable inactivity
- Forced logout if device reported lost or stolen (centrally controlled)
- Quick-resume via fingerprint or face-unlock during the day (not full password re-entry)

### Per-action confirmation for sensitive operations
- **Regular publishing (queue):** no confirmation, hourly batch flow handles this
- **Publish now to feed (celebratory):** no confirmation, the action is the confirmation
- **Sending direct message:** send button is confirmation
- **Logging an incident report:** explicit confirmation required (serious record with director notification)
- **Marking child as having a health concern:** explicit confirmation required
- **Removing or unpublishing content already sent:** confirmation with reason
- **Calling a parent:** confirmation showing which guardian is being called (prevents accidental wrong-person calls)

### Audit visibility to the teacher
- Teacher can see their own action history (captures, publishes, messages)
- Cannot see other teachers' direct messages with parents (privacy boundary)
- Can see director-side actions on their content (if director moves or deletes anything)

### Photo and content sandboxing visibility
- Persistent indicator on camera surface: "Photos captured here stay in Hatua only"
- Both a security feature and a trust signal
- Lock screen and biometric quick-resume optimised for school-day workflow

### Handling device loss or teacher departure
- Central admin can revoke teacher's session remotely
- All local cached content wiped on revocation
- Departed teacher's photos and content remain in cloud, attributed correctly, with account deactivated (not deleted) for audit integrity

---

## 15. Empty States and Edge Cases

### Before school day starts
- Now tab shows "First activity starts at 8:30. Review today's plan?" with quick link to Day tab
- Capture buttons available but less prominent

### During breaks / lunch / nap
- Now tab shows current activity ("Nap, 12:00–13:30")
- Capture buttons available but the teacher knows it's a low-capture period
- Direct messaging is more prominent

### Weekend / school holiday
- App opens to a clearly different state ("No school today")
- Optional: review yesterday's content, reply to parent messages
- No urgency, no queue prompts

### Teacher is assistant and lead isn't present
- Day tab clearly shows "You are leading today" with affected rows highlighted
- Capture attribution automatically routes to the assistant
- Notification to director and (optionally) to parents about the change

### Connectivity is poor or absent
- Capture continues working offline
- Queue accumulates locally
- Sync indicator shows status (synced / pending / failed)
- Publishing actions queue locally, execute when connectivity returns
- Teacher sees clearly that they are offline but app is functional

### School-wide events / field trips
- Lesson plan can be flagged as "special day" with different time bands
- Multiple teachers may capture content simultaneously
- Parent notifications may be elevated for special days

---

## 16. Daily Workflow (Composite)

A typical day for a lead teacher using Hatua:

**Morning, before children arrive (10–15 min)**
- Open Hatua, review today's lesson plan
- Adjust time bands or activities as needed
- Publish lesson plan (parents can now see today's schedule)
- Take attendance as children arrive (one tap per absence)

**During morning activities (per hour)**
- Capture content opportunistically: photos via assistant, voice notes from teacher between activities, occasional text observations
- Teacher and assistant share capture responsibility
- All captures go to current hour's draft queue
- Direct messages or calls for urgent matters (illness, injury) bypass the queue

**End of each hour (30–60 seconds)**
- Review draft queue
- Light edits if needed
- Approve, publish to parents

**Lunch / nap break (10–15 min)**
- Catch up on deferred tagging
- Reply to parent direct messages
- Adjust afternoon lesson plan if needed

**Afternoon activities** — same rhythm as morning

**End of day (10–15 min)**
- Final publishing window
- Daily summary composition (voice bullet points → AI synthesis → teacher review)
- Sign off the day

**Total daily teacher overhead from Hatua:** ~30–45 minutes spread across the day, mostly in 1–3 minute bursts. **Comparable to or less than the WhatsApp-group equivalent**, while producing far richer content.

---

## 17. Visual Design Principles (Functional)

This document focuses on functionality. Visual design (colours, fonts, exact spacing) is handled separately during build. The functional design principles that constrain visual choices:

- **Thumb-reachable primary actions** — all frequent actions accessible with one hand
- **Visual distinction between content tracks** — queue, publish-now, and direct-message are visually separated at every decision point
- **Sensitive-vs-positive separation** — incident reports and direct messages live in a visually distinct part of the UI from feed content
- **Status always visible** — current activity, queue size, connectivity, attendance state always glanceable
- **One-handed operation primary** — the teacher is often holding something or supervising children with the other hand

---

## 18. Open Design Questions for Detailed Screen Work

These will be resolved when we sketch detailed pixel-level layouts:

- Exact composition flow detail for voice → transcription → polish → category → tag → publish
- Edit-in-queue UX (single screen with all drafts, or per-draft detail)
- Hand-over flow UX details (how assistant picks rows, how lead is notified)
- Tablet-optimised layout (some schools may use shared tablets at the classroom front desk)
- Offline capture and sync UX detail
- Notification controls for the teacher's own app (don't blanket-notify them about publishes they triggered)
- Battery and storage optimisation (image compression, sync windows, cache management)
- Accessibility (font scaling, screen reader, colour-blind safe palette)
- Visual treatment of multi-teacher attribution in child detail card
- Detailed scanning UX (multi-page work, batch scanning, annotation)
