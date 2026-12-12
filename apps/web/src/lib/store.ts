import { useSyncExternalStore } from "react";
import { browserKV, createEngine, loadGameSample, PREFIX } from "@sat1600/shared";

/* One engine for the whole app. Every write bumps a version so components re-render. */
let version = 0;
const listeners = new Set<() => void>();
const notify = () => { version++; listeners.forEach((l) => l()); };

/* Other modules (account sync) can watch which saved keys change. */
const kvHooks = new Set<(key: string) => void>();
export const onKvChange = (f: (key: string) => void) => { kvHooks.add(f); return () => kvHooks.delete(f); };
export const kv = browserKV(window.localStorage, (k) => { notify(); kvHooks.forEach((f) => f(k)); });
export const engine = createEngine(kv);
const baseSample = engine.loadSample;
// Sample mode also fills the gamification pages (labelled the same way).
engine.loadSample = () => { baseSample(); loadGameSample(engine); };

// Keep tabs in sync when progress changes in another tab.
window.addEventListener("storage", (e) => { if (!e.key || e.key.startsWith(PREFIX)) notify(); });

const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };

/** Returns the engine and re-renders the component whenever saved progress changes. */
export function useEngine() {
  useSyncExternalStore(subscribe, () => version);
  return engine;
}

/** Applies saved accessibility preferences to <html>. */
export function applyPrefs() {
  const p = kv.get<{ largeText?: boolean; reduceMotion?: boolean }>("prefs", {});
  document.documentElement.classList.toggle("pref-lg", !!p.largeText);
  document.documentElement.classList.toggle("pref-calm", !!p.reduceMotion);
}
