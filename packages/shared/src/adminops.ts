/* Admin operations (W-A08 to W-A13): translations, mock test blueprints, subscriptions, analytics and saved views.
   Translations and blueprints start from the app's real content and keep every change as a version in this browser.
   Subscribers and analytics use the labelled sample students. No payment provider is connected, so no payments,
   invoices or revenue figures are ever shown. Role checks only decide what the preview shows; the server must enforce them. */
import en from "./i18n/en.json";
import ru from "./i18n/ru.json";
import uz from "./i18n/uz.json";
import { DOMAINS, LESSONS } from "./content/curriculum";
import { MOCK, MODULE, DAY, type Engine } from "./engine";
import { adminState, adminStudents, audit, type AdminRole, type AdminStudent, type Plan } from "./admin";
import { adminQuestions, saveQuestion, validateQuestion, videoAssets, type QRec } from "./admincontent";
import type { Difficulty, MockType, Subject } from "./types";

/* ====================== Translations (W-A08) ====================== */
export type TLang = "ru" | "uz";
export type TStatus = "missing" | "machine" | "translating" | "review" | "approved";
export const TSTATUS: TStatus[] = ["missing", "machine", "translating", "review", "approved"];
export type TModule = "landing" | "onboarding" | "learning" | "exams" | "account" | "admin" | "explanations";
export const TMODULES: TModule[] = ["landing", "onboarding", "learning", "exams", "account", "admin", "explanations"];
const MOD_PREFIX: [TModule, string[]][] = [
  ["admin", ["adm", "adn", "aq", "qe", "ac", "le", "av", "cs", "at", "mb", "asb", "aa", "acn"]],
  ["exams", ["ai", "ap", "mi", "tm", "sq", "lh", "ps", "ex", "xr", "ec", "et", "ck", "mr", "mr2", "ea", "bal", "mk", "break", "exit", "mock", "sec", "calc", "desmos", "ref", "modules", "module", "instr", "unoff", "timed"]],
  ["account", ["sb", "nt", "notif", "hp", "sc", "ep", "dl", "ol", "profile", "as", "u", "pk", "privacy", "export", "dark", "display", "font"]],
  ["landing", ["nav", "h1", "hero", "math", "rw", "path", "learn", "practice", "improve", "feat", "f", "plan", "view", "pricing", "faq", "reg", "name", "email", "pw", "show", "hide", "sso", "e", "login", "secure", "new", "create", "fp", "back", "lang", "ui", "ct", "step", "cont", "st"]],
  ["onboarding", ["s", "tg", "cur", "your", "gap", "dt", "pick", "days", "day", "weeks", "week", "not", "rem", "prev", "next", "rt", "leg", "time", "pref", "weekly", "per", "need", "dg", "scope", "mins", "qs", "get", "rules", "start", "resume", "diag", "l", "q", "timer", "paused", "sub", "timeup", "done", "see", "to"]],
];
export function keyModule(k: string): TModule {
  if (!k.includes("_")) return "landing";
  const p = k.split("_")[0];
  for (const [m, ps] of MOD_PREFIX) if (ps.includes(p)) return m;
  return "learning";
}
export interface TItem { id: string; kind: "ui" | "q"; key: string; module: TModule; source: string; base: Record<TLang, string> }
type Msgs = Record<string, string>;
const EN = en as Msgs, RU = ru as Msgs, UZ = uz as Msgs;
let uiCache: TItem[] | null = null;
const uiItems = () => (uiCache ||= Object.keys(EN).map((k) => ({ id: "ui:" + k, kind: "ui" as const, key: k, module: keyModule(k), source: EN[k], base: { ru: RU[k] || "", uz: UZ[k] || "" } })));
/** Every translatable item: interface text and question explanations. */
export function translationItems(E: Engine): TItem[] {
  const qs = adminQuestions(E).filter((r) => r.status !== "archived").map((r) => ({
    id: "q:" + r.id, kind: "q" as const, key: r.id, module: "explanations" as TModule, source: r.data.steps.join("\n"),
    base: { ru: (r.data.stepsT?.ru || []).join("\n"), uz: (r.data.stepsT?.uz || []).join("\n") },
  }));
  return [...uiItems(), ...qs];
}
export interface THist { v: number; at: number; by: AdminRole; status: TStatus; text: string; note?: string }
export interface TRec { text: string; status: TStatus; translator?: string; reviewer?: string; note?: string; at: number; v: number; history: THist[] }
const tk = (id: string, l: TLang) => `${id}|${l}`;
const tStore = (E: Engine) => E.get<Record<string, TRec>>("admt", {});
/** Current text and status. Built-in Russian and Uzbek text was machine-written, so it starts as a machine draft that a person must review. */
export function tState(E: Engine, it: TItem, l: TLang, store = tStore(E)): { text: string; status: TStatus; rec?: TRec } {
  const rec = store[tk(it.id, l)];
  if (rec) return { text: rec.text, status: rec.status, rec };
  const b = it.base[l];
  return { text: b, status: b.trim() ? "machine" : "missing" };
}
export const tStoreOf = tStore;
export function saveTranslation(E: Engine, it: TItem, l: TLang, p: { text: string; status: TStatus; translator?: string; reviewer?: string; note?: string }) {
  const o = tStore(E), k = tk(it.id, l), cur = o[k], by = adminState(E).role, at = Date.now();
  const v = (cur?.v || 0) + 1;
  o[k] = { text: p.text, status: p.status, translator: p.translator, reviewer: p.reviewer, note: p.note, at, v, history: [...(cur?.history || []), { v, at, by, status: p.status, text: p.text, note: p.note }] };
  E.set("admt", o);
  audit(E, { action: "t_" + p.status, target: `${it.kind === "ui" ? it.key : "Q " + it.key} · ${l.toUpperCase()} v${v}`, reason: p.note });
  if (p.status === "approved" && it.kind === "q") {
    const r = adminQuestions(E).find((x) => x.id === it.key);
    if (r) saveQuestion(E, { ...r.data, stepsT: { ...r.data.stepsT, [l]: p.text.split("\n").map((s) => s.trim()).filter(Boolean) } }, r.status, "translation " + l.toUpperCase());
  }
  return o[k];
}
const vars = (s: string) => [...new Set(s.match(/\{[a-zA-Z0-9]+\}/g) || [])].sort();
const maths = (s: string) => (s.match(/\\\(.*?\\\)/g) || []).filter((m) => !/\s[^\s\\{}^_]{3,}\s/.test(m)).sort();
const tags = (s: string) => (s.match(/<\/?[a-z0-9]+/gi) || []).map((x) => x.toLowerCase()).sort();
/** Variables ({n}), math (\( \)) and markup in the source must survive translation unchanged. */
export function tChecks(src: string, txt: string) {
  const sv = vars(src), tv = vars(txt), sm = maths(src), tm = maths(txt);
  return {
    filled: txt.trim().length > 0,
    vars: sv.length === tv.length && sv.every((x, i) => x === tv[i]),
    missingVars: sv.filter((x) => !tv.includes(x)),
    math: sm.length === tm.length && sm.every((x, i) => x === tm[i]),
    tags: tags(src).join() === tags(txt).join(),
    lines: !src.includes("\n") || src.split("\n").length === txt.split("\n").filter((x) => x.trim()).length,
  };
}
/** Approved interface text, applied over the built-in text in this browser. */
export function approvedUi(E: Engine): { l: TLang; key: string; text: string }[] {
  return Object.entries(tStore(E)).filter(([k, r]) => k.startsWith("ui:") && r.status === "approved").map(([k, r]) => {
    const [id, l] = k.split("|"); return { l: l as TLang, key: id.slice(3), text: r.text };
  });
}
/** The locale file with approved changes merged in, for handing to developers. */
export function exportLocale(E: Engine, l: TLang): Msgs {
  const out: Msgs = { ...(l === "ru" ? RU : UZ) };
  for (const a of approvedUi(E)) if (a.l === l) out[a.key] = a.text;
  return out;
}

