# Hatua — Internal Admin Surface Build Guide

**Document:** 09 of blueprint series
**Status:** v1 surface, scope-locked. Hatua-side only — not a school-side product surface.
**Replaces:** Earlier `09_Finance_Communications_Surface.md` (bursar communications surface), which has been retired. Hatua has zero involvement with school tuition or any school-side fee surface in v1 or v2 — see `00_Product_Strategy_Master.md` Section 7.
**Pairs with:** Parent Experience (02), Tech Stack and Infrastructure (13), Onboarding Flows (10)

---

## 1. Critical Scope Statement

The Hatua Internal Admin Surface is a **Hatua-side operational dashboard**, used exclusively by Hatua staff. It is the only financial surface in the entire Hatua product, and it handles **only one type of payment relationship: the parent's Hatua subscription.**

Explicit scope boundaries:

- **No school staff have access.** Not teachers, not directors, not "bursars" (a role that does not exist in v1 / v2), not school administrators. This is Hatua-internal infrastructure only.
- **No school tuition involvement at any layer.** Hatua does not process, communicate about, or surface school tuition in any form. School tuition is between parent and school, outside Hatua entirely. The previous bursar communications surface has been retired (see history below).
- **One payment relationship only: parent ↔ Hatua subscription.** Mobile money charges for the parent's monthly Hatua subscription, retries, refunds, pause/resume, cancellation — all flowing through Hatua's existing subscription billing system.

The internal admin surface exists because subscription billing always has an operational tail — failed mobile-money charges, expired payment authorisations, families who need to update their payment method after a phone number change, refund requests, support tickets about billing. Someone at Hatua needs to be able to look at a specific parent's subscription, see what's happening, and act. This document specifies that surface.

### Document history (the bursar surface)

An earlier version of Document 09 specified a **Bursar Communications Surface** — a school-side PWA that would let a school's bursar / accounts clerk send tuition invoice notifications to parents through Hatua, track acknowledgement, and manually mark invoices paid/unpaid based on the school's own records (Hatua never processing the payment itself).

That scope was retired in May 2026 after a product review concluded:

- Even a communication-only school-fee surface implies a Hatua role in school tuition, which is not Hatua's value proposition
- It expands product surface area (a third school-side dashboard, a bursar role with its own permissions, a fee data model, a fee component library) for no core-product benefit
- Schools' existing tuition workflows are not broken, and Hatua should not insert itself
- Removing the surface significantly reduces v1 build scope

The retired specification is preserved in version control under the old filename `09_Finance_Communications_Surface.md` if reference is ever needed. It is not part of the v1 / v2 product.

---

## 2. Who Uses This Surface

The internal admin surface is for Hatua-internal roles only. In v1 these are:

- **Hatua super admin** — full read/write across all internal admin tabs, including engineering super-admin functions, role assignment, and audit log review
- **Hatua billing department staff** (introduced when the team grows to need it) — scoped to the Billing & Payments tab, with the ability to view subscription state, retry failed payments, issue refunds within defined limits, update payment methods on a parent's behalf, and start a support-impersonation session
- **Hatua customer success / support staff** — read-only access scoped to support tickets in progress, with the ability to start a support-impersonation session for the parent currently on the ticket

In v1 these may be the same person (founder wearing multiple hats). The role structure is in place from day one so the surface scales cleanly as the team grows. Adding a dedicated billing department later is a role assignment, not a product change.

The surface is **never** used by parents, teachers, directors, or any school-side user. It is not accessible from school-side authentication. School staff cannot reach the `/internal` route under any role or permission combination.

---

## 3. Architecture and Placement

Per `13_Tech_Stack_and_Infrastructure.md` Section 3a and Section 13, the internal admin surface lives inside the `apps/dashboard-web` Next.js codebase at the `/internal` route, behind an **elevated authentication boundary** that is separate from the school-side auth used by teachers and directors.

Key architectural facts:

