import type {
  ChildFamilySummary,
  ClassSummary,
  DirectorOverview,
  SchoolSummary,
  SetupItem,
  TeacherSummary
} from "./director-data";

export const seedSchool: SchoolSummary = {
  id: "00000000-0000-4000-8000-000000000001",
  name: "Bumblebees Nursery",
  location: "Dar es Salaam, Masaki",
  activeSubscriptions: 2,
  parentSatisfaction: "4.6",
  attendanceToday: "94%",
  contentPostedToday: 18,
  familyCount: 3,
  childrenCount: 3,
  teacherCount: 3
};

export const seedClasses: ClassSummary[] = [
  {
    id: "00000000-0000-4000-8000-000000000101",
    name: "Bumblebees",
    ageRange: "3-4 years",
    leadTeacher: "Sarah John",
    assistantTeachers: ["Mary Peter"],
    enrolledChildren: 2,
    contentToday: 2,
    queuedItems: 1,
    attendance: "2 marked",
    parentActivation: "2 of 2 families active"
  },
  {
    id: "00000000-0000-4000-8000-000000000102",
    name: "Butterflies",
    ageRange: "4-5 years",
    leadTeacher: "Not assigned",
    assistantTeachers: [],
    enrolledChildren: 1,
    contentToday: 0,
    queuedItems: 0,
    attendance: "Not started",
    parentActivation: "1 pending invite"
  }
];

export const seedTeachers: TeacherSummary[] = [
  {
    id: "00000000-0000-4000-8000-000000000201",
    name: "Grace Mrema",
    email: "director@bumblebees.test",
    role: "Director",
    classAssignments: ["School-wide"],
    activation: "active",
    contentToday: 0,
    lastActive: "Today"
  },
  {
    id: "00000000-0000-4000-8000-000000000202",
    name: "Sarah John",
    email: "sarah@bumblebees.test",
    role: "Lead Teacher",
    classAssignments: ["Bumblebees"],
    activation: "active",
    contentToday: 1,
    lastActive: "12 minutes ago"
  },
  {
    id: "00000000-0000-4000-8000-000000000203",
    name: "Mary Peter",
    email: "mary@bumblebees.test",
    role: "Assistant Teacher",
    classAssignments: ["Bumblebees"],
    activation: "active",
    contentToday: 1,
    lastActive: "28 minutes ago"
  }
];

export const seedFamilies: ChildFamilySummary[] = [
  {
    childId: "00000000-0000-4000-8000-000000000701",
    childName: "Aisha Mwangi",
    className: "Bumblebees",
    familyId: "00000000-0000-4000-8000-000000000401",
    guardians: ["Maria Mwangi", "Daniel Mwangi"],
    subscriptionStatus: "trial",
    parentInviteStatus: "accepted",
    contentToday: 2
  },
  {
    childId: "00000000-0000-4000-8000-000000000702",
    childName: "Daniel Kato",
    className: "Bumblebees",
    familyId: "00000000-0000-4000-8000-000000000402",
    guardians: ["Neema Kato", "Bibi Anna"],
    subscriptionStatus: "active",
    parentInviteStatus: "accepted",
    contentToday: 1
  },
  {
    childId: "00000000-0000-4000-8000-000000000703",
    childName: "Zara Said",
    className: "Butterflies",
    familyId: "00000000-0000-4000-8000-000000000403",
    guardians: [],
    subscriptionStatus: "pending",
    parentInviteStatus: "pending",
    inviteCode: "ZARA26",
    contentToday: 0
  }
];

export const seedSetupItems: SetupItem[] = [
  {
    id: "school-profile",
    title: "School profile created",
    description: "Bumblebees Nursery is ready for setup.",
    status: "complete",
    time: "Done",
    href: "/director/settings"
  },
  {
    id: "first-class",
    title: "First class added",
    description: "Two classes are available for launch setup.",
    status: "complete",
    time: "2 classes",
    href: "/director/classes"
  },
  {
    id: "teachers",
    title: "Invite teachers",
    description: "Teachers must activate before parents can receive content consistently.",
    status: "complete",
    time: "3 active staff",
    href: "/director/teachers"
  },
  {
    id: "children",
    title: "Add children",
    description: "Children are loaded and linked to classes.",
    status: "complete",
    time: "3 children",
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

export const seedOverview: DirectorOverview = {
  school: seedSchool,
  setupItems: seedSetupItems,
  attentionItems: [
    {
      title: "Zara Said parent invite is pending",
      detail: "Invitation code ZARA26 expires in 7 days.",
      tone: "warning",
      href: "/director/families"
    },
    {
      title: "Bumblebees has one queued item",
      detail: "Teacher Sarah can approve it at the next hourly window.",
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
      body: "Use the parent invitation flow to resend Zara Said's invite before ZARA26 expires.",
      action: "Open parent invitations",
      href: "/director/families"
    },
    {
      title: "Review teacher queue",
      body: "Confirm Teacher Sarah can see the queued morning-circle photo and approve at the next hourly prompt.",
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

