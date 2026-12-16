/* SAT1600 Learning Center: lesson block types, the student's Learning Center progress (saved under "lc"),
 * mastery from scored evidence only, spaced revision and the Smart Path.
 * Mastery never rises from opening a lesson, a video or a Desmos graph — only from answered questions. */
import type { Engine } from "./engine";
import type { L3 } from "./types";
import { LC_SKILL, LC_SKILLS, LC_SLOT, lcWeight } from "./content/lc";

export * from "./content/lc";

/* ───────── Lesson content ───────── */
/** Desmos expression: LaTeX as Desmos accepts it; colour g(reen) b(lue) p(urple) o(range). */
export type LcExpr = { latex: string; c?: "g" | "b" | "p" | "o"; hidden?: boolean };
export type LcBounds = [left: number, right: number, bottom: number, top: number];
export type LcBlock =
  /** Explanation. body may include \( \) math; blank lines separate paragraphs; **bold** is supported. */
  | { t: "text"; h?: L3; body: L3 }
  /** A displayed formula or equation (TeX, no delimiters). */
  | { t: "math"; tex: string; note?: L3 }
  /** Key rules to remember. */
  | { t: "rules"; h?: L3; items: L3[] }
  /** Live Desmos graph with an optional key insight. approx: Desmos shows a decimal, confirm the exact value. */
  | { t: "desmos"; exprs: LcExpr[]; bounds: LcBounds; insight?: L3; approx?: boolean }
  /** Worked solution: each step pairs the algebra with what is added to the graph (graph optional). */
  | { t: "worked"; prob: L3; steps: { tex: string; say: L3; graph?: LcExpr[] }[]; bounds?: LcBounds; verify?: L3 }
  /** Slider explorer for y = mx + b. */
  | { t: "slider"; kind: "line" }
  /** SAT tip (strategy, shortcut, calculator advice). */
  | { t: "tip"; body: L3 }
  /** Common mistakes: what students do, and what to do instead. */
  | { t: "traps"; items: { wrong: L3; right: L3 }[] }
  /** Quick check inside the lesson. choices are math/plain text, or L3 when they contain words; answer is the index, or the exact value for a typed answer. */
  | { t: "try"; id: string; q: L3 | string; choices?: (string | L3)[]; answer: number | string; why: L3; hint?: L3;
      /** Reading & Writing: an SAT-style text shown above the question (English, like the test). */
      passage?: string; table?: LcTable }
  /** Reading & Writing: an SAT-style text (always English, like the real test). __words__ are underlined. */
  | { t: "passage"; text: string; src?: string; label?: L3 }
  /** A data table (English, like the test) for quantitative evidence. */
  | ({ t: "table" } & LcTable)
  /** Reading walkthrough: an SAT-style question (English) solved step by step, then why each wrong choice fails
   *  (wrong[i] explains choice i; null for the correct one). The student may try first. */
  | { t: "walk"; passage: string; src?: string; table?: LcTable; q: string; choices: string[]; answer: number; steps: L3[]; wrong: (L3 | null)[] };
export interface LcTable { title: string; cols: string[]; rows: (string | number)[][]; note?: L3 }
export interface LcSection { h: L3; blocks: LcBlock[] }
export interface LcLesson { id: string; skill: string; goals: L3[]; sections: LcSection[]; summary: L3[] }

/* ───────── Progress ───────── */
export type LcSrc = "check" | "guided" | "rev" | "try";
export type LcDiff = "easy" | "medium" | "hard";
export interface LcEv { at: number; ok: boolean; src: LcSrc; d?: LcDiff | null; hint?: boolean; q?: string }
export interface LcCheck { at: number; n: number; c: number; ms: number; pass: boolean; items: { q: string; ok: boolean; d?: LcDiff | null }[] }
export interface LcLesRec { sec: number; seen: number[]; at: number; done?: number; tries?: Record<string, boolean> }
export type LcHistKind = "lesson" | "check" | "guided" | "rev";
export interface LcState {
  les: Record<string, LcLesRec>;
  ev: Record<string, LcEv[]>;
  checks: Record<string, LcCheck[]>;
  rev: Record<string, { due: number; step: number }>;
  saved: string[];
  notes: Record<string, { text: string; at: number }>;
  hist: { at: number; k: LcHistKind; ref: string; n?: number; c?: number }[];
  view?: "alg" | "graph" | "split";
  last?: string;
}
const KEY = "lc";
export const DAY_MS = 864e5;
export const LC_PASS = 0.8, LC_CHECK_N = 10, LC_REV_N = 6, LC_GUIDED_N = 8;
const REV_GAPS = [3, 7, 21, 45];

export function lcState(E: Engine): LcState {
  const s = E.get<LcState>(KEY, {} as LcState);
  s.les ||= {}; s.ev ||= {}; s.checks ||= {}; s.rev ||= {}; s.saved ||= []; s.notes ||= {}; s.hist ||= [];
  return s;
}
const save = (E: Engine, s: LcState) => E.set(KEY, s);
const pushHist = (s: LcState, h: LcState["hist"][number]) => { s.hist.push(h); if (s.hist.length > 300) s.hist = s.hist.slice(-300); };

