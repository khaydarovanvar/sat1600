/* Platform admin data (W-A19 to W-A23): notification campaigns, AI tutor configuration, Desmos settings,
   platform settings and system health.
   Nothing here talks to a server. Settings are saved in this browser with versions and audit entries so the
   workflows can be tried; delivery services, the AI provider and the database are reported as not connected. */
import { DAY, type Engine } from "./engine";
import { adminStudents, audit, contentStats, type AdminRole, type Plan } from "./admin";
import { BANK } from "./content/questions";
import type { Lang } from "./types";
import en from "./i18n/en.json";
import ru from "./i18n/ru.json";
import uz from "./i18n/uz.json";

const hash = (s: string) => {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  return (h >>> 0) / 0xffffffff;
};
const LANGS: Lang[] = ["en", "ru", "uz"];
const L3 = (en: string, ru = "", uz = ""): Record<Lang, string> => ({ en, ru, uz });

/* ---------- W-A19 Notification campaigns ---------- */
export type Channel = "inapp" | "email" | "push";
export const CHANNELS: Channel[] = ["inapp", "email", "push"];
export type NCat = "learning" | "mock" | "account" | "billing" | "marketing";
export const NCATS: NCat[] = ["learning", "mock", "account", "billing", "marketing"];
export type CmpStatus = "draft" | "scheduled" | "queued" | "sent" | "paused" | "canceled";
export const CMP_STATUS: CmpStatus[] = ["draft", "scheduled", "queued", "sent", "paused", "canceled"];
export interface Audience { plans: Plan[]; active: boolean; langs: Lang[] }
export interface Campaign {
  id: string; name: string; cat: NCat; channels: Channel[]; aud: Audience; title: Record<Lang, string>; body: Record<Lang, string>;
  status: CmpStatus; created: number; edited: number; when?: number; sentAt?: number; tested?: number; n?: number; by: AdminRole | string; sample?: boolean;
}
/** Marketing needs explicit opt-in; service messages (account, billing, learning) go to everyone who matches. */
export const needsConsent = (c: NCat) => c === "marketing";
export const hasConsent = (id: string) => hash(id + "mk") < 0.58;
export const emptyAudience = (): Audience => ({ plans: ["free", "plus", "pro"], active: true, langs: ["en", "ru", "uz"] });

export function audienceOf(E: Engine, a: Audience, cat: NCat) {
  const m = adminStudents(E).filter((s) => a.plans.includes(s.plan) && a.langs.includes(s.lang) && (!a.active || s.status === "active"));
  const ok = needsConsent(cat) ? m.filter((s) => hasConsent(s.id)) : m;
  return { matched: m.length, reach: ok.length, noConsent: m.length - ok.length };
}

