// Hatua Teacher App — Ms. Sarah's capture tool for the Sunflowers class at Jemadel Cuddles.

import { useMemo, useState } from "react";
import { Pressable, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Inbox as InboxIcon } from "lucide-react-native";
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts
} from "@expo-google-fonts/poppins";
import { HT, FONT } from "@hatua/mobile-ui";
import { getTeacherMobile } from "@hatua/demo-data";
import {
  initialTeacherAppState,
  type ComposerKind,
  type InboxScreen as InboxScreenName,
  type Tab,
  type TeacherAppState,
  type TeacherNav
} from "./src/navigation";
import { TeacherStoreProvider, useTeacherStore } from "./src/store/provider";
import { TodayScreen } from "./src/screens/today";
import { CaptureScreen } from "./src/screens/capture";
import { DayScreen } from "./src/screens/day";
import { ClassScreen } from "./src/screens/class";
import { QueueTab } from "./src/screens/queue";
import { InboxScreen } from "./src/screens/inbox";
import { ChildDetailOverlay } from "./src/screens/child-detail";
import { ComposerOverlay } from "./src/screens/composers";

const data = getTeacherMobile();
const UNREAD = data.inbox.filter((t) => t.unread).length;

function AppInner() {
  const insets = useSafeAreaInsets();
  const store = useTeacherStore();
  const [state, setState] = useState<TeacherAppState>(initialTeacherAppState);

  const nav = useMemo<TeacherNav>(
    () => ({
      setTab: (tab: Tab) => setState((s) => ({ ...s, tab, inboxOpen: false, composer: null, childDetailId: null })),
      openInbox: (screen: InboxScreenName = "home", threadIndex?: number) =>
        setState((s) => ({ ...s, inboxOpen: true, inboxScreen: screen, activeThreadIndex: threadIndex ?? s.activeThreadIndex })),
      closeInbox: () => setState((s) => ({ ...s, inboxOpen: false, inboxScreen: "home" })),
      goInbox: (screen: InboxScreenName, threadIndex?: number) =>
        setState((s) => ({ ...s, inboxScreen: screen, activeThreadIndex: threadIndex ?? s.activeThreadIndex })),
      openComposer: (kind: ComposerKind, childId: string) => setState((s) => ({ ...s, composer: { kind, childId } })),
      closeComposer: () => setState((s) => ({ ...s, composer: null })),
      openChildDetail: (childId: string) => setState((s) => ({ ...s, childDetailId: childId })),
      closeChildDetail: () => setState((s) => ({ ...s, childDetailId: null }))
    }),
    []
  );

  const renderTab = () => {
    if (state.tab === "capture") return <CaptureScreen nav={nav} store={store} />;
    if (state.tab === "day") return <DayScreen nav={nav} store={store} />;
    if (state.tab === "class") return <ClassScreen nav={nav} store={store} />;
    if (state.tab === "queue") return <QueueTab nav={nav} store={store} />;
    return <TodayScreen nav={nav} store={store} />;
  };

  return (
    <View style={{ flex: 1 }}>
      {renderTab()}

      {/* Persistent floating inbox button, reachable from every tab. */}
      {!state.inboxOpen ? (
        <Pressable
          onPress={() => nav.openInbox()}
          accessibilityLabel="Open inbox"
          style={[styles.inboxFab, { top: insets.top + 8 }]}
        >
          <InboxIcon size={18} color={HT.primary} />
          {UNREAD > 0 ? (
            <View style={styles.inboxBadge}>
              <Text style={{ fontFamily: FONT.bold, fontSize: 10, color: "#fff" }}>{UNREAD}</Text>
            </View>
          ) : null}
        </Pressable>
      ) : null}

      {state.childDetailId ? (
        <View style={StyleSheet.absoluteFill}>
          <ChildDetailOverlay childId={state.childDetailId} nav={nav} store={store} />
        </View>
      ) : null}

      {state.composer ? (
        <View style={StyleSheet.absoluteFill}>
          <ComposerOverlay kind={state.composer.kind} childId={state.composer.childId} nav={nav} store={store} />
        </View>
      ) : null}

      {state.inboxOpen ? (
        <View style={StyleSheet.absoluteFill}>
          <InboxScreen state={state} nav={nav} />
        </View>
      ) : null}
    </View>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold
  });

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: HT.primary }} />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <TeacherStoreProvider>
        <AppInner />
      </TeacherStoreProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  inboxFab: {
    position: "absolute",
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: HT.surface,
    borderWidth: 1,
    borderColor: HT.border,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#15294F",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
    zIndex: 40
  },
  inboxBadge: {
    position: "absolute",
    top: -3,
    right: -3,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    backgroundColor: HT.danger,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#fff"
  }
});
