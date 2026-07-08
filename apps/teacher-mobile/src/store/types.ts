// Teacher app runtime store. Seeded from getTeacherMobile(), extended with everything the
// directive flows need (captures with media, queue edit windows, editable lesson plan,
// incidents, health logs, pickups, homework, end-of-day). The reducer stays pure; bus
// publishing happens in the provider's store methods.

import type {
  AttendanceStatus,
  CaptureKind,
  TeacherActivity,
  TeacherInboxThread,
  TeacherQueueItem
} from "@hatua/demo-data";

export type CaptureTrack = "Hourly queue" | "Publish to Feed" | "Direct message";

// Queue entry is a superset of the shared TeacherQueueItem so existing screens that read
// TeacherQueueItem fields keep working, plus runtime-only fields.
export interface QueueEntry extends TeacherQueueItem {
  storyId: string;
  childIds: string[];
  mediaDataUrl?: string; // in-memory captured photo / scan
  durationMs?: number; // voice length
  editableUntil?: number; // epoch ms; edit + unpublish window after approval
}

export interface LessonBlock {
  id: string;
  time: string;
  title: string;
  focus: string;
  lead: string;
  status: "done" | "current" | "upcoming";
  captured: number;
}

export interface LessonPlanState {
  blocks: LessonBlock[];
  status: "draft" | "published";
  handedOverFromId?: string;
  templateId?: string;
}

export interface FiledIncident {
  incidentId: string;
  childId: string;
  childName: string;
  category: string;
  detail: string;
  whenLabel: string;
  bodyArea?: string;
  actions: string[];
  currentState: string;
  ackRequired: boolean;
  ack?: { guardian: string; ts: number };
  filedAt: number;
}

export interface HealthLog {
  id: string;
  childId: string;
  childName: string;
  symptoms: string;
  temperature?: string;
  actionTaken: string;
  guidance: string;
  ts: number;
}

export interface PickupAuthEntry {
  id: string;
  childId: string;
  childName: string;
  person: string;
  relationship: string;
  window: string;
  adHoc: boolean;
  photoDataUrl?: string;
  ts: number;
}

export interface HomeworkAssignment {
  id: string;
  classId: string;
  title: string;
  instructions: string;
  dueLabel: string;
  ts: number;
}

export interface TeacherStoreState {
  attendance: Record<string, AttendanceStatus>;
  queue: QueueEntry[];
  lessonPlan: LessonPlanState;
  incidents: FiledIncident[];
  healthLogs: HealthLog[];
  pickups: PickupAuthEntry[];
  homework: HomeworkAssignment[];
  endOfDay: { sent: boolean; text?: string; sentAt?: number };
}

// Input shape when a screen enqueues a capture (the store fills id / storyId / status).
export interface NewCaptureInput {
  childNames: string[];
  childIds: string[];
  title: string;
  kind: CaptureKind;
  category: string;
  track: CaptureTrack;
  note: string;
  mediaDataUrl?: string;
  durationMs?: number;
  mediaKey?: string;
}

export type TeacherAction =
  | { type: "attendance/set"; childId: string; status: AttendanceStatus }
  | { type: "queue/enqueue"; entry: QueueEntry }
  | { type: "queue/approve"; id: string }
  | { type: "queue/approveAll" }
  | { type: "queue/setTrack"; id: string; track: CaptureTrack }
  | { type: "queue/delete"; id: string }
  | { type: "queue/editNote"; id: string; note: string }
  | { type: "lesson/updateBlock"; id: string; patch: Partial<LessonBlock> }
  | { type: "lesson/addBlock"; block: LessonBlock }
  | { type: "lesson/deleteBlock"; id: string }
  | { type: "lesson/handOver"; fromId: string; lead: string }
  | { type: "lesson/publish" }
  | { type: "incident/file"; incident: FiledIncident }
  | { type: "health/log"; log: HealthLog }
  | { type: "pickup/authorize"; pickup: PickupAuthEntry }
  | { type: "homework/assign"; homework: HomeworkAssignment }
  | { type: "eod/publish"; text: string }
  | { type: "bus/incidentAck"; incidentId: string; guardian: string; ts: number };

export const NOW_ISO_LABEL = "Now";
