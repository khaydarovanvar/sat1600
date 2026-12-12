/* IELTS: types, band-score conversion, answer checking and the student's IELTS progress.
   Practice sets are shorter than a real paper (40 questions), so a band from a set is scaled to /40 and labelled an estimate. */
import type { Engine } from "./engine";

export type IeltsModule = "academic" | "general";
export type IeltsSkill = "listening" | "reading" | "writing" | "speaking";
export type IQType = "tfng" | "ynng" | "mc" | "heading" | "complete" | "match";

export interface IQ {
  id: string; n: number; type: IQType;
  prompt: string;
  /** mc / heading / match: option labels shown to the student; the answer is the option's letter or numeral. */
  options?: string[];
  /** Accepted answers (case-insensitive). For completion: every acceptable wording. */
  answer: string[];
  expl: string;
  /** Paragraph label (Reading) or line index (Listening) where the answer is found. */
  where?: string;
}
export interface IGroup {
  instr: string; type: IQType; qs: IQ[];
  /** completion: maximum words per answer (e.g. "NO MORE THAN TWO WORDS"). */
  words?: number; numbersOk?: boolean;
  /** heading / match: the shared list of options (i, ii, iii … or A, B, C …). */
  list?: { key: string; text: string }[];
  /** completion shown as a form or notes: a title above the gaps. */
  title?: string;
}
export interface ReadingSet {
  id: string; kind: "reading"; module: IeltsModule | "both"; title: string; source: string; minutes: number;
  paras: { key?: string; text: string }[]; groups: IGroup[]; level: "core" | "stretch";
}
export interface ListeningSet {
  id: string; kind: "listening"; part: 1 | 2 | 3 | 4; title: string; context: string; minutes: number;
  script: { who: string; voice: "f" | "m" | "f2" | "m2"; text: string }[]; groups: IGroup[];
}
export type IeltsSet = ReadingSet | ListeningSet;

export interface IeltsSetup { module?: IeltsModule; target?: number | null; current?: number | null; examDate?: string | null; done?: boolean }
export interface IeltsAttempt {
  id: string; set: string; skill: "listening" | "reading"; at: number; ms: number;
  ans: Record<string, string>; correct: number; total: number; band: number; mode: "practice" | "test";
}
/** Productive skills (Writing, Speaking): an AI band estimate per criterion. */
export type Crit = "ta" | "cc" | "lr" | "gra" | "fc" | "pr";
export interface IeltsFeedback { bands: Partial<Record<Crit, number>>; overall: number; summary: string; strengths: string[]; improve: string[]; at: number }
export interface WritingAttempt { id: string; prompt: string; task: "w1a" | "w1g" | "w2"; at: number; ms: number; text: string; words: number; fb?: IeltsFeedback }
export interface SpeakingAttempt { id: string; card: string; part: 1 | 2 | 3; at: number; secs: number; transcript: string; fb?: IeltsFeedback }
export interface IeltsState { setup: IeltsSetup; att: IeltsAttempt[]; w?: WritingAttempt[]; sp?: SpeakingAttempt[]; drafts?: Record<string, string> }

/* ---------- band conversion (raw /40 → band), widely published approximations ---------- */
const LISTEN: [number, number][] = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]];
const READ_AC: [number, number][] = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [2, 2], [1, 1], [0, 0]];
const READ_GT: [number, number][] = [[40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3], [6, 2.5], [3, 2], [1, 1], [0, 0]];
export function bandFromRaw(raw40: number, skill: "listening" | "reading", module: IeltsModule = "academic") {
  const t = skill === "listening" ? LISTEN : module === "general" ? READ_GT : READ_AC;
  const r = Math.max(0, Math.min(40, Math.round(raw40)));
  return t.find(([min]) => r >= min)![1];
}
/** Band for a shorter practice set: the score is scaled to 40 questions first. */
export const bandFromSet = (correct: number, total: number, skill: "listening" | "reading", module: IeltsModule = "academic") =>
  total ? bandFromRaw((correct / total) * 40, skill, module) : 0;