/* ====================== Mock test blueprints (W-A09) ====================== */
export interface BpModule { id: string; name: string; sub: Subject; q: number; min: number; calc: boolean }
export interface BpPool { domain: string; diff: "all" | Difficulty; approved: boolean; ru: boolean; uz: boolean }
export interface BpData { name: string; scope: MockType; modules: BpModule[]; nav: "linear" | "adaptive"; backNav: boolean; breakMin: number; showBreaks: boolean; pool: BpPool }
export type BpStatus = "draft" | "published" | "retired";
export interface BpVersion { v: number; status: BpStatus; at: number; by: string; data: BpData; note?: string }
export interface Blueprint { id: string; base?: MockType; versions: BpVersion[] }
const SUBS: Record<MockType, Subject[]> = { full: ["rw", "math"], math: ["math"], rw: ["rw"] };
export const scopeSubs = (s: MockType) => SUBS[s];
const mod = (sub: Subject, n: number): BpModule => ({ id: `${sub}${n}`, name: `${sub === "rw" ? "Reading & Writing" : "Math"} — Module ${n}`, sub, q: MODULE[sub].q, min: MODULE[sub].min, calc: sub === "math" });
export const defaultPool = (): BpPool => ({ domain: "all", diff: "all", approved: true, ru: false, uz: false });
const BP_NAMES: Record<MockType, string> = { full: "SAT Full Mock", math: "Math Section Test", rw: "Reading & Writing Section Test" };
export function newBpData(scope: MockType, name = BP_NAMES[scope]): BpData {
  return { name, scope, modules: SUBS[scope].flatMap((s) => [mod(s, 1), mod(s, 2)]), nav: "linear", backNav: true, breakMin: scope === "full" ? 10 : 0, showBreaks: true, pool: defaultPool() };
}
const BASE_BP_AT = new Date("2026-11-01T09:00:00Z").getTime();
const baseBps = (): Blueprint[] => (["full", "math", "rw"] as MockType[]).map((t) => ({ id: "BP-" + t.toUpperCase(), base: t, versions: [{ v: 1, status: "published", at: BASE_BP_AT, by: "seed", data: newBpData(t) }] }));
export function blueprints(E: Engine): Blueprint[] {
  const o = E.get<Record<string, Blueprint>>("admbp", {});
  const base = baseBps().map((b) => o[b.id] || b);
  const added = Object.values(o).filter((b) => !b.base).sort((a, b) => b.versions[0].at - a.versions[0].at);
  return [...base, ...added];
}
export const bpLatest = (b: Blueprint) => b.versions[b.versions.length - 1];
export const bpActive = (b: Blueprint) => [...b.versions].reverse().find((v) => v.status === "published") || null;
function putBp(E: Engine, b: Blueprint) { const o = E.get<Record<string, Blueprint>>("admbp", {}); o[b.id] = b; E.set("admbp", o); }
export function createBlueprint(E: Engine, scope: MockType, name: string) {
  const ids = new Set(blueprints(E).map((b) => b.id)); let n = 1;
  while (ids.has("BP-" + String(n).padStart(3, "0"))) n++;
  const b: Blueprint = { id: "BP-" + String(n).padStart(3, "0"), versions: [{ v: 1, status: "draft", at: Date.now(), by: adminState(E).role, data: newBpData(scope, name) }] };
  putBp(E, b); audit(E, { action: "bp_create", target: `${b.id} v1` }); return b;
}
/** Drafts are saved in place. A published version is locked: changes go into a new draft version. */
export function saveBpDraft(E: Engine, b: Blueprint, data: BpData) {
  const n: Blueprint = JSON.parse(JSON.stringify(b)), last = bpLatest(n);
  if (last.status !== "draft") throw new Error("locked");
  last.data = JSON.parse(JSON.stringify(data)); last.at = Date.now(); last.by = adminState(E).role;
  putBp(E, n); audit(E, { action: "bp_draft", target: `${b.id} v${last.v}` }); return n;
}
export function newBpVersion(E: Engine, b: Blueprint, from?: number) {
  const n: Blueprint = JSON.parse(JSON.stringify(b)), src = n.versions.find((v) => v.v === from) || bpLatest(n);
  const v = bpLatest(n).v + 1;
  n.versions.push({ v, status: "draft", at: Date.now(), by: adminState(E).role, data: JSON.parse(JSON.stringify(src.data)), note: from ? `from v${from}` : undefined });
  putBp(E, n); audit(E, { action: "bp_version", target: `${b.id} v${v}` }); return n;
}
export function publishBp(E: Engine, b: Blueprint) {
  const n: Blueprint = JSON.parse(JSON.stringify(b)), last = bpLatest(n);
  n.versions.forEach((v) => { if (v.status === "published") v.status = "retired"; });
  last.status = "published"; last.at = Date.now(); last.by = adminState(E).role;
  putBp(E, n); audit(E, { action: "bp_published", target: `${b.id} v${last.v}` }); return n;
}
/** Questions the blueprint may draw from. */
export function bpPool(E: Engine, d: BpData): QRec[] {
  const p = d.pool, subs = SUBS[d.scope];
  return adminQuestions(E).filter((r) => subs.includes(r.data.sub) && (p.approved ? r.status === "published" : r.status !== "archived")
    && (p.domain === "all" || r.data.domain === p.domain) && (p.diff === "all" || r.data.difficulty === p.diff)
    && (!p.ru || !!r.data.stepsT?.ru?.length) && (!p.uz || !!r.data.stepsT?.uz?.length));
}
export type CheckLevel = "ok" | "warn" | "fail";
export interface BpCheck { k: string; lv: CheckLevel; p?: Record<string, string | number> }
export function validateBlueprint(E: Engine, d: BpData): BpCheck[] {
  const pool = bpPool(E, d), subs = SUBS[d.scope], off = MOCK[d.scope];
  const q = d.modules.reduce((a, m) => a + m.q, 0), min = d.modules.reduce((a, m) => a + m.min, 0);
  const out: BpCheck[] = [];
  out.push({ k: "name", lv: d.name.trim().length >= 3 ? "ok" : "fail" });
  out.push({ k: "modules", lv: d.modules.length && d.modules.every((m) => m.q >= 1 && m.q <= 60 && m.min >= 1 && m.min <= 120 && m.name.trim()) ? "ok" : "fail" });
  out.push({ k: "scope", lv: d.modules.every((m) => subs.includes(m.sub)) && subs.every((s) => d.modules.some((m) => m.sub === s)) ? "ok" : "fail" });
  out.push({ k: "count", lv: q === off.q ? "ok" : "warn", p: { n: q, o: off.q } });
  out.push({ k: "time", lv: min === off.min ? "ok" : "warn", p: { n: min, o: off.min } });
  const firstMath = d.modules.findIndex((m) => m.sub === "math"), lastRw = d.modules.map((m) => m.sub).lastIndexOf("rw");
  out.push({ k: "order", lv: firstMath < 0 || lastRw < 0 || lastRw < firstMath ? "ok" : "warn" });
  out.push({ k: "calc", lv: d.modules.every((m) => (m.sub === "math" ? m.calc : !m.calc)) ? "ok" : "warn" });
  for (const s of subs) {
    const need = d.modules.filter((m) => m.sub === s).reduce((a, m) => a + m.q, 0), have = pool.filter((r) => r.data.sub === s).length;
    out.push({ k: "pool_" + s, lv: have >= need ? "ok" : "fail", p: { h: have, n: need } });
  }
  out.push({ k: "keys", lv: pool.every((r) => validateQuestion(r.data).answer) ? "ok" : "fail" });
  const missDom = subs.flatMap((s) => DOMAINS[s].filter((dm) => !pool.some((r) => r.data.domain === dm.id)));
  out.push({ k: "coverage", lv: missDom.length ? "warn" : "ok", p: { n: missDom.length } });
  out.push({ k: "diff", lv: subs.every((s) => (["e", "m", "h"] as Difficulty[]).every((x) => pool.some((r) => r.data.sub === s && r.data.difficulty === x))) ? "ok" : "warn" });
  out.push({ k: "routing", lv: d.nav === "adaptive" ? "fail" : "ok" });
  return out;
}

