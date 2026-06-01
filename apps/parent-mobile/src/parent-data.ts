export type ParentTab = "feed" | "school" | "messages" | "family" | "subscription";

export interface FeedItem {
  id: string;
  childName: string;
  time: string;
  title: string;
  body: string;
  category: string;
  source: string;
  tone: "celebration" | "routine" | "sensitive";
}

export interface SchoolItem {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface MessagePreview {
  id: string;
  from: string;
  subject: string;
  body: string;
  unread: boolean;
}

export interface GuardianPermission {
  id: string;
  name: string;
  role: string;
  permissions: string[];
}

export interface ParentHome {
  guardianName: string;
  childName: string;
  schoolName: string;
  className: string;
  inviteCode: string;
  trialDaysRemaining: number;
  subscriptionAmount: string;
  nextBillingDate: string;
  feed: FeedItem[];
  school: SchoolItem[];
  messages: MessagePreview[];
  family: GuardianPermission[];
}

export const parentHome: ParentHome = {
  guardianName: "Maria Mwangi",
  childName: "Aisha Mwangi",
  schoolName: "Bumblebees Nursery",
  className: "Bumblebees",
  inviteCode: "AISHA1",
  trialDaysRemaining: 12,
  subscriptionAmount: "TZS 18,000 / month",
  nextBillingDate: "15 June 2026",
  feed: [
    {
      id: "feed-001",
      childName: "Aisha",
      time: "10:14",
      title: "Aisha counted market tokens independently",
      body: "Aisha sorted five blue tokens, counted them twice, then helped a friend finish her basket.",
      category: "Numeracy and reasoning",
      source: "Sarah John",
      tone: "celebration"
    },
    {
      id: "feed-002",
      childName: "Aisha",
      time: "09:05",
      title: "Morning circle confidence",
      body: "Aisha greeted the class in English and shared one thing she noticed on the way to school.",
      category: "Language and literacy",
      source: "Sarah John",
      tone: "routine"
    },
    {
      id: "feed-003",
      childName: "Aisha",
      time: "Yesterday",
      title: "Pattern work sample",
      body: "Her blue-yellow pattern stayed consistent across the full page. The teacher saved the scan for growth review.",
      category: "Creative expression",
      source: "Mary Peter",
      tone: "celebration"
    }
  ],
  school: [
    {
      id: "attendance",
      label: "Attendance",
      value: "Present",
      detail: "Marked at 08:04 by Sarah John"
    },
    {
      id: "routine",
      label: "Routine",
      value: "Lunch next",
      detail: "Counting market activity finished at 10:45"
    },
    {
      id: "pickup",
      label: "Pickup",
      value: "Maria or Daniel",
      detail: "No ad-hoc pickup request active"
    }
  ],
  messages: [
    {
      id: "msg-001",
      from: "Sarah John",
      subject: "Aisha's counting activity",
      body: "She was proud of finishing without help today.",
      unread: true
    },
    {
      id: "msg-002",
      from: "Bumblebees Nursery",
      subject: "Friday water play",
      body: "Please pack a labelled towel and extra clothes.",
      unread: false
    }
  ],
  family: [
    {
      id: "guardian-001",
      name: "Maria Mwangi",
      role: "Parent",
      permissions: ["Feed", "Messages", "Pickup", "Subscription"]
    },
    {
      id: "guardian-002",
      name: "Daniel Mwangi",
      role: "Parent",
      permissions: ["Feed", "Messages", "Pickup"]
    }
  ]
};

export const parentTabs: Array<{ id: ParentTab; label: string }> = [
  { id: "feed", label: "Feed" },
  { id: "school", label: "School" },
  { id: "messages", label: "Messages" },
  { id: "family", label: "Family" },
  { id: "subscription", label: "Trial" }
];
