// Tiny session-scoped persistence with a safe in-memory fallback. Used for onboarding
// resume and other per-demo-session state. Probes sessionStorage once (it throws in
// Safari private mode, is absent on React Native, and is undefined during SSR); if
// unavailable, falls back to an in-memory Map with an identical API.

export interface SessionStore<T> {
  get(): T;
  set(value: T): void;
  clear(): void;
}

function sessionStorageAvailable(): boolean {
  try {
    if (typeof window === "undefined" || typeof window.sessionStorage === "undefined") return false;
    const probe = "__hatua_probe__";
    window.sessionStorage.setItem(probe, "1");
    window.sessionStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

const memory = new Map<string, string>();

export function createSessionStore<T>(key: string, fallback: T): SessionStore<T> {
  const useReal = sessionStorageAvailable();

  const read = (): string | null => (useReal ? window.sessionStorage.getItem(key) : memory.get(key) ?? null);
  const write = (raw: string): void => {
    if (useReal) {
      try {
        window.sessionStorage.setItem(key, raw);
      } catch {
        memory.set(key, raw);
      }
    } else {
      memory.set(key, raw);
    }
  };

  return {
    get(): T {
      const raw = read();
      if (raw == null) return fallback;
      try {
        return JSON.parse(raw) as T;
      } catch {
        return fallback;
      }
    },
    set(value: T): void {
      write(JSON.stringify(value));
    },
    clear(): void {
      if (useReal) {
        try {
          window.sessionStorage.removeItem(key);
        } catch {
          memory.delete(key);
        }
      } else {
        memory.delete(key);
      }
    }
  };
}
