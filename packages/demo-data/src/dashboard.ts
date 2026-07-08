// Web dashboard content - director + teacher web centre on Jemadel Cuddles;
// internal admin sees both schools. Shapes match apps/dashboard-web page expectations.

import { BUMBLEBEES, HERO_CLASS, HERO_SCHOOL, HERO_TEACHER, JEMADEL } from "./schools";
import { teacherMobile } from "./teacher-mobile";

// ─── Director types (mirrored by apps/dashboard-web/lib/director-data.ts) ─────

export type SetupStatus = "complete" | "attention" | "pending" | "blocked";

export interface SchoolSummary {
  id: string;
  name: string;
  location: string;
  activeSubscriptions: number;
  parentSatisfaction: string;
  attendanceToday: string;
  contentPostedToday: number;
  familyCount: number;
  childrenCount: number;
  teacherCount: number;
}

export interface SetupItem {
  id: string;
  title: string;
  description: string;
  status: SetupStatus;
  time: string;
  href: string;
}

export interface AttentionItem {
  title: string;
  detail: string;
  tone: "warning" | "info" | "success";
  href: string;
}

export interface ClassSummary {
  id: string;
  name: string;
  ageRange: string;
  leadTeacher: string;
  assistantTeachers: string[];
  enrolledChildren: number;
  contentToday: number;
  queuedItems: number;
  attendance: string;
  parentActivation: string;
}

export interface TeacherSummary {
  id: string;
  name: string;
  email: string;
  role: "Director" | "Lead Teacher" | "Assistant Teacher";
  classAssignments: string[];
  activation: "active" | "invited" | "not_invited";
  contentToday: number;
  lastActive: string;
}

export interface ChildFamilySummary {
  childId: string;
  childName: string;
  className: string;
  familyId: string;
  guardians: string[];
  subscriptionStatus: "trial" | "active" | "pending";
  parentInviteStatus: "accepted" | "pending" | "not_sent";
  inviteCode?: string;
  contentToday: number;
}

export interface DirectorOverview {
  school: SchoolSummary;
  setupItems: SetupItem[];
  attentionItems: AttentionItem[];
  launchCards: Array<{ title: string; body: string; action: string; href: string }>;
}

// ─── Director data (Jemadel Cuddles) ──────────────────────────────────────────

export const directorSchool: SchoolSummary = {
  id: JEMADEL.id,
  name: JEMADEL.name,
  location: JEMADEL.location,
  activeSubscriptions: 4,
  parentSatisfaction: "4.8",
  attendanceToday: "92%",
  contentPostedToday: 12,
  familyCount: JEMADEL.families.length,
  childrenCount: JEMADEL.children.length,
  teacherCount: JEMADEL.staff.length
};

export const directorClasses: ClassSummary[] = [
  {
    id: JEMADEL.classes[0].id,
    name: JEMADEL.classes[0].name,
    ageRange: JEMADEL.classes[0].ageRange,
    leadTeacher: JEMADEL.classes[0].leadTeacher,
    assistantTeachers: JEMADEL.classes[0].assistantTeachers,
    enrolledChildren: 4,
    contentToday: 4,
    queuedItems: 2,
    attendance: "3 of 4 marked",
    parentActivation: "3 of 4 families active"
  },
  {
    id: JEMADEL.classes[1].id,
    name: JEMADEL.classes[1].name,
    ageRange: JEMADEL.classes[1].ageRange,
    leadTeacher: JEMADEL.classes[1].leadTeacher,
    assistantTeachers: JEMADEL.classes[1].assistantTeachers,
    enrolledChildren: 2,
    contentToday: 1,
    queuedItems: 0,
    attendance: "2 marked",
    parentActivation: "1 pending invite"
  }
];

export const directorTeachers: TeacherSummary[] = JEMADEL.staff.map((member) => ({
  id: member.id,
  name: member.name,
  email: member.email,
  role: member.role === "director" ? "Director" : member.role === "lead_teacher" ? "Lead Teacher" : "Assistant Teacher",
  classAssignments: member.classNames,
  activation: "active",
  contentToday: member.id === HERO_TEACHER.id ? 4 : member.role === "director" ? 0 : 1,
  lastActive: member.id === HERO_TEACHER.id ? "8 minutes ago" : member.role === "director" ? "Today" : "35 minutes ago"
}));

export const directorFamilies: ChildFamilySummary[] = JEMADEL.children.map((child) => {
  const family = JEMADEL.families.find((f) => f.id === child.familyId)!;
  return {
    childId: child.id,
    childName: child.name,
    className: child.className,
    familyId: family.id,
    guardians: family.guardians.map((g) => g.name),
    subscriptionStatus: family.subscription.status,
    parentInviteStatus: family.inviteStatus,
    inviteCode: family.inviteCode,
    contentToday: child.id === "jemadel-child-leo" ? 2 : child.id === "jemadel-child-amani" ? 1 : 0
  };
});

