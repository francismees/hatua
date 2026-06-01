# Hatua — Skip and Return Protocol

**Document:** 11 of blueprint series
**Status:** First-take design, awaiting review
**Pairs with:** Document 10 (Onboarding Flows)

---

## 1. Executive Summary

The skip-and-return protocol governs what happens when a parent, director, or teacher exits an onboarding step without completing it. Get this right, and busy users come back to finish at their own pace, trust intact. Get it wrong, and half of partially-onboarded users never return — silently churning before the product has had a chance to deliver value.

Three principles guide every decision in this document:

**Trust over completion.** It is better to let a parent leave halfway through onboarding feeling respected than to push them through with friction that breaks the relationship. Aggressive completion tactics work in low-stakes commerce; they corrode trust in a product that handles children.

**Progress is sacred.** Every input the user has already provided is preserved. The user never re-enters their phone number, child's name, or any other detail they've already given. Returning to setup means continuing from exactly where they left off.

**Explicit consequences, not silent failure.** When skipping affects what the product can do — parents not seeing content because a teacher hasn't completed lesson plan setup, for example — the affected user knows clearly why, in language that doesn't blame anyone.

This document treats the onboarding flows in Document 10 as the source-of-truth structure and defines the layered protocol around them.

---

## 2. All Skippable Moments by User Type

### Parent skippable moments

From the 12-screen parent onboarding flow (which contains NO payment screens and NO family invitation screens), the skippable moments during onboarding itself are minimal:

| Screen | What it covers | Skip type | Affects product value |
|--------|---------------|-----------|----------------------|
| Screen 11: Notifications | Choosing hourly vs daily notification cadence | Optional (defaults applied if skipped) | Low |

The parent onboarding flow is deliberately streamlined: identity, child linking, 15-day free access activation, and first Feed view. All 12 screens are either required (identity, child verification) or informational (welcome, privacy explanation, what-to-expect). There are no major skip points during the flow itself.

**The real skip/abandonment moments for parents happen AFTER onboarding, not during it:**

| Post-onboarding moment | What it covers | Skip type | Affects product value |
|------------------------|---------------|-----------|----------------------|
| Co-parent invitation (Day 1-2 contextual prompt) | Inviting child's other parent | Deferrable | Low immediate, medium long-term |
| Extended family invitation (Day 3-5 contextual prompt) | Inviting grandmothers, aunts, nannies, etc. | Optional | Low |
| Subscription payment (Day 10-15 prompt) | Converting from free access to paid subscription | Deferred-critical | Critical — without payment, access pauses after Day 15 |

Beyond these, there are implicit skips: not setting up the child's circle, not configuring pickup authorisation, not adjusting notification preferences beyond the onboarding default.

### Director skippable moments

The director's onboarding deliberately splits into Phase A (10-15 sequential screens that get them to the dashboard) and Phase B (the persistent setup checklist on the dashboard). The skippable moments are:

**Phase A:**
| Screen | What it covers | Skip type |
|--------|---------------|-----------|
| Screen 12: Class lead teacher | Whether to add a teacher immediately | Deferrable |
| Screen 13: Add lead teacher details | (only shown if Screen 12 = yes) | Reversible |

Phase A is intentionally minimal-skippable because it produces the foundation: school name, location, identity, email verification, first class. Skipping Phase A items has limited impact because the dashboard's "Continue setup" panel handles everything else.

**Phase B (the dashboard checklist) is entirely "skippable" in the sense that the director can return to each item across sessions:**

| Checklist item | Skip type | Affects product value |
|---------------|-----------|----------------------|
| Invite teachers | Deferred-critical | High — no teachers means no content |
| Add children to classes | Deferred-critical | High — no children means no families to invite |
| Set up fee invoice notifications (optional feature) | Optional | Low — purely additive; school can choose to share fee info through Hatua or continue using their existing channels |
| Invite parents | Deferred-critical | Critical — no parents means no revenue and no value |
| Customise school showcase page | Optional | Low |

Note: Hatua does NOT process tuition payments in v1. The optional fee invoice notification feature is informational only — schools that enable it use Hatua to share what's owed and how to pay, while actual payment continues to flow through the school's existing channels (M-Pesa directly to school, bank transfer, etc.).

The Phase B structure is a feature, not a bug. Forcing a director to complete everything in one sitting kills SaaS adoption in this segment. The skip protocol must respect this.

### Teacher skippable moments

From the 10-screen mobile onboarding plus the 3-screen web first-sign-in:

**Mobile onboarding:**
All 10 screens are essentially required. The teacher cannot proceed without identity, email verification, and acknowledging the core mental model. There are no truly skippable screens in the mobile onboarding flow.

**Web dashboard first sign-in:**
| Screen | Skip type |
|--------|-----------|
| Web Screen 2: Install Hatua to home screen | Optional |
| Web Screen 3: Tour or skip | Optional |

