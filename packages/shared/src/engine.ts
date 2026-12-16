/* SAT1600 progress engine: everything shown on the app screens is computed from the
   learner's own saved activity. Storage is injected (browser localStorage now, Supabase later). */
import { BANK, DIAGNOSTIC } from "./content/questions";
import { DOMAINS, LESSONS } from "./content/curriculum";
import { VOCAB } from "./content/vocabulary";
import type { KV } from "./storage";
import type {
  Attempt, AttemptSource, Bookmark, BookmarkType, DiagState, Estimates, LessonState, Mastery,
  MockRecord, MockType, PlanState, PlanTask, Question, Setup, Skill, Subject, Tally, User,
  Viewed, VocabState, VocabStatus, Word, Lesson,
} from "./types";

/* ---------- Curriculum lookups ---------- */
export const SKILL: Record<string, Skill> = {};
export const DOM: Record<string, { id: string; icon: string; sub: Subject; skills: { id: string; name: string }[] }> = {};
for (const sub of ["math", "rw"] as Subject[])
  for (const d of DOMAINS[sub]) {
    DOM[d.id] = { ...d, sub };
    for (const s of d.skills) SKILL[s.id] = { id: s.id, name: s.name, dom: d.id, sub };
  }
export const LES: Record<string, Lesson> = {};
for (const l of LESSONS) { l.dur = (l.slides || []).reduce((a, s) => a + s.d, 0); LES[l.id] = l; }
export const VW: Record<string, Word> = Object.fromEntries(VOCAB.map((v) => [v.w, v]));
export const questions = (f: (q: Question) => boolean) => Object.values(BANK).filter(f);

/* ---------- Digital SAT structure ---------- */
export const MOCK: Record<MockType, { sections: Subject[]; min: number; mods: number; q: number }> = {
  full: { sections: ["rw", "math"], min: 134, mods: 4, q: 98 },
  math: { sections: ["math"], min: 70, mods: 2, q: 44 },
  rw: { sections: ["rw"], min: 64, mods: 2, q: 54 },
};
export const MODULE: Record<Subject, { q: number; min: number }> = { rw: { q: 27, min: 32 }, math: { q: 22, min: 35 } };
/** The preview plays Module 1 of each section with the questions available in the bank. */
export function mockItems(t: MockType): string[] {
  const out: string[] = [];
  for (const s of MOCK[t].sections) out.push(...Object.keys(BANK).filter((id) => BANK[id].sub === s).slice(0, MODULE[s].q));
  return out;
}

/* ---------- Dates ---------- */
export const DAY = 864e5;
export const dkey = (d: Date | number | string) => {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
};
export const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
export function weekStart(d: Date | number = Date.now()) {
  const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x;
}
export const daysTo = (iso?: string | null) => (iso ? Math.round((new Date(iso + "T00:00:00").getTime() - today0().getTime()) / DAY) : null);

/* ---------- Scoring (preview method v0) ---------- */
export const METHOD = "v0";
/** Linear map of accuracy to 200–800 per section, rounded to 10. Not an official SAT score. */
export const secEst = (acc: number) => Math.round((200 + 600 * acc) / 10) * 10;
export const confidence = (n: number) => (n < 5 ? "low" : n < 15 ? "med" : "high");

function tally(atts: Attempt[], key: (q: Question) => string) {
  const r: Record<string, Tally> = {};
  for (const a of atts) {
    const q = BANK[a.qid]; if (!q) continue;
    const k = key(q); r[k] ??= { n: 0, c: 0, acc: 0 }; r[k].n++; if (a.ok) r[k].c++;
  }
  for (const k in r) r[k].acc = r[k].c / r[k].n;
  return r;
}
export const bySkill = (a: Attempt[]) => tally(a, (q) => q.skill);
export const byDomain = (a: Attempt[]) => tally(a, (q) => q.domain);
export const bySub = (a: Attempt[]) => tally(a, (q) => q.sub);
export function estimates(atts: Attempt[]): Estimates {
  const s = bySub(atts), o: Estimates = {};
  for (const k of ["math", "rw"] as Subject[]) if (s[k]) o[k] = { est: secEst(s[k].acc), n: s[k].n, c: s[k].c, acc: s[k].acc };
  if (o.math && o.rw) o.total = o.math.est + o.rw.est;
  return o;
}

