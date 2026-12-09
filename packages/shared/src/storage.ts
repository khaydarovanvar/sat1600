/** Key-value storage used by the progress engine.
 *  The web app uses localStorage; a signed-in account can sync the same keys to Supabase. */
export interface KV {
  get<T>(key: string, fallback: T): T;
  set<T>(key: string, value: T): void;
  del(key: string): void;
  keys(): string[];
}

export const PREFIX = "sat1600_";

export function memoryKV(): KV {
  const m = new Map<string, string>();
  return {
    get: (k, f) => (m.has(k) ? JSON.parse(m.get(k)!) : f),
    set: (k, v) => void m.set(k, JSON.stringify(v)),
    del: (k) => void m.delete(k),
    keys: () => [...m.keys()],
  };
}

/** Wraps window.localStorage. Every key is stored with the sat1600_ prefix. */
export function browserKV(ls: Storage, onChange?: (key: string) => void): KV {
  return {
    get(k, f) {
      try { const v = ls.getItem(PREFIX + k); return v == null ? f : JSON.parse(v); } catch { return f; }
    },
    set(k, v) {
      try { ls.setItem(PREFIX + k, JSON.stringify(v)); } catch { /* storage full or blocked */ }
      onChange?.(k);
    },
    del(k) { try { ls.removeItem(PREFIX + k); } catch { /* ignore */ } onChange?.(k); },
    keys() {
      const out: string[] = [];
      for (let i = 0; i < ls.length; i++) { const k = ls.key(i); if (k && k.startsWith(PREFIX)) out.push(k.slice(PREFIX.length)); }
      return out;
    },
  };
}
