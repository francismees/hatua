// Extended director-web data for the directive build: overview trends and the morning digest,
// class / teacher / child detail views, the safeguarding oversight surface (threads, incident
// detail, pickup audit, alert thresholds), the communications approval queue, and the weekly
// health digest. Additive: never mutates the existing dashboard selectors.

// ─── Overview trends + morning digest (C1) ───────────────────────────────────────
export interface ContentTrend {
  points: number[]; // 14 days of posts per day
  todayLabel: string;
  movement: string;
}

export const contentTrend: ContentTrend = {
  points: [6, 8, 5, 9, 7, 10, 8, 11, 9, 12, 10, 13, 11, 12],
  todayLabel: "12 posts today",
  movement: "Up from a 9 per day average"
};

export interface SatisfactionTrend {
  points: number[];
  current: string;
  movement: "up" | "flat" | "down";
  movementLabel: string;
}

export const satisfactionTrend: SatisfactionTrend = {
  points: [4.4, 4.5, 4.5, 4.6, 4.6, 4.7, 4.8],
  current: "4.8",
  movement: "up",
  movementLabel: "Up 0.2 this fortnight"
};

export interface MorningDigest {
  sentLabel: string;
  metrics: { label: string; value: string }[];
  attention: string[];
  links: { label: string; href: string }[];
}

export const morningDigest: MorningDigest = {
  sentLabel: "Preview: sent 07:30 daily",
  metrics: [
    { label: "Content posted yesterday", value: "12 moments" },
    { label: "Parent satisfaction", value: "4.8 of 5" },
    { label: "Attendance today", value: "92 percent" },
    { label: "Active subscriptions", value: "4 families" }
  ],
  attention: [
    "Baraka John parent invite is still pending (code BARA26)",
    "Baraka John and Zawadi Bakari have no content this week",
    "One pickup verification is awaiting review"
  ],
  links: [
    { label: "Open parent invitations", href: "/director/families" },
    { label: "Review safeguarding", href: "/director/safeguarding" }
  ]
};

export function getContentTrend(): ContentTrend {
  return contentTrend;
}
export function getSatisfactionTrend(): SatisfactionTrend {
  return satisfactionTrend;
}
export function getMorningDigest(): MorningDigest {
  return morningDigest;
}

// ─── Class detail (C2) ────────────────────────────────────────────────────────────
export interface ClassDetail {
  id: string;
  name: string;
  ageRange: string;
  team: { name: string; role: string }[];
  handOverHistory: { time: string; from: string; to: string; note: string }[];
  lessonPlan: { time: string; title: string; focus: string }[];
  contentByType: { label: string; value: number; color: string }[];
  engagement: { opened: string; reacted: string };
  incidents: { child: string; type: string; status: "acknowledged" | "awaiting"; when: string }[];
  satisfactionTrend: number[];
  roster: { name: string; attendance: string; contentToday: number }[];
}

