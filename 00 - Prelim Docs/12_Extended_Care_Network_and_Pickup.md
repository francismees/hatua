# Hatua — Extended Care Network and Pickup Authorisation Build Guide

**Document:** 12 of blueprint series
**Status:** Locked
**Pairs with:** Document 04 (Guardian and Permissions Model), Document 03 (Teacher Mobile Capture App), Document 08 (Director Dashboard)

---

## 1. Purpose

This document governs two related but distinct features:

1. **The extended care network** — how Hatua accommodates the Tanzanian family's actual shape, moving from a "permissions database" framing to a "circle-building" experience
2. **Pickup authorisation** — a safety-critical system for managing who can physically collect a child from school, including pre-authorised regulars, pre-authorised occasionals, and ad-hoc same-day authorisations

These features intersect but are architecturally independent. A grandmother might be in the child's circle (full content visibility) but never do pickup. A driver might be a regular pickup person but have zero content visibility. The two permission sets operate separately.

---

## 2. The Tanzanian Context

Three realities shape this design:

**The care network is larger and more fluid.** A typical Tanzanian upper-middle-class family might have 6-10 people who could legitimately be involved in a child's daily life. Parents are the decision-making core, but the operational care network extends to grandparents in the household, nannies, drivers, aunts, uncles, older siblings, godparents, and trusted neighbours. This is the norm, not the exception.

**Authorisation is often last-minute.** The mother is stuck in traffic. She calls her sister: "Can you pick up Aisha?" The sister hasn't been pre-registered. The school doesn't know her. This happens regularly and Hatua must handle it gracefully.

**Verification is visual, not document-based.** Nobody at a Tanzanian nursery gate checks ID cards. Verification is by face — informal human recognition — and phone confirmation with the parent. A system that requires QR codes or PINs at the gate will feel foreign. A system that shows the school a photo of the expected person and confirms "Parent authorised this pickup at 2:15 PM" will feel natural.

---

## 3. The Extended Care Network — Circle Building

### Reframing from Permissions to Circle

The backend is a permission matrix (Document 04). The parent-facing experience is **building a circle around the child**.

Language throughout the app uses "circle" not "permissions" or "guardians list":

- "Add someone to Aisha's circle"
- "Aisha's circle — 5 people"
- "Who's in Aisha's circle?"

The word "circle" carries the right connotation — inclusive, protective, communal. Culturally resonant in Tanzania where extended family involvement in a child's life is expected and celebrated.

### The Circle View in the Parent App

Inside the School tab's Family card, the parent sees their child's circle visually:

- The child at the centre
- Inner ring: Parents (full access, equal authority)
- Outer ring: Everyone else the parents have invited, with their relationship labels and small status indicators

Status indicators per person:
- Pickup authorised (shield icon or similar)
- Emergency contact (phone icon)
- Content visibility level (eye icon — full, partial, or none)

Tapping any person opens their detail card where the parent can:
- Adjust their visibility and capability permissions (the toggles from Document 04)
- Toggle pickup authorisation on or off
- Designate or remove as emergency contact
- Remove them from the circle entirely

### Guardian Seat Allocation

The base subscription includes **6 guardian seats** (Parents plus other circle members). This accommodates a typical configuration:

- Mother (Parent)
- Father (Parent)
- Grandmother (household, daily involvement)
- Nanny (weekday, daily involvement)
- Aunt (occasional backup)
- Godparent or grandfather

Beyond 6, additional guardian seats are available as a premium add-on per seat. This is where the diaspora upsell lives — grandparents in London, aunts in Doha, godparents in Australia.

**Important:** Pickup-only contacts (Section 5 below) do NOT consume guardian seats. A family driver who does daily pickup but has no interest in the child's content exists only in the pickup system, not in the guardian circle. This keeps the guardian circle meaningful — people who actually participate in the child's Hatua life — while accommodating the operational reality that some people in the care network are logistics-only.

The 6-seat limit is the starting point and may be adjusted based on real usage patterns post-launch.

### Post-Onboarding Circle Building

Circle building is NOT part of the initial onboarding flow (see Document 10). It surfaces as contextual prompts after the parent has experienced value:

- Day 1-2: "Would Aisha's other parent like to see this too?"
- Day 3-5: "Grandma would love this moment — want to add her to Aisha's circle?"
- Ongoing: discoverable in School tab → Family card at any time

This ensures circle invitations are emotionally anchored in real content, not abstract configuration during cold setup.