- **Shared codebase** with the school-side teacher web and director dashboards (`apps/dashboard-web`)
- **Separate auth provider** — Hatua internal staff sign in via Hatua-internal email (not school email), with mandatory MFA (TOTP authenticator app or hardware key), shorter session windows, and IP / device restrictions where feasible
- **Separate RLS context** — when a Hatua internal admin user authenticates, their Supabase session is annotated with the internal admin role, and PostgreSQL Row Level Security policies grant cross-family read access to subscription and billing data only — not to child content, captures, parent-teacher messages, or safeguarding records (those require an explicit support-impersonation flow)
- **Same design system** — Arctic Sanctuary palette, Poppins typography, shadcn/ui + Tailwind, the same component vocabulary as the rest of `dashboard-web`. The internal admin surface should feel operationally premium and trustworthy, not like a stripped-down back office tool. See `Hatua_DESIGN.md` Sections 3, 5, 6, 9 for visual rules. Density target: 7 / 10 (operationally dense, since staff work in this surface for hours at a time).

---

## 4. Authentication and Access Control

### Sign-in flow

1. Hatua staff visits `internal.hatua.app` (or the equivalent subdomain)
2. Enters Hatua-internal email address (not school email)
3. Receives OTP via email
4. Submits OTP
5. Prompted for MFA — TOTP code from authenticator app, or hardware key tap
6. Session established with internal admin role context

### Session policy

- **Daily sign-in** — sessions expire every 24 hours, not weekly
- **Idle timeout** — 30 minutes of inactivity triggers re-auth
- **Fresh re-auth required** for sensitive operations: refund issuance, manual subscription state changes (force-cancel, force-reactivate, manual payment recording), support impersonation start
- **Concurrent session limits** — single active session per staff member; new sign-in invalidates prior session
- **Device fingerprinting** — session locked to browser + IP range; geographic or browser-fingerprint anomaly triggers re-auth

### Role-based access

| Role | Billing & Payments | Support Impersonation | Refunds | Audit Log | Staff Management |
|------|--------------------|-----------------------|---------|-----------|------------------|
| Super admin | Full | Full | Full | Full | Full |
| Billing department | Full | Allowed with reason logging | Within tier limits | Read-only | None |
| Customer success / support | Read-only of ticket-related accounts | Allowed with reason logging | None | Read-only of own actions | None |

Role assignment is a super admin action and is itself audit-logged.

### Audit logging

**Every action** on the internal admin surface is logged. The audit log captures: timestamp, actor (Hatua staff email), action type, target (parent / family / subscription / payment), before/after state, reason text (mandatory for sensitive actions), session ID, IP, device fingerprint. The audit log is append-only, cryptographically immutable, exportable for compliance review, and reviewed quarterly by leadership.

The audit log is **not** an afterthought. It is the single most important compliance feature of this surface — Hatua staff with cross-family read access must be operating under continuous accountability.

---

## 5. Navigation Structure

Left-side navigation rail with primary sections (v1):

- **Overview** — Hatua-wide operational health: billing metrics, active subscriptions, failed payment rate, refund volume, support queue depth
- **Billing & Payments** — the central v1 tab; per-parent subscription management
- **Families** — directory of all paying families across all schools, searchable by name, email, phone, child name, school
- **Support Queue** — current support tickets and direct messages from parents who tapped "Contact billing support" in their app
- **Audit Log** — searchable, filterable record of every internal admin action
- **Staff Management** *(super admin only)* — invite Hatua staff, assign roles, revoke access
- **Settings** — billing aggregator credentials, refund tier limits, grace period configuration, notification templates

Top bar:
- Hatua logo (clearly distinct from school-side dashboard branding)
- Persistent **"INTERNAL"** label so staff always know they are in the Hatua admin surface, not the school-side dashboard
- Quick search (parent name, email, phone, subscription ID, ticket ID)
- Notifications bell (urgent failed-payment alerts, new support tickets, refund approvals pending)
- Staff avatar with profile menu and explicit sign-out

