# Guardian and Permissions Model

**Document:** 04 of blueprint series
**Status:** Locked end-to-end

---

## 1. The Foundational Principle

**The application is an enabler. Power sits with the parents. We do not make pre-decisions about family dynamics. We provide the controls; parents make the choices. We never become liable for relational outcomes.**

This principle replaces tier-based defaults and system-imposed roles with a permission matrix that parents fully configure. Templates exist as convenience for the common case. The uncommon case is always available.

---

## 2. Two Foundational Roles

### Parent
The custodian of the family. Parents have full administrative authority. Multiple Parents are equal — there is no first-among-equals.

Each Parent can:
- Invite, modify, or remove Guardians
- Configure the permission matrix for any Guardian
- Manage subscription, billing, and family settings
- Sign formal permissions and acknowledge incident reports
- Communicate directly with school staff
- Access the full family audit log

Parents are designated at signup. Each Parent's standing is protected — removal of a Parent requires either their own consent or a notification-and-acceptance flow with affected Parents.

### Guardian
Anyone else with access to family content. A Guardian's permissions are fully configurable by Parents.

Each Guardian has a permission matrix toggled by Parents at invite time and editable thereafter.

---

## 3. The Permission Matrix

When a Parent invites someone, they choose:
- The relationship label (mother, father, step-mother, step-father, grandmother, grandfather, aunt, uncle, godparent, sibling, family-friend, nanny-caregiver, other)
- Which capabilities to enable for this Guardian

### Visibility toggles
- View daily content (photos, videos, daily reports)
- View behaviour and incident notes
- View growth tracking and historical archive
- View attendance records
- View school announcements

