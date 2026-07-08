// Pure reducer for the teacher store. No side effects, no bus, no timers. The provider
// wraps dispatch with bus publishing where a transition should reach other surfaces.

import { getTeacherMobile } from "@hatua/demo-data";
import type { LessonBlock, TeacherAction, TeacherStoreState } from "./types";

const EDIT_WINDOW_MS = 30_000;

export function seedTeacherState(): TeacherStoreState {
  const data = getTeacherMobile();
  const attendance: Record<string, string> = {};
  data.roster.forEach((c) => {
    attendance[c.id] = c.attendance;
  });

  const blocks: LessonBlock[] = data.activities.map((a) => ({
    id: a.id,
    time: a.time,
    title: a.title,
    focus: a.focus,
    lead: data.teacher.shortName,
    status: a.status,
    captured: 0
  }));

  const nameToId = new Map(data.roster.map((c) => [c.name, c.id]));
  const queue = data.queue.map((q) => ({
    ...q,
    storyId: q.id,
    childIds: q.childNames.map((n) => nameToId.get(n)).filter((id): id is string => Boolean(id))
  }));

  return {
    attendance: attendance as TeacherStoreState["attendance"],
    queue,
    lessonPlan: { blocks, status: "draft" },
    incidents: [],
    healthLogs: [],
    pickups: [],
    homework: [],
    endOfDay: { sent: false }
  };
}

export function teacherReducer(state: TeacherStoreState, action: TeacherAction): TeacherStoreState {
  switch (action.type) {
    case "attendance/set":
      return { ...state, attendance: { ...state.attendance, [action.childId]: action.status } };

    case "queue/enqueue":
      return { ...state, queue: [action.entry, ...state.queue] };

    case "queue/approve":
      return {
        ...state,
        queue: state.queue.map((q) =>
          q.id === action.id ? { ...q, status: "published", editableUntil: Date.now() + EDIT_WINDOW_MS } : q
        )
      };

    case "queue/approveAll":
      return {
        ...state,
        queue: state.queue.map((q) =>
          q.status === "queued" || q.status === "queued_for_sync" || q.status === "local_draft"
            ? { ...q, status: "published", editableUntil: Date.now() + EDIT_WINDOW_MS }
            : q
        )
      };

    case "queue/setTrack":
      return { ...state, queue: state.queue.map((q) => (q.id === action.id ? { ...q, track: action.track } : q)) };

    case "queue/delete":
      return { ...state, queue: state.queue.filter((q) => q.id !== action.id) };

    case "queue/editNote":
      return { ...state, queue: state.queue.map((q) => (q.id === action.id ? { ...q, note: action.note } : q)) };

    case "lesson/updateBlock":
      return {
        ...state,
        lessonPlan: {
          ...state.lessonPlan,
          blocks: state.lessonPlan.blocks.map((b) => (b.id === action.id ? { ...b, ...action.patch } : b))
        }
      };

    case "lesson/addBlock":
      return { ...state, lessonPlan: { ...state.lessonPlan, blocks: [...state.lessonPlan.blocks, action.block] } };

    case "lesson/deleteBlock":
      return {
        ...state,
        lessonPlan: { ...state.lessonPlan, blocks: state.lessonPlan.blocks.filter((b) => b.id !== action.id) }
      };

    case "lesson/handOver": {
      const idx = state.lessonPlan.blocks.findIndex((b) => b.id === action.fromId);
      if (idx < 0) return state;
      return {
        ...state,
        lessonPlan: {
          ...state.lessonPlan,
          handedOverFromId: action.fromId,
          blocks: state.lessonPlan.blocks.map((b, i) => (i >= idx ? { ...b, lead: action.lead } : b))
        }
      };
    }

    case "lesson/publish":
      return { ...state, lessonPlan: { ...state.lessonPlan, status: "published" } };

    case "incident/file":
      return { ...state, incidents: [action.incident, ...state.incidents] };

    case "health/log":
      return { ...state, healthLogs: [action.log, ...state.healthLogs] };

    case "pickup/authorize":
      return { ...state, pickups: [action.pickup, ...state.pickups] };

    case "homework/assign":
      return { ...state, homework: [action.homework, ...state.homework] };

    case "eod/publish":
      return { ...state, endOfDay: { sent: true, text: action.text, sentAt: Date.now() } };

    case "bus/incidentAck":
      return {
        ...state,
        incidents: state.incidents.map((i) =>
          i.incidentId === action.incidentId ? { ...i, ack: { guardian: action.guardian, ts: action.ts } } : i
        )
      };

    default:
      return state;
  }
}