---

## 6. Overview Surface

The internal admin daily landing view. Designed for the billing department to triage the day's operational state in under a minute.

### Top section — Headline metrics
- **Active paying subscriptions** (count, trend vs last week)
- **Trial subscriptions ending in 7 days** (count)
- **Failed payments today** (count, with retry recovery rate %)
- **Refund volume this month** (count and TZS total)
- **Churn this month** (count of cancelled subscriptions)
- **Support queue depth** (open billing tickets)

These are **operational metrics for Hatua**, not financial accounting. They drive day-to-day triage.

### Middle section — Attention items
Things that need internal admin action today:

- **Failed payments awaiting retry decision** — list, click to drill into parent record
- **Refund requests pending approval** — refunds above the billing department's tier limit, escalated to super admin
- **Subscriptions in grace period expiring today** — final 24 hours before content access pauses; opportunity for proactive support
- **Support tickets unassigned for >2 hours** — flagged for triage
- **Recurring payment authorisations expiring this week** — parents on a payment method that needs renewal

### Lower section — Recent activity
- Successful payment recoveries, refunds issued, support resolutions, new subscriptions activated
- Each row links back to the underlying record

---

## 7. Billing & Payments — The Central Tab

This is the v1 focus of the internal admin surface. It is what the future Hatua billing department will live in.

### Parent subscription detail card

For any selected parent, the surface shows their full subscription record:

- **Identity** — parent name, primary contact (phone, email), guardian role within their family
- **Subscription state** — active / trial / paused / cancelled / in-grace / failed-payment, with state timestamps and history
- **Tier** — current tier (single child, multi-child, premium guardian add-on) and what it covers
- **Children covered** — list of children on the subscription, with school and class context
- **Next payment** — amount, scheduled date, payment method on file
- **Payment history** — chronological list of every charge attempt: success, failed (with aggregator failure code and human-readable reason), refunded, partially refunded. Each row expandable for detail.
- **Payment methods** — all instruments on file (M-Pesa, Tigo Pesa, Airtel Money, Halotel, bank), with default flag, last-used date, and ability to mark expired / suspended
- **Recent communications** — outbound WhatsApp templates sent (payment reminder, failed-payment alert, grace-period notice), with delivery and read receipts
- **Notes** — internal-only notes other staff have left about this parent (e.g., "Phone number changed Nov 2026, payment method updated by support")
- **Linked support tickets** — past and current

### Manual actions available

All manual actions require:
- Fresh re-authentication (MFA prompt)
- Mandatory reason text (logged to audit)
- For sensitive actions, super admin or tier-limited approval

Actions:

- **Retry failed payment** — re-invoke the mobile-money charge via the payment aggregator
- **Update payment method** — on the parent's behalf during a support call, with explicit consent recorded
- **Issue full refund** — refund the most recent successful charge in full
- **Issue partial refund** — refund a specified portion (super admin only, or within billing department tier limit)
- **Force-pause** — pause the subscription manually (e.g., parent has an extended hardship)
- **Force-reactivate** — reactivate from cancelled state, typically when the parent regrets cancelling and contacts support
- **Force-cancel** — cancel immediately, bypassing the in-app cancel flow (super admin only)
- **Adjust grace period** — extend grace period for a specific failed payment (super admin only)
- **Adjust tier** — change subscription tier with effect from next billing cycle
- **Send subscription support message** — direct message the parent through Hatua's messaging system, recorded against this subscription record

### Support impersonation flow

When a parent reports a problem ("I can't see my child's content," "the billing screen looks wrong," etc.), an authorised internal admin staff member can start a **support-impersonation session** — entering the parent's view of the app for diagnostic purposes.

Rules:

