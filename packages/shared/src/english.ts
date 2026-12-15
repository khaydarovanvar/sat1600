/* English Academy: CEFR levels, lesson and exercise types, the explanation language, answer checking,
   the placement estimate and the student's English progress.
   The language being learned is always English. The explanation language (English, Russian or Uzbek Latin)
   only controls how things are explained: instructions, rules, hints, feedback and translations. */
import type { Engine } from "./engine";
import type { L3, Lang } from "./types";

export type Cefr = "prea1" | "a1" | "a2" | "b1" | "b2" | "c1" | "c2";
export const CEFR: Cefr[] = ["prea1", "a1", "a2", "b1", "b2", "c1", "c2"];
export const CEFR_CODE: Record<Cefr, string> = { prea1: "Pre-A1", a1: "A1", a2: "A2", b1: "B1", b2: "B2", c1: "C1", c2: "C2" };
/** The explanation language. Same codes as the interface languages, but chosen separately. */
export type XL = Lang;
export const XLS: XL[] = ["en", "ru", "uz"];
/** Translations of English target content. English itself needs none. */
export type Tr = { ru: string; uz: string };
export type ESkill = "listening" | "reading" | "writing" | "speaking" | "grammar" | "vocabulary" | "pronunciation";
/** What kind of lesson a path slot is; shown as a badge and used for per-skill progress. */
export type LKind = "grammar" | "vocab" | "function" | "reading" | "listening" | "writing" | "speaking" | "pron" | "review";
export const KIND_SKILL: Record<LKind, ESkill> = {
  grammar: "grammar", vocab: "vocabulary", function: "speaking", reading: "reading", listening: "listening",
  writing: "writing", speaking: "speaking", pron: "pronunciation", review: "grammar",
};

/* ---------- content ---------- */
export interface EWord { w: string; ipa?: string; pos: string; def: L3; tr: Tr; ex: string; exTr?: Tr }
export interface EExample { en: string; tr: Tr; note?: L3; hl?: string }
interface ExBase { id: string; instr: L3; hint: L3; why: L3 }
/** Exercise types used by lessons, practice and assessments. English target content stays in English. */
export type EEx =
  | (ExBase & { kind: "mc"; prompt: string; options: string[]; answer: number; wrong?: Partial<Record<number, L3>>; say?: string })
  | (ExBase & { kind: "multi"; prompt: string; options: string[]; answer: number[] })
  | (ExBase & { kind: "fill"; prompt: string; answer: string[]; tr?: Tr })
  | (ExBase & { kind: "order"; words: string[]; extra?: string[]; tr?: Tr })
  | (ExBase & { kind: "match"; pairs: { en: string; m: L3 }[] })
  | (ExBase & { kind: "fix"; sentence: string; at: number; answer: string[] })
  | (ExBase & { kind: "dict"; say: string; answer: string[] })
  | (ExBase & { kind: "listen"; say: string; prompt: string; options: string[]; answer: number; wrong?: Partial<Record<number, L3>> });
export type EExKind = EEx["kind"];

export type Voice = "f" | "m" | "f2" | "m2";
export type EBlock =
  | { t: "explain"; head: L3; body: L3; rules?: L3[]; pattern?: string }
  | { t: "examples"; items: EExample[] }
  | { t: "vocab"; words: EWord[] }
  | { t: "dialog"; lines: { who: string; voice: Voice; text: string; tr: Tr }[] }
  | { t: "reading"; title?: string; text: string; tr?: Tr; note?: L3 }
  /** Listening text: audio first, transcript hidden until the student opens it (after the questions). */
  | { t: "listen"; title?: string; intro?: L3; lines: { who?: string; voice: Voice; text: string; tr?: Tr }[] }
  | { t: "mistakes"; items: { wrong: string; right: string; why: L3 }[] }
  /** Speaking task: shadow = listen and repeat each line; role = the student reads one part of a short dialogue aloud. */
  | { t: "speak"; mode: "shadow" | "role"; prompt: L3; lines: { who?: string; voice: Voice; text: string; tr?: Tr }[] }
  /** Writing task with a model answer, shown after the student writes at least min words (default 20). */
  | { t: "write"; prompt: L3; min?: number; model: string; modelTr?: Tr; tips?: L3[] }
  | { t: "ex"; ex: EEx };

