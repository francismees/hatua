// Teacher app navigation state machine and the store contract screens consume.

import type { AttendanceStatus, TeacherQueueItem } from "@hatua/demo-data";
import type {
  CaptureTrack,
  FiledIncident,
  HealthLog,
  HomeworkAssignment,
  LessonBlock,
  LessonPlanState,
  NewCaptureInput,
  PickupAuthEntry,
  QueueEntry,
  TeacherStoreState
} from "./store/types";

export type Tab = "today" | "capture" | "day" | "class" | "queue";
export type InboxScreen = "home" | "thread";
export type ComposerKind = "incident" | "health" | "pickup" | "call";

export interface TeacherAppState {
  tab: Tab;
  inboxOpen: boolean;
  inboxScreen: InboxScreen;
  activeThreadIndex: number;
  composer: { kind: ComposerKind; childId: string } | null;
  childDetailId: string | null;
}

export const initialTeacherAppState: TeacherAppState = {
  tab: "today",
  inboxOpen: false,
  inboxScreen: "home",
  activeThreadIndex: 0,
  composer: null,
  childDetailId: null
};

export interface TeacherNav {
  setTab: (tab: Tab) => void;
  openInbox: (screen?: InboxScreen, threadIndex?: number) => void;
  closeInbox: () => void;
  goInbox: (screen: InboxScreen, threadIndex?: number) => void; // inbox-internal navigation
  openComposer: (kind: ComposerKind, childId: string) => void;
  closeComposer: () => void;
  openChildDetail: (childId: string) => void;
  closeChildDetail: () => void;
}

// The runtime store. Legacy fields (attendance/setAttendance/queue/addQueueItem) keep
// their original signatures so existing screens compile unchanged; everything else is new.
export interface TeacherStore {
  attendance: Record<string, AttendanceStatus>;
  setAttendance: (childId: string, status: AttendanceStatus) => void;
  queue: QueueEntry[];
  addQueueItem: (item: TeacherQueueItem) => void;

  state: TeacherStoreState;

  addCapture: (input: NewCaptureInput) => string;
  approve: (id: string) => void;
  approveAll: () => void;
  setTrack: (id: string, track: CaptureTrack) => void;
  deleteItem: (id: string) => void;
  editNote: (id: string, note: string) => void;

  lessonPlan: LessonPlanState;
  updateBlock: (id: string, patch: Partial<LessonBlock>) => void;
  addBlock: (block: LessonBlock) => void;
  deleteBlock: (id: string) => void;
  handOver: (fromId: string, lead: string) => void;
  publishPlan: () => void;

  incidents: FiledIncident[];
  fileIncident: (incident: FiledIncident) => void;

  healthLogs: HealthLog[];
  logHealth: (log: HealthLog) => void;

  pickups: PickupAuthEntry[];
  authorizePickup: (pickup: PickupAuthEntry) => void;

  homework: HomeworkAssignment[];
  assignHomework: (homework: HomeworkAssignment) => void;

  endOfDay: { sent: boolean; text?: string; sentAt?: number };
  publishEndOfDay: (text: string) => void;
}
