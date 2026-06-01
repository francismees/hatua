# Hatua — Teacher Web Dashboard Build Guide

**Document:** 07 of blueprint series
**Status:** Foundational architecture and UX structure locked
**Pairs with:** Document 03 (Teacher Mobile Capture App)

---

## 1. Purpose and Positioning

The teacher web dashboard is the **desk-and-seated counterpart** to the Hatua mobile capture app. While the mobile app is for in-the-moment capture during active class supervision, the web dashboard is for the work the teacher does seated, with focused attention, during planning time, lunch, after class, or end-of-week.

The mobile app and web dashboard share the same data model and the same Hatua identity. The teacher logs into both with the same account, sees the same drafts, the same child roster, the same lesson plan, the same direct messages. They are two surfaces of one tool.

The web dashboard targets:
- A teacher seated at a laptop or tablet during a focused work session (10-30 min)
- A teacher reviewing a week or term in retrospect
- A teacher composing longer-form content (weekly summaries, parent communications, lesson plan revisions)
- A teacher onboarding a new school or class structure
- A teacher in a school office, librarian, or admin reviewing class data

The web dashboard is a **Progressive Web App (PWA)** — installable to home screen on phones, tablets, and desktops without going through app stores, with offline-capable caching for the most-used views.

---

## 2. PWA Installability

The web dashboard installs to the device home screen as a Hatua icon, giving the teacher a one-tap entry point that behaves like a native app. This is functionally important for several reasons:

- **No app store friction.** Teachers don't have to install through Google Play or App Store. The dashboard installs via the browser's "Add to Home Screen" prompt.
- **Cross-platform consistency.** The same PWA serves Android, iOS, Windows, macOS, Chromebook. One codebase, one install flow.
- **Offline capability.** Recent data cached for offline review and composition; sync on reconnect.
- **Push notifications.** The PWA can deliver browser-level notifications when new messages or content arrive (subject to OS-level permissions).
- **Updates without app-store review.** New features ship the moment they're released; teachers always get the latest version.

The install prompt appears the first time the teacher accesses the dashboard, with a brief onboarding step explaining the benefits. If declined, the prompt re-surfaces periodically. Once installed, the dashboard opens in full-screen mode like a native app.

---

## 3. Authentication

### OTP via school email
Teachers authenticate via **one-time password (OTP) sent to their school email address**. The flow:

1. Teacher opens Hatua web (browser or PWA)
2. Enters their school email address
3. Receives a 6-digit OTP via email
4. Enters OTP within a short window (5-10 minutes)
5. Authenticated session begins

Why school email:
- Schools control which email addresses are valid teacher accounts, so authorisation is verifiable at the institutional level
- Email is universal and already in active use
- Avoids needing SMS infrastructure for staff authentication (parents already use WhatsApp; staff are different)
- Provides an audit trail (who signed in from where)

### Session duration
**Weekly or biweekly sign-in cadence** for the web dashboard. Once authenticated, the session persists for 7 to 14 days. After that period, the teacher signs in again via OTP.

The mobile app session is separate and persists longer (set at school-administrator level, typically end-of-term or end-of-school-year, with biometric re-auth between days).

### Forced logout
- School administrator can revoke a teacher's web session remotely (e.g., teacher departs, device lost)
- All sessions are auditable from the school admin console
- Locked screens require OTP re-auth, not just biometric (web context is higher-stakes than mobile for some admin actions)

### Multi-device support
Same teacher can be authenticated on mobile (Hatua app), web (PWA), and a backup device simultaneously. Sessions are tracked independently, revokable independently.

---

## 4. Navigation Structure

The web dashboard uses a **left-side navigation rail** with primary sections, since web screens have more horizontal space than mobile. The rail collapses to icons on smaller screens (tablet, narrow browser).

### Primary sections
- **Today** — at-a-glance summary of the day's class status
- **Lesson Plans** — templates, daily instances, weekly view
- **Class** — children, attendance, content per child
- **Inbox** — direct messages, school announcements
- **Content** — full content history, queue, archive (drafts and published)
- **Reports** — weekly summaries, term reports, parent communications
- **Library** *(for librarian role)* — books, lending, reading records
- **Settings** — profile, notifications, sign-out

### Top bar (across all sections)
- Hatua logo (links to Today)
- Current class context (e.g., "Bumblebees - Term 2")
- Quick search (children, content, messages)
- Notifications bell
- Teacher avatar with profile menu