export interface ELesson {
  id: string; level: Cefr; unit: string; title: string; mins: number; skills: ESkill[];
  /** What the student will be able to do, in the explanation language. */
  goal: L3; blocks: EBlock[];
  /** Review quiz at the end; the lesson completes at 80% or better (retries allowed). */
  quiz?: EEx[];
}
export interface ESlot { id: string; title: string; k?: LKind; mins?: number; ready?: boolean }
export interface EUnit { id: string; level: Cefr; n: number; title: string; desc: L3; lessons: ESlot[]; track?: string }
export interface ELevel { id: Cefr; name: string; desc: L3; can: L3[]; hours: number }

/* ---------- placement ---------- */
export type PSkill = "listening" | "reading" | "grammar" | "vocabulary";
export interface PItem {
  id: string; level: Exclude<Cefr, "prea1" | "c2">; skill: PSkill; instr: L3;
  /** Listening: the English text the device reads aloud. Reading: a short English passage. */
  say?: string; passage?: string; prompt: string; options: string[]; answer: number;
}

/* ---------- explanation support by level ---------- */
/** How much the explanation language is used: 0 = mostly explanation language with translations shown,
    1 = explanation language with translations on tap, 2 = English first with the explanation language on tap,
    3 = English explanations by default, clarification on request. The student can always override it. */
export type Support = 0 | 1 | 2 | 3;
export type Immersion = "auto" | "more" | "less";
const BASE: Record<Cefr, Support> = { prea1: 0, a1: 0, a2: 1, b1: 1, b2: 2, c1: 3, c2: 3 };
export function supportFor(level: Cefr, imm: Immersion = "auto"): Support {
  const b = BASE[level] + (imm === "more" ? -1 : imm === "less" ? 1 : 0);
  return Math.max(0, Math.min(3, b)) as Support;
}

/* ---------- checking answers ---------- */
export const normEn = (s: string) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"]/g, " ").replace(/\s+/g, " ").trim();
export type EAns = number | number[] | string | string[] | Record<string, string> | { at: number; fix: string };
export function checkEx(ex: EEx, a: EAns | undefined): boolean {
  if (a == null) return false;
  switch (ex.kind) {
    case "mc": case "listen": return a === ex.answer;
    case "multi": { const s = new Set(a as number[]); return s.size === ex.answer.length && ex.answer.every((i) => s.has(i)); }
    case "fill": case "dict": return ex.answer.some((x) => normEn(x) === normEn(String(a)));
    case "order": return normEn((a as string[]).join(" ")) === normEn(ex.words.join(" "));
    case "match": { const m = a as Record<string, string>; return ex.pairs.every((p) => m[p.en] === p.en); }
    case "fix": { const f = a as { at: number; fix: string }; return f.at === ex.at && ex.answer.some((x) => normEn(x) === normEn(f.fix)); }
  }
}
/** True once the student has given an answer that can be checked. */
export function answered(ex: EEx, a: EAns | undefined) {
  if (a == null) return false;
  if (ex.kind === "multi") return (a as number[]).length > 0;
  if (ex.kind === "order") return (a as string[]).length > 0;
  if (ex.kind === "match") return Object.keys(a as object).length === ex.pairs.length;
  if (ex.kind === "fix") return (a as { at: number }).at >= 0 && !!(a as { fix: string }).fix.trim();
  if (typeof a === "string") return !!a.trim();
  return true;
}

/* ---------- progress ---------- */
export type EGoal = "general" | "study" | "work" | "travel" | "ielts" | "school";
export interface EnSetup { done?: boolean; goals?: EGoal[]; level?: Cefr; target?: Cefr; mins?: number; days?: number; at?: number; how?: "zero" | "self" | "test" }
export interface EnPlacement { id: string; at: number; ms: number; level: Cefr; byLevel: Partial<Record<Cefr, [number, number]>>; bySkill: Partial<Record<PSkill, [number, number]>>; ans: Record<string, number> }
/** checked: right on the first check (used for the score). retry: exercises being tried again after a wrong answer.
    qz: best review-quiz score [right, total]. */