/* ====================== Subscriptions (W-A11) ====================== */
/** Plan features: [label key, free, plus, pro]. Values are translation keys, or "-" for not included. */
export const PLAN_ROWS: [string, string, string, string][] = [
  ["sb_f_bank", "sb_v_limited", "sb_v_full", "sb_v_full"],
  ["sb_f_mock", "sb_v_2m", "sb_v_20m", "sb_v_unl"],
  ["sb_f_ai", "sb_v_limited", "sb_v_200m", "sb_v_unl"],
  ["sb_f_an", "sb_v_basic", "sb_v_adv", "sb_v_advi"],
  ["sb_f_off", "-", "sb_v_lessons", "sb_v_all"],
];
export const PLAN_MOCK_LIMIT: Record<Plan, number | null> = { free: 2, plus: 20, pro: null };
export const PLAN_LIST: Plan[] = ["free", "plus", "pro"];
export type SubStatus = "none" | "active" | "past_due" | "canceling" | "canceled";
export interface Subscriber extends AdminStudent { sub: SubStatus; period: "month" | "year" | null; renewal: number | null; pending?: SubRequest }
export interface SubRequest { id: string; key: string; sid: string; kind: "cancel" | "refund"; reason: string; at: number; role: AdminRole; state: "pending" }
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };
export const subRequests = (E: Engine) => E.get<SubRequest[]>("admsubreq", []);
/** Sample subscription details derived from each sample student. Renewal dates are sample values, not provider data. */
export function subscribers(E: Engine, now = Date.now()): Subscriber[] {
  const req = subRequests(E);
  return adminStudents(E).map((s) => {
    const pending = req.find((r) => r.sid === s.id);
    if (s.plan === "free") return { ...s, sub: "none" as SubStatus, period: null, renewal: null, pending };
    const h = hash(s.id), period = h < 0.2 ? "year" : "month", len = (period === "year" ? 365 : 30) * DAY;
    let renewal = s.joined; while (renewal <= now) renewal += len;
    const sub: SubStatus = pending?.kind === "cancel" ? "canceling" : h > 0.93 ? "canceled" : h > 0.88 ? "past_due" : "active";
    return { ...s, sub, period, renewal, pending };
  });
}
/** Records a cancellation request for the payment provider. The same request twice is ignored (idempotent). */
export function requestSub(E: Engine, s: Subscriber, kind: SubRequest["kind"], reason: string): { dup: boolean; req: SubRequest } {
  const all = subRequests(E), key = `${kind}:${s.id}:${s.renewal ?? 0}`;
  const ex = all.find((r) => r.key === key);
  if (ex) return { dup: true, req: ex };
  const req: SubRequest = { id: "REQ-" + Date.now().toString(36).toUpperCase(), key, sid: s.id, kind, reason, at: Date.now(), role: adminState(E).role, state: "pending" };
  E.set("admsubreq", [req, ...all]);
  audit(E, { action: "sub_" + kind, target: s.id, reason });
  return { dup: false, req };
}

