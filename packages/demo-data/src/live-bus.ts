// Cross-surface live bus. Lets the three surfaces (parent app, teacher app, director web)
// share runtime demo events with no backend. Same-origin contexts (the deployed demo, and
// the dashboard-embedded static exports at /parent-app and /teacher-app) sync in realtime
// through BroadcastChannel plus a small localStorage snapshot. Cross-origin dev servers
// (:8081 vs :8082 vs :3000) cannot share, and degrade gracefully: each surface still
// reflects its own actions, and seeded demo-data covers the other side.
//
// The module stays dependency-free and browser-API access is lazy and guarded so it is
// safe to import from Next server components and React Native native builds (both get a
// no-op bus).

import type { CaptureKind } from "./teacher-mobile";

export type LiveEvent =
  | {
      type: "story_published";
      id: string;
      ts: number;
      storyId: string;
      childIds: string[];
      title: string;
      kind: CaptureKind;
      note: string;
      category?: string;
      media?: { dataUrl?: string; durationMs?: number };
      mediaOmitted?: boolean;
    }
  | { type: "incident_filed"; id: string; ts: number; incidentId: string; childId: string; childName: string; category: string; detail: string }
  | { type: "incident_acknowledged"; id: string; ts: number; incidentId: string; guardian: string }
  | { type: "lesson_plan_published"; id: string; ts: number; blocks: { time: string; title: string; focus: string }[] }
  | {
      type: "pickup_authorized";
      id: string;
      ts: number;
      childId: string;
      childName: string;
      pickupPerson: string;
      relationship: string;
      window: string;
      adHoc: boolean;
    }
  | { type: "pickup_recorded"; id: string; ts: number; childId: string; childName: string; by: string }
  | { type: "homework_assigned"; id: string; ts: number; classId: string; title: string; dueLabel: string }
  | { type: "queue_item_approved"; id: string; ts: number; queueItemId: string }
  | { type: "demo_reset"; id: string; ts: number };

export type LiveEventInput =
  | Omit<Extract<LiveEvent, { type: "story_published" }>, "id" | "ts">
  | Omit<Extract<LiveEvent, { type: "incident_filed" }>, "id" | "ts">
  | Omit<Extract<LiveEvent, { type: "incident_acknowledged" }>, "id" | "ts">
  | Omit<Extract<LiveEvent, { type: "lesson_plan_published" }>, "id" | "ts">
  | Omit<Extract<LiveEvent, { type: "pickup_authorized" }>, "id" | "ts">
  | Omit<Extract<LiveEvent, { type: "pickup_recorded" }>, "id" | "ts">
  | Omit<Extract<LiveEvent, { type: "homework_assigned" }>, "id" | "ts">
  | Omit<Extract<LiveEvent, { type: "queue_item_approved" }>, "id" | "ts">
  | Omit<Extract<LiveEvent, { type: "demo_reset" }>, "id" | "ts">;

export interface LiveBus {
  publish(event: LiveEventInput): void;
  subscribe(onChange: () => void): () => void;
  getSnapshot(): readonly LiveEvent[];
  reset(): void;
}

const CHANNEL = "hatua-live";
const STORAGE_KEY = "hatua:live:v1";
const MAX_EVENTS = 50;
const MAX_PERSIST_BYTES = 8000;

const EMPTY: readonly LiveEvent[] = Object.freeze([]);