---

## 5. The "Today" Surface — Detailed

The teacher's daily landing view. Designed to give an at-a-glance picture of where the day stands.

### Top section — Daily summary cards
- **Class status today** — present count, absent names, late arrivals, early pickups
- **Content captured today** — count by track (queue, published, direct messages), with thumbnails of most recent items
- **Upcoming activities** — next 2-3 lesson plan items
- **Open action items** — drafts awaiting review, unread parent messages, pending incident acknowledgements

### Middle section — Quick actions
- **Compose observation** — opens the same composer flow as mobile, optimised for keyboard input
- **Open today's lesson plan** — direct link to Lesson Plans section
- **Review queue** — opens current hour's draft queue
- **Message a parent** — opens child picker

### Bottom section — Recent activity feed
- Chronological list of significant events from the past few days (publishings, incidents, parent messages, hand-overs)
- Quick filters by type
- One-click to drill into any item

---

## 6. The "Lesson Plans" Surface — Detailed

The structural spine of the teacher's day, in a desk-friendly format.

### Tabs within section
- **This Week** — week view, all five days at a glance, current day highlighted
- **Templates** — saved lesson plan templates (default week, special days, field trip days)
- **Past Plans** — archive of previous weeks, filterable by term, useful for reviewing what was taught and when

### Week view
- Five columns (Mon-Fri) with activities listed vertically by time band
- Drag-and-drop to reorder activities, extend time bands, swap days
- Right-click or context menu to duplicate, edit, delete activities
- Lead teacher per activity row visible and editable