export const directorSetupItems: SetupItem[] = [
  {
    id: "school-profile",
    title: "School profile created",
    description: `${JEMADEL.name} is ready for launch setup.`,
    status: "complete",
    time: "Done",
    href: "/director/settings"
  },
  {
    id: "first-class",
    title: "Classes configured",
    description: "Sunflowers and Sunbeams are set up with age ranges.",
    status: "complete",
    time: "2 classes",
    href: "/director/classes"
  },
  {
    id: "teachers",
    title: "Invite teachers",
    description: "Teachers must activate before parents can receive content consistently.",
    status: "complete",
    time: "4 active staff",
    href: "/director/teachers"
  },
  {
    id: "children",
    title: "Add children",
    description: "Children are loaded and linked to classes.",
    status: "complete",
    time: "6 children",
    href: "/director/families"
  },
  {
    id: "parents",
    title: "Invite parents",
    description: "Send WhatsApp invitations with deferred deep links and 6-character fallback codes.",
    status: "attention",
    time: "1 pending invite",
    href: "/director/families"
  },
  {
    id: "showcase",
    title: "Customise showcase page",
    description: "Optional marketing surface for prospective parents.",
    status: "pending",
    time: "Optional",
    href: "/director/settings"
  }
];

export const directorOverview: DirectorOverview = {
  school: directorSchool,
  setupItems: directorSetupItems,
  attentionItems: [
    {
      title: "Baraka John parent invite is pending",
      detail: "Invitation code BARA26 expires in 7 days.",
      tone: "warning",
      href: "/director/families"
    },
    {
      title: "Bakari family trial ends in 5 days",
      detail: "Grace Bakari has not selected a mobile money method yet.",
      tone: "warning",
      href: "/director/families"
    },
    {
      title: "Sunflowers has two queued items",
      detail: "Ms. Sarah can approve them at the next hourly window.",
      tone: "info",
      href: "/director/classes"
    },
    {
      title: "No incident acknowledgements pending",
      detail: "Safeguarding queue is clear today.",
      tone: "success",
      href: "/director/safeguarding"
    }
  ],
  launchCards: [
    {
      title: "Invite the pending parent",
      body: "Resend Baraka John's invitation before BARA26 expires.",
      action: "Open parent invitations",
      href: "/director/families"
    },
    {
      title: "Review teacher queue",
      body: "Confirm Ms. Sarah can see the queued Sunflowers items and approve at the next hourly prompt.",
      action: "Open class content",
      href: "/director/classes"
    },
    {
      title: "Confirm safeguards",
      body: "Direct message threads disclose director read-access and incidents remain out of the Feed.",
      action: "Open safeguarding",
      href: "/director/safeguarding"
    }
  ]
};

export const directorCommunications = {
  announcements: [
    {
      title: "Wear Yellow Day reminder",
      audience: `All ${HERO_CLASS.name} families`,
      channel: "WhatsApp + app inbox",
      status: "scheduled",
      sendAt: "Today 16:00",
      body: "Tomorrow is Wear Yellow Day for our sunshine theme week."
    },
    {
      title: "Parent trial activation nudge",
      audience: "2 trial families",
      channel: "WhatsApp",
      status: "queued",
      sendAt: "Today 14:00",
      body: "Reminder with fallback invitation code and mobile money setup link."
    }
  ],
  metrics: {
    sentToday: 9,
    delivered: "100%",
    pending: 2
  }
};

export const directorSafeguarding = {
  incidents: [
    {
      child: "Leo Mwangi",
      type: "Minor incident",
      status: "acknowledged",
      owner: HERO_TEACHER.name,
      detail: "Small trip during outdoor play; first aid applied. Parent acknowledged the report at 11:32 AM."
    },
    {
      child: "Imani Temu",
      type: "Pickup verification",
      status: "clear",
      owner: JEMADEL.directorName,
      detail: "Wednesday aunt pickup pre-authorised and verified against photo ID."
    }
  ],
  metrics: {
    openSensitiveThreads: 0,
    pendingAcknowledgements: 0,
    pickupAlerts: 1
  }
};

export const directorReports = {
  contentCoverage: [
    { label: "Sunflowers", value: "4 children covered", detail: "9 Feed items this week" },
    { label: "Sunbeams", value: "1 child pending", detail: "Baraka needs a first weekly observation" }
  ],
  conversion: [
    { label: "Trial families", value: "2", detail: "Mwangi (25 days), Bakari (5 days)" },
    { label: "Paid families", value: "2", detail: "Hassan and Temu subscriptions active" },
    { label: "Pending invite", value: "1", detail: "John family, code BARA26" }
  ]
};