export const lcLesson = (E: Engine, id: string): LcLesRec => lcState(E).les[id] || { sec: 0, seen: [], at: 0 };
export function lcOpenSection(E: Engine, id: string, sec: number) {
  const s = lcState(E), r = s.les[id] || { sec: 0, seen: [], at: 0 };
  r.sec = sec; if (!r.seen.includes(sec)) r.seen.push(sec); r.at = Date.now();
  s.les[id] = r; s.last = id; save(E, s);
}
export function lcTry(E: Engine, lessonId: string, tryId: string, ok: boolean) {
  const s = lcState(E), r = s.les[lessonId] || { sec: 0, seen: [], at: Date.now() };
  const first = !(r.tries && tryId in r.tries);
  r.tries = { ...r.tries, [tryId]: ok }; s.les[lessonId] = r;
  /* Only the first attempt at an in-lesson check counts, and lightly. */
  if (first) addEv(s, LC_SLOT[lessonId].skill, { at: Date.now(), ok, src: "try" });
  save(E, s);
}
export function lcFinishLesson(E: Engine, id: string) {
  const s = lcState(E), r = s.les[id] || { sec: 0, seen: [], at: 0 };
  if (!r.done) { r.done = Date.now(); pushHist(s, { at: r.done, k: "lesson", ref: id }); }
  r.at = Date.now(); s.les[id] = r; save(E, s);
}
export function lcToggleSaved(E: Engine, id: string) {
  const s = lcState(E); s.saved = s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [id, ...s.saved]; save(E, s);
}
export function lcSetNote(E: Engine, key: string, text: string) {
  const s = lcState(E);
  if (text.trim()) s.notes[key] = { text: text.slice(0, 4000), at: Date.now() }; else delete s.notes[key];
  save(E, s);
}
export function lcSetView(E: Engine, v: NonNullable<LcState["view"]>) { const s = lcState(E); s.view = v; save(E, s); }

function addEv(s: LcState, skill: string, e: LcEv) {
  const a = (s.ev[skill] ||= []); a.push(e); if (a.length > 80) s.ev[skill] = a.slice(-80);
}
/** Guided practice or revision answer (server-graded bank question). */
export function lcAnswer(E: Engine, skill: string, e: Omit<LcEv, "at">) { const s = lcState(E); addEv(s, skill, { ...e, at: Date.now() }); save(E, s); }
export function lcSession(E: Engine, skill: string, k: "guided" | "rev", n: number, c: number) {
  const s = lcState(E); pushHist(s, { at: Date.now(), k, ref: skill, n, c });
  if (k === "rev") { const r = s.rev[skill] || { due: 0, step: 0 }; const ok = n > 0 && c / n >= 0.66; const step = ok ? Math.min(r.step + 1, REV_GAPS.length - 1) : 0; s.rev[skill] = { step, due: Date.now() + REV_GAPS[step] * DAY_MS }; }
  save(E, s);
}
export function lcSaveCheck(E: Engine, skill: string, c: Omit<LcCheck, "pass">): LcCheck {
  const s = lcState(E), rec: LcCheck = { ...c, pass: c.n > 0 && c.c / c.n >= LC_PASS };
  (s.checks[skill] ||= []).push(rec); if (s.checks[skill].length > 20) s.checks[skill] = s.checks[skill].slice(-20);
  for (const it of c.items) addEv(s, skill, { at: c.at, ok: it.ok, src: "check", d: it.d, q: it.q });
  pushHist(s, { at: c.at, k: "check", ref: skill, n: c.n, c: c.c });
  if (rec.pass && !s.rev[skill]) s.rev[skill] = { due: c.at + REV_GAPS[0] * DAY_MS, step: 0 };
  save(E, s);
  return rec;
}

/* ───────── Mastery ───────── */
const SRC_W: Record<LcSrc, number> = { check: 1, rev: 0.8, guided: 0.6, try: 0.2 };
const DIFF_W: Record<LcDiff, number> = { easy: 0.8, medium: 1, hard: 1.3 };
const HALF_LIFE = 45 * DAY_MS;
export type LcLevel = "none" | "focus" | "developing" | "proficient" | "mastered";
export interface LcMastery { m: number; level: LcLevel; n: number; lastCheck?: LcCheck }
/** 0–100 from weighted, recency-decayed evidence, shrunk toward 0 when there is little of it.
 *  A passed knowledge check (the latest one) keeps mastery at least at the pass mark. */
