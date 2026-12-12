/* Helpers for screens W-S40 to W-S46 and AI-01 to AI-13. Everything is computed from the learner's own saved data. */
import { BANK } from "./content/questions";
import { DAY, daysTo, dkey, mockItems, MODULE, MOCK, SKILL, type Engine } from "./engine";
import { VOCAB } from "./content/vocabulary";
import type { AppNotice, Attempt, DiagState, Difficulty, ExamSession, Lang, MistakeCat, MockRecord, MockType, Subject, Ticket } from "./types";

/* ---------- Pacing ---------- */
/** Official Digital SAT pace: module minutes divided by module questions. */
export const TARGET_MS: Record<Subject, number> = {
  rw: (MODULE.rw.min * 60000) / MODULE.rw.q,
  math: (MODULE.math.min * 60000) / MODULE.math.q,
};
export const paceBand = (ms: number, sub: Subject): "ok" | "slow" | "over" =>
  ms <= TARGET_MS[sub] ? "ok" : ms <= TARGET_MS[sub] * 1.5 ? "slow" : "over";

/* ---------- Mistake categories (AI-10) ---------- */
export const MCATS: MistakeCat[] = ["concept", "calc", "misread", "strategy", "reasoning", "time", "guess", "none"];
export const MCAT_COLOR: Record<MistakeCat, string> = {
  concept: "#078443", calc: "#E5A927", misread: "#3B82C4", strategy: "#7C4DDB", reasoning: "#C0362C", time: "#E07A1F", guess: "#5E6B65", none: "#C9D3CE",
};
const FROM_ETAG: Record<string, MistakeCat> = { c: "calc", k: "concept", r: "misread", t: "time" };
/** The student's own classification wins; otherwise the W-S20 tag; otherwise a time-based suggestion. */
export function mistakeCat(E: Engine, a: Pick<Attempt, "qid" | "ms">): { cat: MistakeCat; by: "you" | "auto" | "none" } {
  const own = E.get<Record<string, MistakeCat>>("mcat", {})[a.qid];
  if (own) return { cat: own, by: "you" };
  const tag = E.get<Record<string, string>>("etag", {})[a.qid];
  if (tag && FROM_ETAG[tag]) return { cat: FROM_ETAG[tag], by: "you" };
  const q = BANK[a.qid];
  if (q && a.ms > TARGET_MS[q.sub] * 1.5) return { cat: "time", by: "auto" };
  return { cat: "none", by: "none" };
}
export const setMistakeCat = (E: Engine, qid: string, c: MistakeCat) => {
  const m = E.get<Record<string, MistakeCat>>("mcat", {}); m[qid] = c; E.set("mcat", m);
};

/* ---------- Timed exam session ---------- */
export function newExam(t: MockType): ExamSession {
  const first = MOCK[t].sections[0];
  return {
    id: "x" + Date.now(), t, items: mockItems(t), sec: 0, i: 0, ans: {}, mk: {}, times: {}, chg: {}, skip: {},
    endsAt: Date.now() + MODULE[first].min * 60000, left: MODULE[first].min * 60000, phase: "q", started: Date.now(), used: 0, split: 0.6, tools: true, tt: "g",
  };
}
export const examLeft = (s: ExamSession) => (s.endsAt ? Math.max(0, s.endsAt - Date.now()) : s.left);
export const examModule = (s: ExamSession) => s.items.filter((id) => BANK[id].sub === MOCK[s.t].sections[s.sec]);

/* ---------- Support tickets (W-S45, W-S46) ---------- */
export const tickets = (E: Engine) => E.get<Ticket[]>("tickets", []).sort((a, b) => b.created - a.created);
export function saveTicket(E: Engine, t: Ticket) {
  const all = E.get<Ticket[]>("tickets", []).filter((x) => x.id !== t.id); all.push(t); E.set("tickets", all);
}
export function newTicket(E: Engine, o: { subject: string; cat: string; text: string; files?: Ticket["msgs"][number]["files"] }): Ticket {
  const used = new Set(E.get<Ticket[]>("tickets", []).map((x) => x.id));
  let id = ""; do id = "SAT-" + (1000 + Math.floor(Math.random() * 9000)); while (used.has(id));
  const t: Ticket = { id, subject: o.subject, cat: o.cat, status: "open", created: Date.now(), msgs: [{ from: "you", text: o.text, at: Date.now(), files: o.files, queued: typeof navigator !== "undefined" && !navigator.onLine }] };
  saveTicket(E, t); return t;
}

