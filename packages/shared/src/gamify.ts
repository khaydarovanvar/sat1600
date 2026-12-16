/* Gamification: XP, levels, achievements, leaderboard, competitions and battles.
 * Your own numbers always come from your recorded learning. Other students, teams and
 * past competition results are labelled samples until accounts and a database exist. */
import { lcXpItems } from "./lc";
import type { Engine } from "./engine";
import { DAY, LES, SKILL, dkey, secEst } from "./engine";
import { BANK } from "./content/questions";
import type { L3, Subject, Question, Attempt } from "./types";

/* ---------- XP and levels ---------- */
export const XP = { correct: 25, wrong: 5, lesson: 200, mock: 500, vocab: 5, battleWin: 150, battleDraw: 100, battleLoss: 60, comp: 400 } as const;
export type XpKind = "q" | "lesson" | "mock" | "vocab" | "battle" | "comp" | "sample";
export interface XpEvent { at: number; xp: number; kind: XpKind; sub?: Subject }

/** XP needed to reach a level: grows with the level, so early levels come quickly. */
export const levelStart = (l: number) => Math.round((1250 * (l - 1) ** 2) / 9);
export const levelOf = (xp: number) => Math.max(1, Math.floor(1 + Math.sqrt((Math.max(0, xp) * 9) / 1250)));
export function levelInfo(xp: number) {
  const l = levelOf(xp), a = levelStart(l), b = levelStart(l + 1);
  return { level: l, from: a, to: b, into: xp - a, need: b - xp, pct: (xp - a) / (b - a) };
}

export interface Battle {
  id: string; at: number; mode: "1v1" | "team" | "friend"; fmt: BattleFmt; sub: Subject | "mixed";
  opp: string; bot: boolean; you: number; them: number; items: string[]; ans: Record<string, number>; times: Record<string, number>;
  oppAns: Record<string, boolean>; dur: number; ranked: boolean; dr: number; sample?: boolean;
}
export interface CompResult { id: string; at: number; items: string[]; ans: Record<string, number>; dur: number; score: number; acc: number; rank?: number; of?: number; sample?: boolean }
export interface CompState { reg: Record<string, number>; done: Record<string, CompResult> }

/** Every XP-earning event, oldest first. Each question counts once per day so repeats can't farm XP. */
export function xpEvents(E: Engine): XpEvent[] {
  const ev: XpEvent[] = [], seen = new Set<string>();
  for (const a of E.allAttempts()) {
    const q = BANK[a.qid]; if (!q) continue;
    const k = a.qid + dkey(a.at); if (seen.has(k)) continue; seen.add(k);
    ev.push({ at: a.at, xp: a.ok ? XP.correct : XP.wrong, kind: "q", sub: q.sub });
  }
  for (const m of E.get<{ at: number }[]>("mocks", [])) ev.push({ at: m.at, xp: XP.mock, kind: "mock" });
  const les = E.get<Record<string, { done: boolean; at?: number }>>("les", {});
  for (const id in les) if (les[id].done) ev.push({ at: les[id].at || Date.now(), xp: XP.lesson, kind: "lesson", sub: SKILL[LES[id]?.skill]?.sub });
  for (const i of lcXpItems(E)) ev.push({ at: i.at, xp: XP.lesson, kind: "lesson", sub: i.sub });
  const vr = E.get<Record<string, number>>("vrev", {});
  for (const d in vr) ev.push({ at: new Date(d + "T12:00:00").getTime(), xp: vr[d] * XP.vocab, kind: "vocab", sub: "rw" });
  for (const b of battles(E)) ev.push({ at: b.at, xp: b.you > b.them ? XP.battleWin : b.you === b.them ? XP.battleDraw : XP.battleLoss, kind: "battle" });
  for (const r of Object.values(compState(E).done)) ev.push({ at: r.at, xp: XP.comp, kind: "comp" });
  const extra = E.get<number>("gm_sample_xp", 0);
  if (extra) ev.push({ at: Date.now() - 200 * DAY, xp: extra, kind: "sample" });
  return ev.sort((a, b) => a.at - b.at);
}
export type Period = "week" | "month" | "year" | "all";
export const PERIOD_DAYS: Record<Period, number> = { week: 7, month: 30, year: 365, all: 1e5 };
export function xpSum(ev: XpEvent[], o: { since?: number; until?: number; sub?: Subject } = {}) {
  let s = 0;
  for (const e of ev) if ((o.since == null || e.at >= o.since) && (o.until == null || e.at < o.until) && (!o.sub || e.sub === o.sub)) s += e.xp;
  return s;
}