const CLASS_DETAILS: Record<string, ClassDetail> = {
  "jemadel-sunflowers": {
    id: "jemadel-sunflowers",
    name: "Sunflowers",
    ageRange: "4 to 5 years",
    team: [
      { name: "Sarah Komba", role: "Lead teacher" },
      { name: "Peter Mushi", role: "Assistant teacher" }
    ],
    handOverHistory: [
      { time: "11:30", from: "Sarah Komba", to: "Peter Mushi", note: "Garden watering while Sarah prepared lunch" },
      { time: "13:00", from: "Peter Mushi", to: "Sarah Komba", note: "Back to Sarah for afternoon story" }
    ],
    lessonPlan: [
      { time: "08:30", title: "Morning circle", focus: "Language and confidence" },
      { time: "10:00", title: "Building blocks studio", focus: "Fine motor and reasoning" },
      { time: "11:30", title: "Garden watering", focus: "Nature and counting" },
      { time: "14:00", title: "Afternoon story", focus: "Listening and recall" }
    ],
    contentByType: [
      { label: "Photos", value: 8, color: "#3B93B0" },
      { label: "Work scans", value: 3, color: "#1E3C72" },
      { label: "Notes", value: 4, color: "#F7DBBC" },
      { label: "Voice", value: 1, color: "#237A57" }
    ],
    engagement: { opened: "88 percent opened", reacted: "64 percent reacted" },
    incidents: [{ child: "Leo Mwangi", type: "Minor scrape", status: "acknowledged", when: "Today, 11:00 AM" }],
    satisfactionTrend: [4.4, 4.5, 4.6, 4.6, 4.7, 4.8],
    roster: [
      { name: "Leo Mwangi", attendance: "Present", contentToday: 2 },
      { name: "Amani Hassan", attendance: "Present", contentToday: 1 },
      { name: "Zawadi Bakari", attendance: "Late", contentToday: 0 },
      { name: "Imani Temu", attendance: "Not marked", contentToday: 0 }
    ]
  },
  "jemadel-sunbeams": {
    id: "jemadel-sunbeams",
    name: "Sunbeams",
    ageRange: "2 to 3 years",
    team: [{ name: "Beatrice Ndono", role: "Lead teacher" }],
    handOverHistory: [],
    lessonPlan: [
      { time: "09:00", title: "Sensory tray play", focus: "Touch and words" },
      { time: "10:15", title: "Music and movement", focus: "Rhythm and joy" },
      { time: "11:30", title: "Snack and self-feeding", focus: "Independence" },
      { time: "13:30", title: "Nap and quiet time", focus: "Rest" }
    ],
    contentByType: [
      { label: "Photos", value: 1, color: "#3B93B0" },
      { label: "Notes", value: 1, color: "#F7DBBC" }
    ],
    engagement: { opened: "70 percent opened", reacted: "40 percent reacted" },
    incidents: [],
    satisfactionTrend: [4.5, 4.5, 4.6, 4.6, 4.7, 4.7],
    roster: [
      { name: "Maya Mwangi", attendance: "Present", contentToday: 1 },
      { name: "Baraka John", attendance: "Not marked", contentToday: 0 }
    ]
  }
};

export function getClassDetail(classId: string): ClassDetail | null {
  return CLASS_DETAILS[classId] ?? null;
}

// ─── Teacher detail / performance (C3) ────────────────────────────────────────────
export interface TeacherPerformance {
  id: string;
  name: string;
  role: string;
  classAssignments: string[];
  postingFrequency: { label: string; value: number }[]; // last 7 days
  schoolAverage: number;
  satisfaction: string;
  handOverCount: number;
  session: { lastActive: string; devices: string[] };
}

const TEACHER_PERFORMANCE: Record<string, TeacherPerformance> = {
  "jemadel-staff-sarah": {
    id: "jemadel-staff-sarah",
    name: "Sarah Komba",
    role: "Lead teacher",
    classAssignments: ["Sunflowers"],
    postingFrequency: [
      { label: "Mon", value: 9 },
      { label: "Tue", value: 11 },
      { label: "Wed", value: 12 },
      { label: "Thu", value: 10 },
      { label: "Fri", value: 13 },
      { label: "Sat", value: 4 },
      { label: "Sun", value: 0 }
    ],
    schoolAverage: 7,
    satisfaction: "4.8 of 5",
    handOverCount: 6,
    session: { lastActive: "8 minutes ago", devices: ["Android phone, Dar es Salaam"] }
  },
  "jemadel-staff-beatrice": {
    id: "jemadel-staff-beatrice",
    name: "Beatrice Ndono",
    role: "Lead teacher",
    classAssignments: ["Sunbeams"],
    postingFrequency: [
      { label: "Mon", value: 3 },
      { label: "Tue", value: 4 },
      { label: "Wed", value: 2 },
      { label: "Thu", value: 3 },
      { label: "Fri", value: 5 },
      { label: "Sat", value: 1 },
      { label: "Sun", value: 0 }
    ],
    schoolAverage: 7,
    satisfaction: "4.7 of 5",
    handOverCount: 1,
    session: { lastActive: "35 minutes ago", devices: ["Android phone, Dar es Salaam"] }
  },
  "jemadel-staff-peter": {
    id: "jemadel-staff-peter",
    name: "Peter Mushi",
    role: "Assistant teacher",
    classAssignments: ["Sunflowers"],
    postingFrequency: [
      { label: "Mon", value: 2 },
      { label: "Tue", value: 1 },
      { label: "Wed", value: 1 },
      { label: "Thu", value: 2 },
      { label: "Fri", value: 2 },
      { label: "Sat", value: 0 },
      { label: "Sun", value: 0 }
    ],
    schoolAverage: 7,
    satisfaction: "4.6 of 5",
    handOverCount: 4,
    session: { lastActive: "35 minutes ago", devices: ["Shared tablet, Sunflowers room"] }
  }
};

