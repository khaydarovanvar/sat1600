/* IELTS: types, band-score conversion, answer checking and the student's IELTS progress.
   Practice sets are shorter than a real paper (40 questions), so a band from a set is scaled to /40 and labelled an estimate. */
import type { Engine } from "./engine";
/** Unique id: time plus a random part, so two records saved in the same millisecond never collide. */
const uid = (p: string) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
import { IELTS_SETS } from "./content/ielts";
import { MOCK_BY_ID, type IeltsMock } from "./content/ielts-mock";
import { WRITING_BY_ID, SPEAKING_BY_ID } from "./content/ielts-ws";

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

export interface IeltsSetup { module?: IeltsModule; target?: number | null; current?: number | null; examDate?: string | null; done?: boolean; perWeek?: number }
export interface IeltsAttempt {
  id: string; set: string; skill: "listening" | "reading"; at: number; ms: number;
  ans: Record<string, string>; correct: number; total: number; band: number; mode: "practice" | "test";
}
/** Productive skills (Writing, Speaking): an AI band estimate per criterion. */
export type Crit = "ta" | "cc" | "lr" | "gra" | "fc" | "pr";
export interface IeltsFeedback { bands: Partial<Record<Crit, number>>; overall: number; summary: string; strengths: string[]; improve: string[]; at: number }
export interface WritingAttempt { id: string; prompt: string; task: "w1a" | "w1g" | "w2"; at: number; ms: number; text: string; words: number; fb?: IeltsFeedback }
export interface SpeakingAttempt { id: string; card: string; part: 1 | 2 | 3; at: number; secs: number; transcript: string; fb?: IeltsFeedback }
export type MockSec = "listening" | "reading" | "writing" | "speaking";
/** An unfinished mock test, saved so it can be resumed. Section time left is saved as it ticks. */
export interface MockRun {
  id: string; mock: string; secs: MockSec[]; idx: number; started: number; left: number;
  ans: Record<string, Record<string, string>>; w: Record<string, string>; sp: Record<string, string>;
}
export interface MockResult {
  id: string; mock: string; secs: MockSec[]; at: number; ms: number;
  lr: Partial<Record<"listening" | "reading", { correct: number; total: number; band: number }>>;
  att: string[]; w: string[]; sp: string[];
}
export interface ChatMsg { role: "user" | "assistant"; text: string; at: number; kind?: "ai" | "off" }
export interface IeltsState {
  setup: IeltsSetup; att: IeltsAttempt[]; w?: WritingAttempt[]; sp?: SpeakingAttempt[]; drafts?: Record<string, string>;
  run?: MockRun | null; mocks?: MockResult[]; hub?: Record<string, number>; chat?: ChatMsg[];
}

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
  const a: IeltsAttempt = { id: uid("ia"), set: set.id, skill: set.kind, at: Date.now(), ms, ans, correct: m.correct, total: m.total, band: bandFromSet(m.correct, m.total, set.kind, module), mode };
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
  const s = ieltsState(E); const x: WritingAttempt = { ...a, id: uid("iw"), at: Date.now() };
  s.w = [...(s.w || []), x].slice(-60); if (s.drafts) delete s.drafts[a.prompt]; saveState(E, s); E.logMinutes(Math.max(1, Math.round(a.ms / 60000))); return x;
}
export function setWritingFeedback(E: Engine, id: string, fb: IeltsFeedback) { const s = ieltsState(E); s.w = (s.w || []).map((x) => (x.id === id ? { ...x, fb } : x)); saveState(E, s); }
export function saveDraft(E: Engine, prompt: string, text: string) { const s = ieltsState(E); s.drafts = { ...(s.drafts || {}), [prompt]: text.slice(0, 12000) }; if (!text) delete s.drafts[prompt]; saveState(E, s); }
export function recordSpeaking(E: Engine, a: Omit<SpeakingAttempt, "id" | "at">) {
  const s = ieltsState(E); const x: SpeakingAttempt = { ...a, id: uid("is"), at: Date.now() };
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

/* ---------- Mock tests ---------- */
export const MOCK_SECS: MockSec[] = ["listening", "reading", "writing", "speaking"];
/** Section time limit in ms (sample mocks are shorter than the real test); speaking is untimed. */
export function secLimit(m: IeltsMock, sec: MockSec) {
  if (sec === "listening" || sec === "reading") return m[sec].reduce((n, id) => n + (IELTS_SETS[id]?.minutes || 0), 0) * 60000;
  return sec === "writing" ? 60 * 60000 : 0;
}
export function startMock(E: Engine, mockId: string, secs: MockSec[]) {
  const m = MOCK_BY_ID[mockId]; if (!m) return null;
  const order = MOCK_SECS.filter((x) => secs.includes(x) && (x !== "listening" && x !== "reading" ? true : m[x].length));
  if (!order.length) return null;
  const s = ieltsState(E);
  s.run = { id: uid("im"), mock: mockId, secs: order, idx: 0, started: Date.now(), left: secLimit(m, order[0]), ans: {}, w: {}, sp: {} };
  saveState(E, s); return s.run;
}
export const mockRun = (E: Engine) => ieltsState(E).run || null;
export function saveRun(E: Engine, p: Partial<MockRun>) { const s = ieltsState(E); if (!s.run) return; s.run = { ...s.run, ...p }; saveState(E, s); }
export function abandonRun(E: Engine) { const s = ieltsState(E); s.run = null; saveState(E, s); }
/** Move to the next section, or finish: record every section's work and return the result. */
export function nextSection(E: Engine): MockResult | null {
  const s = ieltsState(E), r = s.run; if (!r) return null;
  const m = MOCK_BY_ID[r.mock];
  if (r.idx + 1 < r.secs.length) { s.run = { ...r, idx: r.idx + 1, left: secLimit(m, r.secs[r.idx + 1]) }; saveState(E, s); return null; }
  return finishMock(E);
}
export function finishMock(E: Engine): MockResult | null {
  const s0 = ieltsState(E), r = s0.run; if (!r) return null;
  const m = MOCK_BY_ID[r.mock], module = m.module, ms = Date.now() - r.started;
  const res: MockResult = { id: r.id, mock: r.mock, secs: r.secs, at: Date.now(), ms, lr: {}, att: [], w: [], sp: [] };
  for (const sec of ["listening", "reading"] as const) {
    if (!r.secs.includes(sec)) continue;
    let c = 0, n = 0;
    for (const id of m[sec]) {
      const set = IELTS_SETS[id]; if (!set) continue;
      const a = recordIelts(E, set, r.ans[id] || {}, secLimit(m, sec) / m[sec].length, "test");
      res.att.push(a.id); c += a.correct; n += a.total;
    }
    if (n) res.lr[sec] = { correct: c, total: n, band: bandFromSet(c, n, sec, module) };
  }
  if (r.secs.includes("writing")) for (const id of m.writing) {
    const w = WRITING_BY_ID[id], text = (r.w[id] || "").trim(); if (!w) continue;
    const x = recordWriting(E, { prompt: id, task: w.task, ms: 30 * 60000, text, words: countWords(text) }); res.w.push(x.id);
  }
  if (r.secs.includes("speaking")) for (const id of m.speaking) {
    const c = SPEAKING_BY_ID[id]; if (!c) continue;
    const transcript = c.qs.map((q, k) => `Q: ${q}\nA: ${(r.sp[id + ":" + k] || "").trim() || "(no answer)"}`).join("\n\n");
    const x = recordSpeaking(E, { card: id, part: c.part, secs: 0, transcript }); res.sp.push(x.id);
  }
  const s = ieltsState(E); s.run = null; s.mocks = [...(s.mocks || []), res].slice(-30); saveState(E, s);
  return res;
}
export const mockResults = (E: Engine) => ieltsState(E).mocks || [];
const half = (x: number) => Math.round(x * 2) / 2;
/** Bands for one mock result. Writing: Task 2 counts double. Speaking: mean of the parts. Null until the AI estimate exists. */
export function mockBands(E: Engine, r: MockResult) {
  const st = ieltsState(E), out: Partial<Record<MockSec, number | null>> = {};
  if (r.lr.listening) out.listening = r.lr.listening.band;
  if (r.lr.reading) out.reading = r.lr.reading.band;
  if (r.secs.includes("writing")) {
    const ws = r.w.map((id) => (st.w || []).find((x) => x.id === id));
    const t1 = ws.find((x) => x && x.task !== "w2"), t2 = ws.find((x) => x && x.task === "w2");
    out.writing = t1?.fb && t2?.fb ? half((t1.fb.overall + 2 * t2.fb.overall) / 3) : null;
  }
  if (r.secs.includes("speaking")) {
    const xs = r.sp.map((id) => (st.sp || []).find((x) => x.id === id));
    out.speaking = xs.length && xs.every((x) => x?.fb) ? half(xs.reduce((n, x) => n + x!.fb!.overall, 0) / xs.length) : null;
  }
  const all = MOCK_SECS.map((k) => out[k]);
  const overall = r.secs.length === 4 && all.every((x) => x != null) ? overallBand(all as number[]) : null;
  return { bands: out, overall };
}

/* ---------- Study Hub ---------- */
export const hubRead = (E: Engine) => ieltsState(E).hub || {};
export function markLesson(E: Engine, id: string, done = true) {
  const s = ieltsState(E); s.hub = { ...(s.hub || {}) }; if (done) s.hub[id] = Date.now(); else delete s.hub[id]; saveState(E, s); if (done) E.logMinutes(3);
}

/* ---------- Study plan (rule-based, from the student's own data) ---------- */
export interface PlanItem { skill: IeltsSkill; band: number | null; gap: number; sessions: number; done: number }
export function ieltsPlan(E: Engine, perWeek = 6) {
  const st = ieltsState(E), target = st.setup.target ?? 6.5;
  const exam = st.setup.examDate ? new Date(st.setup.examDate + "T00:00:00").getTime() : null;
  const days = exam ? Math.ceil((exam - Date.now()) / 864e5) : null;
  const weeks = days != null ? Math.max(0, Math.ceil(days / 7)) : null;
  const ws = weekStartMs();
  const since = (at: number) => at >= ws;
  const doneBy: Record<IeltsSkill, number> = {
    listening: st.att.filter((a) => a.skill === "listening" && since(a.at)).length,
    reading: st.att.filter((a) => a.skill === "reading" && since(a.at)).length,
    writing: (st.w || []).filter((a) => since(a.at)).length,
    speaking: (st.sp || []).filter((a) => since(a.at)).length,
  };
  const skills: IeltsSkill[] = ["listening", "reading", "writing", "speaking"];
  const raw = skills.map((k) => { const b = anyBand(E, k); return { skill: k, band: b, gap: b == null ? 1.5 : Math.max(0.25, target - b) }; });
  const tot = raw.reduce((n, x) => n + x.gap, 0);
  // One session per skill, the rest shared by the gap to the target (largest remainder).
  const extra = Math.max(0, perWeek - raw.length);
  const quota = raw.map((x) => (x.gap / tot) * extra);
  const base = quota.map(Math.floor);
  let rest = extra - base.reduce((n, x) => n + x, 0);
  quota.map((q, i) => ({ i, r: q - base[i] })).sort((a, b) => b.r - a.r).forEach(({ i }) => { if (rest > 0) { base[i]++; rest--; } });
  const items: PlanItem[] = raw.map((x, i) => ({ ...x, sessions: 1 + base[i], done: doneBy[x.skill] }));
  const mockDue = !(st.mocks || []).some((m) => Date.now() - m.at < 14 * 864e5);
  return { target, days, weeks, items, mockDue, weekStart: ws };
}
function weekStartMs() { const d = new Date(); d.setHours(0, 0, 0, 0); const dow = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dow); return d.getTime(); }

