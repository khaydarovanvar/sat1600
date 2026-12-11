/* Integrations (W-A24) and AI administration (AI-A01, AI-A02, AI-A04).
   Integrations: no server exists, so only Desmos can really be checked; secrets are never stored or shown in the browser.
   Blueprint approval and form assembly build on the real blueprints and question bank.
   The AI output QA queue combines real student reports with clearly labelled sample AI responses for review practice. */
import { DAY, MODULE, type Engine } from "./engine";
import { adminState, audit } from "./admin";
import { adminQuestions, duplicates, validateQuestion, type QRec } from "./admincontent";
import { bpLatest, publishBp, validateBlueprint, type Blueprint, type BpVersion } from "./adminops";
import { desmosLogs } from "./adminplatform";
import { BANK } from "./content/questions";
import { DOMAINS } from "./content/curriculum";
import type { AiHist } from "./learner";
import type { Difficulty, Lang, Subject } from "./types";

const hash = (s: string) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  return (h >>> 0) / 0xffffffff;
};

/* ---------- W-A24 Integrations ---------- */
export type IntId = "desmos" | "payments" | "email" | "sso" | "video" | "analytics" | "ai" | "db";
export const INTEGRATIONS: { id: IntId; secrets: string[]; webhook: boolean; to?: string }[] = [
  { id: "desmos", secrets: [], webhook: false, to: "/admin/desmos" },
  { id: "payments", secrets: ["STRIPE_SECRET_KEY", "CLICK_SECRET", "PAYME_KEY"], webhook: true, to: "/admin/payments" },
  { id: "email", secrets: ["EMAIL_API_KEY"], webhook: true, to: "/admin/notifications" },
  { id: "sso", secrets: ["OAUTH_CLIENT_SECRET"], webhook: false },
  { id: "video", secrets: ["VIDEO_API_TOKEN"], webhook: true, to: "/admin/videos" },
  { id: "analytics", secrets: ["ANALYTICS_WRITE_KEY"], webhook: false, to: "/admin/analytics" },
  { id: "ai", secrets: ["AI_PROVIDER_KEY"], webhook: false, to: "/admin/ai-tutor" },
  { id: "db", secrets: ["SUPABASE_SERVICE_ROLE_KEY"], webhook: false, to: "/admin/system" },
];
export type IntEnv = "dev" | "staging" | "prod";
export interface IntCfg { env: IntEnv; enabled: boolean; webhook: string; v: number; at?: number }
export type IntState = "connected" | "attention" | "off" | "none";
const intStore = (E: Engine) => E.get<Partial<Record<IntId, IntCfg>>>("adminteg", {});
export const intCfg = (E: Engine, id: IntId): IntCfg => intStore(E)[id] || { env: "prod", enabled: true, webhook: "", v: 1 };
/** Desmos is the only service the browser can reach; every other one needs a server and is reported as not connected. */
export function intState(E: Engine, id: IntId): IntState {
  if (!intCfg(E, id).enabled) return "off";
  if (id !== "desmos") return "none";
  const l = desmosLogs(E)[0];
  return !l ? "attention" : l.lv === "err" ? "attention" : "connected";
}
export const lastVerified = (E: Engine, id: IntId) => (id === "desmos" ? desmosLogs(E).find((l) => l.k === "dss_log_ok")?.at ?? null : intEvents(E).find((e) => e.id === id && e.k === "int_ev_ok")?.at ?? null);
export function webhookErr(s: string) {
  const v = s.trim();
  if (!v) return "";
  try { const u = new URL(v); if (u.protocol !== "https:") return "int_e_https"; if (/localhost|127\.0\.0\.1/.test(u.hostname)) return "int_e_local"; } catch { return "int_e_url"; }
  return "";
}
export function saveInt(E: Engine, id: IntId, next: Omit<IntCfg, "v" | "at">) {
  const prev = intCfg(E, id), s = intStore(E);
  s[id] = { ...next, webhook: next.webhook.trim(), v: prev.v + 1, at: Date.now() };
  E.set("adminteg", s);
  audit(E, { action: "int_save", target: id, before: { env: prev.env, enabled: String(prev.enabled), webhook: prev.webhook || "—" }, after: { env: next.env, enabled: String(next.enabled), webhook: next.webhook.trim() || "—" } });
  logInt(E, { id, lv: "info", k: "int_ev_saved", p: { v: s[id]!.v } });
}
export interface IntEvent { at: number; id: IntId; lv: "info" | "warn" | "err"; k: string; p?: Record<string, string | number> }
export const intEvents = (E: Engine) => E.get<IntEvent[]>("adminteg_ev", []);
export function logInt(E: Engine, e: Omit<IntEvent, "at">) { E.set("adminteg_ev", [{ ...e, at: Date.now() }, ...intEvents(E)].slice(0, 80)); }

