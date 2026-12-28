/**
 * A tiny list store kept in localStorage, for browser-only state (cart, guest wishlist; SOP §8.2, §8.6).
 * Built for React's useSyncExternalStore: `read` returns the same array until the stored value changes, every
 * write notifies subscribers in this tab, and the "storage" event keeps other tabs in sync.
 * Values are re-validated on every read because browser storage can be old or edited by hand.
 * When storage is unavailable (private mode, blocked cookies) the list still works in memory for the session.
 */
export type LocalListStore<T> = {
  read: () => T[];
  write: (next: T[]) => void;
  subscribe: (onChange: () => void) => () => void;
};

export function createLocalListStore<T>(key: string, sanitize: (value: unknown) => T[]): LocalListStore<T> {
  const listeners = new Set<() => void>();
  let cachedRaw: string | null | undefined;
  let cached: T[] = [];

  function read(): T[] {
    let raw: string | null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      return cached;
    }
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      try {
        cached = raw ? sanitize(JSON.parse(raw)) : [];
      } catch {
        cached = [];
      }
    }
    return cached;
  }

  function write(next: T[]) {
    const raw = JSON.stringify(next);
    cached = sanitize(next);
    cachedRaw = raw;
    try {
      window.localStorage.setItem(key, raw);
    } catch {
      // Storage full or blocked: keep the in-memory copy.
    }
    listeners.forEach((listener) => listener());
  }

  function subscribe(onChange: () => void) {
    listeners.add(onChange);
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) onChange();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(onChange);
      window.removeEventListener("storage", onStorage);
    };
  }

  return { read, write, subscribe };
}

/** Positive whole number or null. */
export function toProductId(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value > 0 ? value : null;
}
