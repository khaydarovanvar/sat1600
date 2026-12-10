/* Helpers for screens W-S40 to W-S46 and AI-01 to AI-13. Everything is computed from the learner's own saved data. */
import { BANK } from "./content/questions";
import { DAY, daysTo, dkey, mockItems, MODULE, MOCK, type Engine } from "./engine";
import { VOCAB } from "./content/vocabulary";
import type { AppNotice, Attempt, DiagState, ExamSession, MistakeCat, MockType, Subject, Ticket } from "./types";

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
