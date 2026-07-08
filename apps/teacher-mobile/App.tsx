// Hatua Teacher App — Ms. Sarah's capture tool for the Sunflowers class at Jemadel Cuddles.

import { useMemo, useState } from "react";
import { StatusBar, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts
} from "@expo-google-fonts/poppins";
import { HT } from "@hatua/mobile-ui";
import { getTeacherMobile, type AttendanceStatus, type TeacherQueueItem } from "@hatua/demo-data";
import {
  initialTeacherAppState,
  type Tab,
  type TeacherAppState,
  type TeacherNav,
  type TeacherStore
} from "./src/navigation";
import { TodayScreen } from "./src/screens/today";
import { CaptureScreen } from "./src/screens/capture";
import { ClassScreen } from "./src/screens/class";
import { InboxScreen } from "./src/screens/inbox";

const data = getTeacherMobile();

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold
  });
  const [state, setState] = useState<TeacherAppState>(initialTeacherAppState);
  const [attendance, setAttendanceMap] = useState<Record<string, AttendanceStatus>>(() =>
    Object.fromEntries(data.roster.map((child) => [child.id, child.attendance]))
  );
  const [queue, setQueue] = useState<TeacherQueueItem[]>(data.queue);

  const nav = useMemo<TeacherNav>(
    () => ({
      setTab: (tab: Tab) =>
        setState((s) => ({ ...s, tab, todayScreen: "home", inboxScreen: "home" })),
      goToday: (screen) => setState((s) => ({ ...s, tab: "today", todayScreen: screen })),
      goInbox: (screen, threadIndex) =>
        setState((s) => ({
          ...s,
          tab: "inbox",
          inboxScreen: screen,
          activeThreadIndex: threadIndex ?? s.activeThreadIndex
        }))
    }),
    []
  );

  const store: TeacherStore = {
    attendance,
    setAttendance: (childId, status) => setAttendanceMap((prev) => ({ ...prev, [childId]: status })),
    queue,
    addQueueItem: (item) => setQueue((prev) => [item, ...prev])
  };

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: HT.primary }} />;
  }

  const renderTab = () => {
    if (state.tab === "capture") return <CaptureScreen nav={nav} store={store} />;
    if (state.tab === "class") return <ClassScreen nav={nav} store={store} />;
    if (state.tab === "inbox") return <InboxScreen state={state} nav={nav} />;
    return <TodayScreen state={state} nav={nav} store={store} />;
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      {renderTab()}
    </SafeAreaProvider>
  );
}