- Requires fresh MFA re-auth
- Requires explicit reason text
- Triggers an in-app banner inside the parent's app: *"A Hatua support team member is viewing your account to help resolve [ticket #]. They can see what you see, but cannot change anything."*
- The impersonating staff member sees a persistent banner across every screen: *"Impersonating [parent name] — session expires in [countdown]"*
- Session is time-limited (default 30 minutes)
- Read-only: the staff member cannot post content, send messages, or take any action in the parent's view
- Every screen viewed during impersonation is logged
- Impersonation ends automatically at the timer, or manually via prominent "End impersonation" button
- The parent receives a WhatsApp confirmation when the impersonation session ends, summarising what was viewed and when

The impersonation flow is one of the most sensitive features in the entire Hatua product. The default is **off**, the friction is deliberate, and the visible audit is mandatory.

---

## 8. Families Tab

A searchable directory of all paying families. Search by parent name, email, phone, child name, school name, subscription ID.

### Family detail view

- All guardians on the family (with role: Parent / Guardian)
- All children, with school and class context
- Subscription record (links to Billing & Payments tab for the paying guardian)
- Audit summary of recent administrative actions on the family
- Linked support tickets

### What internal admin cannot see by default

Internal admin staff have cross-family read access **only for subscription and billing data**. They do **not** by default see:

- Child content (photos, observations, work scans)
- Parent-teacher direct messages
- Incident reports
- Captures or daily reports
- Family-level audit logs of guardian permission changes

Access to these is gated through the support-impersonation flow described in Section 7. This means a staff member cannot casually browse children's content — they must explicitly start an impersonation session, with reason text, MFA, audit logging, and a banner visible to the parent.

This separation is deliberate. It preserves parent trust that Hatua staff aren't routinely watching their children's content.

---

## 9. Support Queue Tab

The queue of incoming support tickets. Each ticket is opened when a parent taps "Contact billing support" in their Billing card (see `02_Parent_Experience.md` Section on Hatua subscription self-service), or when a failed-payment threshold triggers automatic escalation, or when Hatua-internal staff manually open a ticket.

### Ticket card surface

- Ticket reference
- Parent name and quick-contact (tap to call, tap to WhatsApp)
- Linked subscription (one-tap to open in Billing & Payments tab)
- Reason category (failed payment, refund request, payment method update, pause request, cancellation question, other)
- Direct message thread between parent and Hatua billing team
- Status (open, awaiting parent, resolved, escalated)
- Assigned staff member
- Time open

### Ticket resolution

Staff respond inline. When resolved, the ticket is marked closed with a short resolution summary. The parent receives an in-app confirmation and the resolution summary is appended to their subscription audit history.

---

## 10. Audit Log Tab

Searchable, filterable, exportable record of every internal admin action.

### Filters
- Date range
- Staff member
- Action type
- Target (family, subscription, payment, refund)

### Per-row detail
- Timestamp (UTC, with TZ display)
- Staff actor (email)
- Action type
- Target identifier
- Before state / after state diff
- Reason text
- Session metadata (IP, device fingerprint)

### Exports
- CSV / JSON export for compliance review
- Quarterly leadership review export (super admin only)

---

## 11. Settings Tab

Hatua-internal configuration. Super admin only unless otherwise noted.

- **Payment aggregator credentials** — Selcom / DPO / Pesapal / Flutterwave API keys, sandbox vs production mode
- **Refund tier limits** — how much the billing department can refund without super admin approval
- **Grace period configuration** — default grace days after failed payment, configurable per scenario
- **Subscription pricing tiers** — base subscription, multi-child pricing, premium guardian add-on
- **Notification templates** — WhatsApp template wording for subscription billing events
- **Staff management** — invite, role assignment, revocation
- **Audit log retention policy**
- **Compliance settings** — PDPA contact info, data retention defaults

---

## 12. What This Surface Does NOT Do

For clarity:

