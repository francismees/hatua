// Extended parent-app entities for the directive build. Everything a child-scoped tab needs
// beyond the original parentApp: work portfolio, photo gallery (child + class), class-wide
// homework, growth synthesis (gap areas, suggested home actions, domain trends), billing
// methods, the guardian permission matrix with relationship templates, pickup state
// (pickup-only contacts + emergency order), and the School tab pinned items.
//
// Selectors take a ParentChildId so every surface re-renders around the active child. This
// module is additive: it never mutates parentApp, so getParentApp keeps its shape.

import type { ParentChildId } from "./parent-app";

// ─── Work portfolio ─────────────────────────────────────────────────────────────
export type PortfolioType = "drawing" | "writing" | "numbers" | "craft";

export interface PortfolioItem {
  id: string;
  month: string;
  date: string;
  type: PortfolioType;
  title: string;
  mediaKey: string;
  teacher: string;
  note: string;
}

const LEO_PORTFOLIO: PortfolioItem[] = [
  { id: "pf-leo-1", month: "October", date: "Oct 21", type: "writing", title: "Tracing the letter L", mediaKey: "child-objects/jemadel-obj-letter-tracing/cover", teacher: "Ms. Sarah", note: "Careful pencil control. We are moving on to letter S next." },
  { id: "pf-leo-2", month: "October", date: "Oct 18", type: "numbers", title: "Counting the block layers", mediaKey: "child-objects/jemadel-obj-leo-tower/cover", teacher: "Ms. Sarah", note: "Counted each layer out loud, one to eight, with no help." },
  { id: "pf-leo-3", month: "October", date: "Oct 15", type: "numbers", title: "Six bean seedlings", mediaKey: "child-objects/jemadel-obj-leo-garden/cover", teacher: "Mrs. Ndono", note: "Counted the new leaves and matched them to the number card." },
  { id: "pf-leo-4", month: "September", date: "Sep 29", type: "craft", title: "Pattern building", mediaKey: "child-objects/jemadel-obj-blocks-corner/cover", teacher: "Ms. Sarah", note: "Copied a red and blue repeating pattern all by himself." },
  { id: "pf-leo-5", month: "September", date: "Sep 24", type: "craft", title: "Building the base", mediaKey: "child-objects/jemadel-obj-leo-tower/slide-01", teacher: "Ms. Sarah", note: "Chose a wide base so the tower would not topple. Lovely planning." },
  { id: "pf-leo-6", month: "September", date: "Sep 17", type: "drawing", title: "Story time drawing", mediaKey: "child-objects/jemadel-obj-circle-time/cover", teacher: "Mrs. Ndono", note: "Drew the clever hare from our morning story." },
  { id: "pf-leo-7", month: "September", date: "Sep 10", type: "drawing", title: "First tower sketch", mediaKey: "child-objects/jemadel-obj-leo-tower/slide-03", teacher: "Ms. Sarah", note: "An early sketch before he built the real thing." }
];

const MAYA_PORTFOLIO: PortfolioItem[] = [
  { id: "pf-maya-1", month: "October", date: "Oct 20", type: "drawing", title: "Finger painting", mediaKey: "child-objects/jemadel-obj-amani-painting/cover", teacher: "Mrs. Ndono", note: "Explored red and yellow with her whole hand. Joyful and messy." },
  { id: "pf-maya-2", month: "October", date: "Oct 14", type: "craft", title: "Soft block stacking", mediaKey: "child-objects/jemadel-obj-blocks-corner/cover", teacher: "Mrs. Ndono", note: "Balanced three soft blocks, then clapped for herself." },
  { id: "pf-maya-3", month: "September", date: "Sep 28", type: "craft", title: "Texture tray play", mediaKey: "schools/school-jemadel/classroom", teacher: "Mrs. Ndono", note: "Patted dry beans and cotton, naming each one softly." }
];

export function getPortfolio(childId: ParentChildId = "leo"): PortfolioItem[] {
  return childId === "maya" ? MAYA_PORTFOLIO : LEO_PORTFOLIO;
}

// ─── Photo gallery (child grid + class gallery) ─────────────────────────────────
export interface GalleryItem {
  id: string;
  month: string;
  date: string;
  caption: string;
  mediaKey: string;
  teacher: string;
}