export function getTeacherPerformance(teacherId: string): TeacherPerformance | null {
  return TEACHER_PERFORMANCE[teacherId] ?? null;
}

// ─── Child detail (C4) ─────────────────────────────────────────────────────────────
export interface ChildDetail {
  childId: string;
  childName: string;
  className: string;
  dateOfBirth: string;
  family: { name: string; relation: string; appActive: boolean }[];
  portfolio: { title: string; date: string; teacher: string }[];
  communications: { with: string; type: string; when: string }[];
  incidents: { type: string; status: "acknowledged" | "awaiting"; when: string }[];
  subscription: string;
}

const CHILD_DETAILS: Record<string, ChildDetail> = {
  "jemadel-child-leo": {
    childId: "jemadel-child-leo",
    childName: "Leo Mwangi",
    className: "Sunflowers",
    dateOfBirth: "12 March 2021",
    family: [
      { name: "Sarah Mwangi", relation: "Mother", appActive: true },
      { name: "David Mwangi", relation: "Father", appActive: true },
      { name: "Fatuma Mwangi", relation: "Grandmother", appActive: false }
    ],
    portfolio: [
      { title: "Leo built a tall tower", date: "Oct 21", teacher: "Sarah Komba" },
      { title: "Counting bean seedlings", date: "Oct 18", teacher: "Beatrice Ndono" },
      { title: "Tracing the letter L", date: "Oct 15", teacher: "Sarah Komba" }
    ],
    communications: [{ with: "Sarah Mwangi", type: "Incident acknowledgement", when: "Today" }],
    incidents: [{ type: "Minor scrape", status: "acknowledged", when: "Today, 11:00 AM" }],
    subscription: "Free trial, 25 days left"
  }
};

export function getChildDetail(childId: string): ChildDetail | null {
  return CHILD_DETAILS[childId] ?? null;
}

// ─── Safeguarding oversight (C5) ─────────────────────────────────────────────────
export interface SafeguardingThread {
  id: string;
  teacher: string;
  class: string;
  child: string;
  type: "standard" | "incident" | "health" | "pickup";
  recency: string;
  preview: string;
  messages: { from: "teacher" | "parent"; text: string; time: string }[];
}

