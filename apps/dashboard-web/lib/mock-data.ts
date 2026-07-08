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
import { directorSchool } from "@hatua/demo-data";

export const pilotSchool = {
  name: directorSchool.name,
  location: directorSchool.location,
  activeSubscriptions: directorSchool.activeSubscriptions,
  parentSatisfaction: directorSchool.parentSatisfaction,
  attendanceToday: directorSchool.attendanceToday,
  contentPostedToday: directorSchool.contentPostedToday
};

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
