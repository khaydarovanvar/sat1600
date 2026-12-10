/* Install prompt, online status and offline content packs (W-S42, W-S44).
   A pack is the set of built files for some screens. Downloading fetches them into the browser cache
   so the service worker can serve them without a connection. Sizes are measured, not estimated. */
import { useEffect, useState, useSyncExternalStore } from "react";
import { kv } from "./store";

/* ---------- Install (PWA) ---------- */
type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let bip: BIP | null = null;
const pl = new Set<() => void>();
const ping = () => pl.forEach((f) => f());
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); bip = e as BIP; ping(); });
window.addEventListener("appinstalled", () => { bip = null; kv.set("installed", true); ping(); });
export const isStandalone = () => window.matchMedia?.("(display-mode: standalone)").matches || kv.get("installed", false);
export function useInstall() {
  useSyncExternalStore((f) => { pl.add(f); return () => pl.delete(f); }, () => bip);
  return {
    canPrompt: !!bip, installed: isStandalone(),
    prompt: async () => { if (!bip) return false; await bip.prompt(); const r = await bip.userChoice; bip = null; ping(); return r.outcome === "accepted"; },
  };
}

export function registerSW() {
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("./sw.js").catch(() => {});
}
export const swActive = () => !!navigator.serviceWorker?.controller;

/* ---------- Online status ---------- */
export function useOnline() {
  const [on, setOn] = useState(navigator.onLine);
  useEffect(() => {
    const a = () => setOn(true), b = () => setOn(false);
    window.addEventListener("online", a); window.addEventListener("offline", b);
    return () => { window.removeEventListener("online", a); window.removeEventListener("offline", b); };
  }, []);
  return on;
}