export const safeguardingThreads: SafeguardingThread[] = [
  {
    id: "thr-leo-incident",
    teacher: "Sarah Komba",
    class: "Sunflowers",
    child: "Leo Mwangi",
    type: "incident",
    recency: "Today, 11:05 AM",
    preview: "Incident report: minor scrape to the knee, first aid given.",
    messages: [
      { from: "teacher", text: "Leo had a small trip during outdoor play and scraped his knee. First aid was given and he is settled.", time: "11:05 AM" },
      { from: "parent", text: "Thank you for letting me know and for looking after him.", time: "12:40 PM" }
    ]
  },
  {
    id: "thr-maya-health",
    teacher: "Beatrice Ndono",
    class: "Sunbeams",
    child: "Maya Mwangi",
    type: "health",
    recency: "Yesterday",
    preview: "Health note: warm forehead after lunch, offered water and rest.",
    messages: [
      { from: "teacher", text: "Maya felt a little warm after lunch. We offered water and a quiet rest. She is bright again now.", time: "1:20 PM" }
    ]
  },
  {
    id: "thr-imani-pickup",
    teacher: "Sarah Komba",
    class: "Sunflowers",
    child: "Imani Temu",
    type: "pickup",
    recency: "Yesterday",
    preview: "Pickup arrangement: aunt collecting on Wednesday.",
    messages: [
      { from: "teacher", text: "Confirming Imani's aunt Rehema will collect her on Wednesday as usual.", time: "3:10 PM" },
      { from: "parent", text: "Yes, that is correct. Thank you.", time: "3:25 PM" }
    ]
  },
  {
    id: "thr-amani-standard",
    teacher: "Sarah Komba",
    class: "Sunflowers",
    child: "Amani Hassan",
    type: "standard",
    recency: "2 days ago",
    preview: "Amani was so excited about the story this morning.",
    messages: [{ from: "teacher", text: "Amani was so excited about the clever hare story today.", time: "10:15 AM" }]
  }
];

export function getSafeguardingThreads(): SafeguardingThread[] {
  return safeguardingThreads;
}

export interface IncidentDetail {
  incidentId: string;
  child: string;
  class: string;
  filedBy: string;
  category: string;
  whenLabel: string;
  bodyArea?: string;
  actions: string[];
  currentState: string;
  detail: string;
  ackStatus: "awaiting" | "acknowledged";
  ackAt?: string;
  ackBy?: string;
}

export const incidentDetail: IncidentDetail = {
  incidentId: "inc-leo-scrape",
  child: "Leo Mwangi",
  class: "Sunflowers",
  filedBy: "Sarah Komba",
  category: "Scrape or graze",
  whenLabel: "Today, 11:00 AM",
  bodyArea: "Left knee",
  actions: ["First aid given", "Area cleaned", "Plaster applied", "Comforted"],
  currentState: "Settled and comfortable, rejoined play.",
  detail:
    "Leo had a small trip during outdoor play and scraped his left knee on the paving. First aid was applied, the area was cleaned and a plaster put on. He settled quickly and rejoined his friends within a few minutes.",
  ackStatus: "acknowledged",
  ackAt: "Today, 12:40 PM",
  ackBy: "Sarah Mwangi"
};

export function getIncidentDetail(): IncidentDetail {
  return incidentDetail;
}

export interface PickupAuditEntry {
  id: string;
  child: string;
  collectedBy: string;
  relationship: string;
  verifiedBy: string;
  method: string;
  when: string;
  adHoc: boolean;
}

export const pickupAudit: PickupAuditEntry[] = [
  { id: "pa-1", child: "Leo Mwangi", collectedBy: "Sarah Mwangi", relationship: "Mother", verifiedBy: "Gate team", method: "Known parent", when: "Yesterday, 4:05 PM", adHoc: false },
  { id: "pa-2", child: "Imani Temu", collectedBy: "Rehema Mwangi", relationship: "Aunt", verifiedBy: "Gate team", method: "Photo ID checked", when: "Wednesday, 3:55 PM", adHoc: true },
  { id: "pa-3", child: "Amani Hassan", collectedBy: "Amina Hassan", relationship: "Mother", verifiedBy: "Gate team", method: "Known parent", when: "Wednesday, 4:10 PM", adHoc: false }
];

export function getPickupAudit(): PickupAuditEntry[] {
  return pickupAudit;
}

export interface AlertThreshold {
  key: string;
  label: string;
  detail: string;
  enabled: boolean;
}