export function lcMastery(s: LcState, skill: string, now = Date.now()): LcMastery {
  const ev = s.ev[skill] || [];
  let W = 0, S = 0;
  for (const e of ev) {
    const w = SRC_W[e.src] * (e.d ? DIFF_W[e.d] : 1) * (e.hint ? 0.5 : 1) * Math.pow(0.5, Math.max(0, now - e.at) / HALF_LIFE);
    W += w; if (e.ok) S += w;
  }
  const checks = s.checks[skill] || [], lastCheck = checks[checks.length - 1];
  let m = W ? Math.round((100 * S) / (W + 2)) : 0;
  if (lastCheck?.pass) m = Math.max(m, Math.round(LC_PASS * 100));
  const level: LcLevel = !ev.length ? "none" : m >= 80 ? "mastered" : m >= 60 ? "proficient" : m >= 40 ? "developing" : "focus";
  return { m, level, n: ev.length, lastCheck };
}
export const lcDomainMastery = (s: LcState, skills: string[]) => (skills.length ? Math.round(skills.reduce((a, k) => a + lcMastery(s, k).m, 0) / skills.length) : 0);
export const lcSkillLessonsDone = (s: LcState, skill: string) => LC_SKILL[skill].lessons.filter((l) => s.les[l.id]?.done).length;
/** The next lesson to open in a skill: the first unfinished ready one (or the first lesson). */
export function lcNextLesson(s: LcState, skill: string) {
  const ls = LC_SKILL[skill].lessons.filter((l) => l.ready);
  return ls.find((l) => !s.les[l.id]?.done) || null;
}
export const lcDueRevisions = (s: LcState, now = Date.now()) => Object.entries(s.rev).filter(([, r]) => r.due <= now).map(([k]) => k);

/* ───────── Smart Path ───────── */
export type LcStepKind = "continue" | "revise" | "lesson" | "check" | "practice";
export interface LcStep { kind: LcStepKind; skill: string; lesson?: string; mins: number; why: string; vars?: Record<string, string | number>; score: number }
/** Ordered next steps with a reason key for each (translated in the app). prior: optional 0–1 accuracy per skill from the diagnostic and practice. */
export function lcSmartPath(s: LcState, prior: Record<string, number | undefined> = {}, now = Date.now()): LcStep[] {
  const out: LcStep[] = [];
  const last = s.last && LC_SLOT[s.last] && !s.les[s.last]?.done ? s.last : null;
  if (last) out.push({ kind: "continue", skill: LC_SLOT[last].skill, lesson: last, mins: Math.ceil(LC_SLOT[last].mins / 2), why: "lcw_continue", score: 1000 });
  for (const k of lcDueRevisions(s, now)) out.push({ kind: "revise", skill: k, mins: 8, why: "lcw_revise", vars: { d: Math.max(1, Math.round((now - (s.checks[k]?.slice(-1)[0]?.at || now)) / DAY_MS)) }, score: 800 });
  for (const sk of LC_SKILLS) {
    if (last && LC_SLOT[last].skill === sk.id) continue;
    const ms = lcMastery(s, sk.id, now), w = lcWeight(sk.id);
    if (ms.level === "mastered") continue;
    const base = ms.n ? ms.m / 100 : (prior[sk.id] ?? 0.5);
    const preReady = sk.pre.every((p) => lcMastery(s, p, now).m >= 50 || (prior[p] ?? 0) >= 0.7 || lcSkillLessonsDone(s, p) > 0);
    const need = (1 - base) * w * (preReady ? 1 : 0.45);
    const nl = lcNextLesson(s, sk.id), done = lcSkillLessonsDone(s, sk.id), total = sk.lessons.filter((l) => l.ready).length;
    if (nl && done < total) out.push({ kind: "lesson", skill: sk.id, lesson: nl.id, mins: nl.mins, why: ms.n && ms.m < 40 ? "lcw_weak" : prior[sk.id] != null && prior[sk.id]! < 0.5 ? "lcw_diag" : preReady ? "lcw_next" : "lcw_build", vars: { m: ms.m }, score: need * 16 + (done ? 4 : 0) + (preReady ? 20 : 0) });
    else if (total && done >= total && !ms.lastCheck?.pass) out.push({ kind: "check", skill: sk.id, mins: 15, why: "lcw_check", score: need * 10 + 5 });
    else out.push({ kind: "practice", skill: sk.id, mins: 12, why: ms.n ? "lcw_practice" : "lcw_start", vars: { m: ms.m }, score: need * 8 });
  }
  /* A written lesson that is ready to take beats plain practice; keep both sections in view (no more than 2 of 3 top steps from one). */
  out.sort((a, b) => b.score - a.score);
  const head = out.filter((x) => x.kind === "continue" || x.kind === "revise");
  const rest = out.filter((x) => x.kind !== "continue" && x.kind !== "revise"), pick: LcStep[] = [], per: Record<string, number> = {};
  for (const x of rest) { const sec = LC_SKILL[x.skill].sec; if ((per[sec] || 0) < 2 || pick.length >= 3) { pick.push(x); per[sec] = (per[sec] || 0) + 1; } }
  for (const x of rest) if (!pick.includes(x)) pick.push(x);
  return [...head, ...pick];
}

/** For the XP report: finished Learning Center lessons count like other lessons (server caps per day). */
export function lcXpItems(E: Engine) {
  const s = lcState(E), out: { kind: "lesson"; id: string; sub: "math" | "rw"; at: number }[] = [];
  for (const id in s.les) { const r = s.les[id]; if (r.done && LC_SLOT[id]) out.push({ kind: "lesson", id: "lc-" + id, sub: LC_SKILL[LC_SLOT[id].skill].sec, at: r.done }); }
  return out;
}