export const directorSettings = {
  school: [
    { label: "School profile", value: JEMADEL.name, detail: JEMADEL.location },
    { label: "Certification", value: "Not certified", detail: "Certification is optional and not part of launch gating" },
    { label: "Content policy", value: "Director oversight disclosed", detail: "Sensitive content stays direct-message only" }
  ],
  launchControls: [
    "Teacher invitations require class assignment.",
    "Parent invitations use WhatsApp plus fallback codes.",
    "No school-fee or bursar features are enabled."
  ]
};

// ─── Teacher web (Ms. Sarah at Jemadel, coherent with teacher mobile) ─────────

export type PublishTrack = "hourly_queue" | "publish_now_to_feed" | "direct_message";

export interface TeacherChild {
  id: string;
  familyId: string;
  name: string;
  className: string;
  attendance: "present" | "absent" | "late" | "not_marked";
  guardians: string[];
  contentToday: number;
  pickupStatus: "standard" | "restricted" | "pending_review";
}

export interface LessonActivity {
  id: string;
  time: string;
  title: string;
  focus: string;
  lead: string;
  capturePrompt: string;
  status: "done" | "current" | "upcoming";
}

export interface QueueItem {
  id: string;
  childNames: string[];
  title: string;
  type: "text_observation" | "photo" | "work_scan" | "daily_report";
  category: string;
  track: PublishTrack;
  status: "draft" | "queued" | "published";
  capturedAt: string;
  note: string;
}

export interface TeacherToday {
  schoolId: string;
  classId: string;
  teacherId: string;
  teacherName: string;
  className: string;
  attendanceMarked: number;
  rosterCount: number;
  queuedItems: number;
  publishedToday: number;
  lessonActivities: LessonActivity[];
  roster: TeacherChild[];
  queue: QueueItem[];
}

const kindToType: Record<string, QueueItem["type"]> = {
  photo: "photo",
  text: "text_observation",
  work_scan: "work_scan",
  voice: "text_observation"
};

const trackToTrack: Record<string, PublishTrack> = {
  "Hourly queue": "hourly_queue",
  "Publish to Feed": "publish_now_to_feed",
  "Direct message": "direct_message"
};

export const teacherWebToday: TeacherToday = {
  schoolId: JEMADEL.id,
  classId: HERO_CLASS.id,
  teacherId: HERO_TEACHER.id,
  teacherName: HERO_TEACHER.name,
  className: HERO_CLASS.name,
  attendanceMarked: teacherMobile.today.attendanceMarked,
  rosterCount: teacherMobile.today.rosterCount,
  queuedItems: teacherMobile.today.queuedItems,
  publishedToday: teacherMobile.today.publishedToday,
  lessonActivities: teacherMobile.activities.map((a) => ({
    id: a.id,
    time: a.time,
    title: a.title,
    focus: a.focus,
    lead: a.id === "garden-time" ? "Peter Mushi" : HERO_TEACHER.name,
    capturePrompt: a.capturePrompt,
    status: a.status
  })),
  roster: teacherMobile.roster.map((child) => ({
    id: child.id,
    familyId: JEMADEL.children.find((c) => c.id === child.id)?.familyId ?? "",
    name: child.name,
    className: HERO_CLASS.name,
    attendance: child.attendance === "picked_up" ? "present" : child.attendance,
    guardians: child.guardians,
    contentToday: child.contentToday,
    pickupStatus: child.pickupNote ? "pending_review" : "standard"
  })),
  queue: teacherMobile.queue.map((item) => ({
    id: item.id,
    childNames: item.childNames,
    title: item.title,
    type: kindToType[item.kind],
    category: item.category,
    track: trackToTrack[item.track],
    status: item.status === "published" ? "published" : item.status === "local_draft" ? "draft" : "queued",
    capturedAt: item.capturedAt,
    note: item.note
  }))
};

export const teacherInbox = {
  threads: teacherMobile.inbox.map((t) => ({
    family: t.guardian,
    child: t.child,
    subject: t.child.split(" ")[0],
    status: t.unread ? "unread" : "replied",
    lastMessage: t.preview
  }))
};

export const teacherReports = {
  weekly: [
    { label: "Feed items", value: "9", detail: `Across ${HERO_CLASS.name} this week` },
    { label: "Quiet children flagged", value: "1", detail: "Baraka John needs a first observation" },
    { label: "Direct messages", value: "2", detail: "Wellbeing notes handled outside Feed" }
  ],
  categories: [
    { label: "Creative play", value: "3" },
    { label: "Language and literacy", value: "3" },
    { label: "Nature and numeracy", value: "2" },
    { label: "Wellbeing", value: "1" }
  ]
};

// ─── Internal admin (both schools) ────────────────────────────────────────────

function tzs(amount: number): string {
  return `TZS ${amount.toLocaleString("en-US")}`;
}

