# Hatua — Onboarding Flows Build Guide

**Document:** 10 of blueprint series
**Status:** Revised incorporating onboarding flow recommendations review
**Pairs with:** Document 11 (Skip and Return Protocol)

---

## 1. Onboarding Philosophy

Onboarding is the highest-stakes work in the entire Hatua product. It is where families and schools decide whether to trust Hatua with their child's school life — or close the app and never return.

The principles that govern every onboarding screen:

**Hatua is a partner, not a system.** The voice feels like a thoughtful colleague walking alongside the user — warm, clear, honest about why each step matters. Never preachy. Never patronising. The user is intelligent; they just have limited time and attention.

**Prove value before asking for money.** Parents experience real content from their child's school for 15 days before any payment is requested. No payment information is collected during initial onboarding. Payment becomes an unlocking moment rather than a leap of faith.

**One decision per screen.** Never two questions on the same screen. Never a dense form. Each screen has a single focus.

**A progress bar is always visible at the top.** The user always knows where they are, how far they've come, how much remains.

**Every step explains why it matters.** Below the question, in plain language, a short paragraph explains how this decision will help the user. Never marketing copy. Just honest explanation.

**"Show me an example" is always available.** A small expandable text panel offers a concrete use-case scenario. Text only in v1.

**Everything is changeable later.** Every screen reassures the user that their choice is not permanent.

**Skip-and-return for non-blocking decisions.** Optional steps offer "I'll do this later" without judgment. See Document 11 for the full skip-and-return protocol.

**Human help on every screen.** A "Need help?" link on every screen connects to a real human via WhatsApp or phone call. No chatbot in v1. In a market where digital literacy varies, human support is the ultimate friction killer.

**Tonality.**
- Warm but not saccharine ("Welcome — let's get you set up" not "Hi friend! 🎉 So excited to have you!")
- Direct but not curt ("This helps your school's teachers know how to reach you" not "Required field")
- Honest about complexity ("This part takes about 2 minutes" not "Quick and easy!")
- Confident without being smug
- Never apologetic about asking necessary questions; never dismissive of the user's time

**Cognitive load discipline.**
- Maximum 7-9 words in a question heading
- Maximum 3 sentences in any explanatory paragraph
- Maximum 4 options on any choice screen
- Maximum 1 input field per screen (unless inputs are tightly related, like first and last name)

**No dark patterns.** No countdown timers, no pre-checked subscription boxes, no buried opt-outs, no "skip" buttons styled to look secondary.

---

## 2. Parent Onboarding Flow

### Entry point

A parent receives a school invitation from Hatua via one of three channels:

1. **WhatsApp message from the school's Hatua business account:** "Hi [Parent name], [School name] has invited you to Hatua, where you can see [Child name]'s day in real-time. Tap to get started: [link]"
2. **SMS fallback** if WhatsApp is unreachable: same content, plain text
3. **Printed handout from the school** with a QR code and a 6-character invitation code

### Deep-linking and invitation code auto-fill

**When the parent taps a WhatsApp or SMS invitation link**, the link carries the invitation context (school ID, child reference, invitation code) as URL parameters. The app preserves this context through the install flow (via deferred deep-linking) and auto-fills the 6-character code on the verification screen. The parent never needs to manually type the code unless they arrived via QR scan or printed handout.

This is a **must-implement-before-launch** requirement. Manual code entry remains as a fallback, but the happy path should never require it when the parent clicked a direct link.

### Total flow

**12 screens, approximately 3-5 minutes for a parent moving deliberately.** The flow is streamlined: identity, child linking, and initial setup only. No payment. No family configuration. No permissions setup. Those come after the parent has experienced value.

The flow is grouped into three phases:
- **Phase 1: Welcome & identity** (4 screens)
- **Phase 2: Linking to your child** (3 screens)
- **Phase 3: Welcome to Hatua** (5 screens including first Feed view)

Payment and family setup are **post-onboarding contextual prompts**, not part of the initial flow.

---

### Phase 1: Welcome & Identity

**Screen 1 of 12 — Welcome**

*Heading:* Welcome to Hatua

*Body text:* Hatua means "step" in Swahili. We help you see your child's daily steps at school — the photos, moments, and small breakthroughs that make up their day.

*Visual:* Calm, warm illustration — not a photo of a child (privacy), more an abstract sense of a daily journey.

*Single action button:* Get started

*Subtle text below button:* Setting up takes about 3 minutes. No payment needed today.

---