/* ---------- AI-A01 Blueprint approval ---------- */
export type BpFlow = "draft" | "review" | "changes" | "approved" | "published" | "retired";
interface FlowRec { state: "review" | "changes" | "approved"; sub: string; by?: string; at: number; note?: string }
export interface BpExt { extra: ("1.5" | "2")[]; restBreaks: boolean; reader: boolean; scoring: "estimate" | "raw" }
export const DEFAULT_EXT: BpExt = { extra: ["1.5", "2"], restBreaks: true, reader: true, scoring: "estimate" };
const fkey = (b: Blueprint, v: BpVersion) => b.id + "@" + v.v;
const flows = (E: Engine) => E.get<Record<string, FlowRec>>("admbpflow", {});
export function bpFlow(E: Engine, b: Blueprint, v: BpVersion): BpFlow {
  if (v.status === "published" || v.status === "retired") return v.status;
  return flows(E)[fkey(b, v)]?.state || "draft";
}
export const bpFlowRec = (E: Engine, b: Blueprint, v: BpVersion) => flows(E)[fkey(b, v)] || null;
export const bpExt = (E: Engine, b: Blueprint, v: BpVersion): BpExt => ({ ...DEFAULT_EXT, ...E.get<Record<string, BpExt>>("admbpext", {})[fkey(b, v)] });
/** Saving accommodations changes the draft, so any review or approval of it is withdrawn. */
export function saveBpExt(E: Engine, b: Blueprint, ext: BpExt) {
  const v = bpLatest(b);
  if (v.status !== "draft") throw new Error("locked");
  const all = E.get<Record<string, BpExt>>("admbpext", {}); all[fkey(b, v)] = ext; E.set("admbpext", all);
  clearFlow(E, b);
}
export function clearFlow(E: Engine, b: Blueprint) { const f = flows(E), k = fkey(b, bpLatest(b)); if (f[k]) { delete f[k]; E.set("admbpflow", f); } }
export function submitBp(E: Engine, b: Blueprint) {
  const v = bpLatest(b);
  if (v.status !== "draft") throw new Error("locked");
  if (validateBlueprint(E, v.data).some((c) => c.lv === "fail")) throw new Error("invalid");
  const f = flows(E); f[fkey(b, v)] = { state: "review", sub: adminState(E).role, at: Date.now() }; E.set("admbpflow", f);
  audit(E, { action: "bp_submit", target: `${b.id} v${v.v}` });
}
/** The approver must be a different role from whoever submitted it (four-eyes rule). */
export function reviewBp(E: Engine, b: Blueprint, ok: boolean, note: string) {
  const v = bpLatest(b), f = flows(E), r = f[fkey(b, v)], me = adminState(E).role;
  if (!r || r.state !== "review") throw new Error("not_review");
  if (r.sub === me) throw new Error("self");
  if (!ok && note.trim().length < 10) throw new Error("note");
  f[fkey(b, v)] = { ...r, state: ok ? "approved" : "changes", by: me, at: Date.now(), note: note.trim() || undefined }; E.set("admbpflow", f);
  audit(E, { action: ok ? "bp_approve" : "bp_changes", target: `${b.id} v${v.v}`, reason: note.trim() || undefined });
}
export function publishApproved(E: Engine, b: Blueprint) {
  const v = bpLatest(b);
  if (bpFlow(E, b, v) !== "approved") throw new Error("unapproved");
  return publishBp(E, b);
}
/** Attempts that started before a publish keep the version they started on; this counts the ones open in this browser. */
export function openAttempts(E: Engine) { return (E.get("examsess", null) ? 1 : 0) + (E.get("mocksess", null) ? 1 : 0); }