function sampleCampaigns(now: number): Campaign[] {
  const mk = (i: number, o: Partial<Campaign>): Campaign => ({
    id: "CMP-" + (1040 + i), name: "", cat: "learning", channels: ["inapp"], aud: emptyAudience(), title: L3(""), body: L3(""),
    status: "sent", created: now - (12 - i) * DAY, edited: now - (12 - i) * DAY, by: "ADM-001", sample: true, ...o,
  });
  return [
    mk(1, { name: "New SAT Math course", cat: "learning", channels: ["inapp", "email"], status: "sent", sentAt: now - 9 * DAY, tested: now - 9 * DAY,
      title: L3("New SAT Math course", "Новый курс SAT Math", "Yangi SAT Math kursi"), body: L3("New lessons on linear equations are ready.", "Новые уроки по линейным уравнениям готовы.", "Chiziqli tenglamalar bo‘yicha yangi darslar tayyor.") }),
    mk(2, { name: "Mock test reminder", cat: "mock", channels: ["push"], status: "sent", sentAt: now - 6 * DAY, tested: now - 6 * DAY,
      title: L3("Time for a mock test", "Время для пробного теста", "Sinov testi vaqti"), body: L3("A full mock test is a good check this week.", "Полный пробный тест — хорошая проверка на этой неделе.", "Bu hafta to‘liq sinov testi yaxshi tekshiruv bo‘ladi.") }),
    mk(3, { name: "Plan renewal notice", cat: "billing", channels: ["email"], aud: { plans: ["plus", "pro"], active: true, langs: ["en", "ru", "uz"] }, status: "sent", sentAt: now - 4 * DAY, tested: now - 4 * DAY,
      title: L3("Your plan renews soon", "Ваш план скоро продлится", "Tarifingiz tez orada yangilanadi"), body: L3("Check your billing details before renewal.", "Проверьте платёжные данные перед продлением.", "Yangilanishdan oldin to‘lov ma’lumotlarini tekshiring.") }),
    mk(4, { name: "Platform update v2.4", cat: "account", channels: ["inapp"], status: "scheduled", when: now + 3 * DAY, tested: now - DAY,
      title: L3("What's new in SAT1600", "Что нового в SAT1600", "SAT1600 da nima yangi"), body: L3("Offline downloads and a new study planner.", "Офлайн-загрузки и новый план занятий.", "Oflayn yuklab olish va yangi o‘quv rejasi.") }),
    mk(5, { name: "Study tips (weekly)", cat: "marketing", channels: ["email"], status: "draft",
      title: L3("3 study tips for this week", "3 совета по учёбе на неделю", "Bu hafta uchun 3 ta o‘quv maslahati"), body: L3("Short sessions every day beat one long session.", "", "") }),
  ];
}
interface NStore { list: Campaign[]; edits: Record<string, Partial<Campaign>>; tests: number[] }
const nStore = (E: Engine) => E.get<NStore>("admnotif", { list: [], edits: {}, tests: [] });
export function campaigns(E: Engine): Campaign[] {
  const s = nStore(E), anchor = new Date().setHours(0, 0, 0, 0);
  return [...s.list, ...sampleCampaigns(anchor).map((c) => ({ ...c, ...s.edits[c.id] }))].sort((a, b) => b.created - a.created);
}
export function saveCampaign(E: Engine, c: Campaign) {
  const s = nStore(E), now = Date.now();
  const next = { ...c, edited: now };
  if (c.sample) s.edits[c.id] = next;
  else { const i = s.list.findIndex((x) => x.id === c.id); if (i >= 0) s.list[i] = next; else s.list.unshift(next); }
  E.set("admnotif", s); return next;
}
export const newCampaign = (by: string): Campaign => ({ id: "CMP-L" + Date.now().toString(36).toUpperCase(), name: "", cat: "learning", channels: ["inapp"], aud: emptyAudience(),
  title: L3(""), body: L3(""), status: "draft", created: Date.now(), edited: Date.now(), by });

/** Problems that stop a send. Missing RU/UZ text only warns: those students get English. */
export function campaignChecks(E: Engine, c: Campaign, cap = 2): { k: string; lv: "fail" | "warn" | "ok"; p?: Record<string, string | number> }[] {
  const out: { k: string; lv: "fail" | "warn" | "ok"; p?: Record<string, string | number> }[] = [];
  out.push({ k: "nm_ck_name", lv: c.name.trim().length >= 3 ? "ok" : "fail" });
  out.push({ k: "nm_ck_en", lv: c.title.en.trim() && c.body.en.trim() ? "ok" : "fail" });
  if (c.title.en.length > 65) out.push({ k: "nm_ck_long", lv: "warn" });
  for (const l of ["ru", "uz"] as Lang[]) if (c.aud.langs.includes(l) && !(c.title[l].trim() && c.body[l].trim())) out.push({ k: "nm_ck_lang", lv: "warn", p: { l: l.toUpperCase() } });
  out.push({ k: "nm_ck_ch", lv: c.channels.length ? "ok" : "fail" });
  const a = audienceOf(E, c.aud, c.cat);
  out.push({ k: "nm_ck_aud", lv: a.reach > 0 ? "ok" : "fail", p: { n: a.reach } });
  if (needsConsent(c.cat)) out.push({ k: "nm_ck_consent", lv: "ok", p: { n: a.noConsent } });
  if (needsConsent(c.cat)) {
    const t = c.when || Date.now();
    const near = campaigns(E).filter((x) => x.id !== c.id && x.cat === "marketing" && ["scheduled", "queued", "sent"].includes(x.status) && Math.abs((x.when || x.sentAt || 0) - t) < 7 * DAY).length;
    out.push({ k: "nm_ck_cap", lv: near >= cap ? "fail" : "ok", p: { n: near, cap } });
  }
  out.push({ k: "nm_ck_test", lv: c.tested ? "ok" : "fail" });
  return out;
}
export const TEST_LIMIT = 5;
/** Test sends are rate-limited and go only to this browser's own student account, as an in-app notification. */
export function testSend(E: Engine, c: Campaign, lang: Lang) {
  const s = nStore(E), now = Date.now();
  s.tests = s.tests.filter((t) => now - t < 3600e3);
  if (s.tests.length >= TEST_LIMIT) throw new Error("rate");
  s.tests.push(now); E.set("admnotif", s);
  const inbox = E.get<Inbox[]>("inbox", []);
  inbox.unshift({ id: "in" + now.toString(36), cat: c.cat, title: { ...c.title }, body: { ...c.body }, at: now, test: true });
  E.set("inbox", inbox.slice(0, 30));
  const saved = saveCampaign(E, { ...c, tested: now });
  audit(E, { action: "nm_test", target: c.name || c.id, after: { lang } });
  return saved;
}
export interface Inbox { id: string; cat: NCat; title: Record<Lang, string>; body: Record<Lang, string>; at: number; test?: boolean }
export const testsLeft = (E: Engine) => TEST_LIMIT - nStore(E).tests.filter((t) => Date.now() - t < 3600e3).length;

