// Teacher-app chrome — shared design system bound to the five-point teacher tab set.
// Inbox is no longer a bottom tab: it is a persistent floating button (see App.tsx).

import type { ReactNode } from "react";
import { Calendar, Camera, Home, Layers, Users } from "lucide-react-native";
import {
  BellButton,
  BottomNav as SharedBottomNav,
  HatuaLockup,
  HatuaMark,
  NavHeader,
  TabHeader,
  TabScaffold as SharedTabScaffold,
  type TabDef
} from "@hatua/mobile-ui";
import type { Tab, TeacherNav } from "./navigation";

export { BellButton, HatuaLockup, HatuaMark, NavHeader, TabHeader };

export const TEACHER_TABS: TabDef<Tab>[] = [
  { key: "today", label: "Today", icon: Home },
  { key: "capture", label: "Capture", icon: Camera },
  { key: "day", label: "Day", icon: Calendar },
  { key: "class", label: "Class", icon: Users },
  { key: "queue", label: "Queue", icon: Layers }
];

export function TabScaffold({
  children,
  active,
  nav
}: {
  children: ReactNode;
  active: Tab;
  nav: TeacherNav;
  unreadInbox?: number;
}) {
  return (
    <SharedTabScaffold tabs={TEACHER_TABS} active={active} onChange={nav.setTab}>
      {children}
    </SharedTabScaffold>
  );
}