**Screen 2 of 12 — Your name**

*Heading:* What's your name?

*Single input:* First name, last name (one field with example placeholder "Maria Mwangi")

*Why this matters:* Your name appears next to your reactions on your child's content, and helps teachers know who they're talking to. You can change this later.

*Show me an example:* "When you heart a photo of Aisha, the other family members see 'Maria hearted this.' If you'd rather, you can use 'Mom' or a nickname — anything that feels right."

*Continue button*

---

**Screen 3 of 12 — Your phone number**

*Heading:* Your phone number

*Single input:* Phone number with Tanzania country code default (+255)

*Why this matters:* This is where we'll send your WhatsApp notifications about your child's day. It's also how your school can reach you in urgent situations. We never share this number outside Hatua.

*Show me an example:* "When Aisha's class posts new content during the morning, you'll get one WhatsApp message per hour with a quick summary and a tap-to-view link. For anything urgent — like an injury — the teacher will message or call you directly."

*Continue button*

---

**Screen 4 of 12 — Your relationship to your child**

*Heading:* What's your relationship to your child?

*Single-choice list:*
- Mother
- Father
- Step-mother
- Step-father
- Guardian
- Other family member

*Why this matters:* Your relationship label appears on reactions and helps other family members understand who's engaging with your child's content. You can change this anytime.

*Show me an example:* "If you're the mother, the system will suggest default settings for anyone else you invite later. Either way, you stay in full control."

*Continue button*

---

### Phase 2: Linking to Your Child

**Screen 5 of 12 — Confirm your child**

*Heading:* Is this your child?

*Display:* Child's name, class name, school name. No photo of the child's face is shown until access is verified — this is a deliberate trust signal that demonstrates Hatua's privacy protection before the parent has even asked about it.

*Two actions:*
- Yes, that's [Child first name]
- No, this isn't right

*If "No":* Apologetic message, contact-school instruction.

*Why this matters:* We need to make sure we're connecting you to the right child. This is the most important moment in setting up Hatua.

---

**Screen 6 of 12 — Verify with the school**

*Heading:* One quick check

*Body text:* [School name] sent you a code with your invitation. Enter it here so we know it's really you.

*Single input:* 6-character code, large formatted "X X X X X X" display.

**If the parent arrived via deep link:** the code is pre-filled and highlighted. The parent just confirms. One tap, not six characters of typing.

**If the parent arrived via QR or handout:** manual entry. "Can't find your code? Ask the school office to resend it."

*Why this matters:* This makes sure only invited family members get access to your child's content. The school controls who can connect.

*Show me an example:* "When [School name] invited you, they generated a code unique to your child. It expires after 7 days. If your code has expired, the school can send a new one right from their dashboard."

*Continue button*

---

**Screen 7 of 12 — You're connected**

*Heading:* You're connected to [Child first name]

*Body text:* From today, you'll start seeing what [Child first name] does at school. Their daily story will appear in your Feed as teachers post throughout the day.

*Visual:* Soft confirmation. Not celebratory fireworks — more a quiet welcome.

*Single action:* Continue

---

### Phase 3: Welcome to Hatua (Value-First, No Payment)

**Screen 8 of 12 — Your 15-day experience**

*Heading:* See Hatua in action — free for 15 days

*Body text:* For the next 15 days, you have full access to [Child first name]'s daily life at school. Photos, observations, milestones — everything the teachers share.

No payment needed right now. At the end of 15 days, you can subscribe to continue.

*Single action:* Show me [Child first name]'s feed

*Why this matters:* We want you to see the value before you decide. No credit card. No mobile money. Just your child's school day.

---

**Screen 9 of 12 — What you'll see**

*Heading:* What to expect

*Body text (3 short lines):*
- Daily photos and observations from [Child first name]'s teachers
- A summary of their day — what they learned, who they played with, how they're growing
- Direct messaging with [Child first name]'s teachers when you need to talk

*Single action:* Got it

*Why this matters:* Not on this screen — it's setting expectations.

---

**Screen 10 of 12 — How we protect your child**

*Heading:* Your child's privacy

*Body text:* Photos taken through Hatua stay only in Hatua — they never appear on any teacher's personal phone. Only family members you approve can see your child's content. Your school's director oversees all teacher-parent communication for safeguarding.

*Single action:* I understand

*Why this matters:* We take privacy seriously. We wanted to say this upfront, not bury it in settings.

---

**Screen 11 of 12 — Notifications**

*Heading:* How should we reach you?