/* ---------- Storage ---------- */
export function useStorage(dep?: unknown) {
  const [s, setS] = useState<{ usage: number; quota: number } | null>(null);
  useEffect(() => {
    navigator.storage?.estimate?.().then((e) => setS({ usage: e.usage || 0, quota: e.quota || 0 })).catch(() => setS(null));
  }, [dep]);
  return s;
}
export const fmtBytes = (n: number) =>
  n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(n < 10240 ? 1 : 0)} KB` : n < 1073741824 ? `${(n / 1048576).toFixed(1)} MB` : `${(n / 1073741824).toFixed(1)} GB`;

/* ---------- Content packs ---------- */
export type PackId = "lessons" | "practice" | "vocab" | "plan";
export const PACKS: { id: PackId; key: string; type: string; src: string[] }[] = [
  { id: "lessons", key: "pk_lessons", type: "pt_lesson", src: ["src/pages/app/Learn.tsx", "src/pages/app/Course.tsx", "src/pages/app/Topic.tsx", "src/pages/app/Lesson.tsx"] },
  { id: "practice", key: "pk_practice", type: "pt_practice", src: ["src/pages/app/Practice.tsx", "src/pages/app/Solution.tsx", "src/pages/app/Mistakes.tsx", "src/pages/app/Bookmarks.tsx"] },
  { id: "vocab", key: "pk_vocab", type: "pt_vocab", src: ["src/pages/app/Vocabulary.tsx", "src/pages/app/Flashcards.tsx"] },
  { id: "plan", key: "pk_plan", type: "pt_notes", src: ["src/pages/app/Planner.tsx", "src/pages/app/Analytics.tsx"] },
];
export type DlState = { st: "queued" | "downloading" | "done" | "paused" | "failed"; got: number; n?: number; total: number; files: string[]; at?: number; err?: string };
type Entry = { file: string; imports?: string[]; css?: string[]; assets?: string[] };
const CACHE = "sat1600-packs";

let manifest: Record<string, Entry> | null = null;
export async function loadManifest() {
  if (manifest) return manifest;
  const r = await fetch("./sat-manifest.json", { cache: "no-cache" });
  if (!r.ok) throw new Error("manifest");
  manifest = (await r.json()) as Record<string, Entry>;
  return manifest;
}
/** Every built file a pack needs, including shared chunks, styles and fonts. */
export function packFiles(m: Record<string, Entry>, id: PackId) {
  const out = new Set<string>(), seen = new Set<string>();
  const walk = (k: string) => {
    if (seen.has(k) || !m[k]) return; seen.add(k);
    const e = m[k]; out.add(e.file); e.css?.forEach((c) => out.add(c)); e.assets?.filter((a) => a.endsWith(".woff2")).forEach((a) => out.add(a));
    e.imports?.forEach(walk);
  };
  PACKS.find((p) => p.id === id)!.src.forEach(walk);
  return [...out].sort();
}

export const dlAll = () => kv.get<Record<string, DlState>>("dl", {});
const setDl = (id: PackId, s: DlState | null) => { const a = dlAll(); if (s) a[id] = s; else delete a[id]; kv.set("dl", a); };
const ctrl: Partial<Record<PackId, AbortController>> = {};
export const cacheOk = () => typeof caches !== "undefined";

export async function download(id: PackId) {
  if (ctrl[id]) return;
  const ac = new AbortController(); ctrl[id] = ac;
  const prev = dlAll()[id];
  setDl(id, { st: "queued", got: 0, total: 0, files: prev?.files || [] });
  try {
    if (!cacheOk()) throw new Error("unsupported");
    if (!navigator.onLine) throw new Error("offline");
    const files = packFiles(await loadManifest(), id);
    const est = await navigator.storage?.estimate?.().catch(() => null);
    const cache = await caches.open(CACHE);
    let got = 0;
    setDl(id, { st: "downloading", got, total: files.length, files });
    for (const [k, f] of files.entries()) {
      const res = await fetch("./" + f, { signal: ac.signal });
      if (!res.ok) throw new Error("http");
      const blob = await res.blob();
      if (est && est.quota && (est.usage || 0) + blob.size > est.quota) throw new Error("full");
      await cache.put(new URL("./" + f, location.href).href, new Response(blob, { headers: { "Content-Type": res.headers.get("Content-Type") || "" } }));
      got += blob.size;
      const cur = dlAll()[id];
      if (cur?.st !== "downloading") throw new DOMException("stopped", "AbortError");
      setDl(id, { ...cur, st: "downloading", got, n: k + 1, total: files.length, files, at: undefined });
      kv.set("dlsize", { ...kv.get<Record<string, number>>("dlsize", {}), [id]: got });
    }
    setDl(id, { st: "done", got, n: files.length, total: files.length, files, at: Date.now() });
  } catch (e) {
    const err = (e as Error).name === "AbortError" ? null : (e as Error).message;
    const cur = dlAll()[id];
    if (cur) setDl(id, { ...cur, st: err ? "failed" : "paused", err: err || undefined });
  } finally {
    delete ctrl[id];
  }
}
export const pause = (id: PackId) => ctrl[id]?.abort();
export async function remove(id: PackId) {
  ctrl[id]?.abort();
  const s = dlAll()[id];
  if (s && cacheOk()) { const c = await caches.open(CACHE); await Promise.all(s.files.map((f) => c.delete(new URL("./" + f, location.href).href))); }
  setDl(id, null);
  const sz = kv.get<Record<string, number>>("dlsize", {}); delete sz[id]; kv.set("dlsize", sz);
}
/** A finished pack whose files changed in a newer build needs an update. */
export async function needsUpdate(id: PackId) {
  const s = dlAll()[id];
  if (!s || s.st !== "done") return false;
  try { return packFiles(await loadManifest(), id).join() !== s.files.join(); } catch { return false; }
}
export const lastSync = () => kv.get<number | null>("lastsync", null);
export const markSync = () => kv.set("lastsync", Date.now());

/** Short version label for a pack, derived from its build file names. */
export const packVersion = (files: string[]) => {
  let h = 0; for (const c of files.join("|")) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h.toString(16).slice(0, 6);
};
