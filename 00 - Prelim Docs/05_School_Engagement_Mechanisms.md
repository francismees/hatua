# School Engagement Mechanisms

**Document:** 05 of blueprint series
**Status:** All five mechanisms locked

---

## 1. The Strategic Problem

Schools onboard at zero financial cost in v1. They have no contractual fee binding them to consistent platform use. Without deliberate incentives, schools may post inconsistently — and if teachers stop posting, parents churn, and the entire model stalls.

**The five mechanisms below are the deliberate scaffolding that keeps schools posting consistently despite paying nothing.** Each is designed to handle a specific failure mode.

---

## 2. Mechanism 1 — Teacher UX Faster Than WhatsApp Groups

### Problem
A teacher in a Tanzanian nursery currently takes a photo on her personal phone and drops it in the parent WhatsApp group. Total time: 30 seconds. If our app takes 90 seconds to do the same thing, teachers drift back to WhatsApp.

### Design response
- Sandboxed in-app camera with one-tap photo capture
- Voice-as-dominant-input mode with AI grammar polish
- Bulk-by-default composition (a single update can go to all 25 children with one tap)
- Class roster on tagging screen with smart defaults (most-recently-tagged children priority-ordered)
- "Group activity" one-tap mode tags every child currently checked-in
- Deferred batch tagging for class moments
- Lesson plan auto-attribution removes per-capture context overhead

### Outcome
Posting through the app is faster than the WhatsApp group equivalent for the most common cases. Teachers convert because it saves them time, not because we ask them to.

---

## 3. Mechanism 2 — School Incentive Beyond Money

### Problem
Schools pay nothing in v1. They need non-financial reasons to care about platform health.

### Design response
Three components, ranging from immediate to longer-term:

**School showcase page (v1)**
Each school gets a public-facing showcase page (parent-permissioned photos only, no individually-identifiable children without consent) that prospective parents can browse before deciding to enrol. This makes platform activity directly serve the school's commercial interest in filling places.

**Parent satisfaction score visible to director (v1)**
Aggregate of in-app reactions (emoji on posts, post-pickup quick survey) shown as a school-level metric. Director sees "Your parent satisfaction is 4.3/5 this month, down from 4.6 last month, driven by these classrooms." Converts subjective parent grumbling into a metric the director can act on.

**Anonymous peer benchmarking (v1.5)**
Director dashboard shows "Your nursery's posting frequency is in the top 25% / top 50% / bottom 50% of platform-enabled nurseries in Dar this month." Doesn't name competitors; creates social pressure. Requires density of 20+ schools to be meaningful, hence v1.5.

### Outcome
Schools care about platform health for reputational and competitive reasons, not just contractual ones. The showcase page is enrolment marketing; the satisfaction score is operational visibility; benchmarking is competitive pressure.

---

## 4. Mechanism 3 — Director Publication-Health Dashboard

### Problem
Even with motivation aligned, directors need visibility into where the gaps are. Without it, they cannot intervene when teacher #3 has stopped posting and parent #7 is about to churn.

### Design response

**Daily director dashboard (v1)** showing:
- Children with no recent content ("12 of your 18 children had no posts this week. The 6 children with no posts are: [names]")
- Per-teacher posting frequency relative to school average
- Families with lowest engagement (haven't opened the app in 7 days, haven't reacted to posts)
- Children with lowest content volume in the last 30 days

**Daily digest fallback (v1)**
Many directors are not dashboard-fluent. A morning email or WhatsApp digest with the key metrics and gap names ensures they get the visibility without requiring login.

### Outcome
Directors become our internal advocates. The dashboard becomes their daily 5-minute coffee habit. Gaps get addressed by the school-internal management chain rather than by us reaching out from outside.

---

## 5. Mechanism 4 — Revenue-Share to Schools

### Problem
Mechanisms 1, 2, 3 motivate schools through teacher UX, reputation, and operational visibility. None of them creates a financial incentive for school-side excellence. As parent subscriptions grow, the school sees us getting paid and them getting nothing — fine in early adoption, uncomfortable at scale.

