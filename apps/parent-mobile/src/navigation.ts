// App navigation state machine — mirrors the design prototype's app.jsx

export type Tab = "feed" | "growth" | "gallery" | "inbox" | "school";
export type FeedScreen = "home" | "story";
export type FeedState = "loaded" | "empty" | "loading" | "offline";
export type GrowthScreen = "overview" | "milestone" | "devarea" | "milestones";
export type GalleryScreen = "child" | "class";
export type InboxScreen = "home" | "thread" | "notification" | "incident" | "empty";
export type SchoolScreen =
  | "hub"
  | "announcements"
  | "announcement-detail"
  | "schedule"
  | "pickup"
  | "pickup-request"
  | "family"
  | "guardian-invite"
  | "audit";
export type ProfileScreen = "main" | "billing" | "settings";

export interface AppState {
  phase: "onboarding" | "main";
  step: number;
  tab: Tab;
  feedScreen: FeedScreen;
  feedState: FeedState;
  growthScreen: GrowthScreen;
  galleryScreen: GalleryScreen;
  inboxScreen: InboxScreen;
  schoolScreen: SchoolScreen;
  profileOpen: boolean;
  profileScreen: ProfileScreen;
  childSwitcherOpen: boolean;
  activeStoryId: string | null;
}

export const initialAppState: AppState = {
  phase: "onboarding",
  step: 0,
  tab: "feed",
  feedScreen: "home",
  feedState: "loaded",
  growthScreen: "overview",
  galleryScreen: "child",
  inboxScreen: "home",
  schoolScreen: "hub",
  profileOpen: false,
  profileScreen: "main",
  childSwitcherOpen: false,
  activeStoryId: null
};

export interface Nav {
  nextStep: () => void;
  prevStep: () => void;
  skipToApp: () => void;
  setTab: (tab: Tab) => void;
  goFeed: (screen: FeedScreen) => void;
  openStory: (storyId: string) => void;
  goGrowth: (screen: GrowthScreen) => void;
  goGallery: (screen: GalleryScreen) => void;
  goInbox: (screen: InboxScreen) => void;
  goSchool: (screen: SchoolScreen) => void;
  openProfile: () => void;
  closeProfile: () => void;
  goProfile: (screen: ProfileScreen) => void;
  openChildSwitcher: () => void;
  closeChildSwitcher: () => void;
  setChild: (childId: import("@hatua/demo-data").ParentChildId) => void;
}