/* ---------- Notifications (W-S41) ---------- */
/** Notices are derived from real activity; read state is kept separately. */
export function notices(E: Engine): AppNotice[] {
  const out: AppNotice[] = [], now = Date.now();
  const dg = E.get<DiagState | null>("diag", null);
  if (dg?.submitted) out.push({ id: "diag", cat: "learning", key: "nt_diag", at: dg.submittedAt || now, to: "/results" });
  for (const m of E.mockResults()) out.push({ id: "mock" + m.id, cat: "mock", key: "nt_mock", vars: { t: m.t }, at: m.at, to: `/exam-results?id=${m.id}` });
  const ex = E.get<ExamSession | null>("examsess", null);
  if (ex) out.push({ id: "exam" + ex.id, cat: "mock", key: "nt_exam", vars: { t: ex.t }, at: ex.started, to: `/exam/${ex.t}` });
  const st = E.setup(), d = new Date();
  if (st.studyDays?.includes(d.getDay()) && !E.get<Record<string, number>>("act", {})[dkey(d)]) {
    const at = new Date(); at.setHours(+(st.studyReminder || "19:00").split(":")[0] || 19, 0, 0, 0);
    if (at.getTime() <= now) out.push({ id: "study" + dkey(d), cat: "learning", key: "nt_study", vars: { m: st.minutes || 45 }, at: at.getTime(), to: "/planner" });
  }
  const due = E.vocabDue().length;
  if (due) out.push({ id: "voc" + dkey(d), cat: "learning", key: "nt_vocab", vars: { n: due }, at: new Date(d).setHours(8, 0, 0, 0), to: "/flashcards" });
  const left = daysTo(st.examDate);
  if (left != null && left >= 0 && left <= 7) out.push({ id: "examday" + st.examDate, cat: "learning", key: "nt_examday", vars: { n: left }, at: new Date(d).setHours(7, 0, 0, 0), to: "/planner" });
  for (const t of tickets(E)) out.push({ id: "tk" + t.id, cat: "account", key: "nt_ticket", vars: { id: t.id }, at: t.created, to: `/support/${t.id}` });
  const u = E.user();
  for (const m of E.get<{ id: string; cat: string; title: Record<Lang, string>; body: Record<Lang, string>; at: number }[]>("inbox", []))
    out.push({ id: m.id, cat: m.cat === "marketing" ? "learning" : (m.cat as AppNotice["cat"]), key: "nt_admin", at: m.at, to: "/notifications", text: { title: m.title, body: m.body } });
  if (u.pendingEmail) out.push({ id: "email" + u.pendingEmail, cat: "account", key: "nt_email", vars: { e: u.pendingEmail }, at: E.get("emailAt", now), to: "/profile/edit" });
  return out.filter((n) => n.at <= now + DAY).sort((a, b) => b.at - a.at);
}
export const readMap = (E: Engine) => E.get<Record<string, boolean>>("nread", {});
export const unreadCount = (E: Engine) => { const r = readMap(E); return notices(E).filter((n) => !r[n.id]).length; };
export function markRead(E: Engine, ids: string[], v = true) {
  const r = readMap(E); for (const id of ids) { if (v) r[id] = true; else delete r[id]; } E.set("nread", r);
}

/* ---------- Content sizes (W-S42, W-S44) ---------- */
export const vocabCount = VOCAB.length;

/* ---------- Exam report (AI-05, AI-06, AI-07) ---------- */
export type QStatus = "ok" | "bad" | "un";
export interface ExamRow { id: string; n: number; sub: Subject; domain: string; skill: string; st: QStatus; ch?: number; ms: number; mk: boolean; chg: number; pace: "ok" | "slow" | "over" | "none" }
export interface SubReport { sub: Subject; n: number; ok: number; bad: number; un: number; acc: number; ms: number; avg: number; over: number }
export interface GroupTally { id: string; sub: Subject; n: number; ok: number; acc: number }
/** Everything here is counted from the saved answers of one mock test. */
export function examReport(rec: MockRecord) {
  const subs = MOCK[rec.t].sections;
  const rows: ExamRow[] = [];
  const cnt: Record<string, number> = {};
  for (const id of rec.items) {
    const q = BANK[id]; if (!q) continue;
    cnt[q.sub] = (cnt[q.sub] || 0) + 1;
    const ch = rec.ans[id], ms = rec.times?.[id] || 0;
    rows.push({ id, n: cnt[q.sub], sub: q.sub, domain: q.domain, skill: q.skill, st: ch == null ? "un" : ch === q.answer ? "ok" : "bad", ch, ms,
      mk: !!rec.mk?.[id], chg: rec.chg?.[id] || 0, pace: ms ? paceBand(ms, q.sub) : "none" });
  }
  const sec: SubReport[] = subs.map((s) => {
    const r = rows.filter((x) => x.sub === s), ok = r.filter((x) => x.st === "ok").length, bad = r.filter((x) => x.st === "bad").length;
    const ms = r.reduce((a, x) => a + x.ms, 0), timed = r.filter((x) => x.ms > 0).length;
    return { sub: s, n: r.length, ok, bad, un: r.length - ok - bad, acc: r.length ? ok / r.length : 0, ms, avg: timed ? ms / timed : 0, over: r.filter((x) => x.pace === "over").length };
  });
  const group = (key: "domain" | "skill") => {
    const m: Record<string, GroupTally> = {};
    for (const x of rows) { const k = x[key]; m[k] ??= { id: k, sub: x.sub, n: 0, ok: 0, acc: 0 }; m[k].n++; if (x.st === "ok") m[k].ok++; }
    return Object.values(m).map((g) => ({ ...g, acc: g.ok / g.n }));
  };
  const domains = group("domain"), skills = group("skill");
  const timed = rows.filter((x) => x.ms > 0);
  return {
    rows, sec, domains, skills,
    total: { n: rows.length, ok: rows.filter((x) => x.st === "ok").length, bad: rows.filter((x) => x.st === "bad").length, un: rows.filter((x) => x.st === "un").length,
      avg: timed.length ? timed.reduce((a, x) => a + x.ms, 0) / timed.length : 0, changed: rows.filter((x) => x.chg > 0).length, marked: rows.filter((x) => x.mk).length },
    strengths: domains.filter((d) => d.n >= 2 && d.acc >= 0.75).sort((a, b) => b.acc - a.acc || b.n - a.n),
    // Skills seen at least twice come first, so one unlucky question doesn't top the list.
    priorities: skills.filter((d) => d.acc < 0.7).sort((a, b) => Number(b.n >= 2) - Number(a.n >= 2) || a.acc - b.acc || b.n - a.n),
    slowest: timed.slice().sort((a, b) => b.ms - a.ms).slice(0, 5),
  };
}
export type ExamReport = ReturnType<typeof examReport>;