- **No school tuition processing or communication.** Hatua has zero involvement with school tuition in v1 / v2.
- **No school-side bursar / finance / accounts role.** That role does not exist in the product.
- **No school-side invoice composition or distribution.** No fee invoice ChildObject exists. No fee surface exists in the parent app.
- **No accounting functions.** Hatua is not an accounting product. No general ledger, no tax reporting, no chart of accounts.
- **No payroll** or supplier payment processing.
- **No content moderation** as a primary function. Content moderation (e.g., flagged photos, problematic teacher captures) is handled by school directors via the director dashboard, not by Hatua internal admin staff. Hatua-internal content review only happens via support impersonation for a specific support context.
- **No school onboarding or sales operations** as a primary function in v1. School relationship management is operated outside this surface (CRM, email, in-person).

---

## 13. Daily Workflow

### Billing department staff daily flow (steady state, ~6 hours)
- Open Overview, scan attention items (10 min)
- Work through failed payment queue: retry, update method, contact parent (1–2 hours)
- Respond to support queue tickets (2–3 hours)
- Process refund requests within tier limit; escalate above-limit refunds to super admin (30 min)
- Resolve and close tickets (30 min)

### Super admin daily flow (variable)
- Review elevated approvals: large refunds, force-cancel, role changes (15–30 min)
- Review audit log spot-checks (15 min)
- Strategic intervention on systemic issues (variable)

### Weekly
- Failed-payment recovery review (which payment methods are failing most, which schools have unusual patterns)
- Refund volume review
- Churn analysis

### Quarterly
- Full audit log review with compliance lead
- Role assignment review
- Settings review

---

## 14. Security and Privacy

### Authentication
- Hatua-internal email + mandatory MFA (TOTP or hardware key)
- 24-hour session lifetime, 30-min idle timeout
- Fresh re-auth for sensitive operations

### Authorisation
- Role-based access (super admin, billing department, customer success)
- PostgreSQL RLS context distinguishes internal admin from school-side roles
- Cross-family billing read access; cross-family content access only via support impersonation

### Data minimisation
- Internal admin staff see subscription and billing data by default
- Child content, parent-teacher messages, and safeguarding records require explicit support impersonation
- Impersonation is time-limited, audit-logged, and visible to the parent

### Audit
- Every action logged with full context
- Audit log is append-only and cryptographically immutable
- Quarterly compliance review

### Sensitive data
- Payment instrument identifiers stored tokenised (no full M-Pesa / bank account numbers)
- Phone numbers and emails encrypted at application layer
- PDPA-compliant retention; right-to-erasure honoured with caveats for legal retention of billing records

---

## 15. Why This Scope Is Right For Now

- **Core value preserved.** Hatua's core value is parent-teacher visibility. The internal admin surface is the operational tail that makes parent subscription billing sustainable, without expanding into adjacent financial-services territory.
- **One billing surface, one billing relationship.** Parent ↔ Hatua subscription. Nothing else. This keeps the regulatory surface area, engineering complexity, and product surface area lean.
- **School relationships uncomplicated.** Schools are not asked to manage tuition through Hatua. They keep their existing channels. Hatua does not insert itself between school and parent on money.
- **Future-proofed.** When (and if) full school tuition processing ever becomes a Hatua offering in year 3-4, it would be a separate service, not retrofitted into this surface.

---

## 16. Open Questions

These will be resolved during build and operation:

- Exact MFA provider (Auth0, Supabase Auth with TOTP plugin, Clerk, or custom)
- Refund tier limit specifics (TZS thresholds for billing department vs super admin approval)
- Grace period defaults (3 days, 5 days, 7 days)
- Impersonation session default duration (30 minutes, 15 minutes)
- Whether to expose impersonation summary to parents via in-app notification, WhatsApp, both, or opt-in
- Detail of support-ticket categorisation taxonomy
- Whether to integrate a CRM (e.g., HubSpot, Intercom) for parent communication, or keep support entirely in-product
- IP allow-listing for super admin access (yes for production; details TBD)
- When to introduce a dedicated billing department role (likely once subscription base crosses ~500 paying families)
- Hatua internal staff onboarding flow specifics (covered briefly in `10_Onboarding_Flows.md` Section 7 deferred items, full spec TBD)
