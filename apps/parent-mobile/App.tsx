// Hatua Parent App — root state machine, ported from the design prototype (app.jsx)

import { useCallback, useEffect, useMemo, useState } from "react";
import { StatusBar, View } from "react-native";
import { createSessionStore } from "@hatua/shared-utils";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  useFonts
} from "@expo-google-fonts/poppins";
import type { ParentChildId } from "@hatua/demo-data";
import { HT } from "./src/theme";
import { initialAppState, type AppState, type Nav, type Tab } from "./src/navigation";
import { ChildContext } from "./src/child-context";
import { ChildSwitcher } from "./src/child-switcher";
import { ParentStoreProvider } from "./src/store";
import { OnboardingScreen } from "./src/screens/onboarding";
import { FeedScreen } from "./src/screens/feed";
import { GrowthScreen } from "./src/screens/growth";
import { GalleryScreen } from "./src/screens/gallery";
import { InboxScreen } from "./src/screens/inbox";
import { SchoolScreen } from "./src/screens/school";
import { ProfileFullScreen, ProfileSheet } from "./src/screens/profile";

const ONBOARDING_STEPS = 8;

// Onboarding resume (B9): remember how far through setup the parent got, so leaving and
// returning lands them on the same step instead of the very start.
const onboardingStore = createSessionStore<{ step: number; done: boolean }>("hatua:onboarding", { step: 0, done: false });

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold
  });
  const [state, setState] = useState<AppState>(() => {
    const saved = onboardingStore.get();
    if (saved.done) return { ...initialAppState, phase: "main" };
    return { ...initialAppState, step: saved.step };
  });
  const [activeChild, setActiveChild] = useState<ParentChildId>("leo");

  useEffect(() => {
    if (state.phase === "onboarding") onboardingStore.set({ step: state.step, done: false });
    else onboardingStore.set({ step: 0, done: true });
  }, [state.phase, state.step]);

  const nav = useMemo<Nav>(
    () => ({
      nextStep: () =>
        setState((s) =>
          s.step >= ONBOARDING_STEPS - 1 ? { ...s, phase: "main", profileOpen: false } : { ...s, step: s.step + 1 }
        ),
      prevStep: () => setState((s) => ({ ...s, step: Math.max(0, s.step - 1) })),
      skipToApp: () => setState((s) => ({ ...s, phase: "main", profileOpen: false })),
      setTab: (tab: Tab) =>
        setState((s) => ({
          ...s,
          tab,
          profileOpen: false,
          childSwitcherOpen: false,
          feedScreen: "home",
          growthScreen: "overview",
          galleryScreen: "child",
          inboxScreen: "home",
          schoolScreen: "hub"
        })),
      goFeed: (screen) => setState((s) => ({ ...s, feedScreen: screen })),
      openStory: (storyId) => setState((s) => ({ ...s, tab: "feed", feedScreen: "story", activeStoryId: storyId })),
      goGrowth: (screen) => setState((s) => ({ ...s, growthScreen: screen })),
      goGallery: (screen) => setState((s) => ({ ...s, tab: "gallery", galleryScreen: screen, profileOpen: false })),
      goInbox: (screen) => setState((s) => ({ ...s, inboxScreen: screen, tab: "inbox", profileOpen: false })),
      goSchool: (screen) => setState((s) => ({ ...s, schoolScreen: screen, tab: "school", profileOpen: false })),
      openProfile: () => setState((s) => ({ ...s, profileOpen: true, profileScreen: "main", childSwitcherOpen: false })),
      closeProfile: () => setState((s) => ({ ...s, profileOpen: false })),
      goProfile: (screen) => setState((s) => ({ ...s, profileOpen: true, profileScreen: screen, childSwitcherOpen: false })),
      openChildSwitcher: () => setState((s) => ({ ...s, childSwitcherOpen: true, profileOpen: false })),
      closeChildSwitcher: () => setState((s) => ({ ...s, childSwitcherOpen: false })),
      setChild: (childId) => setActiveChild(childId)
    }),
    []
  );

  const renderTab = useCallback(() => {
    if (state.tab === "growth") return <GrowthScreen state={state} nav={nav} />;
    if (state.tab === "gallery") return <GalleryScreen state={state} nav={nav} />;
    if (state.tab === "inbox") return <InboxScreen state={state} nav={nav} />;
    if (state.tab === "school") return <SchoolScreen state={state} nav={nav} />;
    return <FeedScreen state={state} nav={nav} />;
  }, [state, nav]);

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: HT.primary }} />;
  }

  const darkChrome = state.phase === "onboarding" || (state.tab === "feed" && state.feedScreen === "story");

  return (
    <SafeAreaProvider>
      <ChildContext.Provider value={activeChild}>
        <ParentStoreProvider>
        <StatusBar barStyle={darkChrome ? "light-content" : "dark-content"} />
        {state.phase === "onboarding" ? (
          <OnboardingScreen step={state.step} nav={nav} />
        ) : state.profileOpen && (state.profileScreen === "billing" || state.profileScreen === "settings") ? (
          <ProfileFullScreen state={state} nav={nav} />
        ) : (
          <View style={{ flex: 1 }}>
            {renderTab()}
            {state.profileOpen && state.profileScreen === "main" ? <ProfileSheet nav={nav} /> : null}
            {state.childSwitcherOpen ? <ChildSwitcher nav={nav} /> : null}
          </View>
        )}
        </ParentStoreProvider>
      </ChildContext.Provider>
    </SafeAreaProvider>
  );
}
