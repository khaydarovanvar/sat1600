/* Timed exam session helpers shared by AI-01 to AI-04. */
import { useEffect, useState } from "react";
import { BANK, examLeft, MOCK, MODULE, newExam, type Engine, type ExamEv, type ExamSession, type MockRecord, type MockType } from "@sat1600/shared";
import { kv } from "./store";
import { loadDesmos } from "./desmos";

export const BREAK_MS = 10 * 60000;
export const loadExam = () => kv.get<ExamSession | null>("examsess", null);
/** Objective exam events for the integrity console (AI-A08): start, navigation, answer saves, pauses, connection changes and submits. No content of answers is stored. */
export function logExamEv(e: Omit<ExamEv, "at">) { kv.set("examev", [...kv.get<ExamEv[]>("examev", []), { ...e, at: Date.now() }].slice(-3000)); }
export const saveExam = (s: ExamSession) => {
  const p = loadExam();
  if (p && p.id === s.id && s.phase === "q" && p.phase === "q" && p.sec === s.sec) {
    if (p.i !== s.i) logExamEv({ sid: s.id, k: "nav", sec: s.sec, q: s.i });
    if (JSON.stringify(p.ans) !== JSON.stringify(s.ans)) logExamEv({ sid: s.id, k: "save", sec: s.sec, q: s.i });
  }
  kv.set("examsess", s);
};
export const startExam = (t: MockType) => { const s = newExam(t); saveExam(s); logExamEv({ sid: s.id, k: "start", sec: 0, t }); return s; };
export const TEST_KEY: Record<MockType, string> = { full: "full_sat", math: "math_only", rw: "rw_only" };

/** Pauses the clock (used when leaving the exam). */
export function pauseExam() {
  const s = loadExam();
  if (s && s.endsAt) { saveExam({ ...s, left: examLeft(s), endsAt: null }); if (s.phase === "q") logExamEv({ sid: s.id, k: "pause", sec: s.sec, q: s.i }); }
}
/** Restarts the clock after a pause. */
export function resumeExam(s: ExamSession): ExamSession {
  if (s.endsAt) return s;
  const n = { ...s, endsAt: Date.now() + s.left };
  saveExam(n); if (s.phase === "q") logExamEv({ sid: s.id, k: "resume", sec: s.sec, q: s.i }); return n;
}

/** Submits the current module. Returns the saved result id when the whole test is finished. Safe to call twice. */
export function submitModule(E: Engine, s: ExamSession): { next: "break" | "done"; rid?: string } {
  const cur = loadExam();
  if (!cur || cur.id !== s.id || cur.sec !== s.sec || cur.phase !== "q") return { next: cur?.phase === "break" ? "break" : "done", rid: cur ? undefined : s.id };
  const secs = MOCK[s.t].sections, sub = secs[s.sec];
  const used = s.used + Math.max(0, MODULE[sub].min * 60000 - examLeft(s));
  if (s.sec < secs.length - 1) {
    saveExam({ ...s, used, phase: "break", endsAt: Date.now() + BREAK_MS, left: BREAK_MS });
    logExamEv({ sid: s.id, k: "module", sec: s.sec });
    return { next: "break" };
  }
  const ans: Record<string, number> = {};
  s.items.forEach((id) => { if (s.ans[id] != null) ans[id] = s.ans[id]; });
  const rec: MockRecord = { id: s.id, t: s.t, at: Date.now(), items: s.items, ans, times: s.times, dur: used, chg: s.chg, skip: s.skip, mk: s.mk };
  const all = kv.get<MockRecord[]>("mocks", []).filter((m) => m.id !== s.id);
  kv.set("mocks", [...all, rec]);
  E.logMinutes(used / 60000);
  kv.del("examsess");
  logExamEv({ sid: s.id, k: "submit", sec: s.sec });
  return { next: "done", rid: s.id };
}
/** Ends the break and starts the next section's clock. */
export function nextSection(s: ExamSession): ExamSession {
  const sub = MOCK[s.t].sections[s.sec + 1];
  const n: ExamSession = { ...s, sec: s.sec + 1, i: 0, phase: "q", endsAt: Date.now() + MODULE[sub].min * 60000, left: MODULE[sub].min * 60000 };
  saveExam(n); logExamEv({ sid: s.id, k: "break_end", sec: s.sec + 1 }); return n;
}
export const moduleItems = (s: ExamSession) => s.items.filter((id) => BANK[id].sub === MOCK[s.t].sections[s.sec]);

/** Re-renders every `ms` while the session clock runs. */
export function useTick(ms = 250) {
  const [, set] = useState(0);
  useEffect(() => { const id = setInterval(() => set((x) => x + 1), ms); return () => clearInterval(id); }, [ms]);
}

/* ---------- Device and system check (AI-01, AI-02) ---------- */
export type Check = { key: string; st: "ok" | "warn" | "fail"; v: string };
export function useChecks(math: boolean): Check[] {
  const [, set] = useState(0);
  const [dsm, setDsm] = useState<"load" | "ok" | "err">(window.Desmos ? "ok" : "load");
  useEffect(() => {
    if (!math || window.Desmos) return;
    let alive = true;
    loadDesmos().then(() => alive && setDsm("ok"), () => alive && setDsm("err"));
    return () => { alive = false; };
  }, [math]);
  useEffect(() => {
    const f = () => set((x) => x + 1);
    window.addEventListener("resize", f); window.addEventListener("online", f); window.addEventListener("offline", f);
    return () => { window.removeEventListener("resize", f); window.removeEventListener("online", f); window.removeEventListener("offline", f); };
  }, []);
  const w = window.innerWidth;
  let store = false;
  try { localStorage.setItem("sat1600__t", "1"); store = localStorage.getItem("sat1600__t") === "1"; localStorage.removeItem("sat1600__t"); } catch { store = false; }
  const modern = typeof Intl !== "undefined" && typeof fetch !== "undefined" && !!window.CSS?.supports?.("display", "grid");
  const out: Check[] = [
    { key: "screen", st: w >= 1024 ? "ok" : w >= 700 ? "warn" : "warn", v: w >= 1024 ? "ck_ready" : "ck_small" },
    { key: "net", st: navigator.onLine ? "ok" : "fail", v: navigator.onLine ? "ck_stable" : "ck_offline" },
    { key: "browser", st: modern ? "ok" : "fail", v: modern ? "ck_supported" : "ck_old" },
    { key: "save", st: store ? "ok" : "fail", v: store ? "ck_ready" : "ck_nosave" },
  ];
  if (math) out.push(dsm === "ok" ? { key: "calc", st: "ok", v: "ck_ready" } : dsm === "load" ? { key: "calc", st: "warn", v: "ck_checking" } : { key: "calc", st: "warn", v: "ck_dsm_fallback" });
  return out;
}