/* ---------- W-A20 AI tutor configuration ---------- */
export type AiTier = "best" | "balanced" | "fast";
export interface AiConf {
  enabled: boolean; tier: AiTier; langs: Lang[]; tone: "supportive" | "neutral" | "concise"; style: "socratic" | "direct"; hintDepth: 1 | 2 | 3;
  steps: boolean; independent: boolean; avail: "practice" | "post" | "both"; daily: number; rpm: number;
  fallback: boolean; fbMode: "hint" | "message"; fbMsg: Record<Lang, string>; prompt: string;
  /* AI-A03 additions */
  modes: AiMode[]; sources: AiSource[]; retention: number; planQuota: Record<Plan, number>; backup: boolean;
  safety: { blockFinal: boolean; scope: boolean; log: boolean };
}
export type AiMode = "steps" | "hints" | "socratic" | "concept" | "similar";
export const AI_MODES: AiMode[] = ["steps", "hints", "socratic", "concept", "similar"];
export type AiSource = "solutions" | "lessons" | "vocab";
export const AI_SOURCES: AiSource[] = ["solutions", "lessons", "vocab"];
export interface AiVersion { v: number; status: "draft" | "active" | "archived"; at: number; by: string; cfg: AiConf; note: string; tested?: number }
export const DEFAULT_AI: AiConf = {
  enabled: true, tier: "balanced", langs: ["en", "ru", "uz"], tone: "supportive", style: "socratic", hintDepth: 3, steps: true, independent: true, avail: "both",
  daily: 100, rpm: 1000, fallback: true, fbMode: "hint",
  fbMsg: L3("The AI tutor is not available right now. Here is a hint from the written solution.", "ИИ-репетитор сейчас недоступен. Вот подсказка из готового решения.", "AI repetitor hozir mavjud emas. Mana yozma yechimdan maslahat."),
  modes: ["steps", "hints", "socratic", "concept", "similar"], sources: ["solutions", "lessons"], retention: 365, planQuota: { free: 5, plus: 50, pro: 100 }, backup: true,
  safety: { blockFinal: true, scope: true, log: true },
  prompt: "You are the SAT1600 tutor. Guide the student step by step, ask one question at a time and do not give the final answer until they have tried. Use the student's language.",
};
const aiStore = (E: Engine) => {
  const s = E.get<{ versions: AiVersion[] }>("admai", { versions: [{ v: 1, status: "active", at: new Date().setHours(0, 0, 0, 0), by: "ADM-001", cfg: DEFAULT_AI, note: "Initial configuration" }] });
  /* Versions saved before a setting existed get its default. */
  s.versions = s.versions.map((v) => ({ ...v, cfg: { ...DEFAULT_AI, ...v.cfg, safety: { ...DEFAULT_AI.safety, ...v.cfg.safety }, planQuota: { ...DEFAULT_AI.planQuota, ...v.cfg.planQuota } } }));
  return s;
};
export const aiVersions = (E: Engine) => aiStore(E).versions.slice().sort((a, b) => b.v - a.v);
export const aiActive = (E: Engine) => aiStore(E).versions.find((x) => x.status === "active") || aiStore(E).versions[0];
export const aiDraft = (E: Engine) => aiStore(E).versions.find((x) => x.status === "draft") || null;
const KEYLIKE = /\b(sk|pk|key|api)[-_][A-Za-z0-9]{12,}|[A-Za-z0-9]{32,}/;
export function aiChecks(c: AiConf): { k: string; lv: "ok" | "fail" | "warn" }[] {
  return [
    { k: "atc_ck_langs", lv: c.langs.includes("en") ? "ok" : "fail" },
    { k: "atc_ck_daily", lv: c.daily >= 1 && c.daily <= 500 && Number.isInteger(c.daily) ? "ok" : "fail" },
    { k: "atc_ck_rpm", lv: c.rpm >= 1 && c.rpm <= 10000 && Number.isInteger(c.rpm) ? "ok" : "fail" },
    { k: "atc_ck_fb", lv: !c.fallback || c.langs.every((l) => c.fbMsg[l].trim().length >= 10) ? "ok" : "fail" },
    { k: "atc_ck_prompt", lv: c.prompt.trim().length >= 40 && c.prompt.length <= 4000 ? "ok" : "fail" },
    { k: "atc_ck_secret", lv: KEYLIKE.test(c.prompt) ? "fail" : "ok" },
    { k: "atc_ck_indep", lv: c.independent ? "ok" : "warn" },
    { k: "atc_ck_modes", lv: c.modes.length ? "ok" : "fail" },
    { k: "atc_ck_sources", lv: c.sources.includes("solutions") ? "ok" : "warn" },
    { k: "atc_ck_ret", lv: c.retention >= 30 && c.retention <= 730 && Number.isInteger(c.retention) ? "ok" : "fail" },
    { k: "atc_ck_plan", lv: (["free", "plus", "pro"] as Plan[]).every((p) => Number.isInteger(c.planQuota[p]) && c.planQuota[p] >= 0 && c.planQuota[p] <= c.daily) && c.planQuota.free <= c.planQuota.plus && c.planQuota.plus <= c.planQuota.pro ? "ok" : "fail" },
    { k: "atc_ck_safety", lv: c.safety.blockFinal && c.safety.scope ? "ok" : "warn" },
  ];
}
export function saveAiDraft(E: Engine, cfg: AiConf, by: string) {
  const s = aiStore(E), d = s.versions.find((x) => x.status === "draft");
  if (d) { d.cfg = cfg; d.at = Date.now(); d.tested = undefined; d.by = by; }
  else s.versions.push({ v: Math.max(...s.versions.map((x) => x.v)) + 1, status: "draft", at: Date.now(), by, cfg, note: "" });
  E.set("admai", s);
}
export function markAiTested(E: Engine) { const s = aiStore(E), d = s.versions.find((x) => x.status === "draft"); if (d) { d.tested = Date.now(); E.set("admai", s); } }
export function publishAi(E: Engine, note: string) {
  const s = aiStore(E), d = s.versions.find((x) => x.status === "draft");
  if (!d) throw new Error("no_draft");
  if (!d.tested) throw new Error("untested");
  if (aiChecks(d.cfg).some((c) => c.lv === "fail")) throw new Error("invalid");
  const prev = s.versions.find((x) => x.status === "active");
  if (prev) prev.status = "archived";
  d.status = "active"; d.at = Date.now(); d.note = note;
  E.set("admai", s);
  audit(E, { action: "ai_publish", target: "v" + d.v, before: prev ? { version: "v" + prev.v } : undefined, after: { version: "v" + d.v, note } });
  return d;
}
/** Rolling back copies an older version into a new active version, so history is never rewritten. */
export function rollbackAi(E: Engine, v: number, by: string) {
  const s = aiStore(E), src = s.versions.find((x) => x.v === v);
  if (!src) return;
  const prev = s.versions.find((x) => x.status === "active");
  if (prev) prev.status = "archived";
  s.versions = s.versions.filter((x) => x.status !== "draft");
  const n = Math.max(...s.versions.map((x) => x.v)) + 1;
  s.versions.push({ v: n, status: "active", at: Date.now(), by, cfg: src.cfg, note: "Rollback to v" + v, tested: Date.now() });
  E.set("admai", s);
  audit(E, { action: "ai_rollback", target: "v" + n, before: prev ? { version: "v" + prev.v } : undefined, after: { version: "v" + n, from: "v" + v } });
}
/** What would be sent to the provider, and what the student would see while no provider is connected. */
export function aiTestRun(c: AiConf, input: string, lang: Lang) {
  const s = input.trim().toLowerCase();
  const q = s.length >= 6 ? Object.values(BANK).find((x) => (x.stem + " " + (x.passage || "")).toLowerCase().includes(s) || s.includes(x.stem.toLowerCase().slice(0, 40))) : undefined;
  const request = { tier: c.tier, language: lang, tone: c.tone, style: c.style, hint_depth: c.hintDepth, step_by_step: c.steps, encourage_independence: c.independent,
    mode: "practice", allowed_modes: c.modes, retrieval_sources: c.sources, safety: c.safety, system_prompt: c.prompt, student_message: input.trim() };
  const hints = q?.steps.slice(0, c.hintDepth) || [];
  return { request, q, hints, fallback: c.fallback ? (c.fbMode === "hint" && hints.length ? "hint" : "message") : "off" };
}