/* ====================== Analytics (W-A12) ====================== */
export interface Learning { lessons: number; mathQ: number; mathC: number; rwQ: number; rwC: number; mocks: { at: number; rw: number; math: number }[] }
/** Sample learning records for a sample student, derived from the same seed so figures stay consistent. */
export function sampleLearning(s: AdminStudent): Learning {
  let x = Math.floor(hash(s.id + "L") * 2147483646) + 1; const r = () => (x = (x * 48271) % 2147483647) / 2147483647;
  const live = LESSONS.filter((l) => !l.soon).length;
  const lessons = s.answered === 0 ? 0 : Math.min(live, Math.floor(r() * (live + 1.6)));
  const mathQ = Math.round(s.answered * (0.35 + r() * 0.3)), rwQ = s.answered - mathQ;
  const lvl = 0.45 + r() * 0.35;
  const mathC = Math.round(mathQ * Math.min(0.95, lvl + (r() - 0.5) * 0.1)), rwC = Math.round(rwQ * Math.min(0.95, lvl + (r() - 0.4) * 0.1));
  const mocks = Array.from({ length: s.mocks }, (_, i) => {
    const at = s.joined + ((s.last - s.joined) * (i + 1)) / (s.mocks + 0.5), g = i * 15;
    const sc = (b: number) => Math.max(200, Math.min(800, Math.round((b + g + (r() - 0.5) * 60) / 10) * 10));
    return { at, rw: sc(300 + lvl * 450), math: sc(290 + lvl * 460) };
  });
  return { lessons, mathQ, mathC, rwQ, rwC, mocks };
}
export const lessonsLive = () => LESSONS.filter((l) => !l.soon).length;