export interface EnLessonRec { step: number; ans: Record<string, EAns>; checked: Record<string, boolean>; retry?: string[]; seen?: number; at: number; done?: number; score?: [number, number]; qz?: [number, number] }
export interface EnState {
  setup: EnSetup; xl?: XL; imm?: Immersion; tr?: boolean;
  place?: EnPlacement[]; prun?: { at: number; idx: number; ans: Record<string, number> } | null;
  les: Record<string, EnLessonRec>; last?: string;
  /** Flashcards: spaced-repetition record per word (key = lowercase word). */
  sr?: Record<string, { b: number; due: number; n: number; at: number }>;
  lists?: { id: string; name: string; words: string[] }[];
  /** Grammar Lab drill results per topic. */
  gram?: Record<string, { right: number; total: number; runs: number; best: number; at: number }>;
}
const uid = (p: string) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const enState = (E: Engine): EnState => { const s = E.get<EnState>("english", { setup: {}, les: {} }); s.setup ||= {}; s.les ||= {}; return s; };
const save = (E: Engine, s: EnState) => E.set("english", s);
export function saveEnSetup(E: Engine, p: Partial<EnSetup>) { const s = enState(E); s.setup = { ...s.setup, ...p }; save(E, s); }
/** The account's explanation language; until chosen it follows the interface language. */
export const explainLang = (E: Engine, ui: Lang): XL => enState(E).xl || ui;
export function setExplainLang(E: Engine, xl: XL) { const s = enState(E); s.xl = xl; save(E, s); }
export function setImmersion(E: Engine, imm: Immersion) { const s = enState(E); s.imm = imm; save(E, s); }

export function lessonRec(E: Engine, id: string): EnLessonRec { return enState(E).les[id] || { step: 0, ans: {}, checked: {}, at: 0 }; }
export function saveLesson(E: Engine, id: string, p: Partial<EnLessonRec>) {
  const s = enState(E), r = s.les[id] || { step: 0, ans: {}, checked: {}, at: 0 };
  s.les[id] = { ...r, ...p, at: Date.now() }; s.last = id; save(E, s);
}
/** The review-quiz pass mark: 80% or better. */
export const QUIZ_PASS = 0.8;
export const quizPassed = (L: ELesson, qz?: [number, number]) => !L.quiz?.length || (!!qz && qz[1] > 0 && qz[0] / qz[1] >= QUIZ_PASS);
/** Lesson finished: score = exercises right on the first check. Minutes count towards the streak. */
export function finishLesson(E: Engine, L: ELesson, qz?: [number, number]) {
  const r = lessonRec(E, L.id), exs = L.blocks.filter((b) => b.t === "ex") as { t: "ex"; ex: EEx }[];
  const right = exs.filter((b) => r.checked[b.ex.id]).length;
  const first = !r.done;
  const best = qz && (!r.qz || qz[0] > r.qz[0]) ? qz : r.qz;
  saveLesson(E, L.id, { done: r.done || Date.now(), score: [right, exs.length], ...(best ? { qz: best } : {}) });
  if (first) E.logMinutes(L.mins);
  return { right, total: exs.length, first, qz: best };
}
/** A failed quiz run is still remembered (best score), without completing the lesson. */
export function saveQuizRun(E: Engine, id: string, qz: [number, number]) {
  const r = lessonRec(E, id);
  if (!r.qz || qz[0] > r.qz[0]) saveLesson(E, id, { qz });
}
export function resetLesson(E: Engine, id: string) { const s = enState(E); delete s.les[id]; save(E, s); }
export const XP_EN = { lesson: 120, place: 150, word: 5, gram: 40 } as const;
export function enXp(E: Engine) {
  const s = enState(E);
  return Object.values(s.les).filter((r) => r.done).length * XP_EN.lesson + (s.place?.length ? XP_EN.place : 0)
    + Object.values(s.sr || {}).filter((r) => r.b >= 3).length * XP_EN.word + Object.keys(s.gram || {}).length * XP_EN.gram;
}