### Design response

**Revenue-share incentive to school ownership (v1, active in years 1–2)**
A share of parent subscription revenue from enrolled families is paid to the school's designated ownership contact. Approximate magnitude: 10–15% of parent subscription revenue, paid quarterly. **Subject to a content-quality floor** — the school must hit minimum posting frequency to qualify.

### Critical privacy principle

Revenue-share is a **private commercial arrangement between Hatua and the school's ownership**. It is:

- **NEVER mentioned during onboarding** — not to the director, not to teachers, not to parents
- **NEVER surfaced in any school-facing dashboard** — the director dashboard, teacher dashboard, and finance communications surface contain zero references to revenue-share
- **NEVER visible to parents** in any form — parents must never perceive that the school profits from their subscription

The school director may or may not be aware of the revenue-share arrangement. This depends entirely on the school's internal ownership hierarchy:
- In an owner-operated nursery, the owner/director may be the same person and fully aware
- In a school with a separate owner/board and an employed director, the owner may choose not to share this information with the director
- In a chain, the chain owner may receive the revenue-share centrally

**Hatua respects this privacy completely.** We do not assume who within a school's hierarchy should know about the commercial terms.

### Remittance configuration

Revenue-share remittance details are configured on **Hatua's internal master dashboard** (our admin tool, not any school-facing surface) by Hatua staff. Configuration includes:

- **Recipient identity:** the specific person or entity receiving the revenue-share (school owner, school company account, trust, individual)
- **Remittance method:** mobile money (M-Pesa, Tigo Pesa, Airtel Money, Halotel), bank transfer, or cash collection — at the school ownership's discretion
- **Account details:** phone number for mobile money or bank account details for bank transfer
- **Payout frequency:** quarterly by default, adjustable
- **Content-quality threshold:** the minimum posting frequency the school must meet to qualify for payout each quarter

This information is entered by Hatua's CS or operations team after a private commercial conversation with the school's designated ownership contact. It is stored securely and visible only to Hatua's internal team. No school-facing user sees it.

### Future overlay: Certification fee (year 2–3)
Once meaningful platform brand exists in the Tanzanian ECD market, schools pay a one-off certification fee renewed every 5 years, reviewed on performance.

- Schools that hit content-quality and parent-satisfaction targets have the certification fee **waived**
- Schools that under-perform pay the fee to maintain platform access

The certification fee structure does not affect the v1 build. Architecture supports it (status flags, public certification directory, performance tracking) but billing logic ships in year 2–3.

### Outcome
School ownership becomes financially aligned with parent retention. The financial alignment is material enough to influence operational decisions (teacher training, posting consistency, parent satisfaction) — but the mechanism operates entirely outside the product surface, in the private commercial relationship between Hatua and the school's ownership.

---

## 6. Mechanism 5 — Content-Quality Threshold (Internal KPI)

### Problem
Schools must be held to consistent content quality, but heavy-handed automated mechanisms (auto-pause parent subscriptions when content thins) create reputational risk in a small market like Dar where word-of-mouth travels fast.

### Design response

**The content-quality threshold is an internal contractual relationship between the platform and the school, not a parent-facing automated mechanism.**

**Tracked from day one (v1):**
- Photos per child per week
- Daily report completion rate
- Behaviour notes per week
- Attendance recording consistency
- Total content volume per child per month

**Visible to:**
- Director, via the publication-health dashboard
- Internal CS team, via the school health view

**Customer success function in v1:**
- Internal team monitors content quality across schools
- High-touch human outreach when patterns degrade
- We reach out to the school director directly to address issues
- Personal communication with affected parents if content thinning is sustained

**KPI conversion (year 1–2 transition):**
- After 90+ days of data across 20–30 schools, real distributions become visible
- "Normal" content patterns get defined empirically
- The threshold becomes a formal school KPI tied to revenue-share kickback eligibility
- Schools below threshold for a quarter receive reduced revenue-share