*Body text:* We send updates about [Child first name] via WhatsApp. You'll get one message per hour during the school day with a summary of what's new.

*Two options:*
- Sounds good — send me hourly updates (default)
- I'd prefer fewer notifications — just send me a daily summary

*Why this matters:* You can change this anytime from Settings. We'll never send more than you ask for.

*Continue button*

---

**Screen 12 of 12 — Your Feed (first view)**

*Not technically an onboarding screen — it's the parent's first real interaction with the product.*

The Feed home screen appears with one helpful overlay:

*Overlay text:* This is your Feed. [Child first name]'s daily story will appear at the top. Tap their circle to see today's photos and moments as they happen.

*Action:* Got it — take me in

The overlay disappears. The parent lands on a real, functional Feed — either showing today's existing content if there is any, or showing a strong empty state:

**Empty-feed state (critical design moment):**

"[Child first name]'s teachers will start posting throughout the school day. When new content arrives, you'll get a WhatsApp message. Check back in a few hours — the first photos of the day usually arrive by mid-morning.

In the meantime, you can explore [Child first name]'s school schedule for today."

The empty state must manage expectations clearly. A blank feed after setup must create anticipation, not panic. The parent must never think "they took my money and gave me nothing" — and in this flow, they haven't paid anything yet, which eliminates that risk entirely.

---

### Post-Onboarding Contextual Prompts

These are NOT part of the onboarding flow. They appear naturally after the parent has experienced value.

**Day 1-2: Co-parent invitation prompt**
After the parent has viewed their first day of content, a card appears in the School tab: "Would [Child first name]'s other parent like to see this too? Invite them with one tap."

This is contextual and value-anchored. The parent has already seen what Hatua delivers. Inviting the co-parent is now a natural impulse, not an abstract configuration task.

**Day 3-5: Extended family prompt**
After the parent has reacted to a few pieces of content (hearted a photo, viewed a milestone), a prompt surfaces: "Grandma would love this moment — want to invite her?" or "Share [Child first name]'s school life with family members."

This appears only after the parent is emotionally engaged. Not during cold setup.

**Day 10-12: Subscription prompt (pre-trial-end)**
"You've been seeing [Child first name]'s daily life for 10 days. Your free access continues for 5 more days. Set up your subscription to keep seeing everything: [link to payment flow]"

This surfaces in-app as a card in the School tab AND as a WhatsApp message. The parent has now seen the product work for nearly two weeks. Payment is an unlocking moment, not a leap of faith.

**Day 15: Subscription required**
"Your 15-day free access has ended. To continue seeing [Child first name]'s daily updates, set up your subscription."

Full product access continues for 24 hours past the technical deadline (grace period), then transitions to the paused state defined in Document 11.

---

### Payment flow (triggered from subscription prompt, not from onboarding)

**Payment Screen 1 — Your Hatua subscription**

*Heading:* Your Hatua subscription

*Body text:* Hatua is a monthly subscription that gives you full access to [Child first name]'s daily life at school.