**Post-onboarding skippable actions:**
| Action | Skip type | Affects product value |
|--------|-----------|----------------------|
| First lesson plan setup | Deferred-critical | High — no plan means no time-band attribution for captures |
| First content capture | Behaviour-change moment | Critical — if a teacher never captures, the product fails |
| First attendance taking | Operational | Medium — but expected daily anyway |

### Skips that affect another user type

These deserve explicit recognition because they create cross-user dependencies:

- **Director skips teacher invitations** → teachers can't onboard at all
- **Director skips child uploads** → parents can't be invited
- **Director skips parent invitations** → no revenue, no engagement, no platform value
- **Teacher skips lesson plan setup** → captures still work but lose time-band context, which affects what parents see
- **Parent skips co-parent invitation** → co-parent simply never gets invited; no system-side issue, but a missed family-completeness moment (this happens post-onboarding, not during it)
- **Parent doesn't subscribe after 15-day free access** → they remain in free-access-expired state; school sees this in dashboard; content access pauses

---

## 3. Required vs Optional vs Deferred-Critical Classification

The cleanest way to manage this is a four-category classification system applied consistently across all user types.

### Categories

**Required-now.** Cannot proceed without completing. Blocking. Examples: parent identity, child verification, email verification for staff.

**Deferred-critical.** Can be skipped temporarily, but the product cannot reach its core value until completed. The system must clearly communicate the consequence and persistently nudge until completion. Examples: parent payment, director's parent invitations, teacher's first lesson plan.

**Context-dependent.** Required only in certain situations. Examples: co-parent details (required only if user chose to add a co-parent), fee invoice template configuration (required only if school chooses to use Hatua to share fee invoice information with parents — a separate informational feature, not a payment-processing one).

**Optional.** Truly skippable without major consequence. The user can complete it later if they want, or never complete it. Examples: web dashboard tour, school showcase customisation, profile photo.

### Parent classification

**During onboarding (12 screens):**
| Step | Category | Reasoning |
|------|----------|-----------|
| Welcome (Screen 1) | Required-now | Entry gate |
| Name (Screen 2) | Required-now | Cannot personalise without it |
| Phone (Screen 3) | Required-now | Notification delivery requires it |
| Relationship to child (Screen 4) | Required-now | Shapes permissions defaults |
| Confirm child (Screen 5) | Required-now | Identity verification |
| 6-character code (Screen 6) | Required-now | Security check |
| Connection confirmation (Screen 7) | Information screen | n/a |
| Your 15-day experience (Screen 8) | Information screen | n/a |
| What you'll see (Screen 9) | Information screen | n/a |
| How we protect your child (Screen 10) | Information screen | n/a |
| Notifications (Screen 11) | Optional | Defaults applied if skipped |
| Your Feed — first view (Screen 12) | Information screen | n/a |

**Post-onboarding (contextual prompts, NOT screens in the onboarding flow):**
| Step | Category | Reasoning |
|------|----------|-----------|
| Co-parent invitation (Day 1-2 prompt) | Deferred-critical | Co-parents typically expect access; missing this creates relational friction later |
| Extended family invitations (Day 3-5 prompt) | Optional | Truly optional; many families won't add anyone beyond parents initially |
| Subscription payment (Day 10-15 prompt) | Deferred-critical | Subscription needed for ongoing access after 15-day free period |

The co-parent invitation is classified as deferred-critical rather than optional because a child typically has two parents, and not having both onboarded creates relational friction the platform should help reduce, not paper over. However, this prompt appears post-onboarding — after the parent has experienced value — not during the initial setup flow.

### Director classification

**Phase A:**
| Step | Category |
|------|----------|
| Welcome through email verification (Screens 1-7) | Required-now |
| Hatua works for schools explanation (Screen 8) | Required-now (must acknowledge) |
| Initial school plan overview (Screen 9) | Information screen |
| Add first class (Screen 10) | Required-now |
| Class age range (Screen 11) | Required-now |
| Class lead teacher question (Screen 12) | Deferred-critical |
| Add lead teacher details (Screen 13) | Context-dependent |
| Setup complete (Screen 14) | Information screen |

**Phase B (dashboard checklist):**
| Item | Category |
|------|----------|
| Invite teachers | Deferred-critical |
| Add children to classes | Deferred-critical |
| Set up fee invoice notifications | Optional (purely additive feature; school can use Hatua to share invoice info with parents or continue using their existing channels — Hatua does not process payments either way) |
| Invite parents | Deferred-critical |
| Customise school showcase page | Optional |

The classification reveals an important dependency chain: **teachers → children → parents.** A director who skips teacher invitations is blocking child uploads (which need a class assignment with a teacher), which blocks parent invitations (which require children to be uploaded). The protocol must surface this dependency clearly.

### Teacher classification