const LEO_GALLERY: GalleryItem[] = [
  { id: "g-leo-1", month: "October", date: "Oct 21", caption: "The finished tower, almost as tall as Leo.", mediaKey: "child-objects/jemadel-obj-leo-tower/cover", teacher: "Ms. Sarah" },
  { id: "g-leo-2", month: "October", date: "Oct 21", caption: "One block at a time.", mediaKey: "child-objects/jemadel-obj-leo-tower/slide-01", teacher: "Ms. Sarah" },
  { id: "g-leo-3", month: "October", date: "Oct 21", caption: "Steady hands, careful balance.", mediaKey: "child-objects/jemadel-obj-leo-tower/slide-02", teacher: "Ms. Sarah" },
  { id: "g-leo-4", month: "October", date: "Oct 21", caption: "So proud of his work.", mediaKey: "child-objects/jemadel-obj-leo-tower/slide-04", teacher: "Ms. Sarah" },
  { id: "g-leo-5", month: "October", date: "Oct 18", caption: "Watering the bean seedlings.", mediaKey: "child-objects/jemadel-obj-leo-garden/cover", teacher: "Mrs. Ndono" },
  { id: "g-leo-6", month: "October", date: "Oct 15", caption: "Tracing letters in the writing corner.", mediaKey: "child-objects/jemadel-obj-letter-tracing/cover", teacher: "Ms. Sarah" },
  { id: "g-leo-7", month: "October", date: "Oct 11", caption: "Story time with the clever hare.", mediaKey: "child-objects/jemadel-obj-circle-time/cover", teacher: "Mrs. Ndono" },
  { id: "g-leo-8", month: "September", date: "Sep 29", caption: "Building patterns in the blocks corner.", mediaKey: "child-objects/jemadel-obj-blocks-corner/cover", teacher: "Ms. Sarah" },
  { id: "g-leo-9", month: "September", date: "Sep 24", caption: "Choosing a wide, sturdy base.", mediaKey: "child-objects/jemadel-obj-leo-tower/slide-03", teacher: "Ms. Sarah" },
  { id: "g-leo-10", month: "September", date: "Sep 17", caption: "A quiet morning drawing.", mediaKey: "child-objects/jemadel-obj-circle-time/cover", teacher: "Mrs. Ndono" },
  { id: "g-leo-11", month: "September", date: "Sep 12", caption: "Exploring the garden beds.", mediaKey: "child-objects/jemadel-obj-leo-garden/cover", teacher: "Mrs. Ndono" },
  { id: "g-leo-12", month: "September", date: "Sep 8", caption: "First week in Sunflowers.", mediaKey: "schools/school-jemadel/classroom", teacher: "Ms. Sarah" }
];

const MAYA_GALLERY: GalleryItem[] = [
  { id: "g-maya-1", month: "October", date: "Oct 20", caption: "Finger painting in reds and yellows.", mediaKey: "child-objects/jemadel-obj-amani-painting/cover", teacher: "Mrs. Ndono" },
  { id: "g-maya-2", month: "October", date: "Oct 14", caption: "Stacking soft blocks.", mediaKey: "child-objects/jemadel-obj-blocks-corner/cover", teacher: "Mrs. Ndono" },
  { id: "g-maya-3", month: "October", date: "Oct 9", caption: "Texture tray discovery.", mediaKey: "schools/school-jemadel/classroom", teacher: "Mrs. Ndono" },
  { id: "g-maya-4", month: "September", date: "Sep 26", caption: "Exploring the garden.", mediaKey: "child-objects/jemadel-obj-leo-garden/cover", teacher: "Mrs. Ndono" }
];

// Class-wide and untagged moments, so camera-shy children never have thin days.
const CLASS_GALLERY_SUNFLOWERS: GalleryItem[] = [
  { id: "cg-sf-1", month: "October", date: "Oct 21", caption: "Sunflowers building together.", mediaKey: "child-objects/jemadel-obj-blocks-corner/cover", teacher: "Ms. Sarah" },
  { id: "cg-sf-2", month: "October", date: "Oct 21", caption: "Garden watering as a group.", mediaKey: "child-objects/jemadel-obj-leo-garden/cover", teacher: "Mrs. Ndono" },
  { id: "cg-sf-3", month: "October", date: "Oct 21", caption: "Morning circle, the clever hare.", mediaKey: "child-objects/jemadel-obj-circle-time/cover", teacher: "Mrs. Ndono" },
  { id: "cg-sf-4", month: "October", date: "Oct 18", caption: "Painting corner in full swing.", mediaKey: "child-objects/jemadel-obj-amani-painting/cover", teacher: "Ms. Sarah" },
  { id: "cg-sf-5", month: "October", date: "Oct 15", caption: "Writing practice all round.", mediaKey: "child-objects/jemadel-obj-letter-tracing/cover", teacher: "Ms. Sarah" },
  { id: "cg-sf-6", month: "October", date: "Oct 11", caption: "Our sunny classroom.", mediaKey: "schools/school-jemadel/classroom", teacher: "Ms. Sarah" }
];

