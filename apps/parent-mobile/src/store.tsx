// Parent-side runtime store. The original ChildContext still owns which child is active and
// feeds getParentApp(); this store owns everything the parent can *change* in the demo:
// homework done-toggles, incident acknowledgements, ad-hoc pickups, billing (method, pause,
// cancel), the guardian permission matrix, and signed permission slips. It also bridges the
// live bus so teacher actions (published stories, filed incidents, pickups, homework, lesson
// plans) show up here without a backend. The reducer stays pure; bus publishing happens in
// the exposed methods.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useSyncExternalStore,
  type ReactNode
} from "react";
import {
  getLiveBus,
  getBillingMethods,
  getPermissionMatrix,
  deriveIncidentStatuses,
  type BillingMethod,
  type LiveEvent,
  type ParentChildId
} from "@hatua/demo-data";

// ─── Types ───────────────────────────────────────────────────────────────────────
export interface AdHocPickup {
  id: string;
  childId: string;
  person: string;
  phone: string;
  relationship: string;
  window: string;
  photoDataUrl?: string;
  expiresLabel: string;
  ts: number;
}

export interface PendingIncident {
  incidentId: string;
  childId: string;
  childName: string;
  category: string;
  detail: string;
  whenLabel: string;
}

export type BillingStatus = "trial" | "active" | "paused" | "cancelled";

export interface ParentStoreState {
  homeworkDone: Record<string, boolean>; // `${childId}:${hwId}`
  acknowledgedIncidents: Record<string, number>; // incidentId -> ts
  adHocPickups: AdHocPickup[];
  signedSlips: Record<string, number>; // slipId -> ts
  dismissedActions: Record<string, boolean>;
  billing: { methods: BillingMethod[]; defaultId: string; status: BillingStatus; pauseUntil?: string };
  permissions: Record<string, Record<string, boolean>>; // guardianId -> perms
  permissionTemplates: Record<string, string>; // guardianId -> template key
  coParentNotice: string | null;
}

// One pre-filed incident so the parent can rehearse the acknowledgement beat even without the
// teacher app running on the same origin. The bus merges any live incident_filed events on top.
const SEED_INCIDENT: PendingIncident = {
  incidentId: "inc-leo-scrape",
  childId: "leo",
  childName: "Leo Mwangi",
  category: "Scrape or graze",
  detail:
    "Leo had a small trip during outdoor play at about 11:00 AM and scraped his left knee. First aid was applied, the area was cleaned and a plaster put on. He settled quickly and rejoined his friends.",
  whenLabel: "Today, 11:00 AM"
};

type Action =
  | { type: "homework/toggle"; key: string }
  | { type: "incident/ack"; incidentId: string; ts: number }
  | { type: "pickup/add"; pickup: AdHocPickup }
  | { type: "slip/sign"; slipId: string; ts: number }
  | { type: "action/dismiss"; id: string }
  | { type: "billing/setDefault"; id: string }
  | { type: "billing/addMethod"; method: BillingMethod }
  | { type: "billing/pause"; until: string }
  | { type: "billing/cancel" }
  | { type: "billing/resume" }
  | { type: "perm/set"; guardianId: string; key: string; value: boolean }
  | { type: "perm/template"; guardianId: string; template: string; defaults: Record<string, boolean> }
  | { type: "coparent/notice"; message: string | null };

function seedState(): ParentStoreState {
  const matrix = getPermissionMatrix();
  const methods = getBillingMethods();
  return {
    homeworkDone: {},
    acknowledgedIncidents: {},
    adHocPickups: [],
    signedSlips: {},
    dismissedActions: {},
    billing: {
      methods,
      defaultId: methods.find((m) => m.isDefault)?.id ?? methods[0].id,
      status: "trial"
    },
    permissions: Object.fromEntries(matrix.guardians.map((g) => [g.guardianId, { ...g.perms }])),
    permissionTemplates: Object.fromEntries(matrix.guardians.map((g) => [g.guardianId, g.template])),
    coParentNotice: null
  };
}

function reducer(state: ParentStoreState, action: Action): ParentStoreState {
  switch (action.type) {
    case "homework/toggle":
      return { ...state, homeworkDone: { ...state.homeworkDone, [action.key]: !state.homeworkDone[action.key] } };
    case "incident/ack":
      return { ...state, acknowledgedIncidents: { ...state.acknowledgedIncidents, [action.incidentId]: action.ts } };
    case "pickup/add":
      return { ...state, adHocPickups: [action.pickup, ...state.adHocPickups] };
    case "slip/sign":
      return { ...state, signedSlips: { ...state.signedSlips, [action.slipId]: action.ts } };
    case "action/dismiss":
      return { ...state, dismissedActions: { ...state.dismissedActions, [action.id]: true } };
    case "billing/setDefault":
      return {
        ...state,
        billing: {
          ...state.billing,
          defaultId: action.id,
          methods: state.billing.methods.map((m) => ({ ...m, isDefault: m.id === action.id }))
        }
      };
    case "billing/addMethod":
      return { ...state, billing: { ...state.billing, methods: [...state.billing.methods, action.method] } };
    case "billing/pause":
      return { ...state, billing: { ...state.billing, status: "paused", pauseUntil: action.until } };
    case "billing/cancel":
      return { ...state, billing: { ...state.billing, status: "cancelled" } };
    case "billing/resume":
      return { ...state, billing: { ...state.billing, status: "trial", pauseUntil: undefined } };
    case "perm/set":
      return {
        ...state,
        permissions: {
          ...state.permissions,
          [action.guardianId]: { ...state.permissions[action.guardianId], [action.key]: action.value }
        }
      };
    case "perm/template":
      return {
        ...state,
        permissions: { ...state.permissions, [action.guardianId]: { ...action.defaults } },
        permissionTemplates: { ...state.permissionTemplates, [action.guardianId]: action.template }
      };
    case "coparent/notice":
      return { ...state, coParentNotice: action.message };
    default:
      return state;
  }
}