| Step | Category |
|------|----------|
| Mobile onboarding Screens 1-10 | All required-now |
| Web Screen 1 (Welcome) | Information screen |
| Web Screen 2 (Install to home screen) | Optional |
| Web Screen 3 (Tour) | Optional |
| First lesson plan setup | Deferred-critical |
| First content capture | Deferred-critical (behaviour-change) |
| First attendance taking | Deferred-critical (daily expected) |

---

## 4. Best-Practice Skip Behaviour

When a user taps "I'll do this later" or otherwise exits a deferred-critical or optional step, the system must respond consistently.

### Immediate visual response

Within 300-500ms of the skip action, the user sees a brief acknowledgement screen or toast:

**For optional skips:**
A simple, light confirmation: "Okay — moving on. You can do this anytime from Settings." Duration: 2-3 seconds. No friction, no judgment.

**For deferred-critical skips:**
A slightly more substantial acknowledgement: "Got it — we'll keep this here for you. [Name of skipped item] is important because [one-sentence reason]. You'll see a reminder on your dashboard." Duration: visible until user taps continue. The reason is honest, not pressuring.

**Examples:**
- Parent skips co-parent: "Got it — we'll keep the co-parent invitation ready for you. Adding [Co-parent default name] means they'll see [Child name]'s content from day one too. You can invite them anytime from Family settings."
- Director skips teacher invitations: "Saved — we'll have this waiting on your dashboard. You'll need to add at least one teacher before parents can start seeing content for that class."
- Teacher skips lesson plan: "Saved for later. You can still capture photos and observations today, but they'll be tagged with general time rather than to specific activities."

### Where the skipped item appears

Three distinct surfaces, used differently:

**Parent app — "Complete your setup" card in the School tab**
Skipped parent items appear as a single card in the School tab, listing pending items with one-tap entry points. Not persistent in the Feed. Visible but unobtrusive.

**Director dashboard — Persistent setup checklist at top**
The "Continue setup" panel from Phase B remains visible at the top of the dashboard until all critical items are complete. Progress bar shows completion percentage. Items appear with status (✅ done, ⬜ pending, ⚠️ blocking other features).

**Teacher mobile app — Setup banner on Now tab**
Skipped teacher items appear as a thin banner at the top of the Now tab: "Set up today's lesson plan to enable time-band attribution. Tap to do it now." The banner is dismissible per session but reappears the next day if the item is still pending.

### Consequence visibility

The system must be clear about what skipping affects, without lecturing or shaming:

**Block messaging is honest, not punitive.**
- "Parents at your school can't be invited yet because no children have been added."
- "Today's captures aren't being tagged to activities because your lesson plan isn't set up."
- "Your free access continues for [X] days. Set up your subscription to continue afterwards."

**Never use guilt or urgency language.**
- ❌ "You haven't invited a co-parent yet! Don't let your child's other parent miss out."
- ✅ "Co-parent invitation is ready when you are."

### Friendly optional skip vs serious incomplete warning vs blocked state

These three are visually and tonally distinct:

| Skip type | Visual treatment | Tonality |
|-----------|------------------|----------|
| Optional | Light grey card or text, simple "Add later" | Warm, no urgency: "When you're ready, you can do this from Settings." |
| Deferred-critical | Standard card with progress indicator | Honest: "This is important because [reason]. We'll remind you." |
| Blocked state | Banner with warning iconography | Direct: "You can't do [X] until [Y] is complete." |

---

## 5. Resume Experience by User Type

### Parent resume experience

**Returning from a skipped optional or deferred-critical item:**
The parent opens the app, sees a small unobtrusive indicator in the School tab — a card titled "Complete your family setup" with a counter of pending items. Tap opens a list of skipped items, each with a one-tap entry point that drops them into the relevant flow with any previously-provided data already populated.

**Resuming subscription setup (post-onboarding, during or after the 15-day free access period):**
Payment is NOT part of the onboarding flow. The parent completes a 12-screen onboarding with no payment information collected, then enters a 15-day free access period with full product access. The subscription payment flow is triggered by a contextual prompt around Day 10-15 (see Document 10 for the full payment flow screens).

If the parent does not complete the subscription payment during the free access window, they enter the free-access-expired state. The resume experience is as follows:

The parent is placed in a **"15-Day Free Access"** state. During this period:
- They have full access to the Feed and can see their child's content
- They have access to the Growth tab, School tab, messaging, everything
- No paywall blocks them from anything
- No payment information has been collected at all

A persistent but unobtrusive card in the School tab reads: "Your free access continues for [X] days. Set up your subscription to keep seeing [Child name]'s daily life." The card is dismissible per session but reappears on next app open.

The card's tonality is critical:
- ❌ "Your account will be suspended in 15 days!"
- ✅ "Your free access continues for 15 days. We hope you're seeing the value."

