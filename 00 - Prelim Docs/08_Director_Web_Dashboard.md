# Hatua — Director Web Dashboard Build Guide

**Document:** 08 of blueprint series
**Status:** Foundational architecture and UX structure locked
**Pairs with:** All other documents (the director is the school-level orchestrator)

---

## 1. Purpose and Positioning

The director web dashboard is the **school's command center**. It serves the head teacher, principal, or owner-operator of a Tanzanian private nursery — the person who runs the institution and is ultimately accountable for both content quality and operational health.

The director is the single most important user in the school-engagement model. Without their active engagement, the five school-engagement mechanisms fail. The dashboard must give them clear visibility, easy action, and a sense of control over their institution's life on the platform.

The director's job-to-be-done with Hatua is:
- Monitor content quality across teachers and classes
- Intervene when a class or teacher is falling behind
- Communicate with parents at the school level
- Oversee safeguarding (read-access to all parent-teacher messages)
- Manage staff, classes, and enrolment
- Track parent satisfaction and engagement
- Approve sensitive operations (bulk parent messages, school-wide announcements)
- Review school-level metrics that inform commercial decisions (enrolment, retention)

This is a higher-stakes surface than the teacher dashboard. The director's actions affect multiple classes and dozens-to-hundreds of families.

---

## 2. PWA Installability

The director dashboard is a Progressive Web App, installable to home screen like the teacher dashboard. The same architectural rationale applies:

- No app-store friction
- Cross-platform (desktop, tablet, phone)
- Offline-capable for recent views
- Browser-level push notifications
- Updates ship without app-store review

Most directors will install the PWA on both a desktop (office work) and a phone (mobile reference during the day). The PWA experience is identical across devices, with responsive layout for screen size.

---

## 3. Authentication

### OTP via school email
Same authentication model as teachers. The director signs in with their school email, receives an OTP, enters it within the time window, and is authenticated.

### Higher session security
- **Weekly sign-in cadence** for directors (vs. weekly-or-biweekly for teachers)
- Sensitive operations (staff revocation, bulk messaging, certification responses) require **fresh OTP** even within an active session — re-auth on demand
- All director sessions are auditable; the director themselves can see their session history

### Multi-school directors
A director who oversees multiple schools (chain-owner scenario) can switch context between schools without re-authenticating. School context is visible in the top bar at all times.

---

## 4. Navigation Structure

Left-side navigation rail with primary sections:

- **Overview** — at-a-glance school health
- **Classes** — all classes, teacher assignments, content quality
- **Teachers** — staff roster, performance, attendance
- **Children & Families** — enrolment, parent engagement, family communications
- **Safeguarding** — read-access to direct messages, incident reports, alerts
- **Communications** — school-wide announcements, parent bulk messaging
- **Reports** — weekly health digest, monthly summary, term reports
- **Settings** — school profile, staff management, integrations, audit log

Top bar across all sections:
- Hatua logo
- School name (with context switcher for multi-school directors)
- Quick search
- Notifications bell
- Director avatar with profile menu

---

## 5. The "Overview" Surface — Detailed

The director's daily landing view. Designed to provide a glanceable picture of school health in under 30 seconds.

### Top section — Headline metrics
Four large metric cards:
- **Content posted today** (count, with trend vs. last week)
- **Parent satisfaction this week** (aggregate score with movement indicator)
- **Attendance today** (% present across all classes)
- **Active subscriptions** (count of paying families, trend)

