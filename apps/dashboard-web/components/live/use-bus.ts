"use client";

import { useCallback, useSyncExternalStore } from "react";
import { getLiveBus, type LiveEvent } from "@hatua/demo-data";

// Stable empty snapshot for the server render (a fresh [] each call trips React's
// getServerSnapshot infinite-loop guard).
const EMPTY: readonly LiveEvent[] = Object.freeze([]);

// Subscribes the director web to the cross-surface live bus. On the server the snapshot is the
// frozen empty array, so this is SSR-safe. Same-origin browser contexts (the deployed demo and
// the :3000 embedded builds) receive teacher and parent events live.
export function useBusEvents(): readonly LiveEvent[] {
  const bus = getLiveBus();
  const subscribe = useCallback((cb: () => void) => bus.subscribe(cb), [bus]);
  const getSnapshot = useCallback(() => bus.getSnapshot(), [bus]);
  const getServerSnapshot = useCallback(() => EMPTY, []);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
