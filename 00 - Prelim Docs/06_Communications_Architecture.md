# Communications Architecture

**Document:** 06 of blueprint series
**Status:** Three publishing tracks locked; notification and message-type details locked

---

## 1. The Core Principle

**The Feed is an emotionally protected space.** Parents must be able to open the app at any time without fear of distressing content. Sensitive matters (incidents, injuries, illness, behavioural concerns) reach parents through a private channel — direct messaging — where they can read, react, and respond appropriately without public-feed framing.

This principle splits content into **three distinct publishing tracks**, each with its own visibility rules, notification treatment, and audit trail.

---

## 2. The Three Publishing Tracks

### Track 1: Hourly Queue (default)

Regular day content. Photos, text observations, work scans, voice notes, daily reports captured throughout the school day.

**Flow:**
1. Teacher captures content during the day
2. Content enters the current hour's draft queue
3. At the hour boundary, system prompts teacher: "You have N items ready to publish. Review and approve?"
4. Teacher takes 30–60 seconds to review the queue, taps approve
5. Content publishes to relevant child Feeds
6. Parents receive a single batched WhatsApp notification per hour: "Aisha has new updates"
7. 30-second post-publication edit window for the teacher

**Where it appears:** Child's daily story (Feed tab), categorised in Growth synthesis (background)

**Notification treatment:** Hourly batched WhatsApp notification, deep-linked to the child's story

### Track 2: Publish Now to Feed (celebratory only)

Specifically for breakthrough moments and notable achievements. First time tying shoes. First complete sentence. Led the class in song. Moments that warrant immediacy and positive framing.

**Flow:**
1. Teacher captures content
2. Teacher selects "Publish now to feed" instead of queueing
3. Content publishes to the relevant child Feed immediately
4. Parent receives an immediate WhatsApp notification with positive framing: "Aisha had a special moment! Tap to see"
5. Same 30-second post-publication edit window applies

**Where it appears:** Child's daily story (Feed tab), highlighted as a featured moment

**Notification treatment:** Immediate, positively-framed WhatsApp message with deep link

**Important:** This track is for celebratory urgency only, **never for sensitive matters**.

### Track 3: Direct Message (sensitive)

Incidents, injuries, illness, behavioural concerns, pickup requests, and any private parent-teacher communication. **Never appears on the Feed.**