const CLASS_GALLERY_SUNBEAMS: GalleryItem[] = [
  { id: "cg-sb-1", month: "October", date: "Oct 20", caption: "Sunbeams painting morning.", mediaKey: "child-objects/jemadel-obj-amani-painting/cover", teacher: "Mrs. Ndono" },
  { id: "cg-sb-2", month: "October", date: "Oct 14", caption: "Soft block play.", mediaKey: "child-objects/jemadel-obj-blocks-corner/cover", teacher: "Mrs. Ndono" },
  { id: "cg-sb-3", month: "October", date: "Oct 9", caption: "Our cosy toddler room.", mediaKey: "schools/school-jemadel/classroom", teacher: "Mrs. Ndono" }
];

export function getGallery(childId: ParentChildId = "leo"): GalleryItem[] {
  return childId === "maya" ? MAYA_GALLERY : LEO_GALLERY;
}

export function getClassGallery(childId: ParentChildId = "leo"): { className: string; items: GalleryItem[] } {
  return childId === "maya"
    ? { className: "Sunbeams", items: CLASS_GALLERY_SUNBEAMS }
    : { className: "Sunflowers", items: CLASS_GALLERY_SUNFLOWERS };
}

// ─── Class-wide homework ─────────────────────────────────────────────────────────
export interface HomeworkItem {
  id: string;
  classId: string;
  className: string;
  title: string;
  instructions: string;
  dueLabel: string;
  assignedBy: string;
  assignedAt: string;
}

const HOMEWORK: HomeworkItem[] = [
  {
    id: "hw-sunflowers-yellow",
    classId: "sunflowers",
    className: "Sunflowers",
    title: "Find three yellow objects at home",
    instructions: "For Wear Yellow Day tomorrow, help your child find three yellow things at home and talk about each one. Bring one small yellow item if you can.",
    dueLabel: "Due tomorrow",
    assignedBy: "Ms. Sarah",
    assignedAt: "Today, 9:10 AM"
  },
  {
    id: "hw-sunbeams-colours",
    classId: "sunbeams",
    className: "Sunbeams",
    title: "Point to and name two colours",
    instructions: "During playtime at home, point to two colours and name them together. Repeating the colour word gently helps it stick.",
    dueLabel: "Due Friday",
    assignedBy: "Mrs. Ndono",
    assignedAt: "Today, 9:15 AM"
  }
];

export function getHomework(childId: ParentChildId = "leo"): HomeworkItem[] {
  const classId = childId === "maya" ? "sunbeams" : "sunflowers";
  return HOMEWORK.filter((h) => h.classId === classId);
}

// ─── Growth synthesis (gap areas, home actions, domain trends) ──────────────────
export interface GapArea {
  id: string;
  title: string;
  body: string;
}
export interface HomeAction {
  id: string;
  gapId: string;
  text: string;
}
export interface DomainTrend {
  key: string;
  label: string;
  value: number; // 0..1
  bars: number[]; // recent weeks, 0..1
  note: string;
}

export interface GrowthSynthesis {
  gapAreas: GapArea[];
  homeActions: HomeAction[];
  domains: DomainTrend[];
}

const LEO_SYNTHESIS: GrowthSynthesis = {
  gapAreas: [
    { id: "gap-leo-s", title: "Working on letter S formation", body: "Leo is forming most letters confidently. The curve of the letter S is still tricky for him. A little practice at home could help." },
    { id: "gap-leo-share", title: "Sharing during busy group play", body: "Leo plays beautifully one to one. In larger groups he sometimes finds turn taking hard. This is very normal at this age." }
  ],
  homeActions: [
    { id: "act-leo-s", gapId: "gap-leo-s", text: "Trace the letter S together for five minutes after dinner, in the air or on paper." },
    { id: "act-leo-share", gapId: "gap-leo-share", text: "Play a quick turn taking game at home, like rolling a ball back and forth." }
  ],
  domains: [
    { key: "social", label: "Social and Emotional", value: 0.78, bars: [0.5, 0.6, 0.62, 0.7, 0.74, 0.78], note: "Warm and settled, growing in group confidence." },
    { key: "behaviour", label: "Behaviour and Conduct", value: 0.85, bars: [0.7, 0.72, 0.8, 0.82, 0.84, 0.85], note: "Follows routines happily and helps to tidy up." },
    { key: "learning", label: "Learning and Cognitive", value: 0.82, bars: [0.6, 0.66, 0.72, 0.76, 0.8, 0.82], note: "Strong counting and early letter recognition." },
    { key: "physical", label: "Physical and Practical", value: 0.8, bars: [0.62, 0.68, 0.7, 0.74, 0.78, 0.8], note: "Confident fine motor control, careful hands." }
  ]
};