const allFamilies = [
  ...JEMADEL.families.map((f) => ({ school: JEMADEL, family: f })),
  ...BUMBLEBEES.families.map((f) => ({ school: BUMBLEBEES, family: f }))
];

export const internalBilling = {
  subscriptions: allFamilies
    .filter(({ family }) => family.guardians.length > 0)
    .map(({ school, family }) => ({
      family: family.name,
      guardian: family.guardians[0]?.name ?? "Not set",
      school: school.name,
      status: family.subscription.status,
      amount: tzs(family.subscription.amountTzs),
      nextBilling:
        family.subscription.status === "trial"
          ? `Trial · ${family.subscription.trialDaysLeft} days left`
          : family.subscription.nextBillingDate ?? "Not set",
      supportState:
        family.subscription.status === "active"
          ? "Paid"
          : family.subscription.trialDaysLeft && family.subscription.trialDaysLeft <= 7
            ? "Follow up"
            : "No action"
    })),
  attempts: [
    { family: "Hassan family", provider: "M-Pesa", amount: tzs(25000), status: "succeeded", time: "Yesterday 08:04" },
    { family: "Temu family", provider: "Tigo Pesa", amount: tzs(25000), status: "succeeded", time: "Yesterday 09:47" },
    { family: "Kato family", provider: "M-Pesa", amount: tzs(18000), status: "succeeded", time: "Yesterday 09:12" },
    { family: "Bakari family", provider: "Not selected", amount: tzs(0), status: "trial", time: "5 days left" },
    { family: "Mwangi family", provider: "M-Pesa saved", amount: tzs(0), status: "trial", time: "25 days left" }
  ]
};

export const internalFamilies = allFamilies
  .filter(({ family }) => family.guardians.length > 0)
  .map(({ school, family }) => {
    const child = school.children.find((c) => c.familyId === family.id);
    return {
      family: family.name,
      guardian: family.guardians[0]?.name ?? "Not set",
      childContext: `${child?.name ?? "Not set"} · ${school.name}`,
      billing:
        family.subscription.status === "trial"
          ? `Trial · ${family.subscription.trialDaysLeft} days left`
          : `Active · ${family.subscription.paymentMethod?.provider ?? "Not set"}`,
      boundary: "Billing support only. No child Feed browsing from internal admin"
    };
  });

export const internalSupport = [
  {
    ticket: "SUP-1003",
    family: "Bakari family (Jemadel Cuddles)",
    category: "Trial conversion",
    status: "open",
    summary: "Trial ends in 5 days; parent has not selected a mobile money method."
  },
  {
    ticket: "SUP-1002",
    family: "Mwangi family (Jemadel Cuddles)",
    category: "Payment method setup",
    status: "waiting_on_parent",
    summary: "M-Pesa saved; parent will confirm before trial conversion on 1 November."
  },
  {
    ticket: "SUP-1000",
    family: "Kato family (Bumblebees)",
    category: "Receipt request",
    status: "resolved",
    summary: "Receipt sent for Hatua subscription payment."
  }
];

export const internalAudit = [
  { actor: "Neema Joseph", action: "resent_parent_invitation", target: "John family (Jemadel Cuddles)", time: "Today 11:05" },
  { actor: "Sarah Komba", action: "published_child_object", target: "Leo Mwangi", time: "Today 10:31" },
  { actor: "Hatua Billing", action: "viewed_subscription", target: "Bakari family", time: "Today 09:15" },
  { actor: "Grace Mrema", action: "resent_parent_invitation", target: "Said family (Bumblebees)", time: "Yesterday 10:40" },
  { actor: "Sarah John", action: "published_child_object", target: "Aisha Mwangi", time: "Yesterday 09:42" }
];

export const internalSettings = [
  { label: "Internal access", value: "Super admin + billing support", detail: "Role gates must be enforced by Supabase RLS and app auth" },
  { label: "Impersonation", value: "Ticket-bound only", detail: "Requires reason, expiry, and audit event" },
  { label: "Billing boundary", value: "Hatua subscriptions only", detail: "No school tuition or fee invoice operations" }
];

export const internalOverview = {
  schools: [
    { name: JEMADEL.name, location: JEMADEL.location, families: JEMADEL.families.length, status: "Pilot: launch focus" },
    { name: BUMBLEBEES.name, location: BUMBLEBEES.location, families: BUMBLEBEES.families.length, status: "Pilot" }
  ],
  metrics: {
    activeSubscriptions: internalBilling.subscriptions.filter((s) => s.status === "active" || s.status === "trial").length,
    failedPaymentsToday: 0,
    openSupportTickets: internalSupport.filter((t) => t.status !== "resolved").length,
    impersonationSessions: 0
  }
};

export { HERO_SCHOOL as dashboardHeroSchool };