/* ---------- W-A21 Desmos settings ---------- */
export type DEnv = "dev" | "staging" | "prod";
export interface DesmosCfg { env: DEnv; origins: Record<DEnv, string[]>; practice: boolean; exams: boolean; v: number; at?: number }
export const DEFAULT_DESMOS: DesmosCfg = {
  env: "prod", practice: true, exams: true, v: 1,
  origins: { dev: ["http://localhost:5173", "http://localhost:4173"], staging: [], prod: ["https://khaydarovanvar.github.io"] },
};
export const desmosCfg = (E: Pick<Engine, "get">) => E.get<DesmosCfg>("admdesmos", DEFAULT_DESMOS);
/** Where Desmos may open: exams follow the exam switch, everything else the practice switch. */
export const desmosAllowed = (E: Pick<Engine, "get">, where: "practice" | "exam") => { const c = desmosCfg(E); return where === "exam" ? c.exams : c.practice; };
export function originErr(s: string): string {
  const v = s.trim();
  if (!v) return "empty";
  if (/\*/.test(v)) return "wild";
  let u: URL;
  try { u = new URL(v); } catch { return "bad"; }
  if (u.pathname !== "/" || u.search || u.hash) return "path";
  if (u.protocol === "http:" && !["localhost", "127.0.0.1"].includes(u.hostname)) return "https";
  if (!["http:", "https:"].includes(u.protocol)) return "https";
  return "";
}
export const normOrigin = (s: string) => new URL(s.trim()).origin;
export function saveDesmos(E: Engine, next: DesmosCfg) {
  const prev = desmosCfg(E);
  const diff = (o: DesmosCfg) => ({ env: o.env, practice: String(o.practice), exams: String(o.exams), origins: (["dev", "staging", "prod"] as DEnv[]).map((e) => e + ":" + o.origins[e].length).join(" ") });
  const saved = { ...next, v: prev.v + 1, at: Date.now() };
  E.set("admdesmos", saved);
  audit(E, { action: "dsm_save", target: "Desmos v" + saved.v, before: diff(prev), after: diff(saved) });
  return saved;
}
export interface DLog { at: number; lv: "info" | "warn" | "err"; k: string; p?: Record<string, string | number> }
export const desmosLogs = (E: Engine) => E.get<DLog[]>("admdesmoslog", []);
export function logDesmos(E: Engine, l: Omit<DLog, "at">) { E.set("admdesmoslog", [{ ...l, at: Date.now() }, ...desmosLogs(E)].slice(0, 60)); }