/* ---------- Achievements (all from your own record) ---------- */
export interface Achv { id: string; icon: string; goal: number; have: number; done: boolean; unit?: "%"; p?: number }
export function achievements(E: Engine): Achv[] {
  const at = E.allAttempts(), now = Date.now();
  const mathOk = at.filter((a) => a.ok && BANK[a.qid]?.sub === "math").length;
  const rwN = at.filter((a) => BANK[a.qid]?.sub === "rw").length;
  const last = at.slice(-30), acc = last.length ? last.filter((a) => a.ok).length / last.length : 0;
  const days = new Set(at.filter((a) => a.at >= now - 7 * DAY).map((a) => dkey(a.at))).size;
  const A = (id: string, icon: string, goal: number, have: number, done = have >= goal): Achv => ({ id, icon, goal, have: Math.min(have, goal), done });
  return [
    A("math", "sigma", 50, mathOk),
    { id: "acc", icon: "target", goal: 90, have: Math.round(acc * 100), done: last.length >= 30 && acc >= ACC_RULE, unit: "%", p: 30 },
    A("consistent", "calendar", 4, days),
    A("reading", "book", 30, rwN),
  ];
}
export const ACC_RULE = 0.9;

/* ---------- Leaderboard (sample peers + you) ---------- */
export type Scope = "global" | "country" | "school" | "class" | "friends";
export interface Peer { id: string; name: string; country: string; school: string; cls: string; friend: boolean; xp: number; week: number; month: number; year: number; math: number; acc: number; hue: number }
const TOP: [string, number, number][] = [
  ["Ali K.", 128400, 97], ["Dilorom S.", 124200, 96], ["Temur B.", 121900, 95], ["Sevinch A.", 118300, 97], ["Azizbek R.", 116870, 95],
  ["Timur M.", 114300, 94], ["Madina T.", 112100, 93], ["Javohir B.", 109800, 92], ["Sofia K.", 107600, 96], ["Bekzod S.", 104500, 91],
];
const FIRST = ["Aziza", "Bobur", "Kamila", "Diyor", "Nigora", "Sardor", "Laylo", "Jasur", "Malika", "Otabek", "Zarina", "Shohruh", "Nodira", "Islom", "Rayhona", "Ulugbek", "Asel", "Daniyar", "Aruzhan", "Erlan", "Elif", "Mehmet", "Anya", "Ivan", "Priya", "Rohan", "Mira", "Lucas", "Amina", "Farrukh"];
export const COUNTRIES = ["Uzbekistan", "Kazakhstan", "Kyrgyzstan", "Tajikistan", "Turkey", "India", "Russia", "USA"];
export function peers(): Peer[] {
  let seed = 4242; const r = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const out: Peer[] = [];
  for (let i = 0; i < 64; i++) {
    const top = TOP[i];
    const name = top ? top[0] : `${FIRST[i % FIRST.length]} ${String.fromCharCode(65 + Math.floor(r() * 26))}.`;
    const xp = top ? top[1] : Math.round((100000 * Math.pow(0.939, i - 9) + r() * 900) / 10) * 10;
    const country = i < 40 ? (r() < 0.7 ? "Uzbekistan" : COUNTRIES[1 + Math.floor(r() * 3)]) : COUNTRIES[Math.floor(r() * COUNTRIES.length)];
    const week = Math.round((900 + r() * 3200) / 10) * 10;
    out.push({
      id: "P" + (1000 + i), name, country, school: r() < 0.3 ? "S1" : "S" + (2 + Math.floor(r() * 4)), cls: r() < 0.5 ? "C1" : "C2", friend: r() < 0.14,
      xp, week, month: Math.round((week * (3.2 + r() * 1.4)) / 10) * 10, year: Math.round((xp * (0.45 + r() * 0.35)) / 10) * 10,
      math: 0.4 + r() * 0.25, acc: top ? top[2] / 100 : 0.78 + r() * 0.16, hue: Math.floor(r() * 360),
    });
  }
  return out;
}
export interface Row { id: string; name: string; you?: boolean; level: number; xp: number; acc: number | null; change: number; hue: number; total: number }
export function yourStats(E: Engine) {
  const ev = xpEvents(E), now = Date.now(), at = E.allAttempts();
  const recent = at.slice(-100), acc = recent.length ? recent.filter((a) => a.ok).length / recent.length : null;
  return { ev, total: xpSum(ev), acc, now, at };
}
/** Rows for a scope/subject/period, ranked by XP earned in that period. Change = places gained vs the same period a week earlier. */
export function board(E: Engine, o: { scope: Scope; sub: "all" | Subject; period: Period; country: string }): Row[] {
  const me = yourStats(E), now = me.now, P = peers(), d = PERIOD_DAYS[o.period];
  const subXp = (p: Peer, v: number) => (o.sub === "all" ? v : Math.round((o.sub === "math" ? p.math : 1 - p.math) * v / 10) * 10);
  const pv = (p: Peer) => (o.period === "week" ? p.week : o.period === "month" ? p.month : o.period === "year" ? p.year : p.xp);
  const inScope = (p: Peer) => o.scope === "global" || (o.scope === "country" && p.country === o.country) || (o.scope === "school" && p.school === "S1") || (o.scope === "class" && p.school === "S1" && p.cls === "C1") || (o.scope === "friends" && p.friend);
  const list = P.filter(inScope);
  const mine = (until: number) => xpSum(me.ev, { since: o.period === "all" ? undefined : until - d * DAY, until, sub: o.sub === "all" ? undefined : o.sub });
  const rows: (Row & { prev: number })[] = list.map((p) => {
    const v = subXp(p, pv(p)), prev = subXp(p, o.period === "all" ? p.xp - p.week : Math.round(pv(p) * (0.82 + ((p.hue % 30) / 100))));
    return { id: p.id, name: p.name, level: levelOf(p.xp), xp: v, acc: p.acc, change: 0, hue: p.hue, total: p.xp, prev };
  });
  rows.push({ id: "you", name: "", you: true, level: levelOf(me.total), xp: mine(now), acc: me.acc, change: 0, hue: 150, total: me.total, prev: mine(now - 7 * DAY) });
  const prevRank = new Map([...rows].sort((a, b) => b.prev - a.prev).map((r, i) => [r.id, i + 1]));
  rows.sort((a, b) => b.xp - a.xp || (a.you ? -1 : 1));
  return rows.map((r, i) => ({ ...r, change: (prevRank.get(r.id) || i + 1) - (i + 1) }));
}