WhatsApp reminders during the free access period:
- Day 10 (5 days before end): "Hi [Parent name], you've been seeing [Child name]'s daily life on Hatua for 10 days. Your free access continues for 5 more days. Set up your subscription to keep seeing everything: [link]"
- Day 13 (2 days before end): "Hi [Parent name], 2 days remain in your free access. To continue seeing [Child name]'s content without pause, set up your subscription: [link]"
- Day 15 (free access ends): "Hi [Parent name], your free access ended today. We've kept everything ready. Set up your subscription to continue: [link]"

After Day 15, access pauses but is recoverable:
- Feed becomes read-only with content older than 15 days greyed out
- New content stops appearing
- A persistent card in the Feed reads: "Your free access has ended. Set up your subscription to see today's content."
- Tap returns to the payment flow with all context preserved

After Day 20, a final reminder:
- "Hi [Parent name], your access is paused but your account is preserved. Tap here when you're ready: [link]"

After Day 20, no more parent-side WhatsApp reminders. The card persists in the Feed but no push notifications.

### Director resume experience

**The dashboard checklist is the heart of the director resume experience.**

When the director returns to the dashboard, the "Continue setup" panel at the top shows:
- Progress bar (X of Y items complete)
- List of remaining items with status indicators
- Each item shows: what it is, why it matters, time estimate, dependency notes

**Example of how it might look:**

```
Continue setting up [School name] — 3 of 6 complete

✅ School profile created
✅ First class added
✅ Class age range set
⬜ Invite teachers — 0 of 1 added (~5 minutes)
   Without teachers, parents can't see content.
⚠️ Add children to your classes — blocked until you add a teacher
   You can upload children one by one or in bulk via CSV.
⬜ Fee invoice notifications — optional (~10 minutes)
   Share fee information with parents through Hatua. Payment happens through your existing channels.
```

The visual cues — green checkmarks, grey pending squares, amber warning triangles for blocked items — make state immediately legible.

**Dependency handling:**
When item A is blocked by incomplete item B, item A shows a dependency marker. Tap on a blocked item opens a brief explanation: "Add at least one teacher to [Class name] before you can upload children to it. Adding a teacher takes about 2 minutes."

**Multi-session continuity:**
Every interaction with a checklist item saves automatically. A director can start a teacher invitation flow, enter the teacher's name, get interrupted, close the dashboard, return the next day, and find the partial entry preserved as a draft.

**Re-engagement for absent directors:**
If a director hasn't completed Phase B critical items within 7 days of account creation, Hatua's customer success team is notified internally to check in via WhatsApp. This is a high-touch intervention, not an automated reminder. Real human contact at this stage is what closes the gap.

If a director has been away from the dashboard for 14+ days with incomplete setup:
- Day 7: Friendly WhatsApp from the school's assigned CS contact: "Hi [Director name], how can we help you finish setting up [School name]? Some directors find it useful to walk through teacher invitations together — happy to do a 15-min screen-share if that helps."
- Day 14: Phone call from CS
- Day 21: If still unresponsive, escalation to senior CS for retention strategy

### Teacher resume experience

**Returning to an unfinished setup state:**
If a teacher completes mobile onboarding but hasn't set up a lesson plan or captured anything, the Now tab shows a subtle banner: "Welcome back. Set up today's lesson plan to start capturing — or jump in with photos and tag them later."

**The "onboarded but not assigned to a class" state:**
This happens when a teacher signs up but the director hasn't assigned them to a class yet (or has assigned them with errors). The teacher's Now tab shows:

"You haven't been assigned to a class yet. Your director will assign you soon. In the meantime, you can update your profile or explore the app."

A small action: "Tap to message [Director name] about your assignment." This empowers the teacher to follow up without us injecting ourselves into the school's internal dynamics.

**Behaviour-change reminders for first content capture:**
Capturing content is the most important behaviour change for teachers. If a teacher has been onboarded and assigned to a class for 3 days without capturing anything:

- Day 3: In-app banner on Now tab: "It's been 3 days. Try a quick test capture — take a photo or voice note. You can delete it after. Getting comfortable with the camera takes a few tries."
- Day 5: WhatsApp from the school's CS contact (low-pressure, peer-to-peer feel): "Hi [Teacher name], some teachers find Hatua's camera feels different at first. We can do a 5-minute walk-through if it helps — just reply 'yes' here."
- Day 7: Director gets a quiet notification: "[Teacher name] hasn't captured any content yet. Consider checking in with them."

The intent is to support, not surveil. The teacher never sees their inactivity as a "score" or "compliance metric." It's framed as "trying it out" — low-stakes language that respects their professionalism.

---

## 6. Consequence Analysis Table