### Middle section — Attention items
Things that need the director's eye today, with one-click drill-in:
- **Classes with low content output** ("Bumblebees has had 3 posts today vs. school avg of 8")
- **Children with no content this week** (named list)
- **Unread parent messages** (pending response count, per teacher)
- **Pending incident acknowledgements** (from parents who haven't acknowledged reports)
- **Pending approvals** (any teacher actions awaiting director sign-off)

### Lower section — Daily digest
- Day's significant events (publishings, incidents, hand-overs)
- Filterable by category
- Helps the director understand what happened today without reading every notification

### Daily digest email/WhatsApp
For directors who don't open the dashboard daily, the same overview is delivered as a morning email or WhatsApp message:
- Key metrics
- Attention items with names
- Link to dashboard for deeper review

This ensures even non-dashboard-fluent directors get the operational visibility.

---

## 6. The "Classes" Surface — Detailed

All classes in the school, their teaching teams, their content quality.

### Classes grid
- Each class as a card showing: name, lead teacher, assistant teachers, enrolled children count, content output this week, parent satisfaction score
- Sort by name, enrolment, content output, satisfaction
- Filter by age group, by teacher

### Class detail view (clicking a class)
- **Roster** — children enrolled in this class
- **Teaching team** — current lead and assistants, with handover history this week
- **Lesson plans** — view (not edit) the class's current and past lesson plans
- **Content output** — chart of posting frequency across the past month, by content type
- **Parent engagement** — % of parents opening the app, reacting to content, responding to messages
- **Incidents this term** — log of incident reports, with acknowledgement status
- **Parent satisfaction trend** — score over time with annotations on key events

### Bulk operations
- Reassign teachers across classes
- Merge or split classes (term transitions)
- Archive classes (end of term)

### Peer benchmarking (v1.5)
- Anonymous comparison with other classes in the school
- Once we have density of 20+ schools, anonymous comparison with other schools' equivalent classes

---

## 7. The "Teachers" Surface — Detailed

Staff roster, performance, and management.

### Teachers grid
- Each teacher as a card showing: name, role (lead/assistant/admin/etc.), class assignments, content posting frequency, parent satisfaction (for content they captured), session activity
- Filter by role, by class, by activity level

### Teacher detail view
- **Profile** — name, email, phone, photo, role, hire date
- **Class assignments** — current and historical
- **Content posting frequency** — chart over time
- **Parent satisfaction for this teacher's content** — score with trend
- **Recent direct messages** — count and patterns (not content, that's safeguarding)
- **Attendance** — teacher's own attendance, including absences and hand-overs
- **Session activity** — last sign-in, devices, audit of significant actions

### Management actions
- Invite a new teacher (sends OTP to their school email)
- Revoke a teacher's session (immediate, with data wipe on device)
- Change a teacher's role (lead to assistant, or vice versa)
- Reassign teacher across classes
- Deactivate a teacher (after departure — preserves their content attribution for audit integrity)

### Performance dashboards
- Posting frequency rankings (private to director; not gamified across staff)
- Identifying teachers who consistently outperform or underperform school average
- Hand-over frequency (which teachers cover absences most often)

---

## 8. The "Children & Families" Surface — Detailed

Enrolment, parent engagement, family-level visibility.

### Children grid
- All enrolled children across all classes
- Filter by class, by age, by enrolment status, by content volume, by parent engagement
- Search by name

### Child detail view (clicking a child)
- **Profile** — full record
- **Family** — guardians with relationships, contact preferences, app activity
- **Class & teachers** — current assignment, history
- **Content portfolio** — all captures, organised by week and type (read-only for director; teacher attribution preserved)
- **Communications** — direct message threads (read-only via safeguarding access)
- **Incidents** — log of incident reports involving this child
- **Subscription status** — billing state, payment history

### Family-level view
- View the family as a unit: parents, guardians, children at the school
- Subscription state and history
- Combined content volume across multiple children (if more than one enrolled)
- Family engagement metrics

### Enrolment management
- Add a new child (link to existing family or create new)
- Move children between classes
- Mark withdrawal (preserves data per retention policy)
- Bulk enrolment for new term (CSV upload or per-child entry)

---

## 9. The "Safeguarding" Surface — Detailed

The director's read-access to parent-teacher communications, plus incident oversight.

### Direct message read-access
- List of all direct message threads between any teacher and any parent at the school
- Filter by teacher, by class, by child, by message type (standard, incident, health, pickup)
- Filter by recency
- **Cannot reply or interject** — read-only; director's role is oversight, not participation (unless they are also a teacher in some classes)

### Incident reports
- All incident reports filed at the school, with status (acknowledged, pending acknowledgement, escalated)
- Filter by severity, by teacher, by class, by date
- Director can add internal notes to an incident (visible to other directors and admin, not parents or teachers)
- Director can escalate an incident to formal review

### Health concerns
- All health concern messages, similarly catalogued
- Patterns visible (e.g., multiple health concerns from one class might suggest an outbreak)

### Alerts and escalations
- Configurable triggers for director-level alerts:
  - Any incident report involving a serious injury or hospital referral
  - Multiple incidents involving the same child in a short period
  - Repeated parent messages with negative sentiment
  - Teacher posting frequency drops below threshold for a sustained period

### Audit log access
- Full school-level audit log
- All actions taken by all teachers, the director themselves, and admin
- Searchable, exportable

---

## 10. The "Communications" Surface — Detailed

School-wide announcements and parent bulk messaging.

### School announcements
- Compose a school-wide announcement (term schedule, holiday closure, event, policy change)
- Deliver via app inbox, WhatsApp, optional SMS for critical
- Schedule for future delivery
- Pin to top of all parents' School tab inbox until acknowledged
- Track acknowledgement rate

### Bulk parent messaging
- Compose a message to all parents of a specific class, age group, or the whole school
- Filter by enrolment status, by language preference (when Swahili ships)
- Send via app + WhatsApp
- Templates for common messages (term start, parent-teacher conference, event reminders)

### Teacher-initiated bulk messages (approval workflow)
- Some bulk messages from teachers require director approval before sending
- Director sees pending approvals, reviews content, approves or requests revision
- Sensitive or school-wide implications gated by this approval

### Communication audit
- All school-level communications logged
- Delivery and acknowledgement metrics per message
- Used for compliance, for refining communication strategy

---

## 11. The "Reports" Surface — Detailed

Aggregated school-level reporting.

### Weekly health digest
- Auto-generated weekly summary of school metrics
- Delivered as email/WhatsApp Monday morning
- Available in-dashboard as a navigable report
- Sections: content output, parent satisfaction, attendance, incidents, communications, finance summary

### Monthly summary
- Deeper monthly view with trends and patterns
- Comparative views (this month vs. last, this term vs. last term)
- Used for management meetings, board reporting

### Term reports
- End-of-term aggregate report
- Per-class summaries, per-teacher performance, overall school health
- Exportable as PDF for sharing with school owners or trustees

### Custom reports
- Director can compose custom date-range reports
- Configurable sections (which metrics to include)
- Export to PDF or CSV

### Compliance reports
- Annual safeguarding summary (incidents, response times, escalations)
- Audit log exports for legal or regulatory requirements
- PDPA data subject request responses (when a parent requests their data)

---

## 12. The "Settings" Surface — Detailed

School profile, staff management, integrations, certification status.

### School profile
- School name, logo, branding (used in watermarks)
- Location, contact details
- Public showcase page (the school's marketing surface)
- Description and operating model

### Staff management
- Full teacher and staff roster
- Add/invite, role assignments, removals
- Audit of staff changes

### Class structure
- Define classes, age groups, capacity
- Create classes for new terms
- Archive classes

### Integrations
- WhatsApp Business account setup and verification
- Mobile money configuration (M-Pesa, Tigo Pesa, etc.)
- Email integration for OTP delivery
- Calendar integration (Google Calendar, Outlook) for term dates

### Certification status (year 2-3)
- Current certification status (certified, pending, lapsed)
- Performance metrics relative to certification threshold
- Renewal date
- Marketing collateral access (certified-school badge, etc.)

### Notification preferences
- Director's own notification settings
- Daily digest cadence
- Alert triggers and thresholds

### Audit log
- School-level audit log access
- Search, filter, export

---

## 13. Multi-School Directors

For directors who oversee multiple schools (chain owners, area managers):

- School context switcher in the top bar
- Cross-school dashboard view (all schools at a glance)
- Comparative metrics across schools
- Consolidated reports
- Each school's data remains isolated; no cross-school data leakage

This is a v1.5 feature — v1 supports single-school directors with multi-school being a roadmap item once we have customers who need it.

---

## 14. Daily Workflow for the Director

**Morning (10-15 min)**
- Open dashboard or check digest email
- Review Overview metrics
- Address any attention items (low-content classes, pending acknowledgements)
- Skim direct messages from yesterday for safeguarding patterns

**Mid-day (5-10 min, optional)**
- Quick check on day's content output
- Respond to any flagged alerts

**End of day (10-20 min)**
- Review day's events
- Approve any pending teacher actions
- Reply to escalated parent communications
- Plan any school-wide communications for tomorrow

**Weekly (30-60 min)**
- Review weekly digest
- Class-level review (which classes need intervention)
- Teacher performance review
- Compose any weekly parent communications

**Monthly (1-2 hours)**
- Monthly summary review
- Board or owner reporting
- Strategic adjustments (staff assignments, class structure, marketing)

**Term-end (a few hours over several sessions)**
- Term reports per class
- Staff appraisals (using Hatua performance data)
- Enrolment management for next term
- Certification review (year 2-3)

---

## 15. Security and Privacy

### Heightened auth for sensitive operations
- Staff removal: requires fresh OTP
- Bulk messaging to all parents: requires fresh OTP
- Audit log export: requires fresh OTP
- Certification responses: requires fresh OTP

### Action confirmations
- All major changes (staff revocation, enrolment changes, etc.) require explicit confirmation with consequence explanation

### Boundary: director cannot impersonate teachers
- Director cannot post content as a teacher
- Director cannot send direct messages as a teacher
- Director's actions are always attributed to them in the audit log

### Boundary: director cannot edit parent data
- Director can view parent and family data
- Director cannot modify guardian permissions, family billing, or subscription details
- Family-level changes are made by parents themselves

### Data export controls
- Director can export school-level data
- Cannot export individual family data beyond what's necessary for legitimate school operations
- PDPA-compliant data subject responses handled through a separate, audited flow

---

## 16. Open Design Questions

- Exact layout of Overview attention items (cards vs. lists)
- Drill-down depth from class card to individual incident
- Bulk operations UX for managing many children at once
- Visual treatment of safeguarding read-access (clearly marked as read-only)
- Approval workflow UX for teacher-initiated bulk messages
- Term reports PDF formatting and template options
- Multi-school dashboard layout (when v1.5)
- Custom report builder UX
- Push notification strategy (which alerts trigger browser/PWA notifications)
- Mobile-optimised director view (phone-based dashboard use during the day)