### Capability toggles
- Receive notifications (and which kinds)
- React to content (likes, voice notes back to family)
- Message teachers directly
- Manage Hatua subscription and view subscription billing (Hatua subscription only; Hatua has no involvement in school tuition)
- Sign permission slips and formal documents
- Pick up child (surfaces in school's authorised-pickup list)

### Authority toggles
- Invite or modify other Guardians
- Remove other Guardians (except other Parents)
- Change subscription settings

Each toggle is independent. A Parent can build a grandmother who can manage the Hatua subscription but cannot message teachers; a nanny who can pick up the child but sees only today's content; a diaspora uncle who sees everything but cannot act on anything; a step-dad who has full administrative authority because the family decided so.

---

## 4. Templates as Convenience

To prevent Parents from having to configure 15 toggles for every Guardian invite, suggested templates pre-populate based on the relationship label.

When a Parent picks "grandmother" as the relationship, the suggested template might pre-tick: view daily content, view growth, receive notifications, react to content, pick up child. Untick by default: manage Hatua subscription, message teachers, manage other Guardians.

The Parent reviews the template, adjusts whatever they want, sends the invite. Templates are starting points, not constraints. Any toggle is editable.

Templates exist for convenience. They never prevent the uncommon case.

---

## 5. Co-Parent Dynamics

### Equal authority
Multiple Parents are designated at signup. Either can change the family's structure. **Structural changes that affect the other Parent's standing trigger a notification-and-acceptance flow.**

### Notifications without veto
If Mom adds a new Guardian, Dad gets a notification: "Mom added [name] as [relationship] with [X] permissions. Tap to review." Dad sees what changed but does not have veto power over Mom's invitation.

If Mom modifies an existing Guardian's permissions, Dad gets a notification with the change.

This applies to invitations, permission modifications, and removals of non-Parent Guardians.

### Mutual consent for Parent-affecting changes
If Mom tries to remove the other Parent (Dad), Dad gets a prompt: "Mom is requesting to remove your access. Do you accept?" Dad must explicitly accept. If he declines or doesn't respond within a defined window, the request expires and nothing happens.

If a Parent wants to demote or modify another Parent's authority, the same flow — explicit acceptance required from the affected Parent.

The principle: **changes that affect a Parent's own standing require their consent. Everything else is one Parent's call.**

We do not pick sides. We do not mediate. We notify, log, and require consent where consent is structurally necessary. Beyond that, it is their family.

---

## 6. The Audit Log

Every permission change, every Guardian invitation, every removal, every reaction, every Hatua subscription transaction is logged with timestamp and actor.

The audit log is visible to **all Parents** at any time and serves three purposes:

1. **Trust between co-parents.** Either Parent can see what the other has done. There is no hidden activity.
2. **Liability protection for the platform.** If a family conflict erupts later — divorce, custody dispute, family argument — there is a complete record.
3. **Dispute resolution clarity.** When something feels wrong, the audit answers "what actually happened, when, by whom."

Audit records are immutable. They are not editable, even by Parents.

---

## 7. Removal of Guardians

### Non-Parent Guardian removal
A single Parent can remove a non-Parent Guardian. Other Parents are notified ("[Name] was removed from your family on [date] by [Parent name]"). No silent removals.

### Parent removal
Removal of a Parent requires either:
- The Parent's own consent (they remove themselves), or
- Explicit acceptance from the affected Parent through the notification-and-acceptance flow

If two Parents disagree, no removal happens. Stalemate is the safe default.

### Removed Guardian behaviour
- Loses forward access immediately
- App instance shows: "Your access to [child]'s family has been revoked"
- Historical reactions, comments, and direct messages remain in the family record (audit integrity is preserved)
- Past content remains accessible to current Guardians

---

## 8. Family Quota and Premium Add-Ons

The base subscription includes **6 Guardians** (Parents and other Guardians combined). This is generous for the African family structure where extended family is meaningfully present in a child's life.

A typical family might fill the 6 slots with: 2 Parents, 2 Grandparents, 1 Aunt or Uncle, 1 nanny — or any other combination.

Beyond 6, additional Guardians require a **premium add-on** per Guardian. This is where the diaspora upsell lives — grandparents in London, aunts in Doha, godparents in Australia.

The 6-Guardian limit is the starting point and may be adjusted based on real usage patterns. The premium add-on price is part of the deferred pricing decision.

---

## 9. Communications Privacy

This is a critical architectural decision worth being explicit:

### Direct messages are private per-Guardian
Direct messages between any Guardian and the school are private to that Guardian. Other Guardians (including other Parents) cannot see them.

If Mom and Dad both have direct message threads with Teacher Sarah, they each see only their own.

### Content visibility is shared
A photo posted to Aisha's feed appears in every authorised Guardian's app (per their permission matrix).

### Reactions are shared and attributed
If Mom hearts a photo, other Guardians see "Mom hearted this." This creates family connection without enabling surveillance.

### Notifications are individual
Each Guardian configures their own notification preferences. Mom doesn't know whether Dad has notifications on for the morning daily report.

---

## 10. School Director Read-Access

The school director has read-access to all parent-Guardian-to-teacher message threads. This is **mandatory** and not parent-configurable.

It is **explicitly disclosed** on every direct message thread with a small persistent banner or icon: "Visible to school director for safeguarding."

Schools enforce this as a safeguarding measure. Parents are clearly informed at onboarding. This is a non-negotiable feature, not a configurable one.

---

## 11. Specific Family Scenarios Handled by This Model

### Standard family
Mom, Dad, and grandmother. Total 3 Guardians. Templates work. System is invisible.

### Divorce
Mom and Dad continue as equal Parents. Each has their own message threads with the teacher (private from each other). Either can invite their own family (Mom's mother, Dad's mother) as separate Guardians. Neither can unilaterally remove the other.

### Step-parent
Mom invites step-dad as a Guardian with her chosen permissions (could be high or low). Step-dad's access is configured by Mom, not assumed by the system. If the step-dad eventually adopts Aisha legally, Mom can promote him to Parent through deliberate action.

### Diaspora family member
Aisha's grandfather lives in London and contributes to her school fees. Mom and Dad invite him with full content visibility and Hatua subscription management authority, but no authority over other guardians. He sees everything happening at nursery (the part of the day he is contributing to support) and manages the family's Hatua subscription on their behalf. Anything to do with sending money for school tuition itself happens outside Hatua entirely — between the family and the school, through whatever channels they use. Past 6 Guardians, he is a premium add-on.

### Estranged Parent
Mom is the primary caregiver. Dad is uninvolved (or restricted). Mom is the only Parent designated at signup. The system does not enforce Dad to be added; it does not push for his invitation. Mom's call.

### Non-family caregiver
A nanny who does morning pickup. Invited as Guardian with the "nanny-caregiver" relationship label. Permissions narrowed to today's content visibility, pick-up authorisation, and operational notifications. Time-bounded auto-revocation can be set if desired (configurable, not enforced).

### Falling-out
Mom decides grandmother should no longer have access. Mom removes grandmother. Dad is notified. Grandmother loses access. Dad can re-invite her if he disagrees and they sort it out between themselves. We do not mediate.

### Re-marriage and adoption
Step-dad has been a Guardian for years. Aisha has been legally adopted. Mom (or Dad if he's the adoptive parent) promotes step-dad to Parent through deliberate action with explicit confirmation.

---

## 12. What the System Never Does

To make the enabler principle concrete:

- We do not have a concept of "primary admin" or "first parent"
- We do not lock Guardians into rigid tiers
- We do not refuse permission configurations because they seem unusual
- We do not recommend specific permission patterns based on family structure
- We do not enforce co-Parent agreement on Guardian decisions for non-Parents
- We do not unilaterally revoke any Parent's access
- We do not decide what is in the child's best interest

---

## 13. What the System Does

- Provides complete, granular controls for every Guardian relationship
- Notifies Parents of significant changes
- Requires explicit consent for changes affecting a Parent's own standing
- Logs everything for audit and dispute clarity
- Provides safe defaults via templates, fully editable
- Makes privacy and visibility implications explicit at the moment of choice
- Protects child safety where it does not require taking sides (e.g., mandatory school director read-access on messages)

---

## 14. Future Considerations

### Notification volume management
If co-Parents are estranged and one makes frequent permission changes, the other may experience harassment-by-permission-change. Future feature: weekly digest of family changes instead of per-event notifications, or mute-permission-change-notifications-from-specific-Parent. Architecture supports this addition; not in v1.

### Two-household families
Divorced parents in two households with two billing relationships and two parallel guardian networks. v1 treats the family as unitary (one billing unit, both Parents as equal Parents). Splitting billing is a v2+ consideration.

### Court-admissible records
For high-conflict divorce situations, the audit log may need court-admissibility certification (chain of custody, immutability proofs). Architecture supports this; certification is a future legal/compliance consideration.

---

## 15. Open Container: Extended Care Network and Pickup Authorisation (To Revisit)

## 15. Extended Care Network and Pickup Authorisation — RESOLVED

**This section was originally an open container for future discussion. It has been fully resolved in Document 12 (Extended Care Network and Pickup Authorisation Build Guide).**

Document 12 covers:
- Circle-building framing (replacing "permissions" language with "circle" language)
- Pickup authorisation for pre-authorised regular and occasional contacts
- Pickup-only contacts that do not consume guardian seats
- Ad-hoc same-day authorisation flow (mandatory photo, no time window, expires end of day)
- Non-authorised person verification flow (call parent, in-app approve/deny)
- Emergency contact hierarchy (parents first, then designated contacts)
- Teacher and director pickup console design
- Data model additions (PickupContact, PickupEvent, EmergencyContact, PickupVerificationRequest)
- Privacy and safeguarding considerations
- Edge cases (divorced parents, term transitions, multiple children, etc.)

The guardian seat limit remains at 6 as a starting point, with pickup-only contacts not consuming seats. This may be adjusted based on real usage patterns post-launch.