| User type | Skipped item | Immediate consequence | Downstream risk | Who else is affected | Product trust risk | Recommended recovery path |
|-----------|--------------|----------------------|-----------------|---------------------|--------------------|--------------------------|
| Parent | Co-parent invitation | Co-parent doesn't get invited | Other parent feels excluded; family conflict possible | Co-parent | Medium | Post-onboarding contextual prompt (Day 1-2); persistent card in School tab |
| Parent | Family members invitation | No additional guardians | None operationally | None | Low | Discoverable in School → Family settings |
| Parent | Payment (post-15-day free access) | No paid subscription | 15-day free access then content pauses | Family, school | High if handled aggressively | 15-day free access with full product; gentle reminders at Day 10, 13, 15 |
| Director | Teacher invitations | No teachers in class | Children can't be assigned; parents can't be invited; no content possible | Teachers, children, parents | Critical | Persistent dashboard checklist; CS outreach by Day 7 |
| Director | Child uploads | No children in classes | Parents can't be invited | Parents, families | Critical | Persistent dashboard checklist; CS outreach by Day 14 |
| Director | Fee invoice notification setup | Parents don't see fee info through Hatua | School continues sharing fee info via their existing channels (WhatsApp, paper); no operational impact | None materially | Low | Optional; discoverable in dashboard checklist |
| Director | Parent invitations | No families on platform | No subscription revenue; no engagement | School itself, Hatua | Critical | Dashboard checklist with progress; weekly summary email to director |
| Director | Showcase page customisation | Generic school appearance to prospects | Lower enrolment marketing value | School itself | Low | Optional; resurfaces during enrolment seasons |
| Teacher | Web tour | Teacher might miss features | Lower web dashboard adoption | None | Low | Tour available anytime from Help menu |
| Teacher | Install to home screen | Slower web access | Teacher might use web less | None | Low | PWA prompt resurfaces periodically |
| Teacher | First lesson plan | Captures lose time-band attribution | Parents see less rich content | Parents | Medium | In-app banner; reminders day 1, 3, 7 |
| Teacher | First content capture | Empty content state for class | Parents see nothing; subscription value collapses | Parents, director | Critical | Banner day 3; CS outreach day 5; director notification day 7 |
| Teacher | Daily attendance | Class roster status unclear | Pickup authorisation and safety records incomplete | Director, parents | Medium | Daily prompt on Now tab |

---

## 7. Incomplete State Logic

### Parent states

**1. Invited, not verified**
Triggered: parent has tapped invitation link but hasn't entered the 6-character school code.
Access: none beyond the invitation acceptance flow.
Prompt: "Enter the 6-character code from [School name] to connect to [Child name]."
Recommended action: Complete identity verification.
Expiry: 7 days from invitation; expires with re-invite available from school.
Notification: school sees "Invited, not yet active" for this family.

**2. Verified, not subscribed (15-Day Free Access)**
Triggered: parent has connected to child and is within the 15-day free access period.
Access: full Feed, Growth, School tabs; all features functional. No payment collected.
Prompt: persistent card "Your free access continues for [X] days."
Recommended action: experience content, then subscribe.
Expiry: 15 days from verification.
Notification: school sees "Free access, payment pending" for this family.

**3. Subscribed, family setup incomplete**
Triggered: parent has paid but hasn't completed co-parent or family member invitations.
Access: full product access.
Prompt: small card "Complete your family setup" with pending items.
Recommended action: invite co-parent and family members as desired.
Expiry: none — this state can persist indefinitely.
Notification: none.

**4. Subscribed, no content yet**
Triggered: parent is set up but the school hasn't posted content for this child yet.
Access: full product access.
Prompt: friendly empty state "[Child name]'s teachers will start posting throughout the school day. Check back later, or look out for a WhatsApp message when there's something new."
Recommended action: wait for content; explore Growth and School tabs.
Expiry: none, but if no content arrives for 7 days, gentle CS check-in with the school director.
Notification: if persistent, director gets a low-priority notification.

**5. Active parent**
Standard state. Full access, content arriving regularly, subscription current. No prompts beyond normal app usage.

**6. Free access ended (post-15-day, no payment)**
Triggered: 15-day free access ended without subscription.
Access: read-only access to older content; no new content visible.
Prompt: card in Feed "Your free access has ended. Set up your subscription to see today's content."
Recommended action: complete payment.
Expiry: account preserved indefinitely; resumable at any point.
Notification: school sees "Free access expired" for this family.

**7. Subscription cancelled**
Triggered: parent explicitly cancels.
Access: 30-day grace period with read-only access; then archived.
Prompt: "Your subscription is cancelled. Content remains viewable until [date]. Resubscribe anytime."
Recommended action: cancel confirmation flow includes "we'd love your feedback" link to optional exit survey.
Expiry: data archived after 90 days; account recoverable for 1 year per data retention policy.

### Director states

**1. Account created (Phase A in progress)**
Phase A onboarding incomplete.
Access: limited dashboard preview; setup wizard.
Prompt: "Continue setting up [School name]" with current Phase A step.
Recommended action: complete Phase A.
Expiry: none; CS outreach by Day 7.

**2. School profile created (Phase A complete, Phase B not started)**
Phase A complete; dashboard accessible but mostly empty.
Access: dashboard available; setup checklist prominent.
Prompt: "Add your first teacher to get started" with checklist.
Recommended action: invite first teacher.
Expiry: none; CS outreach by Day 7.