const MAYA_SYNTHESIS: GrowthSynthesis = {
  gapAreas: [
    { id: "gap-maya-words", title: "Building two word phrases", body: "Maya has started joining two words together. Repeating her little phrases back to her helps them grow." }
  ],
  homeActions: [
    { id: "act-maya-words", gapId: "gap-maya-words", text: "When Maya says one word, gently add a second: she says milk, you say more milk." }
  ],
  domains: [
    { key: "social", label: "Social and Emotional", value: 0.72, bars: [0.5, 0.55, 0.6, 0.64, 0.68, 0.72], note: "Happy explorer, forming her first friendships." },
    { key: "behaviour", label: "Behaviour and Conduct", value: 0.7, bars: [0.55, 0.58, 0.62, 0.66, 0.68, 0.7], note: "Settling into the toddler routine well." },
    { key: "learning", label: "Learning and Cognitive", value: 0.75, bars: [0.5, 0.56, 0.62, 0.68, 0.72, 0.75], note: "A burst of new words this week." },
    { key: "physical", label: "Physical and Practical", value: 0.73, bars: [0.55, 0.6, 0.64, 0.68, 0.7, 0.73], note: "Feeding herself and pouring with two hands." }
  ]
};

export function getGrowthSynthesis(childId: ParentChildId = "leo"): GrowthSynthesis {
  return childId === "maya" ? MAYA_SYNTHESIS : LEO_SYNTHESIS;
}

// ─── Billing ─────────────────────────────────────────────────────────────────────
export interface BillingMethod {
  id: string;
  provider: string;
  last4: string;
  isDefault: boolean;
}

export const billingMethods: BillingMethod[] = [
  { id: "m-mpesa", provider: "M-Pesa", last4: "678", isDefault: true },
  { id: "m-tigo", provider: "Tigo Pesa", last4: "204", isDefault: false },
  { id: "m-airtel", provider: "Airtel Money", last4: "551", isDefault: false },
  { id: "m-halotel", provider: "Halotel", last4: "889", isDefault: false }
];

export function getBillingMethods(): BillingMethod[] {
  return billingMethods;
}

// ─── Guardian permission matrix ─────────────────────────────────────────────────
export type PermScope = "visibility" | "capabilities" | "authority";

export interface PermToggle {
  key: string;
  label: string;
  scope: PermScope;
}

export const PERMISSION_TOGGLES: PermToggle[] = [
  { key: "daily_content", label: "Daily content and photos", scope: "visibility" },
  { key: "incident_notes", label: "Behaviour and incident notes", scope: "visibility" },
  { key: "growth_archive", label: "Growth and archive", scope: "visibility" },
  { key: "attendance", label: "Attendance", scope: "visibility" },
  { key: "announcements", label: "Announcements", scope: "visibility" },
  { key: "notifications", label: "Receive notifications", scope: "capabilities" },
  { key: "react", label: "React to content", scope: "capabilities" },
  { key: "message", label: "Message teachers", scope: "capabilities" },
  { key: "billing", label: "Manage Hatua subscription", scope: "capabilities" },
  { key: "sign_slips", label: "Sign permission slips", scope: "capabilities" },
  { key: "pickup", label: "Pick up child", scope: "capabilities" },
  { key: "invite", label: "Invite or modify guardians", scope: "authority" },
  { key: "remove", label: "Remove guardians", scope: "authority" },
  { key: "subscription_settings", label: "Change subscription settings", scope: "authority" }
];

export interface RelationshipTemplate {
  key: string;
  label: string;
  defaults: Record<string, boolean>;
}

function allPerms(value: boolean): Record<string, boolean> {
  return Object.fromEntries(PERMISSION_TOGGLES.map((t) => [t.key, value]));
}

export const relationshipTemplates: RelationshipTemplate[] = [
  { key: "parent", label: "Parent", defaults: allPerms(true) },
  {
    key: "grandparent",
    label: "Grandparent",
    defaults: { ...allPerms(false), daily_content: true, growth_archive: true, attendance: true, announcements: true, notifications: true, react: true, pickup: true }
  },
  {
    key: "nanny",
    label: "Nanny or caregiver",
    defaults: { ...allPerms(false), daily_content: true, attendance: true, announcements: true, notifications: true, message: true, pickup: true }
  },
  {
    key: "relative",
    label: "Aunt or uncle",
    defaults: { ...allPerms(false), daily_content: true, announcements: true, notifications: true, react: true }
  }
];