export const alertThresholds: AlertThreshold[] = [
  { key: "serious-injury", label: "Serious injury incidents", detail: "Notify me immediately for any incident marked serious.", enabled: true },
  { key: "repeat-incident", label: "Repeat incidents, same child", detail: "Flag when a child has two or more incidents in a week.", enabled: true },
  { key: "posting-drop", label: "Teacher posting drop", detail: "Alert when a teacher posts far below their average.", enabled: false },
  { key: "negative-sentiment", label: "Negative sentiment, repeated", detail: "Flag repeated unhappy messages from the same family.", enabled: false }
];

export function getAlertThresholds(): AlertThreshold[] {
  return alertThresholds;
}

// ─── Communications approval queue (C6) ──────────────────────────────────────────
export interface ApprovalRequest {
  id: string;
  teacher: string;
  class: string;
  audience: string;
  channel: string;
  message: string;
  requestedAt: string;
}

export const approvalQueue: ApprovalRequest[] = [
  {
    id: "appr-sunhat",
    teacher: "Sarah Komba",
    class: "Sunflowers",
    audience: "Sunflowers parents",
    channel: "WhatsApp and app inbox",
    message: "Sunflowers parents: please send a sun hat with your child this week. We are spending more time in the garden as the weather warms up.",
    requestedAt: "Today, 9:20 AM"
  }
];

export function getApprovalQueue(): ApprovalRequest[] {
  return approvalQueue;
}

// ─── Weekly health digest (C7) ────────────────────────────────────────────────────
export interface DigestSection {
  key: string;
  title: string;
  summary: string;
  rows: { label: string; value: string; delta?: string }[];
}

export interface WeeklyDigest {
  periodLabel: string;
  sections: DigestSection[];
}

export const weeklyDigest: WeeklyDigest = {
  periodLabel: "Week of 15 to 21 October 2026",
  sections: [
    {
      key: "content",
      title: "Content",
      summary: "Posting is healthy and ahead of last week.",
      rows: [
        { label: "Moments posted", value: "68", delta: "Up 12 percent" },
        { label: "Children featured", value: "5 of 6", delta: "Baraka John not featured" },
        { label: "Busiest day", value: "Friday, 13 posts" }
      ]
    },
    {
      key: "satisfaction",
      title: "Satisfaction",
      summary: "Parent satisfaction rose to 4.8 of 5.",
      rows: [
        { label: "Average rating", value: "4.8", delta: "Up 0.2" },
        { label: "Responses", value: "4 families" }
      ]
    },
    {
      key: "attendance",
      title: "Attendance",
      summary: "Attendance steady across the week.",
      rows: [
        { label: "Average attendance", value: "92 percent" },
        { label: "Late arrivals", value: "Zawadi Bakari, twice" }
      ]
    },
    {
      key: "incidents",
      title: "Incidents",
      summary: "One minor incident, acknowledged by the family.",
      rows: [
        { label: "Incidents", value: "1 minor" },
        { label: "Acknowledged", value: "1 of 1" }
      ]
    },
    {
      key: "communications",
      title: "Communications",
      summary: "One bulk message awaiting your approval.",
      rows: [
        { label: "Sent", value: "9 messages" },
        { label: "Awaiting approval", value: "1 from Sarah Komba" }
      ]
    }
  ]
};

export interface MonthlyComparison {
  label: string;
  thisMonth: string;
  lastMonth: string;
  delta: string;
}

export const monthlyComparisons: MonthlyComparison[] = [
  { label: "Moments posted", thisMonth: "268", lastMonth: "231", delta: "Up 16 percent" },
  { label: "Parent satisfaction", thisMonth: "4.8", lastMonth: "4.6", delta: "Up 0.2" },
  { label: "Average attendance", thisMonth: "92 percent", lastMonth: "89 percent", delta: "Up 3 points" },
  { label: "Incidents", thisMonth: "1 minor", lastMonth: "2 minor", delta: "Down 1" }
];

export function getWeeklyDigest(): WeeklyDigest {
  return weeklyDigest;
}
export function getMonthlyComparisons(): MonthlyComparison[] {
  return monthlyComparisons;
}