**3. School partially configured (some Phase B items complete)**
Some teachers invited, some children uploaded, etc.
Access: full dashboard; checklist shows progress.
Prompt: persistent checklist at top of dashboard.
Recommended action: complete remaining critical items.
Expiry: none; CS outreach by Day 14 if critical items remain.

**4. Staff not invited / no teachers active**
At least one class exists but no teachers have activated their accounts.
Access: dashboard functional; cannot upload children to a teacher-less class.
Prompt: blocking message on class detail page.
Recommended action: invite teachers, or remind invited teachers to activate.
Expiry: none.

**5. Children not uploaded**
Teachers active but no children added.
Access: full dashboard; parent invitations blocked.
Prompt: "Add children to your classes to invite parents" on dashboard.
Recommended action: upload children one by one or via CSV.
Expiry: none.

**6. Parents not invited**
Children uploaded but no parents invited.
Access: full dashboard.
Prompt: "Invite parents to start their journey on Hatua."
Recommended action: send parent invitations.
Expiry: none.

**7. School launch-ready (all critical items complete, low parent activation)**
All configuration complete, less than 50% of invited parents have activated.
Access: full dashboard.
Prompt: small reminder card "Some parents haven't activated yet. Send a reminder?"
Recommended action: re-invite or follow up directly with non-activated parents.

**8. Fully active school**
Standard operational state. All critical items complete, parents activated, content flowing. Dashboard shows operational metrics rather than setup prompts.

### Teacher states

**1. Invited, not verified**
Teacher has been invited by director but hasn't accepted invitation.
Access: none.
Prompt: visible only to director ("[Teacher name] hasn't activated yet").
Recommended action: director may resend invitation.
Expiry: 14 days; auto-expires with director re-invite option.

**2. Verified, not assigned**
Teacher has signed up but no class assignment from director.
Access: app accessible; Now tab shows "not assigned yet" state.
Prompt: "You haven't been assigned to a class yet. Message your director?"
Recommended action: contact director.
Expiry: none.

**3. Assigned, not yet active (no captures)**
Teacher assigned to a class but hasn't captured anything yet.
Access: full app.
Prompt: gentle banner on Now tab "Try a quick test capture."
Recommended action: capture first photo or observation.
Expiry: none; CS outreach by Day 5; director notification by Day 7.

**4. Active teacher**
Capturing regularly, queue being reviewed, parents receiving content. Standard operational state.

**5. Web setup incomplete**
Mobile fully active; web dashboard installed but tour/install steps skipped.
Access: full web access.
Prompt: none beyond the optional resurfacing of the install prompt.

---

## 8. Reminder and Re-Engagement Strategy

Reminders are the most carefully-tuned element of this protocol. Too aggressive and they corrode trust. Too quiet and users never complete setup. The strategy is layered.

### Reminder principles

**Frequency caps.** No user receives more than 2 reminders per week from Hatua. Period.

**Channel-appropriate tonality.** WhatsApp reminders feel personal, like a colleague following up. In-app reminders feel functional, like a checklist. Email is reserved for formal communications (receipts, password recovery, school-side admin).

**Always offer escape.** Every WhatsApp reminder includes "Reply STOP to pause these reminders." Pausing reminders does not pause the underlying setup task — the dashboard still shows it; we just stop pushing it via push channels.

**Time-zone aware.** Reminders only send between 8 AM and 8 PM in the user's local time zone.

**Never on weekends for school-related reminders.** Teachers and directors don't get school-related reminders on Saturday or Sunday.

### Parent reminders

**For incomplete payment (15-Day Free Access):**
- Day 10 (5 days before end): WhatsApp "Hi [Name], you've been seeing [Child name]'s daily life on Hatua for 10 days. Your free access continues for 5 more days. Set up your subscription to keep seeing everything: [link]"
- Day 13 (2 days before end): WhatsApp "Hi [Name], 2 days remain in your free access. To continue seeing [Child name]'s content without pause, set up your subscription: [link]"
- Day 15 (free access ends): WhatsApp "Hi [Name], your free access ended today. We've kept everything ready — set up your subscription to continue: [link]"
- Day 20: Final WhatsApp "Hi [Name], your access is paused but your account is preserved. Tap here when you're ready: [link]"

After Day 20, no more parent-side reminders. The card persists in the Feed but no push notifications.

**For incomplete co-parent invitations:**
- Day 1-2 post-onboarding: contextual prompt after parent has viewed first content ("Would Aisha's other parent like to see this too?")
- 1 week post-onboarding: if co-parent not yet invited, gentle in-app card "Co-parent invitation is ready when you are."
- 1 month post-onboarding: one-time WhatsApp "Hi [Name], a quick reminder that you can invite [Child name]'s other parent anytime. Tap here to set it up: [link]"

After that, nothing. The user has been told three times; further pushing is harassment.