/* ---------- placement estimate ---------- */
export const PLACE_LEVELS: PItem["level"][] = ["a1", "a2", "b1", "b2", "c1"];
/** A level counts as reached with at least 4 of its 6 items right. The test stops after a level with 2 or fewer. */
export const PASS = 4, STOP = 2;
export function placeLevel(items: PItem[], ans: Record<string, number>) {
  const byLevel: EnPlacement["byLevel"] = {}, bySkill: EnPlacement["bySkill"] = {};
  for (const it of items) {
    if (!(it.id in ans)) continue;
    const ok = ans[it.id] === it.answer ? 1 : 0;
    const L = (byLevel[it.level] ||= [0, 0]); L[0] += ok; L[1]++;
    const K = (bySkill[it.skill] ||= [0, 0]); K[0] += ok; K[1]++;
  }
  let level: Cefr = "prea1";
  for (const l of PLACE_LEVELS) { const r = byLevel[l]; if (r && r[1] && r[0] >= Math.min(PASS, r[1])) level = l; else break; }
  return { level, byLevel, bySkill };
}
/** Should the test stop after this level block? */
export const stopAfter = (items: PItem[], ans: Record<string, number>, lvl: PItem["level"]) =>
  items.filter((i) => i.level === lvl).filter((i) => ans[i.id] === i.answer).length <= STOP;
export function savePlacement(E: Engine, items: PItem[], ans: Record<string, number>, ms: number): EnPlacement {
  const r = placeLevel(items, ans), s = enState(E);
  const p: EnPlacement = { id: uid("pl"), at: Date.now(), ms, ans, ...r };
  s.place = [...(s.place || []), p].slice(-10); s.prun = null; save(E, s);
  E.logMinutes(Math.min(45, ms / 60000));
  return p;
}
export function savePlaceRun(E: Engine, run: EnState["prun"]) { const s = enState(E); s.prun = run; save(E, s); }
export const nextCefr = (l: Cefr): Cefr => CEFR[Math.min(CEFR.length - 1, CEFR.indexOf(l) + 1)];

/* ---------- path helpers ---------- */
import { EN_PATH, EN_SLOT } from "./content/english";
import { weekStart } from "./engine";
export function levelProgress(E: Engine, l: Cefr) {
  const s = enState(E), slots = EN_PATH.filter((p) => p.level === l), ready = slots.filter((p) => p.ready);
  const done = ready.filter((p) => s.les[p.id]?.done).length;
  return { slots: slots.length, ready: ready.length, done, pct: ready.length ? done / ready.length : 0 };
}
export function unitProgress(E: Engine, unit: string) {
  const s = enState(E), ready = EN_PATH.filter((p) => p.unit === unit && p.ready);
  const done = ready.filter((p) => s.les[p.id]?.done).length;
  return { ready: ready.length, done, pct: ready.length ? done / ready.length : 0 };
}
/** The lesson to continue: one in progress, else the first unfinished lesson from the student's level up, else any unfinished one. */
export function nextLesson(E: Engine) {
  const s = enState(E);
  if (s.last && EN_SLOT[s.last]?.ready && !s.les[s.last]?.done && s.les[s.last]?.step) return EN_PATH.find((p) => p.id === s.last)!;
  const from = CEFR.indexOf(s.setup.level || "prea1");
  const open = EN_PATH.filter((p) => p.ready && !s.les[p.id]?.done);
  return open.find((p) => CEFR.indexOf(p.level) >= from) || open[0] || null;
}
export function lessonsThisWeek(E: Engine) { const ws = weekStart().getTime(); return Object.values(enState(E).les).filter((r) => r.done && r.done >= ws).length; }
export const lessonStatus = (E: Engine, id: string): "done" | "started" | "new" | "soon" => {
  if (!EN_SLOT[id]?.ready) return "soon"; const r = enState(E).les[id]; return r?.done ? "done" : r && (r.step || Object.keys(r.ans).length) ? "started" : "new";
};