/* ---------- W-A22 Platform settings ---------- */
export interface PSettings {
  name: string; short: string; locale: Lang; tz: string; support: string;
  langs: Record<Lang, boolean>; plans: Record<Plan, boolean>;
  exam: { pause: boolean; resumeH: number; estimate: boolean; review: boolean };
  sec: { sessionMin: number; pwMin: number; admin2fa: boolean; lockAfter: number };
  notif: { quietFrom: string; quietTo: string; cap: number; digest: boolean };
}
export const DEFAULT_PLATFORM: PSettings = {
  name: "SAT1600", short: "SAT1600", locale: "en", tz: "Asia/Tashkent", support: "support@sat1600.app",
  langs: { en: true, ru: true, uz: true }, plans: { free: true, plus: true, pro: true },
  exam: { pause: true, resumeH: 24, estimate: true, review: true },
  sec: { sessionMin: 60, pwMin: 8, admin2fa: true, lockAfter: 5 },
  notif: { quietFrom: "22:00", quietTo: "08:00", cap: 2, digest: true },
};
export interface PVersion { v: number; at: number; by: string; changes: string[] }
const pStore = (E: Engine) => E.get<{ cur: PSettings; v: number; hist: PVersion[] }>("admplatform", { cur: DEFAULT_PLATFORM, v: 1, hist: [] });
export const platform = (E: Engine) => { const s = pStore(E); return { ...s, cur: { ...DEFAULT_PLATFORM, ...s.cur } }; };
const flat = (o: object, p = ""): Record<string, string> => Object.entries(o).reduce((a, [k, v]) => (v && typeof v === "object" ? { ...a, ...flat(v, p + k + ".") } : { ...a, [p + k]: String(v) }), {} as Record<string, string>);
export const settingsDiff = (a: PSettings, b: PSettings) => { const x = flat(a), y = flat(b); return Object.keys(y).filter((k) => x[k] !== y[k]); };
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;
export function platformErrors(s: PSettings): Record<string, string> {
  const e: Record<string, string> = {};
  if (s.name.trim().length < 2 || s.name.length > 40) e.name = "pst_e_name";
  if (!s.short.trim() || s.short.length > 12) e.short = "pst_e_short";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.support)) e.support = "pst_e_email";
  if (!s.langs[s.locale]) e.locale = "pst_e_locale";
  if (!Object.values(s.plans).some(Boolean)) e.plans = "pst_e_plans";
  if (!(s.exam.resumeH >= 1 && s.exam.resumeH <= 72)) e.resumeH = "pst_e_resume";
  if (!(s.sec.sessionMin >= 5 && s.sec.sessionMin <= 1440)) e.sessionMin = "pst_e_session";
  if (!(s.sec.pwMin >= 8 && s.sec.pwMin <= 64)) e.pwMin = "pst_e_pw";
  if (!(s.sec.lockAfter >= 3 && s.sec.lockAfter <= 20)) e.lockAfter = "pst_e_lock";
  if (!HHMM.test(s.notif.quietFrom) || !HHMM.test(s.notif.quietTo)) e.quiet = "pst_e_quiet";
  if (!(s.notif.cap >= 0 && s.notif.cap <= 7)) e.cap = "pst_e_cap";
  return e;
}
export function savePlatform(E: Engine, next: PSettings, by: string) {
  const s = platform(E), changes = settingsDiff(s.cur, next);
  if (!changes.length) return s;
  const fx = flat(s.cur), fy = flat(next);
  const out = { cur: next, v: s.v + 1, hist: [{ v: s.v + 1, at: Date.now(), by, changes }, ...s.hist].slice(0, 30) };
  E.set("admplatform", out);
  audit(E, { action: "ps_save", target: "v" + out.v, before: Object.fromEntries(changes.map((k) => [k, fx[k]])), after: Object.fromEntries(changes.map((k) => [k, fy[k]])) });
  return out;
}
const MSG: Record<Lang, Record<string, string>> = { en, ru, uz };
/** Share of interface keys that exist in each language, and how many were approved by a reviewer in Translation Management. */
export function langCoverage(): Record<Lang, number> {
  const keys = Object.keys(en);
  return Object.fromEntries(LANGS.map((l) => [l, Math.round((keys.filter((k) => (MSG[l][k] || "").trim()).length / keys.length) * 1000) / 10])) as Record<Lang, number>;
}
export function curriculumStats() {
  const qs = Object.values(BANK), c = contentStats();
  const skills = (sub: string) => new Set(qs.filter((q) => q.sub === sub).map((q) => q.skill)).size;
  return { ...c, mathSkills: skills("math"), rwSkills: skills("rw") };
}