function isSupported(): boolean {
  // React Native defines a `window` global but no localStorage; Next SSR has neither.
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function makeId(seq: number): string {
  // No Math.random / Date.now at module load; unique enough within a session.
  return `evt-${Date.now().toString(36)}-${seq.toString(36)}`;
}

function createNoopBus(): LiveBus {
  return {
    publish() {},
    subscribe() {
      return () => {};
    },
    getSnapshot() {
      return EMPTY;
    },
    reset() {}
  };
}

function createBrowserBus(): LiveBus {
  let events: LiveEvent[] = [];
  let snapshot: readonly LiveEvent[] = EMPTY;
  let seq = 0;
  const listeners = new Set<() => void>();

  // Hydrate from the persisted (media-stripped) snapshot.
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as LiveEvent[];
      if (Array.isArray(parsed)) events = parsed;
    }
  } catch {
    events = [];
  }
  snapshot = Object.freeze([...events]);

  const channel: BroadcastChannel | null =
    typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(CHANNEL) : null;

  const notify = () => {
    snapshot = Object.freeze([...events]);
    listeners.forEach((fn) => fn());
  };

  const persist = () => {
    try {
      const stripped = events
        .map((e) => (e.type === "story_published" && e.media ? { ...e, media: undefined, mediaOmitted: true } : e))
        .filter((e) => JSON.stringify(e).length <= MAX_PERSIST_BYTES)
        .slice(-MAX_EVENTS);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stripped));
    } catch {
      // Quota or private mode: stay memory-only.
    }
  };

  const ingest = (event: LiveEvent, fromRemote: boolean) => {
    if (event.type === "demo_reset") {
      events = [];
    } else {
      if (events.some((e) => e.id === event.id)) return;
      events = [...events, event].slice(-MAX_EVENTS);
    }
    if (!fromRemote) persist();
    notify();
  };

  if (channel) {
    channel.onmessage = (msg: MessageEvent) => ingest(msg.data as LiveEvent, true);
  }

  // Cross-tab wake-up where BroadcastChannel is missing (older Safari).
  window.addEventListener("storage", (e) => {
    if (e.key !== STORAGE_KEY || !e.newValue) return;
    try {
      const parsed = JSON.parse(e.newValue) as LiveEvent[];
      if (Array.isArray(parsed)) {
        events = parsed.slice(-MAX_EVENTS);
        notify();
      }
    } catch {
      // ignore malformed
    }
  });

  return {
    publish(input: LiveEventInput) {
      const event = { ...input, id: makeId(seq++), ts: Date.now() } as LiveEvent;
      ingest(event, false);
      if (channel) {
        try {
          channel.postMessage(event);
        } catch {
          // structured-clone failure: media-stripped fallback
          const safe = event.type === "story_published" ? { ...event, media: undefined, mediaOmitted: true } : event;
          channel.postMessage(safe);
        }
      }
    },
    subscribe(onChange: () => void) {
      listeners.add(onChange);
      return () => listeners.delete(onChange);
    },
    getSnapshot() {
      return snapshot;
    },
    reset() {
      events = [];
      persist();
      notify();
      if (channel) channel.postMessage({ type: "demo_reset", id: makeId(seq++), ts: Date.now() });
    }
  };
}

let bus: LiveBus | null = null;

export function getLiveBus(): LiveBus {
  if (bus) return bus;
  bus = isSupported() ? createBrowserBus() : createNoopBus();
  return bus;
}

// ─── Pure derivation selectors (all surfaces agree by using these) ───────────

export interface DerivedStory {
  storyId: string;
  ts: number;
  childIds: string[];
  title: string;
  kind: CaptureKind;
  note: string;
  category?: string;
  mediaDataUrl?: string;
  mediaOmitted: boolean;
}

export function deriveLiveStories(events: readonly LiveEvent[], childId?: string): DerivedStory[] {
  return events
    .filter((e): e is Extract<LiveEvent, { type: "story_published" }> => e.type === "story_published")
    .filter((e) => (childId ? e.childIds.includes(childId) : true))
    .map((e) => ({
      storyId: e.storyId,
      ts: e.ts,
      childIds: e.childIds,
      title: e.title,
      kind: e.kind,
      note: e.note,
      category: e.category,
      mediaDataUrl: e.media?.dataUrl,
      mediaOmitted: Boolean(e.mediaOmitted)
    }))
    .sort((a, b) => b.ts - a.ts);
}

// incidentId -> "filed" | "acknowledged" with the acknowledging guardian and time.
export function deriveIncidentStatuses(
  events: readonly LiveEvent[]
): Record<string, { status: "filed" | "acknowledged"; guardian?: string; ackedAt?: number }> {
  const out: Record<string, { status: "filed" | "acknowledged"; guardian?: string; ackedAt?: number }> = {};
  for (const e of events) {
    if (e.type === "incident_filed") out[e.incidentId] = { status: "filed" };
    if (e.type === "incident_acknowledged") out[e.incidentId] = { status: "acknowledged", guardian: e.guardian, ackedAt: e.ts };
  }
  return out;
}

export function deriveAdHocPickups(events: readonly LiveEvent[]): Extract<LiveEvent, { type: "pickup_authorized" }>[] {
  return events
    .filter((e): e is Extract<LiveEvent, { type: "pickup_authorized" }> => e.type === "pickup_authorized")
    .sort((a, b) => b.ts - a.ts);
}

export function deriveLessonPlan(events: readonly LiveEvent[]): { time: string; title: string; focus: string }[] | null {
  const latest = [...events].reverse().find((e) => e.type === "lesson_plan_published");
  return latest && latest.type === "lesson_plan_published" ? latest.blocks : null;
}