**Flow:**
1. Teacher composes a direct message to a specific parent (selected from the child's guardian list)
2. Message goes through the messaging system with mandatory school director read-access
3. Parent receives an immediate WhatsApp notification (or in-app push if WhatsApp is unreachable)
4. Phone call escalation available with one tap from the message thread, via OS dialer with multi-guardian contact picker

**Where it appears:** Parent's School tab inbox, marked as a direct message (with director-visible disclosure)

**Notification treatment:** Immediate WhatsApp notification, can be escalated to phone call

---

## 3. Direct Message Types

The messaging system supports multiple typed messages, each with its own composition template and visual treatment in the parent's inbox.

### Standard direct message
Informal teacher-parent conversation. Free text, voice notes, or photos shared 1-to-1 (with director read-access).

### Incident report
Structured form capturing:
- What happened (free text)
- When (auto-populated)
- Where on the body (optional body diagram for injuries)
- Action taken (first aid, observation, sent home, etc.)
- Child's current state
- Recommended next steps for parent
- Whether parent acknowledgement is required

Surfaces in parent's inbox as a special card type. Often requires explicit parent acknowledgement. Director gets immediate notification (in addition to standard read-access).

### Health concern
Similar structured form for illness, fever, behavioural concerns. Less acute than incident report but still requires parent attention.

### Pickup request
"Please collect Aisha early" with context (illness, scheduled appointment, school closure). Direct, brief, immediate notification.

### Behavioural concern
For matters requiring private discussion of behaviour patterns rather than feed celebration. Direct conversation between teacher and parent, with director read-access.

---

## 4. Director Read-Access

The school director has read-access to all parent-Guardian-to-teacher message threads. **Mandatory** and not parent-configurable.

**Disclosed** on every direct message thread with a small persistent banner or icon: "Visible to school director for safeguarding."

This is a safeguarding default that schools enforce as a condition of platform use. Parents are informed at onboarding. The disclosure is part of the message thread UI, never hidden.

For incident reports specifically, the director receives an explicit notification alongside the parent — they are not just a passive reader but an actively notified party for incidents.

---

## 5. Phone Call Escalation

For genuinely urgent matters that exceed messaging — child needs immediate collection, serious injury requiring medical attention, communication beyond what can be conveyed in writing — the teacher can escalate to a phone call.

**Mechanics:**
- From any direct message thread or child detail view, tap "Call parent"
- App displays a list of guardians for the child, with their relationships and any preferred-contact indicators
- Teacher picks which guardian to call
- App hands off to the device's native phone dialer
- Call goes through the OS phone app — we do not handle voice infrastructure

**Why multi-guardian contact selection matters:** In an emergency, the teacher should not waste seconds calling a grandfather in London when there are two parents reachable in Dar. Surfacing the right contact for the right moment is the unlock.

---

## 6. Notification Strategy

### Channels
- **WhatsApp (primary)**: hourly batched updates, immediate notifications for direct messages and publish-now-to-feed, deep links into the app
- **In-app push (secondary)**: if WhatsApp is unreachable or the parent has explicitly muted WhatsApp from the app
- **SMS (fallback only)**: critical messages when WhatsApp has been unreachable for >48 hours
- **Email (deferred)**: not in v1

### Per-content-type defaults
- Hourly queue updates: one batched WhatsApp message per hour ("Aisha has new updates")
- Publish-now-to-feed (celebratory): immediate WhatsApp message with positive framing
- Direct messages: immediate WhatsApp message with deep link
- Incident reports: immediate WhatsApp message with deep link, plus immediate phone-call-eligible notification
- Hatua subscription billing events (payment success, failed payment, expiring payment method, trial ending, grace period started): WhatsApp with deep link to the parent's Billing card
- School announcements: WhatsApp with deep link
- Lesson plan published: optional, off by default
- Currently-running activity (real-time): not a notification, parent sees it on opening the app

### Per-Guardian preferences
Each Guardian configures their own notification preferences in their Settings:
- Mute hourly updates (only receive direct messages and incidents)
- Mute non-urgent updates
- Receive only urgent matters
- Specific category filtering (only photos, only behaviour notes, etc.)
- Quiet hours (no notifications between configurable times)

**Critical safeguarding messages bypass mute settings.** Incident reports, injury communications, and emergency notifications always go through.

### Volume control
The hourly batching is the primary volume control. By batching content updates per-hour rather than per-event, we cap the notification volume at approximately one per hour per child during the school day, rather than 10–20 per child per day in a per-event model.

---

## 7. SMS Fallback

SMS is reserved for genuinely urgent messages when WhatsApp is unreachable. Examples:
- Parent's WhatsApp account is inactive or de-registered
- Parent has not opened WhatsApp for >48 hours and an incident occurs
- School-wide emergency announcement requiring guaranteed delivery

SMS messages are plain text with deep links into the app. SMS is not a primary channel — it costs more than WhatsApp Business API, has no rich content, and is not where Tanzanian parents expect ed-tech communication to live in 2026.

The SMS fallback exists primarily for safeguarding completeness, not as a regular notification channel.

---

## 8. Sender Identity

### WhatsApp sender
School-branded business account per school, registered through Meta's WhatsApp Business API. Parents see messages "from [School Name]" rather than from a generic platform identity. This:
- Reinforces the school's relationship with the parent
- Aligns with the platform-certified branding strategy (year 2–3)
- Prevents the parent feeling like they are being marketed to by a third party

### Direct messages
When a parent receives a direct message via WhatsApp, the sender is still the school's WhatsApp Business account, but the content makes clear who the message is from: "Teacher Sarah: 'Aisha has been a bit warm this afternoon, you may want to consider...'" Deep link opens the message thread in the app where the full context is visible.

### Phone calls
Calls go via the OS phone dialer using the teacher's school-issued phone (or personal phone if the school operates that way). The teacher's caller ID is what the parent sees. We do not interpose any voice infrastructure.

---

## 9. Audit Trail for Communications

Every communication action is logged:
- Content captures (with track designation: queue, publish-now, direct-message)
- Hourly publishing actions (which content was approved, by which teacher, at what time)
- Direct message sends (sender, recipient, timestamp)
- Director read-access events (which director read which thread, when)
- Phone call initiations (which teacher called which guardian, when, duration if available from OS)
- Incident report acknowledgements (which guardian acknowledged, when)
- Notification deliveries (WhatsApp delivery confirmation, SMS fallback usage)

This audit trail serves:
- Safeguarding compliance (incident response chains are reviewable)
- Dispute resolution (when a parent claims they were not notified, the trail shows what was sent)
- Internal CS (when a teacher claims they communicated something, the trail confirms)

---

## 10. WhatsApp Business API Cost Optimisation

WhatsApp conversations are priced per-conversation by Meta. Hourly batching is the primary cost control mechanism — by collapsing what would be 10–20 individual content notifications per child per day into approximately 1 per hour, we reduce conversation count by an order of magnitude.

Additional cost optimisations:
- Service conversations (initiated by user opening the app or replying) cost less than business-initiated
- Notifications can be opened to start a service-conversation window, during which subsequent messages don't trigger new conversations
- Direct messages flow within the service-conversation window where possible

Cost sizing for WhatsApp API at expected volumes is part of the deferred pricing decision — must be sized before pricing is locked.

---

## 11. Open Communications Questions

Resolved during build and early operation:

- Exact frequency of hourly batching (every hour during school hours; pause during nap; what about weekends and holidays?)
- Specific WhatsApp template approval process with Meta for our message types
- Voice messaging in direct messages (parent-to-teacher voice notes via WhatsApp — supported, but should they be transcribed for director read-access?)
- Photo/video sharing in direct messages (parent shares a photo of a rash; how does this flow back to the teacher? does it go through our app or just WhatsApp?)
- Auto-translation in v2 when Swahili ships (real-time translation of teacher-parent conversations across languages)
- WhatsApp account verification and trust badges (Meta's verified badge for school accounts)
- SMS gateway selection and per-message cost optimisation
- Push notification UX when WhatsApp is unreachable (silent fallback or visible notification)
- Notification grouping for multiple children in the same family (Mom has Aisha and Daniel at the same school — does she get one WhatsApp or two per hour?)