/* ---------- Tutor chat ---------- */
export const ieltsChat = (E: Engine) => ieltsState(E).chat || [];
export function saveChat(E: Engine, msgs: ChatMsg[]) { const s = ieltsState(E); s.chat = msgs.slice(-30).map((m) => ({ ...m, text: m.text.slice(0, 4000) })); saveState(E, s); }

/* ---------- Analytics ---------- */
export function typeAccuracy(E: Engine) {
  const out: Partial<Record<IQType, { c: number; n: number }>> = {};
  for (const a of ieltsState(E).att) {
    const set = IELTS_SETS[a.set]; if (!set) continue;
    for (const { q, g } of allQs(set)) {
      const ty = g.type; const o = (out[ty] ||= { c: 0, n: 0 });
      o.n++; if (checkAnswer(q, g, a.ans[q.id]).ok) o.c++;
    }
  }
  return out;
}
export function critAverages(E: Engine, skill: "writing" | "speaking") {
  const st = ieltsState(E), xs = (skill === "writing" ? st.w || [] : st.sp || []).filter((x) => x.fb).slice(-5);
  const crits = skill === "writing" ? W_CRIT.w2 : S_CRIT;
  if (!xs.length) return null;
  return Object.fromEntries(crits.map((c) => [c, half(xs.reduce((n, x) => n + (x.fb!.bands[c] ?? 0), 0) / xs.length)])) as Partial<Record<Crit, number>>;
}
/** Band history: each attempt or AI-scored piece of work, oldest first. */
export function bandHistory(E: Engine) {
  const st = ieltsState(E);
  const xs: { at: number; skill: IeltsSkill; band: number }[] = [
    ...st.att.map((a) => ({ at: a.at, skill: a.skill as IeltsSkill, band: a.band })),
    ...(st.w || []).filter((x) => x.fb).map((x) => ({ at: x.fb!.at, skill: "writing" as IeltsSkill, band: x.fb!.overall })),
    ...(st.sp || []).filter((x) => x.fb).map((x) => ({ at: x.fb!.at, skill: "speaking" as IeltsSkill, band: x.fb!.overall })),
  ];
  return xs.sort((a, b) => a.at - b.at);
}