/* ---------- AI practice (AI-08, AI-09) ---------- */
export interface AiCfg {
  sub: Subject | "both"; skills: string[]; diff: Difficulty[]; n: number; min: number;
  lang: Lang; mode: "guided" | "balanced" | "indep"; hints: "need" | "wrong" | "off"; calc: boolean;
}
export const AI_DEFAULT: AiCfg = { sub: "both", skills: [], diff: ["e", "m"], n: 10, min: 30, lang: "en", mode: "balanced", hints: "need", calc: true };
/** kind "ai": a live AI reply (text). kind "off": the AI wasn't used; text holds the reason (signin, limit, busy) or is empty. */
export interface AiMsg { r: "me" | "ai"; kind: "text" | "hint" | "explain" | "steps" | "why" | "off" | "ai"; text?: string; n?: number }
export interface AiSession {
  id: string; cfg: AiCfg; ids: string[]; i: number; started: number; el: number;
  ans: Record<string, number>; done: Record<string, boolean>; hints: Record<string, number>; mk: Record<string, boolean>;
  times: Record<string, number>; chat: Record<string, AiMsg[]>; notes: string; finished?: number;
}
/** Picks questions that match the setup. "Both" alternates subjects so the mix stays balanced. Never repeats a question. */
export function planAi(cfg: AiCfg, seed = Date.now()) {
  let s = seed % 2147483647 || 1; const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
  const subs: Subject[] = cfg.sub === "both" ? ["math", "rw"] : [cfg.sub];
  const pool = (sub: Subject) => Object.values(BANK).filter((q) => q.sub === sub && (!cfg.diff.length || cfg.diff.includes(q.difficulty))
    && (!cfg.skills.length || cfg.skills.includes(q.skill) || !cfg.skills.some((k) => SKILL[k]?.sub === sub)))
    .map((q) => ({ q, r: rnd() })).sort((a, b) => a.r - b.r).map((x) => x.q.id);
  const pools = subs.map(pool);
  const avail = pools.reduce((a, p) => a + p.length, 0);
  const want: Record<string, number> = {};
  if (subs.length === 2) { want.math = Math.ceil(cfg.n / 2); want.rw = Math.floor(cfg.n / 2); } else want[subs[0]] = cfg.n;
  // If one subject runs short, the other fills in.
  subs.forEach((sb, k) => { const short = Math.max(0, want[sb] - pools[k].length); if (short && subs.length === 2) { const o = subs[1 - k]; want[o] += short; } });
  const picked = subs.map((sb, k) => pools[k].slice(0, Math.min(want[sb], pools[k].length)));
  const ids: string[] = []; const L = Math.max(...picked.map((p) => p.length));
  for (let i = 0; i < L; i++) for (const p of picked) if (p[i]) ids.push(p[i]);
  const dist: Record<string, number> = {};
  for (const id of ids) { const q = BANK[id]; dist[q.sub] = (dist[q.sub] || 0) + 1; dist["d_" + q.difficulty] = (dist["d_" + q.difficulty] || 0) + 1; }
  return { ids: ids.slice(0, cfg.n), avail, dist };
}
export function newAiSession(cfg: AiCfg): AiSession {
  const { ids } = planAi(cfg);
  return { id: "ai" + Date.now(), cfg, ids, i: 0, started: Date.now(), el: 0, ans: {}, done: {}, hints: {}, mk: {}, times: {}, chat: {}, notes: "" };
}