/* ---------- Leagues and battle rating ---------- */
export const LEAGUES = [
  { id: "bronze", min: 0 }, { id: "silver", min: 1000 }, { id: "gold", min: 1500 },
  { id: "platinum", min: 2000 }, { id: "diamond", min: 3000 }, { id: "master", min: 3500 },
] as const;
export function league(r: number) {
  let i = 0; for (let k = 0; k < LEAGUES.length; k++) if (r >= LEAGUES[k].min) i = k;
  const lo = LEAGUES[i].min, hi = LEAGUES[i + 1]?.min ?? null;
  const div = hi == null ? 0 : 3 - Math.min(2, Math.floor(((r - lo) / (hi - lo)) * 3));
  return { i, id: LEAGUES[i].id, div, next: LEAGUES[i + 1]?.id ?? null, nextAt: hi, toNext: hi == null ? 0 : hi - r };
}
export const START_RATING = 1000;
export const battles = (E: Engine) => E.get<Battle[]>("battles", []);
export function rating(E: Engine) { return battles(E).reduce((r, b) => r + (b.ranked ? b.dr : 0), START_RATING); }
export function battleStats(E: Engine) {
  const l = battles(E), w = l.filter((b) => b.you > b.them).length, ls = l.filter((b) => b.you < b.them).length;
  return { n: l.length, w, l: ls, d: l.length - w - ls, rate: l.length ? w / l.length : null, rating: rating(E) };
}
export type BattleFmt = "quick" | "standard" | "ranked";
export const FORMATS: Record<BattleFmt, { q: number; min: number }> = { quick: { q: 5, min: 5 }, standard: { q: 10, min: 15 }, ranked: { q: 20, min: 30 } };
export function pickQuestions(sub: Subject | "mixed", n: number, seed = Date.now(), avoid: string[] = []) {
  let s = seed % 2147483647 || 7; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const pool = Object.values(BANK).filter((q) => (sub === "mixed" || q.sub === sub) && !q.passage?.includes("<table"));
  const fresh = pool.filter((q) => !avoid.includes(q.id)), use = fresh.length >= n ? fresh : pool;
  const arr = [...use].sort(() => r() - 0.5).slice(0, n);
  if (sub === "mixed") arr.sort((a, b) => (a.sub === b.sub ? 0 : a.sub === "math" ? -1 : 1));
  return arr.map((q) => q.id);
}
/** Practice opponent: answers each question with a probability set by its rating and the question's difficulty. */
export function botAnswers(items: string[], botRating: number, seed: number) {
  let s = seed % 2147483647 || 11; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const base = Math.min(0.92, Math.max(0.35, 0.3 + botRating / 4000));
  const adj: Record<string, number> = { e: 0.1, m: 0, h: -0.12 };
  const out: Record<string, { ok: boolean; sec: number }> = {};
  for (const id of items) { const q = BANK[id]; out[id] = { ok: r() < base + (adj[q?.difficulty as string] || 0), sec: 25 + Math.floor(r() * 60) }; }
  return out;
}
export const eloDelta = (you: number, opp: number, score: 0 | 0.5 | 1, k = 32) => Math.round(k * (score - 1 / (1 + 10 ** ((opp - you) / 400))));
export function saveBattle(E: Engine, b: Omit<Battle, "id" | "dr">, oppRating: number) {
  const r = rating(E), sc = b.you > b.them ? 1 : b.you === b.them ? 0.5 : 0;
  const rec: Battle = { ...b, id: "B" + b.at.toString(36).toUpperCase(), dr: b.ranked ? eloDelta(r, oppRating, sc as 0 | 0.5 | 1) : 0 };
  for (const id of b.items) if (b.ans[id] != null) E.addAttempt({ qid: id, ch: b.ans[id], ms: (b.times[id] || 0) * 1000, at: b.at, src: "practice" });
  E.set("battles", [rec, ...battles(E)].slice(0, 300));
  return rec;
}
export function inviteCode(E: Engine, fresh = false) {
  let c = E.get<string>("gm_invite", "");
  if (!c || fresh) { c = "SAT1600-" + String(1000 + Math.floor(Math.random() * 9000)); E.set("gm_invite", c); }
  return c;
}