/** Overall band: the mean of the four skills, rounded to the nearest half band (.25 → .5, .75 → next whole). */
export function overallBand(b: number[]) {
  if (!b.length) return null;
  const m = b.reduce((x, y) => x + y, 0) / b.length, f = m - Math.floor(m);
  return Math.floor(m) + (f >= 0.75 ? 1 : f >= 0.25 ? 0.5 : 0);
}
export const BANDS = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];
export const fmtBand = (b: number | null | undefined) => (b == null ? "–" : b.toFixed(1));

/* ---------- answers ---------- */
const NUM: Record<string, string> = { zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10", eleven: "11", twelve: "12", fifteen: "15", twenty: "20", thirty: "30" };
export const normAns = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/[.,;:!?"]+$/g, "").replace(/^[\s"]+|[\s"]+$/g, "").replace(/\s+/g, " ");
/** Words in an answer. With "AND/OR A NUMBER", numbers don't count towards the word limit. */
const wordCount = (s: string, numbersOk?: boolean) => normAns(s).split(" ").filter((w) => w && !(numbersOk && /^[\d.,:/£$%]+$/.test(w))).length;
export type Check = { ok: boolean; reason?: "blank" | "too_long" | "wrong" };
/** Marks one answer the way IELTS does: spelling must be right, and going over the word limit is wrong. */
export function checkAnswer(q: IQ, g: IGroup, given: string | undefined): Check {
  const v = normAns(given || "");
  if (!v) return { ok: false, reason: "blank" };
  if (g.type === "complete") {
    if (g.words && wordCount(v, g.numbersOk) > g.words) return { ok: false, reason: "too_long" };
    const alt = (x: string) => (NUM[x] ?? x);
    const hit = q.answer.some((a) => { const n = normAns(a); return n === v || alt(n) === alt(v) || n.replace(/^(the|a|an) /, "") === v.replace(/^(the|a|an) /, ""); });
    return hit ? { ok: true } : { ok: false, reason: "wrong" };
  }
  return q.answer.some((a) => normAns(a) === v) ? { ok: true } : { ok: false, reason: "wrong" };
}
export const allQs = (s: IeltsSet) => s.groups.flatMap((g) => g.qs.map((q) => ({ q, g })));
export function markSet(s: IeltsSet, ans: Record<string, string>) {
  const rows = allQs(s).map(({ q, g }) => ({ q, g, given: ans[q.id] || "", ...checkAnswer(q, g, ans[q.id]) }));
  return { rows, correct: rows.filter((r) => r.ok).length, total: rows.length };
}

/* ---------- the student's IELTS progress (one synced key) ---------- */
export const ieltsState = (E: Engine): IeltsState => { const s = E.get<IeltsState>("ielts", { setup: {}, att: [] }); s.setup ||= {}; s.att ||= []; return s; };
const saveState = (E: Engine, s: IeltsState) => E.set("ielts", s);
export const ieltsSetup = (E: Engine) => ieltsState(E).setup;
export function saveIeltsSetup(E: Engine, p: Partial<IeltsSetup>) { const s = ieltsState(E); s.setup = { ...s.setup, ...p }; saveState(E, s); }
export function recordIelts(E: Engine, set: IeltsSet, ans: Record<string, string>, ms: number, mode: "practice" | "test") {
  const s = ieltsState(E), m = markSet(set, ans), module = s.setup.module || "academic";
  const a: IeltsAttempt = { id: "ia" + Date.now().toString(36), set: set.id, skill: set.kind, at: Date.now(), ms, ans, correct: m.correct, total: m.total, band: bandFromSet(m.correct, m.total, set.kind, module), mode };
  s.att = [...s.att, a].slice(-200); saveState(E, s);
  E.logMinutes(Math.max(1, Math.round(ms / 60000)));
  return a;
}
/** Latest estimate per skill: the mean band of the last three attempts. */
export function skillBand(E: Engine, skill: "listening" | "reading") {
  const xs = ieltsState(E).att.filter((a) => a.skill === skill).slice(-3);
  if (!xs.length) return null;
  const m = xs.reduce((x, a) => x + a.band, 0) / xs.length;
  return Math.round(m * 2) / 2;
}
export const bestFor = (E: Engine, setId: string) => ieltsState(E).att.filter((a) => a.set === setId).reduce<IeltsAttempt | null>((b, a) => (!b || a.correct / a.total > b.correct / b.total ? a : b), null);

/* ---------- Writing and Speaking ---------- */
export const W_CRIT: Record<"w1" | "w2", Crit[]> = { w1: ["ta", "cc", "lr", "gra"], w2: ["ta", "cc", "lr", "gra"] };
export const S_CRIT: Crit[] = ["fc", "lr", "gra", "pr"];
export const countWords = (s: string) => (s.trim().match(/[A-Za-z0-9À-ɏ]+(?:['’-][A-Za-z0-9À-ɏ]+)*/g) || []).length;
export const minWords = (task: WritingAttempt["task"]) => (task === "w2" ? 250 : 150);
export const writingMinutes = (task: WritingAttempt["task"]) => (task === "w2" ? 40 : 20);
/** Clean an AI feedback object: bands must be 0–9 in half steps; the overall is computed here, not trusted from the model. */
export function cleanFeedback(raw: any, crits: Crit[]): IeltsFeedback | null {
  if (!raw || typeof raw !== "object" || !raw.bands || typeof raw.bands !== "object") return null;
  const bands: Partial<Record<Crit, number>> = {};
  for (const c of crits) {
    const v = Number(raw.bands[c]);
    if (!Number.isFinite(v) || v < 0 || v > 9) return null;
    bands[c] = Math.round(v * 2) / 2;
  }
  const list = (x: unknown) => (Array.isArray(x) ? x.filter((y) => typeof y === "string" && y.trim()).map((y: string) => y.trim().slice(0, 400)).slice(0, 5) : []);
  return { bands, overall: overallBand(crits.map((c) => bands[c]!)) ?? 0, summary: typeof raw.summary === "string" ? raw.summary.trim().slice(0, 800) : "", strengths: list(raw.strengths), improve: list(raw.improve), at: Date.now() };
}
export function recordWriting(E: Engine, a: Omit<WritingAttempt, "id" | "at">) {
  const s = ieltsState(E); const x: WritingAttempt = { ...a, id: "iw" + Date.now().toString(36), at: Date.now() };
  s.w = [...(s.w || []), x].slice(-60); if (s.drafts) delete s.drafts[a.prompt]; saveState(E, s); E.logMinutes(Math.max(1, Math.round(a.ms / 60000))); return x;
}
export function setWritingFeedback(E: Engine, id: string, fb: IeltsFeedback) { const s = ieltsState(E); s.w = (s.w || []).map((x) => (x.id === id ? { ...x, fb } : x)); saveState(E, s); }
export function saveDraft(E: Engine, prompt: string, text: string) { const s = ieltsState(E); s.drafts = { ...(s.drafts || {}), [prompt]: text.slice(0, 12000) }; if (!text) delete s.drafts[prompt]; saveState(E, s); }
export function recordSpeaking(E: Engine, a: Omit<SpeakingAttempt, "id" | "at">) {
  const s = ieltsState(E); const x: SpeakingAttempt = { ...a, id: "is" + Date.now().toString(36), at: Date.now() };
  s.sp = [...(s.sp || []), x].slice(-60); saveState(E, s); E.logMinutes(Math.max(1, Math.round(a.secs / 60))); return x;
}
export function setSpeakingFeedback(E: Engine, id: string, fb: IeltsFeedback) { const s = ieltsState(E); s.sp = (s.sp || []).map((x) => (x.id === id ? { ...x, fb } : x)); saveState(E, s); }
/** Writing/Speaking estimate: the mean of the last three AI-scored attempts. */
export function prodBand(E: Engine, skill: "writing" | "speaking") {
  const st = ieltsState(E); const xs = (skill === "writing" ? st.w || [] : st.sp || []).filter((x) => x.fb).slice(-3);
  if (!xs.length) return null;
  return Math.round((xs.reduce((n, x) => n + x.fb!.overall, 0) / xs.length) * 2) / 2;
}
export const anyBand = (E: Engine, k: IeltsSkill) => (k === "listening" || k === "reading" ? skillBand(E, k) : prodBand(E, k));
/** Overall estimate only once all four skills have one. */
export function overallEstimate(E: Engine) {
  const b = (["listening", "reading", "writing", "speaking"] as IeltsSkill[]).map((k) => anyBand(E, k));
  return b.every((x) => x != null) ? overallBand(b as number[]) : null;
}