export interface GuardianPermissions {
  guardianId: string;
  name: string;
  relation: string;
  role: "Parent" | "Guardian";
  avatarKey?: string;
  template: string;
  perms: Record<string, boolean>;
}

export const guardianPermissions: GuardianPermissions[] = [
  { guardianId: "gp-sarah", name: "Sarah Mwangi", relation: "Mother", role: "Parent", avatarKey: "avatars/jemadel-guardian-sarah-mwangi", template: "parent", perms: allPerms(true) },
  { guardianId: "gp-david", name: "David Mwangi", relation: "Father", role: "Parent", avatarKey: "avatars/jemadel-guardian-david", template: "parent", perms: allPerms(true) },
  {
    guardianId: "gp-fatuma",
    name: "Fatuma Mwangi",
    relation: "Grandmother",
    role: "Guardian",
    avatarKey: "avatars/jemadel-guardian-fatuma",
    template: "grandparent",
    perms: { ...allPerms(false), daily_content: true, growth_archive: true, attendance: true, announcements: true, notifications: true, react: true, pickup: true }
  }
];

export function getPermissionMatrix(): { guardians: GuardianPermissions[]; toggles: PermToggle[]; templates: RelationshipTemplate[] } {
  return { guardians: guardianPermissions, toggles: PERMISSION_TOGGLES, templates: relationshipTemplates };
}

// ─── Pickup state ────────────────────────────────────────────────────────────────
export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  isParent: boolean;
}

const EMERGENCY_ORDER: EmergencyContact[] = [
  { id: "ec-sarah", name: "Sarah Mwangi", relation: "Mother", phone: "+255 712 345 678", isParent: true },
  { id: "ec-david", name: "David Mwangi", relation: "Father", phone: "+255 713 100 204", isParent: true },
  { id: "ec-fatuma", name: "Fatuma Mwangi", relation: "Grandmother", phone: "+255 754 220 118", isParent: false },
  { id: "ec-rehema", name: "Rehema Mwangi", relation: "Aunt", phone: "+255 762 900 771", isParent: false }
];

export function getEmergencyContacts(): EmergencyContact[] {
  return EMERGENCY_ORDER;
}

// ─── School tab pinned items ─────────────────────────────────────────────────────
export interface PermissionSlip {
  id: string;
  title: string;
  body: string;
  dueLabel: string;
}

export const permissionSlip: PermissionSlip = {
  id: "slip-botanical",
  title: "Field trip to the botanical gardens",
  body: "On 30 October the Sunflowers class will visit the botanical gardens. We travel by school bus, leaving at 9:00 AM and returning by 12:30 PM. Two teachers and one assistant will accompany the children. Please sign to give consent for Leo to attend.",
  dueLabel: "Sign by 28 October"
};

export function getPermissionSlip(): PermissionSlip {
  return permissionSlip;
}

// ─── Day schedule (fallback for the Feed schedule strip) ─────────────────────────
// The strip prefers the teacher's published plan from the live bus; this seed keeps the strip
// alive in a standalone parent demo where the bus has no lesson_plan_published event yet.
export interface ScheduleBlock {
  time: string;
  title: string;
  focus: string;
  state: "done" | "now" | "next" | "upcoming";
}

const SUNFLOWERS_SCHEDULE: ScheduleBlock[] = [
  { time: "08:30", title: "Morning circle", focus: "Language and confidence", state: "done" },
  { time: "10:00", title: "Building blocks studio", focus: "Fine motor and reasoning", state: "now" },
  { time: "11:30", title: "Garden watering", focus: "Nature and counting", state: "next" },
  { time: "14:00", title: "Afternoon story", focus: "Listening and recall", state: "upcoming" }
];

const SUNBEAMS_SCHEDULE: ScheduleBlock[] = [
  { time: "09:00", title: "Sensory tray play", focus: "Touch and words", state: "done" },
  { time: "10:15", title: "Music and movement", focus: "Rhythm and joy", state: "now" },
  { time: "11:30", title: "Snack and self-feeding", focus: "Independence", state: "next" },
  { time: "13:30", title: "Nap and quiet time", focus: "Rest", state: "upcoming" }
];

export function getDaySchedule(childId: ParentChildId = "leo"): ScheduleBlock[] {
  return childId === "maya" ? SUNBEAMS_SCHEDULE : SUNFLOWERS_SCHEDULE;
}