### A Child's Progress Is Celebrated at a Group Level

The circle is not just a permissions structure — it enables shared celebration. When a parent hearts a photo, everyone in the circle with content visibility sees "Mom hearted this." When a milestone is pinned, everyone eligible sees it. The circle creates a communal experience of the child's development.

Future features (post-v1) may include:
- "Share to circle" — broadcast a highlight to all circle members at once
- Circle-level reactions (the whole family celebrating a milestone together)
- Circle activity feed (who has been engaging, who hasn't opened the app recently)

These are v1.5+ ideas. The v1 foundation is the circle structure, the visual representation, and the permission matrix underneath.

---

## 4. Pickup Authorisation — Pre-Authorised

### Two Pre-Authorised Scenarios

**Scenario A: Regular pickup.** The nanny picks up Aisha every day at 3 PM. The school knows her. She's been doing this all term. This should be completely frictionless.

**Scenario B: Occasional pickup.** Grandmother picks up Aisha on Fridays. She's registered in the system, the school knows her, but she doesn't come every day.

### Parent Configuration for Pre-Authorised Pickup

When a parent adds someone to the child's circle (or separately as a pickup-only contact), they can toggle "Authorised for pickup." If toggled on, the parent provides:

- **Name** (required)
- **Relationship to child** (required)
- **Phone number** (required)
- **Photo** (required — taken within the app by the parent, or uploaded from gallery)

The photo is mandatory for all pickup-authorised people. It is the primary verification tool for school gate staff.

Optional additions:
- Time or day restrictions: "Authorised on Mondays, Wednesdays, and Fridays only" or "Not authorised before 2:00 PM"
- Notes: any additional context ("Usually arrives in a blue Toyota", "Nanny — comes every weekday")

The parent can toggle pickup authorisation on or off at any time. Changes are reflected in the school's pickup console immediately.

### What the School Sees for Pre-Authorised People

The school's pickup console (accessible from the teacher mobile app and the web dashboard) shows, for each child:

- Child's name and photo
- List of currently authorised pickup people:
  - Name
  - Relationship
  - Photo
  - Whether regular or occasional
  - Any day/time restrictions
  - Any notes from the parent

This list is updated in real-time as parents modify authorisations.

---

## 5. Pickup-Only Contacts (Not Guardians)

Some people in the care network do pickup but have no interest in or need for content visibility. The family driver. A trusted neighbour. An older sibling who's helping out.

**Pickup-only contacts:**
- Exist only in the pickup authorisation system
- Have no app access
- Have no content visibility
- Receive no notifications beyond pickup-related ones
- Do NOT count against the 6 guardian seat limit
- Are configured by the parent in the same pickup authorisation flow

The parent adds a pickup-only contact from the School tab → Family card → "Add a pickup person" (distinct from "Add to circle"). The required information is the same:
- Name, relationship, phone number, photo (all required)
- Optional day/time restrictions and notes

Pickup-only contacts appear in the school's pickup console alongside guardian-circle members who have pickup authorisation. The school sees no distinction — both are simply "authorised to collect [Child name]."

---

## 6. Pickup Authorisation — Ad-Hoc Same-Day

### The Scenario

The mother is stuck in traffic. She calls her sister Fatma: "Can you pick up Aisha?" Fatma has never been to the school before. The mother needs to authorise Fatma for today — right now, from her phone.

### The Parent Flow

1. Parent opens Hatua, goes to the School tab
2. Taps "Authorise a pickup today" (prominent action, easy to find in a rush)
3. Enters the person's name (required)
4. Enters the person's phone number (required)
5. Takes or uploads a photo of the person (required — mandatory for ad-hoc pickups because the school has never seen this person)
6. Optionally adds a note ("My sister Fatma, wearing a blue dress, driving a white Toyota")
7. Confirms

**No time window selection.** The authorisation is valid for the remainder of that school day — from the moment of confirmation until the school's standard pickup window closes. The parent does not set a custom window because:
- Pickup time is generally the school's pickup time, not a parent-defined slot
- If the authorised person arrives slightly late, they should not be turned away because a window expired
- Simplicity: one decision (authorise or not), not three decisions (authorise + start time + end time)

**The authorisation expires automatically** at the end of the school day. It does not persist to the next day. If the parent wants Fatma to be a regular pickup person, they add her separately.

### What the School Sees Immediately

The school's pickup console updates in real-time. The moment the parent confirms the ad-hoc authorisation:

- The teacher and gate staff see a notification: "[Parent name] has authorised [Fatma] to pick up [Child name] today"
- Fatma's details appear on the child's authorised pickup list for today, clearly marked as "Ad-hoc — today only"
- Fatma's photo, name, relationship, and any notes are visible
- The authorisation timestamp is visible ("Authorised by [Parent name] at 2:15 PM")

### Teacher Confirmation at Pickup

When Fatma arrives at the school:

1. Gate staff or teacher opens the pickup console
2. Finds the child
3. Sees Fatma on the authorised list with her photo
4. Visually confirms the person matches the photo
5. Taps "Confirm pickup by [Fatma]"
6. The system records: child, person who collected, timestamp, confirming staff member, authorisation type (ad-hoc)

### Parent Notification After Pickup

Both parents (if both are in the system) receive a notification:

"[Child name] was picked up by [Fatma] at 3:12 PM, confirmed by [Teacher Sarah]"

This closes the loop. The parent knows their child is collected, by whom, and that the school verified the person.

### Co-Parent Notification on Ad-Hoc Authorisation

When one parent creates an ad-hoc authorisation, the other parent is notified immediately:

"[Parent name] has authorised [Fatma] to pick up [Child name] today"

This is informational. It does not require the other parent's approval — either parent can independently authorise a same-day pickup. The notification ensures awareness, not veto power. This is consistent with the enabler principle (Document 04): parents act independently on day-to-day operational matters.

### Promoting Ad-Hoc to Recurring

After an ad-hoc pickup, the parent sees a contextual prompt the next day:

"Fatma picked up [Child name] yesterday. Want to make her a regular pickup person?"

If yes: Fatma becomes a pickup-only contact (no guardian seat consumed, no content access). Her photo, name, and details are already captured from the ad-hoc flow — no re-entry needed.

If the parent wants to go further and add Fatma to the child's circle with content visibility, they can promote her to a full guardian — which does consume a seat.

This creates a natural progression:
- **One-time ad-hoc** → expires at end of day
- **Recurring pickup-only** → permanent pickup authorisation, no content access, no seat consumed
- **Full guardian** → content access, app access, seat consumed

Each step is the parent's choice.

---

## 7. Non-Authorised Person at the Gate

When someone arrives to collect a child and is NOT on the authorised list:

### What the School Sees

The staff member searches for the child in the pickup console. The authorised list does not include the person standing in front of them. The system shows:

- "This person is not on [Child name]'s authorised pickup list"
- Two action buttons:
  - **"Call parent to verify"** — one-tap call to the child's primary contacts (Parents), in order of preferred contact
  - **"Request parent authorisation via Hatua"** — sends the parent a push notification and WhatsApp message

### In-App Verification Flow

If the staff taps "Request parent authorisation via Hatua":

1. The parent receives an immediate notification: "Someone at [School name] is requesting to pick up [Child name]. Please confirm or deny."
2. The parent opens the app (or taps the deep link from WhatsApp)
3. They see: the staff member's description of the person (name if provided, physical description), the school's request, and the timestamp
4. Three actions:
   - **Approve** — the school sees approval instantly. The child can be released. The event is logged.
   - **Deny** — the school sees denial. The child is NOT released. The event is logged.
   - **Call the school** — one-tap call for the parent to speak directly with staff

### The Non-Negotiable Rule

**The child is never released to an unverified person.** If the parent is unreachable and the person is not on the authorised list, the school holds the child until contact is made. No exceptions. This is a safeguarding absolute that Hatua enforces at the system level.

If neither parent is reachable, the system escalates to designated emergency contacts (Section 8).

---

## 8. Emergency Contact Hierarchy

Separate from pickup authorisation, each child has an emergency contact hierarchy. This is used when the school needs to reach the family urgently — child is unwell, injured, or there's a school emergency.

### Structure

The parent configures the hierarchy:

1. **Primary contacts** — both Parents by default. Called first.
2. **Emergency contacts** — explicitly designated by Parents from within the child's circle or pickup-only contacts. Called if primary contacts are unreachable after a configured time window (default: 15 minutes).

The emergency contact designation is a separate toggle from pickup authorisation. A grandmother might be an emergency contact (call her if you can't reach us) but not a pickup person (she doesn't drive). A driver might be a daily pickup person but not an emergency contact.

### Emergency Contact Information

For each emergency contact, the parent provides:
- Name (required)
- Relationship (required)
- Phone number (required)
- Order of priority (if multiple emergency contacts — who should the school call first after the parents?)

### How the School Uses It

When a teacher needs to contact a parent urgently (via the direct message + phone call flow in Document 03), the system:

1. Attempts to reach Parent contacts (in order of preferred contact)
2. If both Parents are unreachable after the configured window, surfaces the emergency contact list to the teacher
3. Teacher calls the next emergency contact in priority order
4. Each attempt is logged with timestamp and outcome

The emergency contact does not need to be a Hatua user. They just need to be reachable by phone. Their presence in the system is purely for the school to have a verified phone number to call.

---

## 9. Teacher and Director Pickup Console

### Teacher Mobile App — Pickup View

Accessible from the Children tab or as a dedicated "Pickup" entry during the school's pickup time window.

**The pickup view shows:**
- List of all children in the teacher's class, sorted by:
  - Children not yet collected (top)
  - Children already collected (bottom, greyed)
- For each child not yet collected:
  - Child's name and photo
  - List of authorised pickup people for today (with photos, relationships, and any notes)
  - Ad-hoc authorisations highlighted with "Today only" badge
  - "Not on list?" action button for non-authorised arrivals

**When a pickup person arrives:**
1. Teacher finds the child
2. Views the authorised list
3. Visually confirms the person matches the photo
4. Taps "Confirm pickup by [name]"
5. System records the event
6. Parents notified

**When all children are collected:**
The pickup view shows a completion state. The teacher can close out the day.

### Director Dashboard — Pickup Audit

The director's Safeguarding section includes a pickup audit view:
- All pickup events for the day/week/term
- Filterable by class, child, pickup person, staff member who confirmed
- Flagged events: non-authorised person arrivals, denied requests, unreachable parents
- Exportable for safeguarding compliance

---

## 10. Data Model Additions

### Pickup-related entities

**PickupContact**
- `contact_id`
- `child_id`
- `family_id`
- `name`
- `relationship`
- `phone_number`
- `photo_url` (required)
- `contact_type` (enum: guardian_with_pickup, pickup_only)
- `authorisation_type` (enum: permanent, day_restricted, ad_hoc)
- `day_restrictions` (nullable; array of weekdays)
- `notes` (nullable)
- `created_by_guardian_id`
- `created_at`
- `expires_at` (nullable; for ad-hoc authorisations, set to end of school day)
- `is_active` (boolean)

**PickupEvent**
- `event_id`
- `child_id`
- `pickup_contact_id`
- `confirmed_by_teacher_id`
- `timestamp`
- `authorisation_type` (enum: pre_authorised, ad_hoc, real_time_parent_verified)
- `notes` (nullable)
- `audit_trail` (full event log)

**EmergencyContact**
- `contact_id`
- `child_id`
- `family_id`
- `name`
- `relationship`
- `phone_number`
- `priority_order` (integer; lower = higher priority)
- `designated_by_guardian_id`
- `created_at`
- `is_active` (boolean)

**PickupVerificationRequest** (for non-authorised arrivals)
- `request_id`
- `child_id`
- `school_id`
- `requesting_staff_id`
- `person_description` (free text from staff)
- `status` (enum: pending, approved, denied, expired)
- `responded_by_guardian_id` (nullable)
- `responded_at` (nullable)
- `created_at`
- `expires_at`

---

## 11. Privacy and Safeguarding

### Photo storage for pickup contacts
- Photos of pickup contacts are stored securely, encrypted at rest
- Accessible only to: parents who added them, school gate staff and teachers during pickup, school director via safeguarding audit
- Photos are NOT visible to other parents, other families, or other children's circles
- When a pickup contact is removed, their photo is retained for the audit trail per data retention policy, then deleted after the regulatory window

### PDPA considerations
- Pickup contact photos and phone numbers are personal data under Tanzania PDPA
- Consent is provided by the parent who adds the contact (implicit in the act of adding them for child safety purposes)
- The pickup contact themselves should ideally be informed that their photo and phone number are stored — when a parent adds someone via ad-hoc authorisation, the system sends the contact a brief SMS or WhatsApp: "[Parent name] has authorised you to pick up [Child name] from [School name] today. Your photo has been shared with the school for verification. Questions? Contact [Parent name] or Hatua support."
- Right-to-erasure: if a contact requests their data be deleted, their pickup authorisation is revoked and their photo/phone removed, with a note in the audit log

### Safeguarding audit
- Every pickup event, every authorisation (pre-authorised, ad-hoc, real-time verification), every denied request is logged immutably
- Accessible to the director and (for compliance purposes) to Hatua's internal team
- Exportable for regulatory audit or legal proceedings if needed

---

## 12. Notifications Summary

### Parent notifications
- Ad-hoc authorisation created by co-parent: immediate notification to the other parent (informational, no veto)
- Child collected: "[Child name] was picked up by [name] at [time], confirmed by [Teacher name]"
- Non-authorised person at gate: immediate notification with approve/deny/call options
- Emergency escalation: "We're trying to reach you about [Child name]. Please call [School name] urgently."

### Teacher/staff notifications
- Ad-hoc authorisation received: "[Parent name] has authorised [name] to pick up [Child name] today"
- Real-time parent approval received: "[Parent name] has approved pickup by [person description]"
- Real-time parent denial: "[Parent name] has denied the pickup request. Do not release [Child name]."

### Pickup contact notifications
- Ad-hoc authorisation: SMS or WhatsApp to the contact informing them their photo and details have been shared with the school for today's pickup (privacy transparency)

---

## 13. Edge Cases

### Parent is unreachable for non-authorised pickup
System escalates to emergency contacts. If emergency contacts are also unreachable, the school holds the child and Hatua's CS team is alerted for manual intervention support.

### Both parents disagree about a pickup contact
One parent adds a contact; the other removes them. The enabler principle applies: the most recent action by either parent takes effect. Both actions are logged. Hatua does not mediate — it documents.

### Pickup contact's phone number changes
The parent updates the contact's details from the circle/pickup management view. The school sees updated information immediately.

### Child moves classes mid-year
Pickup authorisations follow the child, not the class. If Aisha moves from Bumblebees to Butterflies, all her pickup contacts remain authorised. The new class's teachers see them immediately.

### School has a dedicated gate person who isn't a teacher
The pickup console is accessible to any staff member with the "gate" or "admin" role, not only teachers. The director assigns this role.

### Multiple children from the same family
A nanny authorised to pick up Aisha is also authorised to pick up her brother Daniel if the parent has configured it for both children. The pickup console groups siblings: "Fatma is here to collect Aisha and Daniel."

### Term transition
Pre-authorised permanent contacts carry over to the new term. The parent is prompted at term start: "Review Aisha's pickup contacts for the new term" with a one-tap confirm-all or edit option. This prevents stale authorisations from persisting indefinitely.

### Divorced parents and pickup
Either parent can independently add or remove pickup contacts. Both are notified of changes. If one parent removes a contact the other added, the action takes effect and is logged. The other parent sees the change and can re-add if they choose. Hatua does not arbitrate — it documents.

---

## 14. Integration with Other Hatua Systems

### Attendance
When a child is confirmed as picked up, their attendance status automatically updates to "Collected at [time] by [name]." This flows into the daily attendance record visible to the teacher, director, and parents.

### Daily story
The pickup event can optionally appear as the final card in the child's daily story: "Aisha was picked up at 3:12 PM by Grandma." This is a routine card auto-generated from the pickup event — warm, factual, part of the day's narrative. Configurable by the school (on by default).

### Direct messaging
If a pickup-related issue arises (non-authorised person, delayed collection, child not collected by closing time), the teacher's direct messaging flow is immediately available with the parent's contacts pre-surfaced.

### Director safeguarding dashboard
All pickup events, authorisations, verifications, and denials are surfaced in the director's Safeguarding section alongside incident reports and message audit trails.

---

## 15. Open Design Questions

- Exact visual design of the circle view (how to represent inner/outer rings cleanly on mobile)
- Pickup console layout optimisation for gate staff who may be using a phone, not a tablet
- Photo quality requirements for pickup contacts (minimum resolution, face clearly visible)
- Offline pickup confirmation (what happens if the school's internet is down during pickup time)
- Biometric or secondary verification layer for highest-security schools (fingerprint at gate — probably v2+)
- How to handle schools that currently use a physical sign-out book (transition period)
- Notification fatigue for families with multiple children (does the parent get one "all children collected" notification or one per child?)
- Cultural sensitivity of photo requirements for contacts who may have religious or personal objections to being photographed
- The exact SMS/WhatsApp copy sent to ad-hoc contacts informing them their photo has been shared
- Term-transition prompt timing and frequency
