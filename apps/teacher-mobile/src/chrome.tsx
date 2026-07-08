// Teacher-app chrome — shared design system bound to the teacher tab set.

import type { ReactNode } from "react";
import { Camera, Home, Inbox, Users } from "lucide-react-native";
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
  { key: "class", label: "Class", icon: Users },
  { key: "inbox", label: "Inbox", icon: Inbox }
];

export function TabScaffold({
  children,
  active,
  nav,
  unreadInbox = 2
}: {
  children: ReactNode;
  active: Tab;
  nav: TeacherNav;
  unreadInbox?: number;
}) {
  return (
    <SharedTabScaffold tabs={TEACHER_TABS} active={active} onChange={nav.setTab} badges={{ inbox: unreadInbox > 0 }}>
      {children}
    </SharedTabScaffold>
  );
}