/* ---------- Competitions ---------- */
export interface Comp {
  id: string; title: L3; sub: Subject | "both"; q: number; min: number; diff: "mixed" | "advanced"; fmt: "individual" | "team";
  start: number; end: number; art: "math" | "rw" | "cup" | "team" | "live"; parts: number; teamSize?: [number, number]; featured?: boolean; rolling?: boolean;
}
const at = (iso: string) => new Date(iso).getTime();
export function competitions(now = Date.now()): Comp[] {
  const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
  return [
    { id: "monthly-dec", featured: true, title: { en: "SAT1600 Monthly Championship", ru: "Ежемесячный чемпионат SAT1600", uz: "SAT1600 oylik chempionati" }, sub: "both", q: 44, min: 134, diff: "advanced", fmt: "individual", start: at("2026-12-20T00:00:00"), end: at("2026-12-27T23:59:00"), art: "cup", parts: 12540 },
    { id: "math-weekly", title: { en: "SAT Math Weekly Challenge", ru: "Еженедельный вызов SAT Math", uz: "SAT Math haftalik musobaqasi" }, sub: "math", q: 20, min: 40, diff: "mixed", fmt: "individual", start: at("2026-12-16T16:00:00"), end: at("2026-12-16T22:00:00"), art: "math", parts: 3210 },
    { id: "rw-sprint", title: { en: "Reading & Writing Sprint", ru: "Спринт Reading & Writing", uz: "Reading & Writing sprinti" }, sub: "rw", q: 20, min: 35, diff: "mixed", fmt: "individual", start: at("2026-12-18T16:00:00"), end: at("2026-12-18T22:00:00"), art: "rw", parts: 2870 },
    { id: "monthly-cup", title: { en: "SAT1600 Monthly Cup", ru: "Ежемесячный кубок SAT1600", uz: "SAT1600 oylik kubogi" }, sub: "both", q: 44, min: 70, diff: "advanced", fmt: "individual", start: at("2026-12-27T15:00:00"), end: at("2026-12-27T21:00:00"), art: "cup", parts: 4120 },
    { id: "school-team", title: { en: "School Team Championship", ru: "Командный чемпионат школ", uz: "Maktab jamoalari chempionati" }, sub: "both", q: 30, min: 60, diff: "mixed", fmt: "team", teamSize: [3, 5], start: at("2027-01-10T10:00:00"), end: at("2027-01-10T18:00:00"), art: "team", parts: 620 },
    { id: "daily-sprint", rolling: true, title: { en: "Daily Practice Sprint", ru: "Ежедневный тренировочный спринт", uz: "Kundalik mashq sprinti" }, sub: "both", q: 10, min: 15, diff: "mixed", fmt: "individual", start: d0.getTime(), end: d0.getTime() + DAY - 60000, art: "live", parts: 430 },
    { id: "cup-nov", title: { en: "November SAT1600 Cup", ru: "Ноябрьский кубок SAT1600", uz: "SAT1600 noyabr kubogi" }, sub: "both", q: 44, min: 70, diff: "advanced", fmt: "individual", start: at("2026-11-28T15:00:00"), end: at("2026-11-28T21:00:00"), art: "cup", parts: 3980 },
    { id: "math-oct", title: { en: "October Math Challenge", ru: "Октябрьский вызов по математике", uz: "Oktabr matematika musobaqasi" }, sub: "math", q: 20, min: 40, diff: "mixed", fmt: "individual", start: at("2026-10-24T16:00:00"), end: at("2026-10-24T22:00:00"), art: "math", parts: 2640 },
    { id: "rw-sep", title: { en: "September Reading & Writing Sprint", ru: "Сентябрьский спринт Reading & Writing", uz: "Sentabr Reading & Writing sprinti" }, sub: "rw", q: 20, min: 35, diff: "mixed", fmt: "individual", start: at("2026-09-26T16:00:00"), end: at("2026-09-26T22:00:00"), art: "rw", parts: 2310 },
  ];
}
export type CompStatus = "upcoming" | "live" | "completed";
export const compStatus = (c: Comp, now = Date.now()): CompStatus => (now < c.start ? "upcoming" : now <= c.end ? "live" : "completed");
export const compState = (E: Engine) => E.get<CompState>("comps", { reg: {}, done: {} });
export function register(E: Engine, id: string, on: boolean) {
  const s = compState(E), c = competitions().find((x) => x.id === id);
  if (!c || compStatus(c) === "completed" || c.fmt === "team") throw new Error("closed");
  if (on) s.reg[id] = Date.now(); else { if (compStatus(c) !== "upcoming") throw new Error("started"); delete s.reg[id]; }
  E.set("comps", s);
}
/** Unofficial estimate on the SAT scale from accuracy in each subject. */
export function compScore(items: string[], ans: Record<string, number>) {
  const by: Record<string, { n: number; c: number }> = {};
  for (const id of items) { const q = BANK[id]; const t = (by[q.sub] ||= { n: 0, c: 0 }); t.n++; if (ans[id] === q.answer) t.c++; }
  const n = items.length, c = items.filter((id) => ans[id] === BANK[id].answer).length;
  const score = Object.values(by).reduce((s, t) => s + secEst(t.c / t.n), 0);
  return { score, acc: n ? c / n : 0, c, n };
}
export function finishComp(E: Engine, id: string, items: string[], ans: Record<string, number>, times: Record<string, number>, dur: number) {
  const s = compState(E), { score, acc } = compScore(items, ans), now = Date.now();
  for (const q of items) if (ans[q] != null) E.addAttempt({ qid: q, ch: ans[q], ms: (times[q] || 0) * 1000, at: now, src: "practice" });
  const key = resultKey({ id, rolling: competitions(now).find((c) => c.id === id)?.rolling }, now);
  s.done[key] = { id, at: now, items, ans, dur, score, acc };
  s.reg[id] ||= now; E.set("comps", s);
  return key;
}
export const resultKey = (c: Pick<Comp, "id" | "rolling">, at = Date.now()) => (c.rolling ? c.id + ":" + dkey(at) : c.id);
export const doneFor = (s: CompState, c: Comp) => s.done[resultKey(c)];

