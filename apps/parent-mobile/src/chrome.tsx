// Parent-app chrome — shared design system bound to the parent tab set.

import type { ReactNode } from "react";
import { Home, Images, Inbox, School, Sprout } from "lucide-react-native";
import {
  BellButton,
  BottomNav as SharedBottomNav,
  FeedHeader,
  HatuaButterfly,
  HatuaLockup,
  HatuaMark,
  NavHeader,
  TabHeader,
  TabScaffold as SharedTabScaffold,
  type TabDef
} from "@hatua/mobile-ui";
import type { Nav, Tab } from "./navigation";

export { BellButton, FeedHeader, HatuaButterfly, HatuaLockup, HatuaMark, NavHeader, TabHeader };

export const PARENT_TABS: TabDef<Tab>[] = [
  { key: "feed", label: "Feed", icon: Home },
  { key: "growth", label: "Growth", icon: Sprout },
  { key: "gallery", label: "Gallery", icon: Images },
  { key: "inbox", label: "Inbox", icon: Inbox },
  { key: "school", label: "School", icon: School }
];

export function BottomNav({
  active,
  onChange,
  unreadInbox = 2
}: {
  active: Tab;
  onChange: (tab: Tab) => void;
  unreadInbox?: number;
}) {
  return <SharedBottomNav tabs={PARENT_TABS} active={active} onChange={onChange} badges={{ inbox: unreadInbox > 0 }} />;
}

export function TabScaffold({
  children,
  active,
  nav,
  unreadInbox = 2
}: {
  children: ReactNode;
  active: Tab;
  nav: Nav;
  unreadInbox?: number;
}) {
  return (
    <SharedTabScaffold tabs={PARENT_TABS} active={active} onChange={nav.setTab} badges={{ inbox: unreadInbox > 0 }}>
      {children}
    </SharedTabScaffold>
  );
}