// ─── Store object exposed to screens ─────────────────────────────────────────────
export interface ParentStore {
  state: ParentStoreState;
  homeworkKey: (childId: string, hwId: string) => string;
  toggleHomework: (childId: string, hwId: string) => void;
  acknowledgeIncident: (incidentId: string, guardian: string) => void;
  addAdHocPickup: (pickup: Omit<AdHocPickup, "id" | "ts">) => void;
  signSlip: (slipId: string) => void;
  dismissAction: (id: string) => void;
  setDefaultMethod: (id: string) => void;
  addMethod: (provider: string, last4: string) => void;
  pauseSubscription: (until: string) => void;
  cancelSubscription: () => void;
  resumeSubscription: () => void;
  setPermission: (guardianId: string, key: string, value: boolean) => void;
  applyTemplate: (guardianId: string, template: string, defaults: Record<string, boolean>) => void;
  notifyCoParent: (message: string) => void;
  clearCoParentNotice: () => void;
  // Derived pending incidents (seed + bus), minus locally acknowledged ones.
  pendingIncidents: (childId?: string) => PendingIncident[];
}

const StoreContext = createContext<ParentStore | null>(null);

let seq = 0;
function nid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${seq++}`;
}

export function ParentStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, seedState);
  const stateRef = useRef(state);
  stateRef.current = state;
  const bus = getLiveBus();
  const events = useBusEvents();

  const store = useMemo<ParentStore>(() => {
    const homeworkKey = (childId: string, hwId: string) => `${childId}:${hwId}`;
    return {
      state,
      homeworkKey,
      toggleHomework: (childId, hwId) => dispatch({ type: "homework/toggle", key: homeworkKey(childId, hwId) }),
      acknowledgeIncident: (incidentId, guardian) => {
        const ts = Date.now();
        dispatch({ type: "incident/ack", incidentId, ts });
        bus.publish({ type: "incident_acknowledged", incidentId, guardian });
      },
      addAdHocPickup: (pickup) => {
        const full: AdHocPickup = { ...pickup, id: nid("adhoc"), ts: Date.now() };
        dispatch({ type: "pickup/add", pickup: full });
        bus.publish({
          type: "pickup_authorized",
          childId: full.childId,
          childName: full.person,
          pickupPerson: full.person,
          relationship: full.relationship,
          window: full.window,
          adHoc: true
        });
        dispatch({ type: "coparent/notice", message: `Your co-parent will be notified that ${full.person} can collect today.` });
      },
      signSlip: (slipId) => dispatch({ type: "slip/sign", slipId, ts: Date.now() }),
      dismissAction: (id) => dispatch({ type: "action/dismiss", id }),
      setDefaultMethod: (id) => dispatch({ type: "billing/setDefault", id }),
      addMethod: (provider, last4) =>
        dispatch({ type: "billing/addMethod", method: { id: nid("m"), provider, last4, isDefault: false } }),
      pauseSubscription: (until) => dispatch({ type: "billing/pause", until }),
      cancelSubscription: () => dispatch({ type: "billing/cancel" }),
      resumeSubscription: () => dispatch({ type: "billing/resume" }),
      setPermission: (guardianId, key, value) => dispatch({ type: "perm/set", guardianId, key, value }),
      applyTemplate: (guardianId, template, defaults) => dispatch({ type: "perm/template", guardianId, template, defaults }),
      notifyCoParent: (message) => dispatch({ type: "coparent/notice", message }),
      clearCoParentNotice: () => dispatch({ type: "coparent/notice", message: null }),
      pendingIncidents: (childId) => {
        const statuses = deriveIncidentStatuses(events);
        const busFiled: PendingIncident[] = events
          .filter((e): e is Extract<LiveEvent, { type: "incident_filed" }> => e.type === "incident_filed")
          .map((e) => ({
            incidentId: e.incidentId,
            childId: e.childId,
            childName: e.childName,
            category: e.category,
            detail: e.detail,
            whenLabel: "Today"
          }));
        const merged = [SEED_INCIDENT, ...busFiled];
        const seen = new Set<string>();
        return merged.filter((i) => {
          if (seen.has(i.incidentId)) return false;
          seen.add(i.incidentId);
          if (childId && i.childId !== childId) return false;
          const acked = statuses[i.incidentId]?.status === "acknowledged" || stateRef.current.acknowledgedIncidents[i.incidentId];
          return !acked;
        });
      }
    };
  }, [state, bus, events]);

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useParentStore(): ParentStore {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useParentStore must be used within ParentStoreProvider");
  return store;
}

// ─── Live bus subscription hook ──────────────────────────────────────────────────
export function useBusEvents(): readonly LiveEvent[] {
  const bus = getLiveBus();
  const subscribe = useCallback((cb: () => void) => bus.subscribe(cb), [bus]);
  const getSnapshot = useCallback(() => bus.getSnapshot(), [bus]);
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