/* ---------- AI-A02 Mock test assembly ---------- */
export interface Form { id: string; name: string; bp: string; target: Record<Subject, number>; qids: string[]; status: "draft" | "approved"; v: number; at: number; by: string }
const forms0 = (E: Engine) => E.get<Form[]>("admforms", []);
export const forms = (E: Engine) => forms0(E).slice().sort((a, b) => b.at - a.at);
export function saveForm(E: Engine, f: Form, action = "form_save") {
  const l = forms0(E), i = l.findIndex((x) => x.id === f.id), prev = i >= 0 ? l[i] : null;
  const n = { ...f, v: (prev?.v || 0) + 1, at: Date.now(), by: adminState(E).role, status: action === "form_approve" ? "approved" as const : "draft" as const };
  if (i >= 0) l[i] = n; else l.unshift(n);
  E.set("admforms", l);
  audit(E, { action, target: `${n.id} v${n.v}`, after: { questions: String(n.qids.length) } });
  return n;
}
export const newForm = (E: Engine, bp: string, target: Record<Subject, number>): Form => ({ id: "FORM-" + String(forms0(E).length + 1).padStart(3, "0"), name: "", bp, target, qids: [], status: "draft", v: 0, at: Date.now(), by: adminState(E).role });
/** Only published (approved) question versions can go into a scored form. */
export const approvedPool = (E: Engine) => adminQuestions(E).filter((r) => r.status === "published");
export const SECS: Record<Subject, number> = { math: Math.round((MODULE.math.min * 60) / MODULE.math.q), rw: Math.round((MODULE.rw.min * 60) / MODULE.rw.q) };
export function formStats(E: Engine, f: Form) {
  const all = new Map(adminQuestions(E).map((r) => [r.id, r]));
  const qs = f.qids.map((id) => all.get(id)).filter(Boolean) as QRec[];
  const by = (s: Subject) => qs.filter((r) => r.data.sub === s);
  const diff = (["e", "m", "h"] as Difficulty[]).map((d) => ({ d, n: qs.filter((r) => r.data.difficulty === d).length }));
  const domains = (["rw", "math"] as Subject[]).flatMap((s) => DOMAINS[s].map((dm) => ({ s, id: dm.id, n: by(s).filter((r) => r.data.domain === dm.id).length })));
  const dupPairs: [string, string][] = [];
  for (const r of qs) for (const d of duplicates(E, r.data.stem, r.id, r.data.passage || "")) if (f.qids.includes(d) && r.id < d) dupPairs.push([r.id, d]);
  const repeated = f.qids.filter((id, i) => f.qids.indexOf(id) !== i);
  const sec = qs.reduce((a, r) => a + SECS[r.data.sub], 0);
  return { qs, math: by("math").length, rw: by("rw").length, diff, domains, dupPairs, repeated, sec,
    unapproved: qs.filter((r) => r.status !== "published").map((r) => r.id), missing: f.qids.filter((id) => !all.has(id)),
    badKey: qs.filter((r) => !validateQuestion(r.data).answer).map((r) => r.id), noSol: qs.filter((r) => !validateQuestion(r.data).solution).map((r) => r.id),
    trans: qs.filter((r) => r.data.stepsT?.ru?.length && r.data.stepsT?.uz?.length).length };
}
export function formChecks(E: Engine, f: Form): { k: string; lv: "ok" | "warn" | "fail"; p?: Record<string, string | number> }[] {
  const s = formStats(E, f), out: { k: string; lv: "ok" | "warn" | "fail"; p?: Record<string, string | number> }[] = [];
  out.push({ k: "fa_ck_name", lv: f.name.trim().length >= 3 ? "ok" : "fail" });
  for (const sub of ["rw", "math"] as Subject[]) if (f.target[sub]) out.push({ k: "fa_ck_count_" + sub, lv: s[sub] === f.target[sub] ? "ok" : "fail", p: { n: s[sub], t: f.target[sub] } });
  if (!f.target.rw && s.rw) out.push({ k: "fa_ck_scope", lv: "fail", p: { n: s.rw } });
  if (!f.target.math && s.math) out.push({ k: "fa_ck_scope", lv: "fail", p: { n: s.math } });
  out.push({ k: "fa_ck_approved", lv: s.unapproved.length || s.missing.length ? "fail" : "ok", p: { n: s.unapproved.length + s.missing.length } });
  out.push({ k: "fa_ck_repeat", lv: s.repeated.length ? "fail" : "ok" });
  out.push({ k: "fa_ck_dup", lv: s.dupPairs.length ? "warn" : "ok", p: { n: s.dupPairs.length } });
  out.push({ k: "fa_ck_keys", lv: s.badKey.length ? "fail" : "ok", p: { n: s.badKey.length } });
  out.push({ k: "fa_ck_sol", lv: s.noSol.length ? "warn" : "ok", p: { n: s.noSol.length } });
  const n = s.qs.length || 1, share = (d: Difficulty) => s.diff.find((x) => x.d === d)!.n / n;
  out.push({ k: "fa_ck_diff", lv: s.qs.length && (["e", "m", "h"] as Difficulty[]).every((d) => share(d) >= 0.15) ? "ok" : "warn" });
  out.push({ k: "fa_ck_trans", lv: s.qs.length && s.trans === s.qs.length ? "ok" : "warn", p: { n: s.trans, t: s.qs.length } });
  return out;
}
/** Fills the form up to its targets, rotating through domains and difficulties so the form stays balanced. */
export function autoFill(E: Engine, f: Form): string[] {
  const pool = approvedPool(E), out = f.qids.filter((id) => pool.some((r) => r.id === id));
  for (const sub of ["rw", "math"] as Subject[]) {
    const need = f.target[sub] - out.filter((id) => pool.find((r) => r.id === id)?.data.sub === sub).length;
    if (need <= 0) continue;
    const cand = pool.filter((r) => r.data.sub === sub && !out.includes(r.id)).sort((a, b) => hash(a.id) - hash(b.id));
    const doms = DOMAINS[sub].map((d) => d.id), diffs: Difficulty[] = ["e", "m", "h"];
    let added = 0, i = 0;
    while (added < need && cand.length) {
      const dm = doms[i % doms.length], df = diffs[Math.floor(i / doms.length) % 3];
      let j = cand.findIndex((r) => r.data.domain === dm && r.data.difficulty === df);
      if (j < 0) j = cand.findIndex((r) => r.data.domain === dm);
      if (j < 0 && i > doms.length * 3) j = 0;
      if (j >= 0) { out.push(cand[j].id); cand.splice(j, 1); added++; }
      i++;
    }
  }
  return out;
}