*Pricing display:* TZS [amount] per month (based on family's child count).

*What's included (3-4 short lines):*
- Daily photos, observations, and milestones from school
- Direct messaging with [Child first name]'s teachers
- Up to 6 family members can join
- Your subscription keeps the content flowing

*Why this matters:* Your subscription is what makes Hatua work. Unlike most school apps, Hatua is paid by parents — which means we work for you, not the school. You can pause or cancel anytime.

*Show me an example:* "A typical day: you'll receive 4-6 photos, 2-3 observations of what Aisha did, and a closing summary of her day. Plus any direct messages with her teachers."

*Continue to payment*

---

**Payment Screen 2 — Payment method**

*Heading:* How would you like to pay?

*Single-choice list:*
- M-Pesa
- Tigo Pesa
- Airtel Money
- Halotel Pesa
- Bank card (where supported)

*Why this matters:* We use mobile money because it's how Tanzania works. The first payment activates your ongoing access. You'll always see a notification before any charge.

*Show me an example:* "Tap M-Pesa, enter your phone number, and you'll get an M-Pesa prompt on your phone to confirm. Takes about 30 seconds. Each month before renewal, we send a WhatsApp notification 2 days ahead."

*Continue button*

---

**Payment Screen 3 — Confirm and pay**

*Heading:* Confirm your first payment

*Display:*
- Subscription: TZS [amount] / month
- Payment method: [Provider] ending in [last 4 digits of phone]
- Renewal: Monthly, starting [date 1 month from today]

*Single action:* Pay TZS [amount] now

*Below button (small text):* You can cancel anytime from Settings.

*Why this matters:* Once you confirm, you'll get an M-Pesa prompt on your phone. Approving it continues your access. We never store your M-Pesa PIN.

---

**Payment Screen 4 — M-Pesa / mobile money failure states**

**This screen is critical. Every failure state must be explicit, calm, and precise.**

If STK push succeeds: immediate success screen → "You're all set. Welcome back to [Child first name]'s feed."

If STK push fails or times out:
- "Your payment was not completed."
- "Your account has not been charged."
- "You can safely try again."
- Large, clear "Try again" button
- Secondary: "Choose a different payment method"
- Tertiary: "Need help? WhatsApp us or call [number]"

If STK push is delayed (carrier-side processing):
- "Your payment is being processed. This can take up to 60 seconds."
- "If payment is delayed, we will confirm by WhatsApp."
- "You can close this screen — we'll notify you when it's done."

If potential double-payment anxiety:
- "If you see multiple M-Pesa prompts, only confirm one. You will not be double-charged."

**Financial uncertainty destroys trust instantly. Hatua cannot leave parents in payment limbo. Every failure path must have a clear, calm next step. This is a must-implement-before-launch requirement.**

---

**Payment Screen 5 — Payment success**

*Heading:* You're all set

*Body text:* Welcome to Hatua. [Child first name]'s daily story continues. You'll see new content as teachers post throughout the school day.

*Single action:* Back to [Child first name]'s feed

---

### Edge cases in parent onboarding

**Parent has multiple children at the same school**
After Screen 7 confirmation for the first child, the system asks: "Do you have other children at [School name]?" If yes, child linking repeats (Screens 5-7) for each additional child. Phase 3 proceeds once.

**Parent has children at multiple Hatua schools**
After onboarding, additional schools can be added from Settings. Feed merges content across all children regardless of school.

**Co-parent already has a Hatua account**
When the primary parent later invites the co-parent (post-onboarding contextual prompt), the system detects the existing account. The co-parent receives: "Maria has invited you to also see Aisha's content. Tap to accept." No re-onboarding.

**Parent is invited as a guardian (not a primary parent)**
A grandmother or nanny invited by a primary parent goes through a shorter flow: identity, child confirmation, connection. No payment (primary parent's subscription covers them). No family configuration. They land on a Feed scoped to their granted permissions.

**Parent doesn't complete onboarding**
Account preserved in "invited, not verified" state for 7 days. School sees this status. School can resend invitation. After 7 days, invitation expires with re-invite available.

**Parent completes onboarding but doesn't subscribe after 15 days**
Handled in Document 11 (Skip and Return Protocol). Access pauses with gentle recovery path.

**Parent has no smartphone**
Not a v1 priority. WhatsApp-only degraded experience noted for future design.

---

## 3. Director Onboarding Flow

### Entry point

A director onboards through a different journey: they've chosen to bring their school onto Hatua, either through Hatua's sales contact or via self-serve signup.

The flow splits into two phases:

**Phase A: Director account setup (10-15 minutes)** — done in one sitting, gets them to the dashboard.

**Phase B: School configuration (1-2 hours, spread over multiple sessions)** — guided setup of classes, teachers, children. The dashboard becomes available after Phase A, with a persistent "Continue school setup" prompt.

This split is deliberate. Forcing a director to complete everything in one go kills SaaS adoption. Letting them get into the dashboard quickly and configure incrementally drives commitment.

---

### Phase A: Director Account Setup

**Screen 1 — Welcome**

*Heading:* Welcome to Hatua

*Body text:* Hatua helps your nursery share children's daily life with their parents — and gives you the tools to manage your school's communication and content in one place.

*Single action:* Let's set up your school

*Below:* This takes about 15 minutes. You can pause and come back anytime.

---

**Screen 2 — Your school's name**

*Heading:* What's your school's name?

*Single input:* School name

*Why this matters:* Your school's name appears in every WhatsApp message and notification parents receive. It's how families recognise that the message is from your school.

*Show me an example:* "When a parent gets a WhatsApp notification, they see 'Bumblebees Nursery: Aisha has new updates from today.' Your school's identity makes the message trustworthy and recognisable."

*Continue*

---

**Screen 3 — Your school's location**

*Heading:* Where is your school?

*Two related inputs:* City, area/neighbourhood

*Why this matters:* This helps us show your school in the right local context. Parents searching for nurseries in their area can find you.

*Continue*

---

**Screen 4 — Your role**

*Heading:* Your role at the school

*Single-choice list:*
- Director / Owner
- Head Teacher / Principal
- Administrator
- Other senior staff

*Why this matters:* This sets your initial permissions. As Director or Owner, you'll have full access to everything.

*Continue*

---

**Screen 5 — Your name**

*Heading:* What's your name?

*Two related inputs:* First name, last name

*Why this matters:* Your name appears on actions you take — sending school announcements, reviewing safeguarding records. It's also visible to parents.

*Continue*

---

**Screen 6 — Your school email**

*Heading:* Your school email address

*Single input:* Email

*Why this matters:* This is how you'll sign in to Hatua. We send a one-time code to this email each time — no password to forget.

*Show me an example:* "Each week, you'll come back to Hatua. We send a 6-digit code to your school email. Enter the code, and you're in. No password management."

*Continue*

---

**Screen 7 — Verify your email**

*Heading:* Check your email

*Body text:* We sent a 6-digit code to [email]. Enter it below.

*Single input:* 6-digit code

*Below:* "Didn't get it? Resend code" / "Try sending via WhatsApp instead" / "Wrong email? Go back" / "Need help? Call or WhatsApp us at [number]"

**OTP fallback paths (must implement before launch):**
School email servers may block Hatua emails as promotional or suspicious. If the OTP fails:
1. Resend code (retry)
2. Send via WhatsApp instead (fallback channel)
3. Change email (try a different address)
4. Contact Hatua support for manual verification

Email verification should secure the product, not become a dead end.

*Continue → verified*

---

**Screen 8 — How Hatua works for schools**

*Heading:* How Hatua works for your school

*Body text (2 short paragraphs):*

"Hatua is parent-paid. Your school doesn't pay a subscription fee to use Hatua — parents subscribe to see their child's daily life. This means there's no procurement decision for you, and no budget line for the platform.

In exchange, your school commits to posting consistently — photos, observations, daily reports — so parents see the value of what they're paying for. Hatua provides the tools, the training, and the support to help your team deliver the best experience for your families."

*Single action:* I understand — continue

*Why this matters:* We want you to understand the model before you commit. There's no contract — you can leave anytime.

*Show me an example:* "When families at your school subscribe, they each pay a monthly fee for access to their child's daily updates. Your school's role is to ensure teachers are posting quality content consistently. Hatua provides the platform, the tools, and ongoing support."

**Note on revenue-share:** Revenue-share arrangements between Hatua and the school's ownership are handled entirely outside the product, through a private commercial conversation between Hatua's team and the school's designated ownership contact. Revenue-share is NEVER mentioned during onboarding, NEVER surfaced in the director dashboard, and NEVER visible to any school-facing user. The remittance destination and commercial terms are configured on Hatua's internal master dashboard by Hatua staff only. The school director may or may not be aware of these arrangements depending on the school's internal ownership hierarchy — Hatua respects that privacy completely.

*Continue*

---

**Screen 9 — Initial school plan**

*Heading:* What we'll set up together

*Body text:* Over the next steps, we'll set up:
- Your school profile
- Your classes (you can add them now or later)
- Your teachers (you can invite them now or later)

*Single action:* Got it — let's go

*Why this matters:* You're not committing to do all of this right now. The most important step is getting your school's first class set up so you can invite parents. The rest can happen over the next few days.

*Continue*

---

**Screen 10 — Add your first class**

*Heading:* What's your first class called?

*Single input:* Class name (e.g., "Bumblebees", "Kindergarten A", "Pre-Nursery")

*Why this matters:* A class is a group of children with their teaching team. Most schools have separate classes for different age groups. You can add more classes after this one.

*Show me an example:* "If your school has Pre-Nursery (ages 2-3), Nursery (ages 3-4), and Kindergarten (ages 4-5), you'll create three classes. Each class has its own teaching team and content."

*Continue*

---

**Screen 11 — Class age range**

*Heading:* What age group is [Class name]?

*Single-choice list:*
- 1-2 years
- 2-3 years
- 3-4 years
- 4-5 years
- 5-6 years
- Mixed ages

*Why this matters:* The age range helps Hatua suggest appropriate lesson plan templates and developmental categories.

*Continue*

---

**Screen 12 — Class lead teacher**

*Heading:* Who leads [Class name]?

*Two actions:*
- I'll add a teacher now
- I'll add teachers later

*Why this matters:* Each class has a lead teacher responsible for content. You can have assistants too. If you don't add anyone yet, you'll be the placeholder until you assign someone.

*Continue, or skip*

---

**Screen 13 — Add lead teacher** *(if "Add now" selected)*

*Heading:* [Class name]'s lead teacher

*Three related inputs:* First name, last name, school email

*Why this matters:* They'll receive an invitation to set up their own Hatua account. Once set up, they're connected to [Class name] as the lead.

*Continue*

---

**Screen 14 — School is set up**

*Heading:* Your school is set up on Hatua

*Body text:* You've created [School name] with [Class name] as your first class. Now you can:

- Add more classes
- Invite your teachers
- Add children to your classes
- Invite parents

*Single action:* Go to my dashboard

*Below:* "We'll guide you through the next steps with a checklist on your dashboard."

*Continue → lands on the dashboard with persistent setup checklist*

---

### Phase B: School Configuration (Persistent Dashboard Checklist)

After Phase A, the director lands on their dashboard with a persistent **"Continue setup"** panel at the top showing progress through configuration tasks:

- ✅ School profile created
- ✅ First class added
- ⬜ Invite teachers (0 of 1 added)
- ⬜ Add children to your classes (0 children)
- ⬜ Invite parents (0 of 0 connected)
- ⬜ Customise school showcase page

Each item opens a guided sub-flow with the same one-decision-per-screen pattern.

**"Invite teachers" sub-flow:**
- Screen: How many teachers to invite (counter)
- Screens: One per teacher (name, email, role, class assignment)
- Final screen: Review and send invitations

**"Add children to your classes" sub-flow:**
- Screen: Bulk add (CSV upload) or one-by-one
- For bulk: CSV template download, upload, validate, confirm
- For one-by-one: Child name, date of birth, class assignment, parent contact info

**Sample data option:** Directors who haven't invited parents yet can preview the dashboard with sample data to understand what it looks like when populated.

The "Continue setup" panel disappears when all critical items are complete.

---

### Edge cases in director onboarding

**Director onboards but no parents have joined yet**
Dashboard shows clear next steps: "Invite parents to start seeing your school come alive."

**Director invites teachers but they don't activate**
Persistent reminder: "2 teachers haven't activated their accounts yet. Resend invitations." After 14 days, expired invitations are flagged.

**Director needs help during onboarding**
"Need help?" button on every screen offers WhatsApp or phone call with Hatua's CS team. Real human.

**Multi-school director (chain owner)**
After Phase A, additional schools created from settings. Each school is its own configuration.

---

## 4. Teacher Onboarding Flow

### Entry point

A teacher receives an invitation from their director (sent through the director's dashboard):

1. **WhatsApp message:** "Hi [Teacher name], you've been invited to use Hatua as a teacher at [School name]. Hatua helps you share your class's day with parents. Tap to set up: [link]"
2. **Email:** Same content, formal version

The link opens the Hatua mobile app (App Store / Play Store install) for first-time setup.

---

### Mobile App Onboarding (10 screens, 5-7 minutes)

**Screen 1 — Welcome**

*Heading:* Welcome to Hatua

*Body text:* Hatua helps you share your class's day with parents — quickly, easily, while you're with the children. We've designed it so that posting is faster than your current WhatsApp groups.

*Single action:* Let's get started

*Below:* Setup takes about 7 minutes.

---

**Screen 2 — Your name**

*Heading:* What's your name?

*Two related inputs:* First name, last name

*Why this matters:* Your name appears on every photo and observation you post, so parents know who's looking after their child.

*Show me an example:* "When you post a photo of Aisha at morning circle, the parent sees 'Captured by Teacher Sarah.' This creates a connection — parents come to recognise and trust their child's teachers."

*Continue*

---

**Screen 3 — Confirm your school**

*Heading:* You're joining [School name]

*Display:* School name, logo, your role (Lead Teacher / Assistant / etc.), class assigned

*Two actions:*
- Yes, that's right
- This doesn't look right

*If wrong:* Contact the director instruction.

*Why this matters:* [Director name] has invited you to teach [Class name] at [School name].

*Continue*

---

**Screen 4 — Your school email**

*Heading:* Sign in with your school email

*Single input:* Email (pre-populated from invitation, editable)

*Why this matters:* You'll use this email to sign in to Hatua's web dashboard. The mobile app stays signed in on this phone, but the web dashboard asks for a fresh code every week or two.

*Continue*

---

**Screen 5 — Verify your email**

*Heading:* Check your email

*Body text:* We sent a 6-digit code to [email]. Enter it below.

*Single input:* Code

*Fallback paths:* Resend code / Send via WhatsApp instead / Change email / Need help?

*Continue*

---

**Screen 6 — How Hatua respects your time**

*Heading:* A quick promise about your time

*Body text:*

"Hatua is designed to take less of your day than your current WhatsApp groups. You'll post photos, voice notes, and quick observations during class. Hatua handles the rest — formatting, tagging, sending to parents.

You don't post to the feed in real-time. Instead, Hatua collects your captures throughout the hour, and you approve them in a quick review at each hour boundary. This means you can focus on the children, not on writing perfect messages."

*Single action:* I'm in

*Why this matters:* We know technology often claims to save time but creates more work. If Hatua ever feels like more work than your old way, please tell us — that's a sign we got something wrong.

---

**Screen 7 — The three ways to share**

*Heading:* Three ways to share with parents

**Daily moments — most of your posts.** Photos and observations of class life. These go to parents every hour, after you've had a chance to review.

**Special moments — published immediately.** When something exceptional happens — a child's first milestone, a breakthrough — you publish straight away with a tap.

**Private messages — for sensitive matters.** If a child is unwell or has an injury, you send a direct message to their parent. Never to the public feed.

*Single action:* I understand

*Why this matters:* Knowing where each kind of content goes is the most important thing to remember. Hatua will guide you each time.

*Show me an example:* "If Aisha falls and scrapes her knee, you'd send a direct message to her parents — never a photo to the feed. If Aisha ties her shoes for the first time, you'd publish that immediately as a special moment. If Aisha is just enjoying morning circle, that's a daily moment in the hourly queue."

**This example is critical.** It trains teachers around a stressful real-life case (injury) and builds confidence that they will not accidentally expose sensitive information publicly. This is a must-fix-before-launch level of clarity.

*Continue*

---

**Screen 8 — Photos stay in Hatua**

*Heading:* About photos

*Body text:* When you take photos through Hatua, they're stored only in Hatua — never on your phone's photo gallery. We do this to protect children. If you lose your phone, change phones, or leave the school, no children's photos travel with you.

*Single action:* Good — that makes sense

*Why this matters:* This is one of the most important things Hatua does. Having children's photos mixed into a teacher's personal gallery is a huge liability. Hatua's camera fixes that at the source.

---

**Screen 9 — Your class is ready**

*Heading:* You're ready to teach with Hatua

*Body text:* [Class name] is set up. You can:
- Open the lesson plan and adjust today's activities
- Take attendance when children arrive
- Start capturing photos, observations, and moments

*Single action:* Open Hatua

*Why this matters:* Take a few days to get comfortable. Anything you do can be edited or deleted.

---

**Screen 10 — Welcome to Now**

*First view of the "Now" tab with one helpful overlay.*

*Overlay text:* This is your Now screen. The current activity from your lesson plan shows at the top. The four buttons below are how you capture: Photo, Voice, Text, Scan. Tap one to start.

*Action:* Got it — show me

---

### Web Dashboard First Sign-In (separate flow, 3 screens)

**Web Screen 1 — Welcome to the web dashboard**

*Heading:* Hatua on the web

*Body text:* The web dashboard is for seated work — weekly summaries, message replies, reviewing your class's week. It works alongside the mobile app.

*Continue*

---

**Web Screen 2 — Install Hatua to your home screen**

*Heading:* Make Hatua easy to find

*Body text:* You can install Hatua to your home screen — it'll work like a native app. No browser tab needed.

*Two actions:*
- Install Hatua now
- I'll do this later

*Show me an example:* "Once installed, tapping the Hatua icon opens the dashboard in full screen. You can install on as many devices as you use."

*Continue*

---

**Web Screen 3 — Tour or skip**

*Heading:* Want a quick tour?

*Two actions:*
- Show me around (2 minutes)
- I'll explore on my own

---

### Edge cases in teacher onboarding

**Teacher invited but not yet assigned to a class**
Now tab shows: "You haven't been assigned to a class yet. Your director will assign you soon." Tap to message director.

**Teacher is an assistant, not a lead**
Same flow. Screen 3 confirms their role as Assistant Teacher.

**Teacher previously worked at a Hatua school**
Email recognition: "Welcome back to Hatua. You're joining [new school name] as a [role]."

**Teacher transitioning from WhatsApp groups**
Screen 6 addresses this directly. "Coming from WhatsApp groups? Most teachers find Hatua faster within a week."

---

## 5. Cross-Cutting Patterns

### Progress bar
Every screen shows "Step X of Y" at the top. Visible across all onboarding flows.

### Skip versus required
- **Identity, child verification, email verification** — required, cannot skip
- **Family invitations** — removed from onboarding entirely; post-onboarding contextual prompts
- **Payment** — removed from onboarding; prompted after 15-day free access
- **Notification preferences** — defaults applied if skipped
- Skipped items appear in "Complete your setup" panel in the School tab

### "Show me an example" pattern
Every screen with a non-obvious decision includes an expandable text panel. Text-only in v1. One concrete scenario, 2-3 sentences max.

### Reassurance language
Every consequential choice includes:
- "You can change this anytime"
- "Adjustable later in Settings"
- "This is just the starting point"

### Error states
- Form validation: inline, gentle ("That doesn't look like a phone number — should be 9 or 10 digits")
- Payment failures: explicit cause and clear next action (see Payment Screen 4 above)
- Network failures: simple message, retry option, offline data preserved
- OTP failures: multiple fallback paths (resend, WhatsApp, change email, human support)

### Help during onboarding
Every screen has a "Need help?" link. Tapping opens:
- For parents: WhatsApp or phone call to the school (school knows the parent) plus Hatua support line
- For directors and teachers: WhatsApp or phone call to Hatua CS team
- v1 is human-staffed CS; no chatbot

### Deep-linking
All invitation links (WhatsApp, SMS) carry contextual parameters. Auto-fill invitation codes. Preserve context through app-store install flow via deferred deep-linking.

---

## 6. Tonality Reference

| Don't say | Do say |
|-----------|--------|
| "Welcome to Hatua! 🎉 Get ready for an amazing journey!" | "Welcome to Hatua. We help you see your child's daily steps at school." |
| "Quickly verify your phone — it'll only take a second!" | "We need to verify your phone number so we can send you notifications." |
| "Skip" (in light grey, easy to miss) | "I'll set this up later" (same visual weight as primary action) |
| "Awesome! You're almost there!" | "You're set up. Here's what comes next." |
| "Don't worry, this is super easy!" | "This part takes about 2 minutes." |
| "Required field" | "We need this so [reason]." |
| "Your subscription includes 6 family members!" | "You can invite up to 6 family members to see your child's content." |
| "You haven't invited a co-parent yet!" | "Co-parent invitation is ready when you are." |
| "Your trial expires in 3 days!" | "Your free access continues for 3 more days." |

---

## 7. Onboarding Analytics (Must Implement Before Launch)

Track not just drop-off screen, but hesitation and behavior:

- Screen dwell time (which screens cause hesitation)
- Back button taps (which screens trigger second-guessing)
- Payment screen hesitation (time spent before action)
- Code entry failure rate
- OTP resend rate and fallback channel usage
- STK push failure rate
- Drop-off after price reveal
- Drop-off after payment method selection
- Resume completion rate (how many return after abandoning)
- Help button usage by screen
- Deep-link vs manual-code conversion rates
- 15-day trial to paid conversion rate
- Co-parent invitation acceptance rate (post-onboarding prompt)
- Extended family invitation rate (post-onboarding prompt)

**Why this matters:** If a parent spends 45 seconds staring at the M-Pesa screen, that tells a different story from instantly quitting when she sees the subscription price. Hatua needs to know not only where users leave, but why.

---

## 8. Open Design Questions

- Exact copy variants for English-only v1 (copy should not assume native English fluency)
- Exact progress bar visual treatment
- Animation discipline (when does motion add value, when does it slow things down)
- Mobile keyboard interactions for OTP entry (auto-focus, paste-from-SMS support)
- Deep-linking implementation detail (branch.io, Firebase Dynamic Links, or custom)
- Deferred deep-linking behavior across app-store install (preserving invitation context)
- A/B testing framework for onboarding copy and trial-to-paid conversion
- Localisation infrastructure (English at launch; Swahili copy needs to fit the same visual layout)
- Accessibility (font scaling, screen reader, colour contrast, dyslexic-friendly typography)
- Hatua internal admin onboarding (separate flow for Hatua-side staff joining the internal admin surface — see `09_Hatua_Internal_Admin_Surface.md`; uses Hatua email, mandatory MFA, role-scoped invite)
- Library or specialised staff onboarding (deferred to v1.5)
