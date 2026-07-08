// Teacher app navigation state machine.

import type { AttendanceStatus, TeacherQueueItem } from "@hatua/demo-data";

export type Tab = "today" | "capture" | "class" | "inbox";
export type TodayScreen = "home" | "queue";
export type InboxScreen = "home" | "thread";

export interface TeacherAppState {
  tab: Tab;
  todayScreen: TodayScreen;
  inboxScreen: InboxScreen;
  activeThreadIndex: number;
}

export const initialTeacherAppState: TeacherAppState = {
  tab: "today",
  todayScreen: "home",
  inboxScreen: "home",
  activeThreadIndex: 0
};

export interface TeacherNav {
  setTab: (tab: Tab) => void;
  goToday: (screen: TodayScreen) => void;
  goInbox: (screen: InboxScreen, threadIndex?: number) => void;
}

// Demo interactivity — attendance + queue live in app state so the flows feel real.
export interface TeacherStore {
  attendance: Record<string, AttendanceStatus>;
  setAttendance: (childId: string, status: AttendanceStatus) => void;
  queue: TeacherQueueItem[];
  addQueueItem: (item: TeacherQueueItem) => void;
}
