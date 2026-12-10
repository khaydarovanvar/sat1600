/* Helpers for AI-14 (personalised plan), AI-15 (multi-test progress) and AI-16 (AI learning history).
   Everything is computed from the learner's own saved data. */
import { BANK } from "./content/questions";
import { LESSONS } from "./content/curriculum";
import { DAY, daysTo, dkey, mockEstimates, MOCK, SKILL, weekStart, type Engine } from "./engine";
import type { MockType, Subject } from "./types";

/* ---------- AI-14 Personalised study plan ---------- */
export type AiTaskKind = "practice" | "lesson" | "mistakes" | "mini" | "vocab";
export type AiWhy = "weak" | "new" | "repeat" | "review" | "keep" | "stamina" | "vocab";
export interface AiTask {
  id: string; date: string; sub: Subject | "both"; skill?: string; kind: AiTaskKind; n?: number; min: number;
  pri: "high" | "med" | "low"; why: AiWhy; acc?: number | null; cnt?: number; st: "todo" | "done" | "skip"; lesson?: string;
}
export interface AiPlan { week: string; seed: number; tasks: AiTask[]; created: number; accepted?: number; edited?: number }

/** Minutes per practice question used for effort estimates (close to the SAT average of about 1.4 min). */
const MIN_PER_Q = 1.5;

/** Builds a week of tasks from the learner's evidence. Daily load never exceeds the learner's own daily goal. */
export function genAiPlan(E: Engine, seed = Date.now(), keep: AiTask[] = []): AiPlan {
  const st = E.setup(), days = st.studyDays?.length ? st.studyDays : [1, 2, 3, 4, 5], daily = st.minutes || 45;
  const m = E.skillMastery(), mis = E.mistakes();
  const misBy: Record<string, number> = {}, rep: Record<string, number> = {};
  for (const x of mis) { const s = BANK[x.qid]?.skill; if (!s) continue; misBy[s] = (misBy[s] || 0) + 1; if (x.times > 1) rep[s] = (rep[s] || 0) + 1; }
  let r = seed % 2147483647 || 1; const rnd = () => (r = (r * 48271) % 2147483647) / 2147483647;
  const ranked = (sub: Subject) => Object.values(SKILL).filter((s) => s.sub === sub && Object.values(BANK).some((q) => q.skill === s.id))
    .map((s) => { const k = m[s.id]; const acc = k.n ? k.acc : null; const score = (acc ?? 0.55) - (misBy[s.id] || 0) * 0.03 + rnd() * 0.04; return { s, acc, n: k.n, score }; })
    .sort((a, b) => a.score - b.score);
  const R: Record<Subject, ReturnType<typeof ranked>> = { math: ranked("math"), rw: ranked("rw") };
  // Balance subjects by evidence: the weaker subject gets more days.
  const avg = (sub: Subject) => { const l = R[sub].filter((x) => x.acc != null); return l.length ? l.reduce((a, x) => a + (x.acc as number), 0) / l.length : 0.6; };
  const gap = avg("rw") - avg("math"); // positive -> math is weaker
  const wk = weekStart(Date.now()), left = daysTo(st.examDate);
  const studyDates: Date[] = [];
  for (let k = 0; k < 7; k++) { const d = new Date(wk); d.setDate(wk.getDate() + k); if (days.includes(d.getDay())) studyDates.push(d); }
  const nMath = Math.round(studyDates.length * Math.min(0.7, Math.max(0.3, 0.5 + gap)));
  const N = studyDates.length;
  const order: Subject[] = studyDates.map((_, i) => (Math.floor(((i + 1) * nMath) / N) > Math.floor((i * nMath) / N) ? "math" : "rw"));
  const pri = (acc: number | null | undefined) => (acc == null ? "med" : acc < 0.6 ? "high" : acc < 0.8 ? "med" : "low") as AiTask["pri"];
  const idx: Record<Subject, number> = { math: 0, rw: 0 };
  const tasks: AiTask[] = []; let seq = 0;
  const id = () => "t" + seed.toString(36) + (seq++);
  const stamina = left != null && left >= 0 && left <= 35;
  studyDates.forEach((d, i) => {
    const date = dkey(d); let budget = daily;
    if (stamina && i === studyDates.length - 1 && daily >= 30) {
      tasks.push({ id: id(), date, sub: "both", kind: "mini", min: Math.min(daily, 60), pri: "med", why: "stamina", st: "todo" });
      return;
    }
    const sub = order[i], list = R[sub]; if (!list.length) return;
    const x = list[idx[sub]++ % Math.min(3, list.length)];
    const main = Math.max(15, Math.min(budget, daily >= 40 ? daily - 15 : daily));
    tasks.push({ id: id(), date, sub, skill: x.s.id, kind: "practice", n: Math.max(5, Math.min(20, Math.round(main / MIN_PER_Q))), min: main,
      pri: pri(x.acc), why: x.acc == null ? "new" : x.acc < 0.8 ? "weak" : rep[x.s.id] ? "repeat" : "keep", acc: x.acc, cnt: x.n, st: "todo" });
    budget -= main;
    if (budget >= 10) {
      const les = LESSONS.find((l) => l.skill === x.s.id && !l.soon && !E.lessonState(l.id).done);
      if (les && (x.acc == null || x.acc < 0.7)) tasks.push({ id: id(), date, sub, skill: x.s.id, kind: "lesson", lesson: les.id, min: Math.min(budget, 15), pri: pri(x.acc), why: x.acc == null ? "new" : "weak", acc: x.acc, cnt: x.n, st: "todo" });
      else if (misBy[x.s.id]) tasks.push({ id: id(), date, sub, skill: x.s.id, kind: "mistakes", n: misBy[x.s.id], min: Math.min(budget, 15), pri: rep[x.s.id] ? "high" : "med", why: rep[x.s.id] ? "repeat" : "review", cnt: misBy[x.s.id], st: "todo" });
      else if (sub === "rw") tasks.push({ id: id(), date, sub: "rw", kind: "vocab", min: Math.min(budget, 10), pri: "low", why: "vocab", st: "todo" });
    }
  });
  // Keep finished tasks from the previous version so progress isn't lost.
  const done = keep.filter((t) => t.st === "done");
  const out = [...done, ...tasks.filter((t) => !done.some((x) => x.date === t.date && x.kind === t.kind && x.skill === t.skill))];
  return { week: dkey(wk), seed, tasks: out.sort((x, y) => (x.date < y.date ? -1 : x.date > y.date ? 1 : 0)), created: Date.now() };
}
export function aiPlan(E: Engine): AiPlan {
  const p = E.get<AiPlan | null>("aiplan", null);
  if (p && p.week === dkey(weekStart(Date.now()))) return p;
  return genAiPlan(E, 20261); // saved on the first change
}
export const saveAiPlan = (E: Engine, p: AiPlan) => E.set("aiplan", p);