/* ---------- Teams (sample until accounts exist) ---------- */
export const TEAMS = [
  { id: "falcons", name: "Green Falcons", players: 5, rating: 2310, form: [1, 1, 0, 1, 1] },
  { id: "eagles", name: "Golden Eagles", players: 4, rating: 2245, form: [1, 0, 1, 1, 0] },
];
export const FRIENDS = [{ name: "Madina K.", level: 17 }, { name: "Diyor M.", level: 19 }, { name: "Sofia R.", level: 16 }, { name: "Timur S.", level: 18 }];

/* ---------- Sample data for the gamification pages (only with the labelled sample mode) ---------- */
export function loadGameSample(E: Engine) {
  let seed = 9071; const r = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const now = Date.now(), l: Battle[] = [];
  const names = ["Timur S.", "Madina K.", "Diyor M.", "Sofia R."], subs: (Subject | "mixed")[] = ["math", "rw", "math", "mixed"];
  const score = [[5, 3], [5, 2], [2, 5], [4, 3]];
  let wins = 0, losses = 0;
  for (let i = 0; i < 110; i++) {
    const first = i < 4, win = first ? score[i][0] > score[i][1] : wins < 86 && (losses >= 24 || r() < 0.78);
    if (win) wins++; else losses++;
    const you = first ? score[i][0] : win ? 4 + Math.floor(r() * 2) : 1 + Math.floor(r() * 3);
    const them = first ? score[i][1] : win ? Math.max(0, you - 1 - Math.floor(r() * 3)) : you + 1 + Math.floor(r() * 2);
    const dr = first ? [24, 20, -12, 18][i] : win ? 14 + Math.floor(r() * 12) : -(8 + Math.floor(r() * 8));
    l.push({ id: "SB" + i, at: now - (first ? i * 0.6 + 0.2 : 2 + i * 1.2) * DAY, mode: "1v1", fmt: "quick", sub: first ? subs[i] : r() < 0.5 ? "math" : "rw",
      opp: first ? names[i] : FIRST[Math.floor(r() * FIRST.length)] + " " + String.fromCharCode(65 + Math.floor(r() * 26)) + ".", bot: false,
      you, them, items: [], ans: {}, times: {}, oppAns: {}, dur: 300, ranked: true, dr, sample: true });
  }
  const sum = l.reduce((s, b) => s + b.dr, 0); l[l.length - 1].dr += 2480 - START_RATING - sum;
  /* The latest sample battle has real questions so its breakdown and review can be opened. */
  const items = pickQuestions("math", 5, 77), b0 = l[0];
  b0.items = items; b0.dur = 262;
  items.forEach((id, k) => { b0.ans[id] = BANK[id].answer; b0.times[id] = 40 + k * 7; b0.oppAns[id] = k < 3; });
  E.set("battles", l);
  const done: Record<string, CompResult> = {
    "cup-nov": { id: "cup-nov", at: at("2026-11-28T18:10:00"), items: [], ans: {}, dur: 0, score: 1480, acc: 0.92, rank: 56, of: 3980, sample: true },
    "math-oct": { id: "math-oct", at: at("2026-10-24T18:00:00"), items: [], ans: {}, dur: 0, score: 720, acc: 0.88, rank: 132, of: 2640, sample: true },
    "rw-sep": { id: "rw-sep", at: at("2026-09-26T18:00:00"), items: [], ans: {}, dur: 0, score: 690, acc: 0.85, rank: 210, of: 2310, sample: true },
  };
  E.set<CompState>("comps", { reg: { "math-weekly": now - DAY, "monthly-dec": now - 2 * DAY, "cup-nov": at("2026-11-20T10:00:00"), "math-oct": at("2026-10-20T10:00:00"), "rw-sep": at("2026-09-20T10:00:00") }, done });
  E.set("gm_sample_xp", 0);
  const have = xpSum(xpEvents(E));
  E.set("gm_sample_xp", Math.max(0, 42750 - have));
}
export const GAME_KEYS = ["battles", "comps", "gm_sample_xp", "gm_invite", "gm_country"];
export type { Question, Attempt };