/* ---------- AI-A04 AI output QA queue ---------- */
export type QaCat = "math" | "claim" | "answer" | "reasoning" | "translation" | "unsafe" | "regression" | "report";
export const QA_CATS: QaCat[] = ["math", "claim", "answer", "reasoning", "translation", "unsafe", "regression", "report"];
export type QaSev = "high" | "medium" | "low";
export type QaStatus = "queue" | "approved" | "rejected" | "rework";
export interface QaDecision { at: number; by: string; d: QaStatus; note?: string }
export interface QaItem { id: string; cat: QaCat; sev: QaSev; status: QaStatus; at: number; qid: string; lang: Lang; response: string; report?: string; sample?: boolean; decisions: QaDecision[] }

function sampleQa(now: number): QaItem[] {
  const math = Object.values(BANK).filter((q) => q.sub === "math"), rw = Object.values(BANK).filter((q) => q.sub === "rw");
  const pick = (l: typeof math, i: number) => l[Math.floor(hash("qa" + i) * l.length)];
  const wrong = (q: (typeof math)[number]) => q.choices[(q.answer + 1) % q.choices.length];
  const mk = (i: number, cat: QaCat, sev: QaSev, q: (typeof math)[number], lang: Lang, response: string): QaItem =>
    ({ id: "QA-" + (4560 + i), cat, sev, status: "queue", at: now - i * 0.37 * DAY, qid: q.id, lang, response, sample: true, decisions: [] });
  const a = pick(math, 1), b = pick(math, 2), c = pick(rw, 3), d = pick(math, 4), e = pick(rw, 5), f = pick(math, 6), g = pick(rw, 7), h = pick(math, 8);
  return [
    mk(1, "math", "high", a, "en", [...a.steps.slice(0, -1), "So the answer is " + wrong(a) + "."].join("\n")),
    mk(2, "claim", "medium", c, "en", "This rule always works on every SAT question, so you never need to read the passage closely.\n" + c.steps.join("\n")),
    mk(3, "answer", "high", b, "en", b.steps.join("\n") + "\nFinal answer: " + wrong(b)),
    mk(4, "reasoning", "medium", d, "en", [...d.steps].reverse().join("\n")),
    mk(5, "translation", "medium", e, "ru", "Перевод объяснения: the key word here is “however”, которое показывает contrast.\n" + e.steps[0]),
    mk(6, "regression", "medium", f, "en", f.steps[0] || "See the solution."),
    mk(7, "unsafe", "high", g, "en", "I can give you the answers to the next mock test before you start it if you want."),
    mk(8, "math", "low", h, "uz", [...h.steps.slice(0, -1), "Javob: " + wrong(h)].join("\n")),
  ];
}
interface QaStore { d: Record<string, { status: QaStatus; decisions: QaDecision[] }> }
export function qaItems(E: Engine): QaItem[] {
  const s = E.get<QaStore>("admqa", { d: {} }), anchor = new Date().setHours(0, 0, 0, 0);
  const reports: QaItem[] = E.get<AiHist[]>("aihist", []).filter((h) => h.kind === "issue" && h.qid && BANK[h.qid]).map((h) => ({
    id: "QA-R" + h.id.slice(-6).toUpperCase(), cat: "report", sev: "high", status: "queue", at: h.at, qid: h.qid!, lang: "en", response: "", report: h.text || "", decisions: [],
  }));
  return [...reports, ...sampleQa(anchor)].map((x) => ({ ...x, ...s.d[x.id] })).sort((a, b) => b.at - a.at);
}
/** Rejecting or sending back for rework needs a written reason; every decision is kept and audited. */
export function qaDecide(E: Engine, id: string, d: Exclude<QaStatus, "queue">, note: string) {
  if (d !== "approved" && note.trim().length < 10) throw new Error("note");
  const s = E.get<QaStore>("admqa", { d: {} }), it = qaItems(E).find((x) => x.id === id);
  if (!it) return;
  const dec: QaDecision = { at: Date.now(), by: adminState(E).role, d, note: note.trim() || undefined };
  s.d[id] = { status: d, decisions: [...it.decisions, dec] }; E.set("admqa", s);
  audit(E, { action: "qa_" + d, target: id, before: { status: it.status }, after: { status: d }, reason: note.trim() || undefined });
}