/** A timed test counts unanswered questions as incorrect, as the SAT does. */
export function mockEstimates(m: MockRecord): Estimates {
  const o: Estimates = {};
  for (const k of ["math", "rw"] as Subject[]) {
    const ids = m.items.filter((id) => BANK[id]?.sub === k); if (!ids.length) continue;
    const c = ids.filter((id) => m.ans[id] != null && m.ans[id] === BANK[id].answer).length, acc = c / ids.length;
    o[k] = { est: secEst(acc), n: ids.length, c, acc };
  }
  if (o.math && o.rw) o.total = o.math.est + o.rw.est;
  return o;
}

export const PROGRESS_KEYS = ["att", "act", "bm", "voc", "vrev", "mocks", "les", "plan", "viewed", "prac", "mocksess", "notes", "diag", "etag", "ts", "psub", "lcsub", "mcat", "examsess", "tickets", "nread", "aisess", "aicfg", "dl", "aiplan", "aihist", "battles", "comps", "gm_sample_xp", "gm_invite", "ielts", "english", "lc"];

/** Creates the engine bound to a storage backend. */
export function createEngine(kv: KV) {
  const get = <T>(k: string, f: T) => kv.get<T>(k, f);
  const set = <T>(k: string, v: T) => kv.set(k, v);

  const setup = (patch?: Partial<Setup>): Setup => {
    const s = get<Setup>("setup", {});
    if (patch) { Object.assign(s, patch); set("setup", s); }
    return s;
  };
  const user = () => get<User>("user", {});

  function logMinutes(min: number, when?: number) {
    if (!(min > 0)) return;
    const a = get<Record<string, number>>("act", {}), k = dkey(when || Date.now());
    a[k] = Math.round(((a[k] || 0) + min) * 10) / 10; set("act", a);
  }
  function addAttempt(o: { qid: string; ch: number; ms?: number; at?: number; src?: AttemptSource }) {
    const a = get<Attempt[]>("att", []), q = BANK[o.qid];
    const r: Attempt = { qid: o.qid, ch: o.ch, ok: q ? o.ch === q.answer : false, ms: o.ms || 0, at: o.at || Date.now(), src: o.src || "practice" };
    a.push(r); set("att", a); logMinutes(r.ms / 60000, r.at); return r;
  }

  /** All answered questions from the diagnostic, practice and mock tests, oldest first. */
  function allAttempts(): Attempt[] {
    const out: Attempt[] = [];
    const dg = get<DiagState | null>("diag", null);
    if (dg?.submitted) for (const id in dg.ans) { const q = BANK[id]; if (q) out.push({ qid: id, ch: dg.ans[id], ok: dg.ans[id] === q.answer, ms: 0, at: dg.submittedAt || Date.now(), src: "diag" }); }
    out.push(...get<Attempt[]>("att", []));
    for (const m of get<MockRecord[]>("mocks", []))
      for (const id of m.items) if (m.ans[id] != null) { const q = BANK[id]; out.push({ qid: id, ch: m.ans[id], ok: m.ans[id] === q.answer, ms: m.times?.[id] || 0, at: m.at, src: "mock", mid: m.id }); }
    return out.sort((x, y) => x.at - y.at);
  }

  /** Mastery needs repeated evidence: at least 3 attempts and 80% on the latest 10. */
  function skillMastery(atts = allAttempts()) {
    const m: Record<string, Mastery> = {};
    for (const id in SKILL) {
      const l = atts.filter((a) => BANK[a.qid]?.skill === id).slice(-10), c = l.filter((a) => a.ok).length;
      m[id] = { n: l.length, c, acc: l.length ? c / l.length : null, mastered: l.length >= 3 && c / l.length >= 0.8 };
    }
    return m;
  }
  function domainMastery(atts = allAttempts()) {
    const m: Record<string, Mastery> = {};
    for (const id in DOM) {
      const l = atts.filter((a) => BANK[a.qid]?.domain === id).slice(-20), c = l.filter((a) => a.ok).length;
      m[id] = { n: l.length, c, acc: l.length ? c / l.length : null };
    }
    return m;
  }

  function diagResult() {
    const dg = get<DiagState | null>("diag", null);
    if (!dg?.submitted) return null;
    const at = dg.submittedAt || Date.now();
    const ids: string[] = dg.scope === "both" ? [...DIAGNOSTIC.both.math, ...DIAGNOSTIC.both.rw] : [...DIAGNOSTIC[dg.scope]];
    // Every question in the test counts; a blank is scored as wrong (as on the real SAT). ch -1 marks a blank.
    const atts: Attempt[] = ids.filter((id) => BANK[id]).map((id) => {
      const ch = dg.ans[id];
      return ch == null ? { qid: id, ch: -1, ok: false, ms: 0, at, src: "diag" as const } : { qid: id, ch, ok: ch === BANK[id].answer, ms: 0, at, src: "diag" as const };
    });
    return { scope: dg.scope, at, atts, answered: atts.filter((a) => a.ch >= 0).length, est: estimates(atts) };
  }
  function mockResults() {
    const all = allAttempts();
    return get<MockRecord[]>("mocks", []).map((m) => { const atts = all.filter((a) => a.mid === m.id); return { ...m, atts, est: mockEstimates(m) }; }).sort((a, b) => b.at - a.at);
  }
  function latestEstimate() {
    const ms = mockResults().filter((m) => m.est.total);
    if (ms.length) return { v: ms[0].est.total!, src: "mock" as const, at: ms[0].at };
    const d = diagResult();
    return d?.est.total ? { v: d.est.total, src: "diag" as const, at: d.at } : null;
  }
  function bestEstimate() {
    let b: { v: number; src: "mock" | "diag" } | null = null;
    for (const m of mockResults()) if (m.est.total && (!b || m.est.total > b.v)) b = { v: m.est.total, src: "mock" };
    const d = diagResult();
    if (d?.est.total && (!b || d.est.total > b.v)) b = { v: d.est.total, src: "diag" };
    return b;
  }

  function streak() {
    const a = get<Record<string, number>>("act", {}); const d = today0(); let n = 0;
    if (!a[dkey(d)]) d.setDate(d.getDate() - 1);
    while (a[dkey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const activeDays = () => Object.keys(get("act", {})).length;
  function weekMinutes(start: Date | number = Date.now()) {
    const a = get<Record<string, number>>("act", {}), s = weekStart(start);
    return Array.from({ length: 7 }, (_, i) => { const d = new Date(s); d.setDate(s.getDate() + i); return { d, min: Math.round(a[dkey(d)] || 0) }; });
  }
  /** Questions whose latest attempt was wrong. */
  function mistakes() {
    const last: Record<string, Attempt> = {}, cnt: Record<string, number> = {};
    for (const a of allAttempts()) { last[a.qid] = a; if (!a.ok) cnt[a.qid] = (cnt[a.qid] || 0) + 1; }
    return Object.values(last).filter((a) => !a.ok).map((a) => ({ ...a, times: cnt[a.qid] || 1 })).sort((x, y) => y.at - x.at);
  }

  /* Bookmarks */
  const bookmarks = () => get<Bookmark[]>("bm", []);
  const isBookmarked = (type: BookmarkType, id: string) => bookmarks().some((b) => b.type === type && b.id === id);
  function toggleBookmark(type: BookmarkType, id: string) {
    let b = bookmarks();
    if (b.some((x) => x.type === type && x.id === id)) b = b.filter((x) => !(x.type === type && x.id === id));
    else b.push({ type, id, at: Date.now() });
    set("bm", b); return isBookmarked(type, id);
  }
  const removeBookmarks = (list: { type: BookmarkType; id: string }[]) =>
    set("bm", bookmarks().filter((b) => !list.some((x) => x.type === b.type && x.id === b.id)));

  /* Lessons */
  const lessonState = (id: string): LessonState => get<Record<string, LessonState>>("les", {})[id] || { pos: 0, done: false };
  function setLesson(id: string, patch: Partial<LessonState>) {
    const l = get<Record<string, LessonState>>("les", {}); l[id] = { ...lessonState(id), ...patch, at: Date.now() }; set("les", l);
  }
  function lastLesson() {
    const l = get<Record<string, LessonState>>("les", {}); let best: string | null = null;
    for (const id in l) if (LES[id] && (!best || (l[id].at || 0) > (l[best].at || 0))) best = id;
    return best;
  }
  function viewed(push?: Viewed) {
    const v = get<Viewed[]>("viewed", []);
    if (push) { const n = [push, ...v.filter((x) => !(x.type === push.type && x.id === push.id))].slice(0, 8); set("viewed", n); return n; }
    return v;
  }

  /* Study planner */
  function weakSkills(sub: Subject) {
    const m = skillMastery();
    return Object.values(SKILL).filter((s) => s.sub === sub && questions((q) => q.skill === s.id).length)
      .sort((a, b) => (m[a.id].acc ?? 0.5) - (m[b.id].acc ?? 0.5));
  }
  const planState = () => { const p = get<PlanState>("plan", { done: {}, moves: {}, extra: [] }); p.done ||= {}; p.moves ||= {}; p.extra ||= []; return p; };
  function planWeek(start: Date | number = Date.now()): PlanTask[] {
    const st = setup(), days = st.studyDays || [1, 2, 3, 4, 5], min = st.minutes || 45, p = planState();
    const s = weekStart(start), wm = weakSkills("math"), wr = weakSkills("rw"), wk = Math.floor(s.getTime() / 6048e5);
    const tasks: PlanTask[] = []; let i = 0;
    for (let k = 0; k < 7; k++) {
      const d = new Date(s); d.setDate(s.getDate() + k);
      if (!days.includes(d.getDay())) continue;
      const id = dkey(d);
      if (d.getDay() === 0) { tasks.push({ id, date: id, sub: "both", title: "mixed", min: Math.max(min, 60) }); continue; }
      const sub: Subject = i % 2 === 0 ? "math" : "rw", list = sub === "math" ? wm : wr, sk = list[(wk + i) % Math.min(3, list.length)]; i++;
      tasks.push({ id, date: id, sub, skill: sk?.id, min });
    }
    for (const x of p.extra) tasks.push({ ...x });
    for (const t of tasks) { if (p.moves[t.id]) t.date = p.moves[t.id]; t.done = !!p.done[t.id]; }
    const e = new Date(s); e.setDate(s.getDate() + 6); const a = dkey(s), b = dkey(e);
    return tasks.filter((t) => t.date >= a && t.date <= b).sort((x, y) => (x.date < y.date ? -1 : 1));
  }
  function planUpdate(fn: (p: PlanState) => void) { const p = planState(); fn(p); set("plan", p); }
  function addToPlan(o: Partial<PlanTask> & { sub: PlanTask["sub"] }) {
    planUpdate((p) => { const d = new Date(); d.setDate(d.getDate() + 1); p.extra.push({ id: "x" + Date.now(), date: dkey(d), min: 20, ...o }); });
  }

  /* Vocabulary: simple spaced repetition (1, 3, 7, 14, 30 days) */
  const IVL = [0, 1, 3, 7, 14, 30];
  const vocabState = (w: string): VocabState => get<Record<string, VocabState>>("voc", {})[w] || { st: "new", box: 0, due: 0 };
  function vocabGrade(w: string, good: boolean) {
    const v = get<Record<string, VocabState>>("voc", {}), s = vocabState(w);
    if (good) { s.box = Math.min(s.box + 1, IVL.length - 1); s.due = Date.now() + IVL[s.box] * DAY; s.st = s.box >= 3 ? "known" : "learning"; }
    else { s.box = 0; s.due = Date.now() + 10 * 6e4; s.st = "learning"; }
    s.last = Date.now(); v[w] = s; set("voc", v);
    const r = get<Record<string, number>>("vrev", {}), k = dkey(Date.now()); r[k] = (r[k] || 0) + 1; set("vrev", r);
    return s;
  }
  function vocabSetStatus(w: string, st: VocabStatus) {
    const v = get<Record<string, VocabState>>("voc", {}), s = vocabState(w); s.st = st;
    if (st === "known") { s.box = Math.max(s.box, 3); s.due = Date.now() + IVL[s.box] * DAY; }
    if (st === "new") { s.box = 0; s.due = 0; }
    v[w] = s; set("voc", v);
  }
  const vocabDue = () => VOCAB.filter((v) => { const s = vocabState(v.w); return (s.st === "learning" && s.due <= Date.now()) || (s.st === "known" && s.due > 0 && s.due <= Date.now()); });
  const vocabReviewedToday = () => get<Record<string, number>>("vrev", {})[dkey(Date.now())] || 0;

  /* Sample data: clearly labelled preview numbers */
  function clearProgress() { for (const k of PROGRESS_KEYS) kv.del(k); kv.del("sample"); }
  function loadSample() {
    let seed = 20261; const r = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const now = Date.now(), ids = Object.keys(BANK);
    const P: Record<string, number> = { alg: 0.86, adv: 0.62, psda: 0.76, geo: 0.7, ii: 0.82, cs: 0.8, eoi: 0.66, sec: 0.58 };
    for (const k of PROGRESS_KEYS) kv.del(k);
    const st = setup();
    if (!st.target) setup({ target: 1500 });
    if (!st.examDate) setup({ examDate: dkey(now + 108 * DAY) });
    if (!st.studyDays) setup({ studyDays: [1, 2, 3, 4, 5], minutes: 45 });
    const u = user(); if (!u.name) set("user", { ...u, name: "Sample Student", nick: "sample_learner" });
    const dans: Record<string, number> = {};
    for (const id of [...DIAGNOSTIC.both.math, ...DIAGNOSTIC.both.rw]) { const q = BANK[id]; dans[id] = r() < P[q.domain] ? q.answer : (q.answer + 1) % 4; }
    set<DiagState>("diag", { scope: "both", ans: dans, mk: {}, cur: 0, left: 0, submitted: true, startedAt: now - 30 * DAY - 3e6, submittedAt: now - 30 * DAY });
    const att: Attempt[] = [];
    for (let i = 0; i < 150; i++) {
      const id = ids[Math.floor(r() * ids.length)], q = BANK[id], at = now - Math.floor(r() * 27) * DAY - Math.floor(r() * 8) * 36e5;
      const ok = r() < P[q.domain] + (i / 150) * 0.06;
      att.push({ qid: id, ch: ok ? q.answer : (q.answer + 1 + Math.floor(r() * 3)) % 4, ok, ms: 40000 + Math.floor(r() * 80000), at, src: "practice" });
    }
    att.sort((a, b) => a.at - b.at); set("att", att);
    const act: Record<string, number> = {};
    for (const a of att) { const k = dkey(a.at); act[k] = Math.round(((act[k] || 0) + a.ms / 60000) * 10) / 10; }
    for (let i = 0; i < 9; i++) { const k = dkey(now - i * DAY); act[k] = Math.max(act[k] || 0, 20 + Math.floor(r() * 40)); }
    set("act", act);
    const mk = (t: MockType, ago: number, items: string[]): MockRecord => {
      const ans: Record<string, number> = {}, times: Record<string, number> = {};
      for (const id of items) { const q = BANK[id]; ans[id] = r() < P[q.domain] + 0.04 ? q.answer : (q.answer + 1) % 4; times[id] = 50000 + Math.floor(r() * 70000); }
      const chg: Record<string, number> = {}, mkd: Record<string, boolean> = {};
      for (const id of items) { const x = r(); if (x < 0.12) chg[id] = 1 + (x < 0.03 ? 1 : 0); if (r() < 0.08) mkd[id] = true; }
      return { id: "s" + t + ago, t, at: now - ago * DAY, items, ans, times, dur: Object.values(times).reduce((a, b) => a + b, 0), chg, mk: mkd };
    };
    set("mocks", [mk("full", 17, mockItems("full")), mk("math", 9, mockItems("math")), mk("full", 3, mockItems("full"))]);
    set<Bookmark[]>("bm", [{ type: "q", id: "m3", at: now - 2 * DAY }, { type: "q", id: "r13", at: now - 5 * DAY }, { type: "q", id: "m27", at: now - 6 * DAY }, { type: "lesson", id: "a1-2", at: now - 3 * DAY }, { type: "word", id: "mitigate", at: now - DAY }, { type: "word", id: "corroborate", at: now - 4 * DAY }]);
    const voc: Record<string, VocabState> = {};
    for (const v of VOCAB) { const x = r(); if (x < 0.35) voc[v.w] = { st: "known", box: 3, due: now + (r() < 0.3 ? -DAY : 5 * DAY) }; else if (x < 0.75) voc[v.w] = { st: "learning", box: 1, due: now - Math.floor(r() * 2) * DAY }; }
    set("voc", voc);
    set("les", { "a1-1": { pos: 27, done: true, at: now - 4 * DAY }, "a1-2": { pos: 33, done: false, at: now - DAY } });
    set<Viewed[]>("viewed", [{ type: "lesson", id: "a1-2" }, { type: "skill", id: "a1" }, { type: "skill", id: "i1" }, { type: "skill", id: "s2" }]);
    const pd: Record<string, boolean> = {}; for (let i = 1; i <= 6; i++) pd[dkey(now - i * DAY)] = true;
    set<PlanState>("plan", { done: pd, moves: {}, extra: [] });
    set("tickets", [{ id: "SAT-1042", subject: "Mock test timer kept running after I closed the tab", cat: "tech", status: "open", created: now - 2 * DAY,
      msgs: [{ from: "you", text: "I closed the tab during Module 1 and the timer was lower when I came back. Is that expected?", at: now - 2 * DAY }] }]);
    set("aihist", [
      { id: "hs1", kind: "explain", at: now - 2 * 36e5, qid: "m7", sub: "math" },
      { id: "hs2", kind: "hint", at: now - 5 * 36e5, qid: "r5", sub: "rw", n: 2 },
      { id: "hs3", kind: "similar", at: now - DAY - 3e6, qid: "m3", sub: "math", n: 5 },
      { id: "hs4", kind: "issue", at: now - DAY - 9e6, qid: "m12", sub: "math" },
      { id: "hs5", kind: "chat", at: now - 2 * DAY, qid: "r13", sub: "rw", text: "Why is B wrong if it also mentions the bees?" },
      { id: "hs6", kind: "session", at: now - 3 * DAY, sub: "both", n: 10 },
      { id: "hs7", kind: "explain", at: now - 4 * DAY, qid: "r2", sub: "rw" },
    ].map((h) => ({ ...h, ver: 1 })));
    set("sample", true);
  }

  return {
    kv, get, set, setup, user, logMinutes, addAttempt, allAttempts, skillMastery, domainMastery,
    diagResult, mockResults, latestEstimate, bestEstimate, streak, activeDays, weekMinutes, mistakes,
    bookmarks, isBookmarked, toggleBookmark, removeBookmarks, lessonState, setLesson, lastLesson, viewed,
    weakSkills, planWeek, planUpdate, addToPlan, vocabState, vocabGrade, vocabSetStatus, vocabDue,
    vocabReviewedToday, clearProgress, loadSample, isSample: () => get("sample", false),
  };
}
export type Engine = ReturnType<typeof createEngine>;

/* ---------- Formatting ---------- */
export const pct = (x: number | null | undefined) => (x == null ? "–" : Math.round(x * 100) + "%");
export const fmtClock = (s: number) => { s = Math.round(s); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
export const LOCALE: Record<string, string> = { en: "en-US", ru: "ru-RU", uz: "uz-Latn-UZ" };
const UZ_MON = ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"];
const UZ_MON_L = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const UZ_DAY = ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"];
/** Formats a date. Browsers lack Uzbek (Latin) month names, so those are filled in by hand. */
export const fmtDate = (d: Date | number | string, lang = "en", o: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" }) => {
  const x = new Date(d);
  if (lang !== "uz") return new Intl.DateTimeFormat(LOCALE[lang] || "en-US", o).format(x);
  return new Intl.DateTimeFormat("en-GB", { ...o, hourCycle: "h23" }).formatToParts(x).map((p) => {
    if (p.type === "month" && (o.month === "short" || o.month === "long" || o.month === "narrow")) return (o.month === "long" ? UZ_MON_L : UZ_MON)[x.getMonth()];
    if (p.type === "weekday") return o.weekday === "long" ? UZ_DAY[x.getDay()] : UZ_DAY[x.getDay()].slice(0, 2);
    if (p.type === "dayPeriod") return "";
    return p.value;
  }).join("").replace(/\s+/g, " ").trim();
};
