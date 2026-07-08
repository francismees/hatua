// TeacherStoreProvider: owns the reducer, bridges the live bus, and exposes the
// TeacherStore object consumed by screens. Screens never import the reducer or the bus.

import { createContext, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from "react";
import { getLiveBus } from "@hatua/demo-data";
import type { TeacherStore } from "../navigation";
import { seedTeacherState, teacherReducer } from "./reducer";
import type { NewCaptureInput, TeacherStoreState } from "./types";

const StoreContext = createContext<TeacherStore | null>(null);

let captureSeq = 0;
function nextId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${captureSeq++}`;
}

export function TeacherStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(teacherReducer, undefined, seedTeacherState);
  const stateRef = useRef(state);
  stateRef.current = state;
  const bus = getLiveBus();

  // Inbound bus events: parent acknowledging an incident flips our record.
  useEffect(() => {
    const apply = () => {
      for (const e of bus.getSnapshot()) {
        if (e.type === "incident_acknowledged") {
          dispatch({ type: "bus/incidentAck", incidentId: e.incidentId, guardian: e.guardian, ts: e.ts });
        }
      }
    };
    apply();
    return bus.subscribe(apply);
  }, [bus]);

  const store = useMemo<TeacherStore>(() => {
    const enqueue = (input: NewCaptureInput) => {
      const storyId = nextId("story");
      dispatch({
        type: "queue/enqueue",
        entry: {
          id: storyId,
          storyId,
          childIds: input.childIds,
          childNames: input.childNames,
          title: input.title,
          kind: input.kind,
          category: input.category,
          track: input.track,
          status: "queued_for_sync",
          capturedAt: "Now",
          note: input.note,
          mediaDataUrl: input.mediaDataUrl,
          mediaKey: input.mediaKey,
          durationMs: input.durationMs
        }
      });
      return storyId;
    };

    const publishStory = (id: string) => {
      const entry = stateRef.current.queue.find((q) => q.id === id);
      if (!entry || entry.track === "Direct message") return;
      bus.publish({
        type: "story_published",
        storyId: entry.storyId,
        childIds: entry.childIds,
        title: entry.title,
        kind: entry.kind,
        note: entry.note,
        category: entry.category,
        media: entry.mediaDataUrl ? { dataUrl: entry.mediaDataUrl, durationMs: entry.durationMs } : undefined
      });
    };

    return {
      // Legacy prop shape (unchanged signatures) kept for existing screens.
      attendance: state.attendance,
      setAttendance: (childId, status) => dispatch({ type: "attendance/set", childId, status }),
      queue: state.queue,
      addQueueItem: (item) =>
        dispatch({
          type: "queue/enqueue",
          entry: { ...item, storyId: item.id, childIds: [] }
        }),

      // Extended surface.
      state,
      addCapture: enqueue,
      approve: (id) => {
        dispatch({ type: "queue/approve", id });
        publishStory(id);
      },
      approveAll: () => {
        const toPublish = stateRef.current.queue.filter(
          (q) => q.status !== "published" && q.track !== "Direct message"
        );
        dispatch({ type: "queue/approveAll" });
        toPublish.forEach((q) => publishStory(q.id));
      },
      setTrack: (id, track) => dispatch({ type: "queue/setTrack", id, track }),
      deleteItem: (id) => dispatch({ type: "queue/delete", id }),
      editNote: (id, note) => dispatch({ type: "queue/editNote", id, note }),

      lessonPlan: state.lessonPlan,
      updateBlock: (id, patch) => dispatch({ type: "lesson/updateBlock", id, patch }),
      addBlock: (block) => dispatch({ type: "lesson/addBlock", block }),
      deleteBlock: (id) => dispatch({ type: "lesson/deleteBlock", id }),
      handOver: (fromId, lead) => dispatch({ type: "lesson/handOver", fromId, lead }),
      publishPlan: () => {
        dispatch({ type: "lesson/publish" });
        bus.publish({
          type: "lesson_plan_published",
          blocks: stateRef.current.lessonPlan.blocks.map((b) => ({ time: b.time, title: b.title, focus: b.focus }))
        });
      },

      incidents: state.incidents,
      fileIncident: (incident) => {
        dispatch({ type: "incident/file", incident });
        bus.publish({
          type: "incident_filed",
          incidentId: incident.incidentId,
          childId: incident.childId,
          childName: incident.childName,
          category: incident.category,
          detail: incident.detail
        });
      },

      healthLogs: state.healthLogs,
      logHealth: (log) => dispatch({ type: "health/log", log }),

      pickups: state.pickups,
      authorizePickup: (pickup) => {
        dispatch({ type: "pickup/authorize", pickup });
        bus.publish({
          type: "pickup_authorized",
          childId: pickup.childId,
          childName: pickup.childName,
          pickupPerson: pickup.person,
          relationship: pickup.relationship,
          window: pickup.window,
          adHoc: pickup.adHoc
        });
      },

      homework: state.homework,
      assignHomework: (homework) => {
        dispatch({ type: "homework/assign", homework });
        bus.publish({
          type: "homework_assigned",
          classId: homework.classId,
          title: homework.title,
          dueLabel: homework.dueLabel
        });
      },

      endOfDay: state.endOfDay,
      publishEndOfDay: (text) => {
        dispatch({ type: "eod/publish", text });
        const storyId = nextId("eod");
        bus.publish({
          type: "story_published",
          storyId,
          childIds: stateRef.current.queue.flatMap((q) => q.childIds),
          title: "Today at Sunflowers",
          kind: "text",
          note: text,
          category: "Daily summary",
          media: undefined
        });
      }
    };
  }, [state, bus]);

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useTeacherStore(): TeacherStore {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useTeacherStore must be used within TeacherStoreProvider");
  return store;
}

export type { TeacherStoreState };
