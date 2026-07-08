// Ticking clock hook. Returns the current epoch ms and re-renders on an interval. One
// interval per mounted hook, cleared on unmount. Screens that need many countdowns (for
// example the queue edit windows) call this once and derive each remaining time from a
// stored timestamp, so there is never a timer per item.

import { useEffect, useState } from "react";

export function useNow(intervalMs = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);
  return now;
}

// Formats a remaining-millisecond span as m:ss (or 0:00 when elapsed).
export function formatCountdown(remainingMs: number): string {
  const total = Math.max(0, Math.ceil(remainingMs / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}