### Template editor
- Visual composer for building a reusable lesson plan template
- Pre-built starter templates for common Tanzanian preschool rhythms
- Ability to duplicate, rename, archive templates
- Templates can be marked as "default" (used when no specific day's plan exists)

### Publishing
- Publish a day's plan to parents from the week view
- Republishing pushes updates if the plan changes mid-day
- Bulk publish (entire week at once) for teachers who prefer to plan in advance

---

## 7. The "Class" Surface — Detailed

The class roster and per-child management surface.

### Class roster grid
- All enrolled children in the class, displayed as cards
- Each card shows: photo (if consented), name, current attendance status, content volume indicator for the day/week
- Sort and filter by attendance, content volume, recent activity
- Search by name

### Per-child detail view (clicking a child card)
- **Profile** — name, date of birth, enrolled date, photo, medical notes (if recorded), pickup authorisations
- **Today's captures** — content tagged to this child today
- **Recent activity** — content from past 7 days
- **Growth view** — pattern visualisations across developmental categories (synthesised from categorised text cards)
- **Family** — guardians, contact preferences, relationships
- **Communications** — direct message threads with this child's parents
- **Audit** — recent actions involving this child (attribution, edits, pickup events)

### Bulk operations
- Mark multiple children present/absent at once
- Add observation to multiple children at once (group activity tagging)
- Export class data (for end-of-term reports)

### Attendance management
- Day-by-day attendance grid for the week
- Editable cells for late arrivals, early departures
- Pattern detection ("Daniel has been late 3 days this week")
- Export attendance for school admin

---

## 8. The "Inbox" Surface — Detailed

Direct messages, school announcements, incident acknowledgements.

### Thread list
- All message threads chronologically, newest first
- Unread badge per thread
- Visual differentiation by thread type (parent direct, school announcement, system notification, incident acknowledgement)
- Filter by type, by class, by unread

### Thread view (clicking a thread)
- Full conversation history
- Composer at the bottom for replies
- Voice note, attachment, structured-message-type options (incident, health concern, pickup request)
- Director read-access indicator visible (as in mobile app)
- Quick actions: call this parent, view child's profile, view related captures

### Composing a new message
- Select recipient (child, then guardian)
- Compose body (voice or text)
- Optional template (standard, incident, health concern, pickup)
- Send

---

## 9. The "Content" Surface — Detailed

Full content history. The teacher's library of captured material.

### Tabs within section
- **Queue** — current hour's drafts awaiting review (same as mobile Queue tab)
- **Today** — content already published today
- **This week** — week's content, filterable
- **Archive** — all historical content, searchable by date, child, category, type

### List or grid view
- Toggle between list (more detail per item) and grid (more items visible)
- Filter by content type (photo, text, work scan, daily report)
- Filter by child, by activity, by category, by teacher (who captured it)

### Item detail
- Full content view (large photo, full text observation, etc.)
- Tags, attribution, captured timestamp, published timestamp
- Reactions from guardians (with attribution)
- Audit log (edits, retags)
- Edit (if within 30-second post-publication window), delete (with confirmation), unpublish

---

## 10. The "Reports" Surface — Detailed

Longer-form content the teacher composes during desk time.

### Weekly summaries
- Per-class weekly summary composer
- AI-assisted: summarises the week's activities, captures, and observations into a draft summary
- Teacher edits, personalises, publishes
- Sends to all parents in the class

### Term reports (per child)
- Per-child term report composer
- Pulls from the term's captures, attendance, behaviour notes, work scans
- Structured sections aligned with developmental domains (Social-Emotional, Behavioural-Conduct, Learning-Cognitive, Physical-Practical)
- AI-assisted draft, teacher refines
- Published as a formal PDF document to the parents, with a copy in the child's archive

### Parent communications
- Bulk message composer (to all parents of a class)
- For school announcements, event reminders, term schedules
- Subject to school director approval (configurable)

---

## 11. The Librarian Role

If a school has a library, a librarian role exists with access to a **Library** section:

### Books catalogue
- Books inventory: title, author, age range, category, availability
- Add, edit, archive books

### Lending records
- Per-book lending history
- Per-child reading record
- Outstanding loans
- Overdue notifications

### Reading recommendations
- Librarian can recommend books to specific children based on age and interest
- Recommendations surface in the parent app as a Library card

### Integration with the Class surface
- A child's detail card shows their reading history and current loans

This is a v1.5 feature — schools that don't have a library role can ignore the section entirely.

---

## 12. Cross-Device Synchronisation

Captures from mobile, edits from web, publishings from either — all synced in real-time.

### Conflict handling
- Last-write-wins for content edits, per-field
- Audit log records all changes with timestamps
- If two devices edit the same draft simultaneously, the most recent edit wins with notification to the teacher

### Offline behaviour
- Recently-accessed data cached for offline viewing on web
- Compositions and edits queued offline, synced on reconnect
- Sync status visible in the UI

---

## 13. Security and Privacy

### Session integrity
- OTP via school email at session start
- Session locked to the device fingerprint (browser, IP range)
- Session re-authentication required after configurable inactivity
- Suspicious activity (new device, geographic anomaly) triggers re-auth

### Action confirmations
- Same principles as mobile: explicit confirmation for incident reports, calls, unpublishing content, sensitive actions
- Confirmation dialogs explain the consequence and require deliberate action

### Audit visibility
- Teacher can see their own action history
- Cannot see other teachers' direct messages
- Can see director-side actions on their content

### Data export
- Teacher can export their own classroom's data (within school policy)
- Subject to school admin approval

---

## 14. Daily Workflow on Web

**Morning planning (15-30 min before class)**
- Open web dashboard
- Review today's lesson plan
- Adjust activities as needed
- Publish lesson plan
- Review any unread parent messages from yesterday

**Mid-morning break / between activities**
- Quick check on web from staff room laptop
- Review queue, approve drafts
- Reply to any urgent parent messages

**Lunch / nap break (10-20 min)**
- More substantial review of the morning
- Compose any deferred observations
- Reply to parent threads

**End of day (15-30 min)**
- Final publishing window
- Compose daily summary (web is faster for typing if needed)
- Review tomorrow's lesson plan
- Sign out (or remain signed in until next sign-in window)

**Friday afternoon (30-60 min)**
- Compose weekly summaries for parents
- Review class week patterns
- Plan next week's lesson plan adjustments

**End of term (a few hours total over several sessions)**
- Compose per-child term reports
- Review term's content and patterns
- Export records as needed

---

## 15. Open Design Questions

- Exact layout of left navigation rail (icons + labels vs. icons only at narrow widths)
- Drag-and-drop interaction details for lesson plan template editor
- Visual treatment of the Library section's integration with Class
- Bulk message composer approval workflow (which messages need director sign-off)
- Specific PDF formatting for term reports
- Detail of cross-device sync indicators (silent vs. visible status)
- Browser support floor (modern Chrome/Safari/Firefox/Edge; what about older Android browsers?)
- Touch optimisation for tablet PWA mode
- Keyboard shortcuts for power users (teachers using web for fast composition)
- Print-friendly views for offline reports and parent communications
