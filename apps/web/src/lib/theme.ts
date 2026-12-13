/* Light / dark theme. "system" follows the device setting. Saved per device; applied before the first paint by index.html. */
import { useSyncExternalStore } from "react";
import { kv } from "@/lib/store";

export type Theme = "light" | "dark" | "system";
const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
const subs = new Set<() => void>();

export const getTheme = (): Theme => { const v = kv.get<string>("theme", "system"); return v === "light" || v === "dark" ? v : "system"; };
export const isDark = () => { const t = getTheme(); return t === "dark" || (t === "system" && !!mq?.matches); };

export function applyTheme() {
  const d = isDark();
  document.documentElement.classList.toggle("dark", d);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", d ? "#0C1410" : "#06452F");
  subs.forEach((f) => f());
}
export function setTheme(t: Theme) { kv.set("theme", t); applyTheme(); }
mq?.addEventListener?.("change", () => { if (getTheme() === "system") applyTheme(); });

/** Re-renders when the theme changes; returns the saved choice and whether dark is showing. */
export function useTheme() {
  useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => getTheme() + (isDark() ? "1" : "0"));
  return { theme: getTheme(), dark: isDark() };
}
