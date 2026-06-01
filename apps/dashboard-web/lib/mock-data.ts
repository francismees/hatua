import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Heart,
  Home,
  Inbox,
  MessageSquare,
  ShieldCheck,
  Users
} from "lucide-react";

export const pilotSchool = {
  name: "Bumblebees Nursery",
  location: "Dar es Salaam, Masaki",
  activeSubscriptions: 2,
  parentSatisfaction: "4.6",
  attendanceToday: "94%",
  contentPostedToday: 18
};

export const directorSetupItems = [
  {
    id: "school-profile",
    title: "School profile created",
    description: "Bumblebees Nursery is ready for setup.",
    status: "complete",
    time: "Done"
  },
  {
    id: "first-class",
    title: "First class added",
    description: "Bumblebees class is ready for teacher assignment.",
    status: "complete",
    time: "Done"
  },
  {
    id: "teachers",
    title: "Invite teachers",
    description: "Add at least one teacher before parents can start seeing content.",
    status: "complete",
    time: "2 teachers active"
  },
  {
    id: "children",
    title: "Add children",
    description: "Upload children one by one or with the pilot CSV template.",
    status: "complete",
    time: "3 children added"
  },
  {
    id: "parents",
    title: "Invite parents",
    description: "Send WhatsApp invitations with deferred deep links and 6-character fallback codes.",
    status: "attention",
    time: "1 pending invite"
  },
  {
    id: "showcase",
    title: "Customise showcase page",
    description: "Optional marketing surface for prospective parents.",
    status: "pending",
    time: "Optional"
  }
] as const;

export const directorAttentionItems = [
  {
    title: "Zara Said parent invite is pending",
    detail: "Invitation code ZARA26 expires in 7 days.",
    tone: "warning"
  },
  {
    title: "Bumblebees has one queued item",
    detail: "Teacher Sarah can approve it at the next hourly window.",
    tone: "info"
  },
  {
    title: "No incident acknowledgements pending",
    detail: "Safeguarding queue is clear today.",
    tone: "success"
  }
] as const;

export const directorNav = [
  { href: "/director", label: "Overview", icon: Home },
  { href: "/director/classes", label: "Classes", icon: BookOpen },
  { href: "/director/teachers", label: "Teachers", icon: Users },
  { href: "/director/families", label: "Children & Families", icon: Heart },
  { href: "/director/safeguarding", label: "Safeguarding", icon: ShieldCheck },
  { href: "/director/communications", label: "Communications", icon: MessageSquare },
  { href: "/director/reports", label: "Reports", icon: BarChart3 },
  { href: "/director/settings", label: "Settings", icon: ClipboardList }
];

export const teacherNav = [
  { href: "/teacher", label: "Today", icon: Home },
  { href: "/teacher/lesson-plans", label: "Lesson Plans", icon: CalendarDays },
  { href: "/teacher/class", label: "Class", icon: Users },
  { href: "/teacher/inbox", label: "Inbox", icon: Inbox },
  { href: "/teacher/content", label: "Content", icon: BookOpen },
  { href: "/teacher/reports", label: "Reports", icon: BarChart3 }
];

export const internalNav = [
  { href: "/internal", label: "Overview", icon: Home },
  { href: "/internal/billing", label: "Billing & Payments", icon: CreditCard },
  { href: "/internal/families", label: "Families", icon: Users },
  { href: "/internal/support", label: "Support Queue", icon: Inbox },
  { href: "/internal/audit", label: "Audit Log", icon: ShieldCheck },
  { href: "/internal/settings", label: "Settings", icon: ClipboardList }
];

export const statusIcon = {
  complete: CheckCircle2,
  attention: AlertTriangle,
  pending: ClipboardList
} as const;