**For family member invitations:**
No proactive reminders. The user knows the feature exists. It surfaces only in the School tab settings.

### Director reminders

**For incomplete dashboard setup:**
- Daily: dashboard checklist visible at top of dashboard (passive, not push)
- Day 3 post-Phase-A: In-app prompt on first login "Continue setting up [School name]?"
- Day 7: WhatsApp from CS contact (human, not automated): "Hi [Director name], how can we help you finish setting up [School name]? Happy to walk through teacher invitations together if useful."
- Day 14: Phone call from CS
- Day 21+: Escalation to senior CS

**For specific incomplete items:**
The dashboard checklist itself is the reminder. No additional push reminders for specific items.

**For low parent activation (post-school-launch):**
- Weekly digest email shows activation rate
- If less than 30% activation after 2 weeks of invitations: WhatsApp from CS "Some parents at [School name] haven't activated yet. Would you like help with a follow-up?"

### Teacher reminders

**For incomplete lesson plan setup:**
- Day 1: In-app banner on Now tab (not push)
- Day 3: In-app banner becomes more prominent
- Day 7: WhatsApp from CS "Hi [Teacher name], setting up a lesson plan takes about 5 minutes. Happy to walk through it together if useful."

**For no content capture (assigned and active):**
- Day 3: In-app banner "Try a test capture."
- Day 5: WhatsApp from CS "Hi [Teacher name], we noticed Hatua's camera feels different at first. We can do a quick 5-minute walk-through if it helps."
- Day 7: Director notified
- Day 14: Director and CS coordinate together for direct support

**For web dashboard:**
No proactive reminders. The teacher uses the mobile app primarily; web is supplementary.

### When to stop reminding

Reminders stop when:
- The task is complete
- The user explicitly says "Reply STOP" or equivalent in-app dismissal
- A defined cap is reached (typically 3-5 reminders depending on criticality)
- The user takes the action through any other channel

Reminders never stop because:
- The user hasn't responded to one reminder
- The user has been "inactive" for a few days
- An algorithm decides they're "low intent"

If a user stops responding to reminders, we don't escalate further automatically. We trust them to act when they're ready.

---

## 9. UX Best-Practice Principles for Hatua

### Progressive disclosure
Show only what's needed at each step. Optional advanced settings (notification preferences, language, accessibility) are accessible from Settings but never surface during onboarding unless asked for.

### Save user progress automatically
Every input, every choice, every partial entry is saved without explicit "Save" buttons. The user can close the app or browser tab at any point and find their progress preserved on return.

### Reduce cognitive load
The one-decision-per-screen rule is non-negotiable. When in doubt, split a screen into two rather than combining inputs.

### Avoid dead ends
Every screen has a clear path forward, even if that path is "I'll do this later." No screen makes the user feel stuck.

### Avoid dark patterns
No pre-checked subscription opt-ins, no buried opt-outs, no countdown timers designed to pressure decisions, no confusing button hierarchies, no "are you sure you want to leave?" guilt prompts.

### Make consequences of skipping clear
When skipping affects what the product can do, the explanation is plain and present-tense. Not threatening; just honest.

### Persistent but non-annoying setup reminders
The dashboard checklist and the in-app cards are persistent. WhatsApp and email pushes are rare and capped.

### Graceful recovery from incomplete states
Every incomplete state has a clear name, a clear set of access permissions, and a clear path back to active state.

### Trust-preserving payment recovery
The 15-day free access model for parent payment is critical. Aggressive paywall enforcement at the moment of signup would torch trust. Generous free access with full product experience and clear status preserves the relationship.

### Multi-session onboarding for busy administrators
The Phase A / Phase B split for directors is the foundation. Setup is completable across many sessions. Each return picks up exactly where the user left off.

### Behaviour-change onboarding for teachers
Teachers don't just need to know how the app works; they need to integrate a new daily behaviour. The first content capture is the most important moment in the teacher's relationship with Hatua. Treat it accordingly.

### The principles most critical to Hatua specifically

Given Hatua's context — children, schools, trust, privacy, payments — these principles are load-bearing:

**Trust-preserving payment recovery.** The 15-day free access model is what separates Hatua from products that aggressively enforce paywalls.

**Multi-session onboarding for directors.** Tanzanian school directors are busy and skeptical of new systems. The ability to commit incrementally is what makes adoption possible.

**Behaviour-change onboarding for teachers.** Without teacher buy-in, the product fails. The protocol's gentle, supportive handling of the first content capture is what enables that buy-in.

**Cross-user dependency clarity.** Directors who skip critical items affect teachers, parents, and the school's ability to launch. Making these dependencies explicit prevents the silent-failure pattern.

---

## 10. Prioritized Product Recommendations

### Must implement before launch