/* ---------- AI-15 Multi-test progress ---------- */
/** Scoring method version. Only attempts with the same form and version are compared. */
export const SCORE_VER = { mock: "est-1.0 · Module 1", diag: "diag-1.0" } as const;
export interface TestAttempt {
  id: string; kind: "mock" | "diag"; t: MockType | "diag"; at: number; dur: number; n: number; answered: number;
  total: number | null; math: number | null; rw: number | null; ver: string; group: string; subs: Subject[];
}
export function testHistory(E: Engine): TestAttempt[] {
  const out: TestAttempt[] = [];
  for (const m of E.get<import("./types").MockRecord[]>("mocks", [])) {
    const e = mockEstimates(m);
    out.push({ id: m.id, kind: "mock", t: m.t, at: m.at, dur: m.dur, n: m.items.length, answered: m.items.filter((x) => m.ans[x] != null).length,
      total: e.total ?? null, math: e.math?.est ?? null, rw: e.rw?.est ?? null, ver: SCORE_VER.mock, group: m.t + "|" + SCORE_VER.mock, subs: MOCK[m.t].sections });
  }
  const d = E.diagResult();
  if (d) out.push({ id: "diag", kind: "diag", t: "diag", at: d.at, dur: 0, n: d.atts.length, answered: d.atts.length, total: d.est.total ?? null, math: d.est.math?.est ?? null, rw: d.est.rw?.est ?? null,
    ver: SCORE_VER.diag, group: "diag|" + SCORE_VER.diag, subs: d.scope === "both" ? ["rw", "math"] : [d.scope] });
  return out.sort((a, b) => b.at - a.at);
}

/* ---------- AI-16 AI learning history ---------- */
export type AiHistKind = "explain" | "hint" | "chat" | "similar" | "issue" | "session";
export interface AiHist { id: string; kind: AiHistKind; at: number; qid?: string; sub?: Subject | "both"; text?: string; n?: number; ver?: number }
export const RETENTION = [30, 90, 365, 0] as const;
/** Saves one AI interaction. Repeats on the same question within 10 minutes are merged into one entry. */
export function logAi(E: Engine, h: Omit<AiHist, "id" | "at" | "ver"> & { at?: number }) {
  if (E.get("aihist_off", false)) return;
  const l = E.get<AiHist[]>("aihist", []), at = h.at || Date.now();
  const same = l.find((x) => x.kind === h.kind && x.qid && x.qid === h.qid && at - x.at < 6e5);
  if (same) { same.at = at; same.n = (same.n || 1) + 1; if (h.text) same.text = h.text; }
  else l.unshift({ ...h, id: "h" + at.toString(36) + Math.floor(Math.random() * 1e4).toString(36), at, sub: h.sub || (h.qid ? BANK[h.qid]?.sub : undefined), ver: 1 });
  const keepDays = E.get<number>("airet", 365), cut = keepDays ? at - keepDays * DAY : 0;
  E.set("aihist", l.filter((x) => x.at >= cut).slice(0, 500));
}
/** Items inside the retention window. Older items are dropped from storage the next time history is saved. */
export function aiHistory(E: Engine) {
  const keepDays = E.get<number>("airet", 365), l = E.get<AiHist[]>("aihist", []);
  if (!keepDays) return l;
  const cut = Date.now() - keepDays * DAY;
  return l.filter((x) => x.at >= cut);
}