**School probation (potentially v1.5):**
- New schools join with a 60-day probation period
- During probation, threshold tracking is active and CS intervention happens fast
- Schools that fail to meet threshold during probation are de-platformed
- Established schools (post-probation) get the same monitoring with less aggressive intervention

### Storage cost balancing constraint
A higher threshold drives more content, better parent experience, stronger retention — but also higher cloud storage, bandwidth, and compute costs. The right threshold is the level that maximises parent satisfaction within the unit-economics envelope of the subscription. Setting it requires both content data and pricing data, which is why it cannot be set at v1 launch.

### Outcome
Content quality is enforced, but through human-in-the-loop CS in the early phase rather than automated parent-facing actions. This protects the school's reputation in a small market while still providing accountability. As the platform scales, automated mechanisms can be added once distributions and unit economics are understood.

---

## 7. The Five Mechanisms Combined

When the five mechanisms work together, the school's incentive picture is:

- Teachers post because the app is faster than WhatsApp (Mechanism 1)
- Schools market themselves through their showcase page and parent satisfaction (Mechanism 2)
- Directors manage content quality through their dashboard (Mechanism 3)
- Schools earn revenue-share gated on content quality (Mechanism 4)
- Internal CS holds the school to consistent quality, with KPI conversion as data permits (Mechanism 5)

No single mechanism is enough. Together, they create a layered incentive structure where school excellence is rewarded financially, reputationally, and operationally.

---

## 8. Certification Fee Detail (Year 2–3)

### Trigger
Introduction of the certification fee should be parent-pulled, not vendor-pushed. The trigger metric is something like: "75% of new nursery enrolments in our target segments are influenced by platform-certified status."

When parent demand exists for certified schools, schools will pay to be certified. Until then, charging the fee creates friction without reciprocal value.

### Mechanics
- One-off fee paid by the school
- Renewed every 5 years
- Reviewed on performance at each renewal
- Schools that meet content-quality and parent-satisfaction thresholds during the 5-year window have the next renewal **waived**
- Schools that under-perform pay the fee at renewal

### Communication
- Public certification directory available to prospective parents browsing schools
- "Platform-certified" mark in the school's showcase page and external marketing
- Parents see the certification status when considering enrolment

### Architectural support in v1
- Status flags on the School entity
- Performance tracking and KPI metrics in place from day one
- Public certification directory architected (not surfaced)
- Billing logic for the fee is the only piece deferred

---

## 9. What Is Not a School Engagement Mechanism in v1

- Automated parent-facing pause of subscriptions when content thins (deferred — too risky reputationally in small markets)
- Automated parent-facing credit on subscriptions (deferred for the same reason)
- Public ranking or league tables of schools (deferred — too aggressive; peer benchmarking via dashboard is the soft version)
- Mandatory teacher training certifications to use the platform (deferred — adds friction to onboarding)
- School-side feature gating based on subscription size (the platform offers the same features to all schools regardless of how many parents subscribe; this is a deliberate egalitarian choice)

---

## 10. Open Questions for Operationalisation

These will be resolved during build and early operation:

- Specific revenue-share percentage (10%, 12%, 15% — depends on unit economics)
- Specific quarterly payout mechanics — configured on Hatua's internal master dashboard per school ownership's preference (mobile money, bank transfer, or cash)
- Specific content-quality floor for revenue-share eligibility (photos per child per week, daily reports per week, etc.)
- How to handle schools where content quality is high but engagement is low (e.g., parents not opening the app despite plenty of content)
- What "platform-certified" status actually unlocks beyond a public mark (early access to features? something else?)
- How to handle a school that wants to leave the platform mid-subscription cycle for parents
- How to handle a school that fundamentally fails to meet platform standards (de-platforming process, parent communication, refund policy)
- Hatua internal master dashboard design for revenue-share configuration, school ownership contact management, and payout tracking
- Privacy and access controls on Hatua's internal master dashboard (which Hatua staff can see and modify revenue-share arrangements)
- Legal documentation for the private commercial agreement between Hatua and school ownership