/* ====================== Admin center (W-A13) ====================== */
export interface SavedView { id: string; name: string; path: string; at: number }
const DEFAULT_VIEWS: SavedView[] = [
  { id: "sv1", name: "acn_dv_1", path: "/admin/questions?st=review", at: BASE_BP_AT },
  { id: "sv2", name: "acn_dv_2", path: "/admin/translations?lang=ru&status=review", at: BASE_BP_AT },
  { id: "sv3", name: "acn_dv_3", path: "/admin/subscriptions?tab=subscribers&plan=pro", at: BASE_BP_AT },
];
export const savedViews = (E: Engine) => E.get<SavedView[]>("admsv", DEFAULT_VIEWS);
export function saveView(E: Engine, name: string, path: string) {
  const v = { id: "sv" + Date.now().toString(36), name: name.trim(), path, at: Date.now() };
  E.set("admsv", [v, ...savedViews(E).filter((x) => x.path !== path)].slice(0, 12)); audit(E, { action: "view_save", target: v.name }); return v;
}
export const removeView = (E: Engine, id: string) => E.set("admsv", savedViews(E).filter((v) => v.id !== id));
/** Real review queue and alert counts from this browser's admin data. */
export function centerCounts(E: Engine) {
  const st = tStore(E), items = translationItems(E);
  const tRev = Object.values(st).filter((r) => r.status === "review").length;
  const missing = { ru: 0, uz: 0 }, machine = { ru: 0, uz: 0 };
  for (const it of items) for (const l of ["ru", "uz"] as TLang[]) { const s = tState(E, it, l, st).status; if (s === "missing") missing[l]++; if (s === "machine") machine[l]++; }
  const ld = E.get<Record<string, { status: string }>>("adml", {});
  return {
    qReview: adminQuestions(E).filter((r) => r.status === "review").length,
    lReview: Object.values(ld).filter((d) => d.status === "review").length,
    vReview: videoAssets(E).filter((v) => v.status === "review").length,
    tReview: tRev, missing, machine,
    bpDrafts: blueprints(E).filter((b) => bpLatest(b).status === "draft").length,
    subPending: subRequests(E).length,
  };
}