/* ---------- W-A23 System & maintenance ---------- */
export type Svc = "web" | "api" | "db" | "auth" | "storage" | "email" | "payments" | "desmos" | "ai";
export const SERVICES: Svc[] = ["web", "api", "db", "auth", "storage", "email", "payments", "desmos", "ai"];
/** Services this preview can actually check from the browser. The rest have no server to check yet. */
export const CHECKABLE: Svc[] = ["web", "storage", "desmos"];
export type SvcState = "online" | "degraded" | "down" | "none";
export interface CheckRun { at: number; res: Partial<Record<Svc, { st: SvcState; ms?: number }>> }
export type Sev = "low" | "medium" | "high" | "critical";
export interface Incident { id: string; svc: Svc; sev: Sev; title: string; desc: string; status: "open" | "monitoring" | "resolved"; at: number; resolved?: number; by: string }
export interface MWindow { id: string; from: number; to: number; msg: string; status: "scheduled" | "canceled"; by: string; at: number }
interface SysStore { runs: CheckRun[]; incidents: Incident[]; windows: MWindow[] }
const sys = (E: Pick<Engine, "get">) => E.get<SysStore>("admsys", { runs: [], incidents: [], windows: [] });
export const sysRuns = (E: Engine) => sys(E).runs;
export const incidents = (E: Engine) => sys(E).incidents.slice().sort((a, b) => b.at - a.at);
export const mWindows = (E: Engine) => sys(E).windows.slice().sort((a, b) => a.from - b.from);
export function recordRun(E: Engine, r: CheckRun) { const s = sys(E); s.runs = [r, ...s.runs].slice(0, 60); E.set("admsys", s); }
/** Uptime counted only from checks this browser actually ran. */
export function uptime(E: Engine, svc: Svc, days = 30) {
  const from = Date.now() - days * DAY, rs = sys(E).runs.filter((r) => r.at >= from && r.res[svc]);
  if (!rs.length) return null;
  return Math.round((rs.filter((r) => r.res[svc]!.st === "online").length / rs.length) * 1000) / 10;
}
export function addIncident(E: Engine, i: Omit<Incident, "id" | "at" | "status">) {
  const s = sys(E), x: Incident = { ...i, id: "INC-" + (101 + s.incidents.length), at: Date.now(), status: "open" };
  s.incidents.push(x); E.set("admsys", s);
  audit(E, { action: "sys_incident", target: x.id, after: { service: x.svc, severity: x.sev, title: x.title } });
  return x;
}
export function setIncident(E: Engine, id: string, status: Incident["status"]) {
  const s = sys(E), x = s.incidents.find((i) => i.id === id);
  if (!x) return;
  const before = x.status; x.status = status; if (status === "resolved") x.resolved = Date.now();
  E.set("admsys", s);
  audit(E, { action: "sys_incident_st", target: id, before: { status: before }, after: { status } });
}
export const MAX_WINDOW_H = 8;
export function windowErr(from: number, to: number, msg: string, E?: Engine): string {
  if (!from || !to || isNaN(from) || isNaN(to)) return "mw_e_time";
  if (from < Date.now() + 15 * 60e3) return "mw_e_future";
  if (to <= from) return "mw_e_order";
  if (to - from > MAX_WINDOW_H * 3600e3) return "mw_e_long";
  if (msg.trim().length < 10) return "mw_e_msg";
  if (E && sys(E).windows.some((w) => w.status === "scheduled" && w.from < to && from < w.to)) return "mw_e_overlap";
  return "";
}
export function scheduleWindow(E: Engine, from: number, to: number, msg: string, by: string) {
  const s = sys(E), w: MWindow = { id: "MW-" + (11 + s.windows.length), from, to, msg: msg.trim(), status: "scheduled", by, at: Date.now() };
  s.windows.push(w); E.set("admsys", s);
  audit(E, { action: "mw_schedule", target: w.id, after: { from: new Date(from).toISOString(), to: new Date(to).toISOString() } });
  return w;
}
export function cancelWindow(E: Engine, id: string, reason: string) {
  const s = sys(E), w = s.windows.find((x) => x.id === id);
  if (!w) return;
  w.status = "canceled"; E.set("admsys", s);
  audit(E, { action: "mw_cancel", target: id, reason });
}
/** The next maintenance window students should hear about: running now, or starting within 48 hours. */
export function upcomingWindow(E: Pick<Engine, "get">, now = Date.now()) {
  return sys(E).windows.filter((w) => w.status === "scheduled" && w.to > now && w.from - now < 2 * DAY).sort((a, b) => a.from - b.from)[0] || null;
}
/** Resets the platform screens' saved settings (W-A19 to W-A22). The audit log and system history are kept. */
export const RESET_KEYS = ["admnotif", "admai", "admdesmos", "admdesmoslog", "admplatform"];
export function resetPlatform(E: Engine, reason: string, del: (k: string) => void) {
  RESET_KEYS.forEach(del);
  audit(E, { action: "sys_reset", target: RESET_KEYS.length + " stores", reason });
}