| Recommendation | Why it matters | User type | Risk reduced | Success metric |
|---------------|----------------|-----------|--------------|----------------|
| 15-day free access for parents (no payment info collected) | Aggressive paywall at signup destroys trust; free access lets parents see value first | Parent | Subscription abandonment killing retention | Conversion to paid within 15 days |
| Dashboard checklist with dependency markers | Directors need to see their setup progress and what's blocking | Director | Silent abandonment of school setup | Setup completion rate |
| One-touch resume from any skipped item | Resume must be exactly where they left off, with data preserved | All | Friction-induced abandonment | Multi-session completion rate |
| Auto-save on every input | Lost progress is a trust-corroding moment | All | Frustration churn | n/a (must just work) |
| Explicit cross-user dependency surfacing | Directors must see "you can't invite parents until children are uploaded" | Director | Confusion about why something isn't working | School launch-ready time |
| Frequency caps on reminders (2/week max) | Over-reminding feels like harassment | All | Trust corrosion | Reminder dismissal rate |
| 15-day free access WhatsApp reminders at Day 10, 13, 15 | Specific timing tested against minimum-pressure principle | Parent | Subscription churn | Day-15 conversion rate |
| CS human outreach for incomplete director setup at Day 7 | Human contact is the highest-leverage intervention at this stage | Director | School never launches | Schools fully active by Day 14 |
| Teacher first-capture banner sequence (Day 1, 3, 7) | First capture is the behaviour change that determines product success | Teacher | Teacher never adopts the workflow | First capture within 7 days |
| 15-day free access — full features, not feature-gated | Half-experience does not build conviction; full experience does | Parent | Parents don't see the value | Free-to-paid conversion rate |

### Should implement before launch

| Recommendation | Why it matters | User type | Risk reduced |
|---------------|----------------|-----------|--------------|
| In-app reminder dismissal | User can hide a reminder without abandoning the task | All | Reminder fatigue |
| Per-school CS contact assignment | Real human relationship for directors during onboarding | Director | Loss of high-touch retention play |
| Bulk operations for director (CSV upload for children, etc.) | Reduces effort for schools with 50+ children | Director | Director burnout during setup |
| Teacher "test capture" mode | Captures that auto-delete after 24 hours, for practice | Teacher | Teacher anxiety about getting it wrong |
| Director weekly digest email of school health | Even non-dashboard-fluent directors get visibility | Director | Director disengagement |

### Can optimize after launch

| Recommendation | Why it matters | User type |
|---------------|----------------|-----------|
| A/B testing on parent payment recovery copy | Tonality of payment reminders affects conversion meaningfully | Parent |
| Behavioural analytics on drop-off points | Identifies the specific screens where users abandon | All |
| Reminder timing optimization based on activation patterns | Different schools / regions may benefit from different cadences | All |
| Optional gamification of director checklist | Light progress celebrations for completion | Director |
| Onboarding skipping pattern reports for school directors | Directors might want to know which parents haven't activated | Director |

---

## 11. Open Questions for the Product Team

These are intentionally left unresolved for further discussion:

- **Free access duration.** 15 days is the confirmed default. Should this vary by region or school segment?
- **CS staffing model.** How many directors / schools can one CS contact effectively manage? Affects launch capacity.
- **Reminder copy localisation.** When Swahili ships, do reminders translate or stay in English with school context? Likely school-configurable.
- **Director re-engagement after Day 21+.** What's the right exit point if a director simply doesn't complete setup? Soft removal? Account archival?
- **Parent who never pays and never returns.** After 90 days post-free-access, what happens to their account? Archive vs delete? PDPA implications.
- **Teacher who never captures.** Should we have a "you're not using Hatua — would you like to remove your account?" graceful off-ramp?
- **Multi-school directors and checklist progress.** If one school is fully set up and another isn't, how do checklists co-exist?
- **CSV upload format for children.** Standardised template, or accept anything? Validation rules.
- **Showcase page customisation.** Is this Phase B critical or truly optional? Depends on how much enrolment marketing matters to early schools.
- **Cross-channel reminder coordination.** If a parent ignored a WhatsApp reminder, does the dashboard card also show that they were nudged? Risk of feeling tracked.
- **Re-onboarding when a parent's child changes schools.** Their account exists; their child is at a new school. How does this transition feel?
- **The "I'll do this later" affordance for required-now items.** Currently, required items cannot be skipped at all. Should there be an exit option to "save and continue later" even for required items, so users don't lose progress mid-screen?
- **Notification preferences during onboarding.** Currently deferred entirely; defaults applied. Should there be a single-screen preferences step somewhere in the parent flow?

---

## 12. Document Status

This is a first-take design document. It assumes the onboarding flows in Document 10 as the source of truth and layers a comprehensive skip-and-return protocol around them. Recommendations are practical, prioritised, and ready for review.

The document should be revisited:
- After parent onboarding has 100+ completed flows (real abandonment data)
- After director onboarding has 20+ schools (real Phase B completion patterns)
- After teacher onboarding has 100+ first captures (real behaviour-change patterns)
- After 6 months of operation (steady-state pattern review)
