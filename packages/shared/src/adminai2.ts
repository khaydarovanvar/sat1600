/* Shared data and rules for AI-A05 to AI-A08: mistake taxonomy, similar-question review, AI usage and exam integrity.
   Nothing here invents provider metrics. Sample records are flagged `sample: true` and the screens label them. */
import { DAY, SKILL, type Engine } from "./engine";
import { adminState, audit } from "./admin";
import { duplicates, nextQuestionId, saveQuestion, validateQuestion, type QData } from "./admincontent";
import { BANK } from "./content/questions";
import { DOMAINS, LESSONS } from "./content/curriculum";
import { MCATS } from "./extras";
import type { AiHist } from "./learner";
import type { Difficulty, Lang, MistakeCat, Subject } from "./types";

type L3 = Record<Lang, string>;
export type Lv = "ok" | "warn" | "fail";
export interface Ck { k: string; lv: Lv; p?: Record<string, string | number> }
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return ((h >>> 0) % 10000) / 10000; };
const tok = (s: string) => new Set(s.toLowerCase().replace(/\\[()[\]]/g, " ").replace(/[^a-z0-9а-яёʻ‘']+/gi, " ").split(" ").filter(Boolean));
/** Word-overlap similarity (Jaccard) between two question texts, 0 to 1. */
export function similarity(a: string, b: string) {
  const x = tok(a), y = tok(b); if (!x.size || !y.size) return 0;
  let n = 0; x.forEach((w) => y.has(w) && n++); return Math.round((n / (x.size + y.size - n)) * 100) / 100;
}

/* ---------- AI-A05 Mistake taxonomy & skill map ---------- */
export type TaxKind = "subject" | "domain" | "skill" | "cat";
export interface TaxNode { id: string; kind: TaxKind; parent: string | null; label?: string; def: L3; rule: string; cats: string[]; custom?: boolean }
export interface TaxData { nodes: TaxNode[] }
export interface TaxVer { v: number; at: number; by: string; note?: string; data: TaxData }
interface TaxStore { pub: TaxVer[]; draft: TaxData | null }
const E3 = (): L3 => ({ en: "", ru: "", uz: "" });
const CAT_SEED: Record<Exclude<MistakeCat, "none">, { def: L3; rule: string }> = {
  concept: { def: { en: "The student doesn't yet understand the idea the question tests.", ru: "Ученик пока не понимает идею, которую проверяет вопрос.", uz: "O‘quvchi savol tekshirayotgan g‘oyani hali tushunmaydi." }, rule: "Accuracy under 50% on the skill across 3 or more attempts." },
  calc: { def: { en: "The method is right but an arithmetic or algebra step is wrong.", ru: "Метод верный, но ошибка в арифметике или алгебре.", uz: "Usul to‘g‘ri, lekin arifmetik yoki algebraik qadamda xato bor." }, rule: "Tagged by the student as a calculation slip." },
  misread: { def: { en: "The answer responds to a different question than the one asked.", ru: "Ответ относится к другому вопросу, чем заданный.", uz: "Javob berilgan savolga emas, boshqa savolga mos keladi." }, rule: "Tagged by the student as misread." },
  strategy: { def: { en: "A slower or riskier approach was used where a better one was available.", ru: "Выбран медленный или рискованный путь, хотя был лучше.", uz: "Yaxshiroq yo‘l bo‘lsa ham, sekin yoki xavfli yo‘l tanlangan." }, rule: "Two or more answer changes before the final answer." },
  reasoning: { def: { en: "A logical step doesn't follow from the evidence.", ru: "Логический шаг не следует из фактов.", uz: "Mantiqiy qadam dalillardan kelib chiqmaydi." }, rule: "Tagged by the student as a reasoning issue." },
  time: { def: { en: "Time pressure caused the mistake.", ru: "Ошибка из-за нехватки времени.", uz: "Xato vaqt yetishmasligi sababli bo‘lgan." }, rule: "Time on the question is more than 1.5× the official SAT pace." },
  guess: { def: { en: "The answer was a guess rather than a worked solution.", ru: "Ответ был угадан, а не решён.", uz: "Javob yechilmagan, taxmin qilingan." }, rule: "Tagged by the student as a guess." },
};
export const catId = (c: string) => "MC-" + c.toUpperCase();
function baseTax(): TaxData {
  const nodes: TaxNode[] = [];
  for (const sub of ["math", "rw"] as Subject[]) {
    const sid = sub === "math" ? "MT" : "RW";
    nodes.push({ id: sid, kind: "subject", parent: null, def: E3(), rule: "", cats: [] });
    for (const d of DOMAINS[sub]) {
      nodes.push({ id: d.id, kind: "domain", parent: sid, def: E3(), rule: "", cats: [] });
      for (const s of d.skills) nodes.push({ id: s.id, kind: "skill", parent: d.id, def: E3(), rule: "",
        cats: (sub === "math" ? ["concept", "calc", "misread", "time", "guess"] : ["concept", "misread", "reasoning", "strategy", "time", "guess"]).map(catId) });
    }
  }
  for (const c of MCATS) if (c !== "none") nodes.push({ id: catId(c), kind: "cat", parent: null, def: { ...CAT_SEED[c].def }, rule: CAT_SEED[c].rule, cats: [] });
  return { nodes };
}
const BASE_AT = Date.UTC(2026, 10, 1, 9);
const taxStore = (E: Engine): TaxStore => {
  const s = E.get<TaxStore | null>("admtax", null);
  return s && s.pub?.length ? s : { pub: [{ v: 1, at: BASE_AT, by: "seed", data: baseTax() }], draft: null };
};
export const taxVersions = (E: Engine) => taxStore(E).pub;
export const taxLive = (E: Engine) => { const p = taxStore(E).pub; return p[p.length - 1]; };
export const taxDraft = (E: Engine): TaxData | null => taxStore(E).draft;
export const taxWorking = (E: Engine): TaxData => taxDraft(E) || JSON.parse(JSON.stringify(taxLive(E).data));
export const TAX_ID_RE = /^[A-Za-z0-9][A-Za-z0-9.-]{0,23}$/;
export function taxChecks(d: TaxData): Ck[] {
  const ids = d.nodes.map((n) => n.id), byId = new Map(d.nodes.map((n) => [n.id, n]));
  const dup = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
  const want: Record<TaxKind, TaxKind | null> = { subject: null, domain: "subject", skill: "domain", cat: null };
  const orphans = d.nodes.filter((n) => want[n.kind] ? byId.get(n.parent || "")?.kind !== want[n.kind] : n.parent !== null).map((n) => n.id);
  const badId = d.nodes.filter((n) => !TAX_ID_RE.test(n.id)).map((n) => n.id);
  const cats = new Set(d.nodes.filter((n) => n.kind === "cat").map((n) => n.id));
  const unknown = d.nodes.filter((n) => n.cats.some((c) => !cats.has(c))).map((n) => n.id);
  const defd = d.nodes.filter((n) => n.kind === "skill" || n.kind === "cat");
  const noEn = defd.filter((n) => !n.def.en.trim()).length;
  const noLoc = defd.filter((n) => n.def.en.trim() && (!n.def.ru.trim() || !n.def.uz.trim())).length;
  const noCats = d.nodes.filter((n) => n.kind === "skill" && !n.cats.length).length;
  const noLabel = d.nodes.filter((n) => n.custom && !(n.label || "").trim()).length;
  return [
    { k: "tx_ck_dup", lv: dup.length ? "fail" : "ok", p: { ids: dup.join(", ") || "—" } },
    { k: "tx_ck_orphan", lv: orphans.length ? "fail" : "ok", p: { ids: orphans.join(", ") || "—" } },
    { k: "tx_ck_id", lv: badId.length ? "fail" : "ok", p: { ids: badId.join(", ") || "—" } },
    { k: "tx_ck_cats", lv: unknown.length ? "fail" : "ok", p: { ids: unknown.join(", ") || "—" } },
    { k: "tx_ck_label", lv: noLabel ? "fail" : "ok", p: { n: noLabel } },
    { k: "tx_ck_def", lv: noEn ? "warn" : "ok", p: { n: noEn } },
    { k: "tx_ck_loc", lv: noLoc ? "warn" : "ok", p: { n: noLoc } },
    { k: "tx_ck_link", lv: noCats ? "warn" : "ok", p: { n: noCats } },
  ];
}
const putTax = (E: Engine, s: TaxStore) => E.set("admtax", s);
export function saveTaxDraft(E: Engine, d: TaxData) { const s = taxStore(E); putTax(E, { ...s, draft: d }); audit(E, { action: "tx_save", target: "taxonomy draft" }); }
export function discardTaxDraft(E: Engine) { const s = taxStore(E); putTax(E, { ...s, draft: null }); }
/** Adds a skill (under a domain) or a mistake category. Duplicate IDs and missing parents are refused. */
export function addTaxNode(d: TaxData, n: { id: string; kind: "skill" | "cat"; parent: string | null; label: string }): TaxData {
  const id = n.id.trim();
  if (!TAX_ID_RE.test(id)) throw new Error("id");
  if (d.nodes.some((x) => x.id.toLowerCase() === id.toLowerCase())) throw new Error("dup");
  if (n.kind === "skill" && d.nodes.find((x) => x.id === n.parent)?.kind !== "domain") throw new Error("orphan");
  if (!n.label.trim()) throw new Error("label");
  return { nodes: [...d.nodes, { id, kind: n.kind, parent: n.kind === "cat" ? null : n.parent, label: n.label.trim(), def: E3(), rule: "", cats: [], custom: true }] };
}
export function publishTax(E: Engine, note: string) {
  const s = taxStore(E); if (!s.draft) throw new Error("no_draft");
  if (taxChecks(s.draft).some((c) => c.lv === "fail")) throw new Error("invalid");
  const v = s.pub[s.pub.length - 1].v + 1;
  putTax(E, { pub: [...s.pub, { v, at: Date.now(), by: adminState(E).role, note: note.trim() || undefined, data: s.draft }], draft: null });
  audit(E, { action: "tx_publish", target: "taxonomy v" + v, reason: note.trim() || undefined });
  return v;
}
/** Lessons and question counts that remediate a skill, computed from the real content. */
export function remediation(skill: string) {
  return { lessons: LESSONS.filter((l) => l.skill === skill), questions: Object.values(BANK).filter((q) => q.skill === skill).length };
}
export const skillName = (id: string) => SKILL[id]?.name;

/* ---------- AI-A06 Similar-question review ---------- */
export type SqKind = "bank" | "ai";
export type SqStatus = "pending" | "approved" | "changes" | "rejected";
export interface SqCand { id: string; kind: SqKind; src: string; data: QData; indep: { steps: string[]; ans: number }; trans: Partial<Record<"ru" | "uz", string>>; est: Difficulty; sample: boolean; at: number }
export interface SqDecision { at: number; by: string; d: SqStatus; note?: string; created?: string }
const qd = (q: (typeof BANK)[string]): QData => ({ id: q.id, sub: q.sub, domain: q.domain, skill: q.skill, difficulty: q.difficulty, stem: q.stem, passage: q.passage, choices: [...q.choices], answer: q.answer, steps: [...q.steps], tags: [], source: "sat1600" });
function aiDrafts(now: number): SqCand[] {
  const mk = (i: number, src: string, stem: string, choices: string[], answer: number, steps: string[], indep: number, trans: SqCand["trans"], est: Difficulty): SqCand => {
    const s = BANK[src];
    return { id: "SQ-0" + (1985 - i), kind: "ai", src, sample: true, at: now - i * 0.41 * DAY, est, trans, indep: { steps, ans: indep },
      data: { id: "SQ-0" + (1985 - i), sub: s.sub, domain: s.domain, skill: s.skill, difficulty: est, stem, choices, answer, steps, tags: ["ai-draft"], source: "internal" } };
  };
  return [
    mk(1, "m20", "If \\(4(x - 3) + 7 = 3x + 18\\), what is the value of \\(x\\)?", ["10", "17", "23", "29"], 2,
      ["Distribute: \\(4x - 12 + 7 = 3x + 18\\).", "Combine like terms: \\(4x - 5 = 3x + 18\\).", "Subtract \\(3x\\) and add 5: \\(x = 23\\)."], 2,
      { ru: "Если \\(4(x - 3) + 7 = 3x + 18\\), чему равно \\(x\\)?", uz: "Agar \\(4(x - 3) + 7 = 3x + 18\\) bo‘lsa, \\(x\\) nechaga teng?" }, "m"),
    mk(2, "m0", "If \\(5x - 9 = 26\\), what is the value of \\(x\\)?", ["5", "7", "17", "35"], 0,
      ["Add 9 to both sides: \\(5x = 35\\).", "Divide by 5: \\(x = 7\\)."], 1,
      { ru: "Если \\(5x - 9 = 26\\), чему равно \\(x\\)?", uz: "Agar \\(5x - 9 = 26\\) bo‘lsa, \\(x\\) nechaga teng?" }, "e"),
    mk(3, "m4", "If \\(x + y = 12\\) and \\(x - y = 2\\), what is the value of \\(y\\)?", ["2", "5", "7", "10"], 1,
      ["Add the equations: \\(2x = 14\\), so \\(x = 7\\).", "Substitute: \\(7 + y = 12\\), so \\(y = 5\\)."], 1,
      { ru: "Если \\(x + y = 12\\) и \\(x - y = 2\\), чему равно \\(y\\)?" }, "e"),
    mk(4, "m6", "What are the solutions to \\(x^2 - 7x + 12 = 0\\)?", ["3 and 4", "−3 and −4", "2 and 6", "1 and 12"], 0,
      ["Factor: \\((x - 3)(x - 4) = 0\\).", "So \\(x = 3\\) or \\(x = 4\\)."], 0,
      { ru: "Каковы решения уравнения \\(x^2 - 7x + 12 = 0\\)?", uz: "\\(x^2 - 7x + 12 = 0\\) tenglamaning yechimlari qaysilar?" }, "m"),
    mk(5, "m2", "A streaming service charges a one-time setup fee of $10 plus $12 per month. Which expression gives the total cost, in dollars, for \\(m\\) months?", ["\\(12m + 10\\)", "\\(10m + 12\\)", "\\(22m\\)", "\\(12(m + 10)\\)"], 0,
      ["The $10 fee is paid once, so it is the constant term.", "Each month adds $12, so the monthly part is \\(12m\\).", "Total: \\(12m + 10\\)."], 0,
      { ru: "Стриминговый сервис берёт разовую плату $10 и $12 в месяц. Какое выражение даёт общую стоимость в долларах за \\(m\\) месяцев?", uz: "Striming xizmati bir martalik $10 va oyiga $12 oladi. \\(m\\) oy uchun umumiy narxni dollarda qaysi ifoda beradi?" }, "e"),
  ];
}
/** Existing bank questions on the same skill, ranked by text similarity: real suggestions the AI tutor can offer as "similar". */
function bankSuggestions(): SqCand[] {
  const out: SqCand[] = [];
  for (const src of ["m0", "m20", "m6", "r3"]) {
    const s = BANK[src]; if (!s) continue;
    const best = Object.values(BANK).filter((q) => q.id !== src && q.skill === s.skill)
      .map((q) => ({ q, sim: similarity(s.stem, q.stem) })).sort((a, b) => b.sim - a.sim)[0];
    if (!best) continue;
    const q = best.q, t = (BANK[q.id] as { stepsT?: { ru?: string[]; uz?: string[] } }).stepsT;
    out.push({ id: `SQ-B-${src}-${q.id}`, kind: "bank", src, sample: false, at: BASE_AT, est: q.difficulty, data: qd(q),
      indep: { steps: q.steps, ans: q.answer }, trans: { ru: t?.ru?.join(" "), uz: t?.uz?.join(" ") } });
  }
  return out;
}
interface SqStore { d: Record<string, { status: SqStatus; hist: SqDecision[] }> }
export function sqItems(E: Engine) {
  const s = E.get<SqStore>("admsq", { d: {} }), anchor = new Date().setHours(0, 0, 0, 0);
  return [...aiDrafts(anchor), ...bankSuggestions()].map((c) => ({ ...c, status: (s.d[c.id]?.status || "pending") as SqStatus, hist: s.d[c.id]?.hist || [] }));
}
export type SqItem = ReturnType<typeof sqItems>[number];
export function sqChecks(E: Engine, c: SqCand): Ck[] {
  const src = BANK[c.src], v = validateQuestion(c.data), sim = similarity((src.passage || "") + " " + src.stem, (c.data.passage || "") + " " + c.data.stem);
  const dups = c.kind === "ai" ? duplicates(E, c.data.stem, c.data.id, c.data.passage || "").filter((x) => x !== c.src) : [];
  return [
    { k: "sqr_ck_key", lv: v.answer ? "ok" : "fail" },
    { k: "sqr_ck_indep", lv: c.indep.ans === c.data.answer ? "ok" : "fail", p: { a: "ABCD"[c.indep.ans] || "?", k: "ABCD"[c.data.answer] || "?" } },
    { k: "sqr_ck_skill", lv: c.data.skill === src.skill ? "ok" : "fail" },
    { k: "sqr_ck_sim", lv: sim >= 0.85 ? "warn" : sim < 0.15 ? "warn" : "ok", p: { s: sim.toFixed(2) } },
    { k: "sqr_ck_dup", lv: dups.length ? "warn" : "ok", p: { ids: dups.join(", ") || "—" } },
    { k: "sqr_ck_trans", lv: c.trans.ru && c.trans.uz ? "ok" : "warn", p: { l: (["ru", "uz"] as const).filter((l) => !c.trans[l]).map((l) => l.toUpperCase()).join(", ") || "—" } },
  ];
}
/** Approving an AI draft only adds it to the question bank as a draft; it still needs the normal question review before any test can use it. */
export function sqDecide(E: Engine, id: string, d: Exclude<SqStatus, "pending">, note: string) {
  const it = sqItems(E).find((x) => x.id === id); if (!it) throw new Error("missing");
  if (d !== "approved" && note.trim().length < 10) throw new Error("note");
  if (d === "approved" && sqChecks(E, it).some((c) => c.lv === "fail")) throw new Error("invalid");
  let created: string | undefined;
  if (d === "approved" && it.kind === "ai") {
    created = nextQuestionId(E);
    saveQuestion(E, { ...it.data, id: created, tags: ["ai-draft", "similar:" + it.src], stepsT: undefined }, "draft", "From similar-question review " + it.id);
  }
  const s = E.get<SqStore>("admsq", { d: {} });
  s.d[id] = { status: d, hist: [...it.hist, { at: Date.now(), by: adminState(E).role, d, note: note.trim() || undefined, created }] }; E.set("admsq", s);
  audit(E, { action: "sq_" + d, target: id, after: created ? { question: created, status: "draft" } : undefined, reason: note.trim() || undefined });
  return created;
}

/* ---------- AI-A07 AI usage & cost ---------- */
/** Provider usage records (requests, tokens, latency, cost). Empty until an AI provider is connected: nothing is estimated. */
export const PROVIDER_RECORDS: { at: number; model: string; mode: string; lang: Lang; plan: string; ms: number; tin: number; tout: number; usd: number; ok: boolean; cache: boolean }[] = [];
export interface AiBudget { monthly: number; alert: number; v: number; at?: number }
export const aiBudget = (E: Engine): AiBudget => E.get<AiBudget>("admaibudget", { monthly: 0, alert: 80, v: 1 });
export function budgetErr(b: Pick<AiBudget, "monthly" | "alert">) {
  if (!Number.isFinite(b.monthly) || b.monthly < 0 || b.monthly > 100000) return "aiu_e_budget";
  if (!Number.isInteger(b.alert) || b.alert < 50 || b.alert > 100) return "aiu_e_alert";
  return "";
}
export function saveAiBudget(E: Engine, b: Pick<AiBudget, "monthly" | "alert">) {
  const e = budgetErr(b); if (e) throw new Error(e);
  const cur = aiBudget(E), n = { ...b, v: cur.v + 1, at: Date.now() }; E.set("admaibudget", n);
  audit(E, { action: "aiu_budget", target: "AI budget", before: { monthly: String(cur.monthly), alert: cur.alert + "%" }, after: { monthly: String(n.monthly), alert: n.alert + "%" } });
}
export const AI_KINDS = ["explain", "hint", "chat", "similar", "session"] as const;
/** Tutor activity recorded in this browser. With no provider connected, every request was answered from the written solutions (fallback). */
export function tutorActivity(E: Engine, days: number, mode: string, sub: string) {
  const since = new Date().setHours(0, 0, 0, 0) - (days - 1) * DAY;
  const all = E.get<AiHist[]>("aihist", []).filter((h) => h.kind !== "issue" && h.at >= since && (mode === "all" || h.kind === mode) && (sub === "all" || h.sub === sub));
  const byDay = Array.from({ length: days }, (_, i) => { const d0 = since + i * DAY; return { d: d0, n: all.filter((h) => h.at >= d0 && h.at < d0 + DAY).length }; });
  const byMode = AI_KINDS.map((k) => ({ k, n: all.filter((h) => h.kind === k).length }));
  return { total: all.length, byDay, byMode, questions: new Set(all.map((h) => h.qid).filter(Boolean)).size };
}

/* ---------- AI-A08 Exam integrity ---------- */
export type ExamEvK = "start" | "nav" | "save" | "pause" | "resume" | "offline" | "online" | "module" | "break_end" | "submit";
export interface ExamEv { at: number; sid: string; k: ExamEvK; sec?: number; q?: number; t?: string }
export type FlagK = "reconnects" | "long_pause" | "fast_module";
export interface Attempt8 { sid: string; user: string; t: string; start: number; end: number | null; events: ExamEv[]; flags: { k: FlagK; sev: "low" | "medium"; p: Record<string, string | number> }[]; sample: boolean }
function sampleAttempts(now: number): { sid: string; user: string; t: string; events: ExamEv[] }[] {
  const out: { sid: string; user: string; t: string; events: ExamEv[] }[] = [];
  const plans: [string, number, ("off" | "pause" | "fast")[]][] = [["ATT-7F42QK", 100246, ["off", "off", "off"]], ["ATT-3P91QX", 100244, []], ["ATT-1B7KRL", 100243, ["fast"]],
    ["ATT-9A3HLK", 100231, ["pause"]], ["ATT-5C2MZD", 100219, []], ["ATT-8D6TWN", 100202, ["off", "pause"]]];
  plans.forEach(([sid, u, tw], i) => {
    const t0 = now - (i * 0.9 + 0.3) * DAY; let at = t0; const ev: ExamEv[] = [{ at, sid, k: "start", sec: 0, t: "full" }];
    for (const sec of [0, 1]) {
      const n = 10, per = tw.includes("fast") && sec === 1 ? 9000 : 70000 + hash(sid + sec) * 30000;
      for (let q = 0; q < n; q++) {
        at += per; ev.push({ at, sid, k: "save", sec, q });
        if (q === 4 && sec === 0) tw.filter((x) => x === "off").forEach((_, j) => { ev.push({ at: at + 1000 + j * 60000, sid, k: "offline", sec, q }, { at: at + 20000 + j * 60000, sid, k: "online", sec, q }); });
        if (q === 6 && sec === 0 && tw.includes("pause")) { ev.push({ at: at + 1000, sid, k: "pause", sec, q }); at += 21 * 60000; ev.push({ at, sid, k: "resume", sec, q }); }
        if (q < n - 1) ev.push({ at: at + 500, sid, k: "nav", sec, q: q + 1 });
      }
      at += 2000; ev.push({ at, sid, k: sec ? "submit" : "module", sec });
      if (!sec) { at += 10 * 60000; ev.push({ at, sid, k: "break_end", sec: 1 }); }
    }
    out.push({ sid, user: "U-" + u, t: "full", events: ev.sort((a, b) => a.at - b.at) });
  });
  return out;
}
function flagsOf(ev: ExamEv[]): Attempt8["flags"] {
  const f: Attempt8["flags"] = [];
  const off = ev.filter((e) => e.k === "offline").length;
  if (off >= 2) f.push({ k: "reconnects", sev: off >= 3 ? "medium" : "low", p: { n: off } });
  ev.forEach((e, i) => { if (e.k === "pause") { const r = ev.slice(i).find((x) => x.k === "resume"); const m = r ? Math.round((r.at - e.at) / 60000) : 0; if (m >= 15) f.push({ k: "long_pause", sev: "low", p: { m } }); } });
  for (const sec of [0, 1]) {
    const s = ev.filter((e) => e.sec === sec && (e.k === "save" || e.k === "module" || e.k === "submit"));
    const saves = s.filter((e) => e.k === "save"), end = s.find((e) => e.k !== "save");
    const st = sec === 0 ? ev.find((e) => e.k === "start") : ev.find((e) => e.k === "break_end");
    if (st && end && saves.length >= 8 && end.at - st.at < 5 * 60000) f.push({ k: "fast_module", sev: "medium", p: { m: Math.max(1, Math.round((end.at - st.at) / 60000)), n: saves.length, s: sec + 1 } });
  }
  return f;
}
export function integrityAttempts(E: Engine): Attempt8[] {
  const anchor = new Date().setHours(0, 0, 0, 0);
  const local = E.get<ExamEv[]>("examev", []), sids = [...new Set(local.map((e) => e.sid))];
  const real = sids.map((sid) => ({ sid, user: "U-LOCAL", t: local.find((e) => e.sid === sid && e.t)?.t || "full", events: local.filter((e) => e.sid === sid).sort((a, b) => a.at - b.at), sample: false }));
  return [...real, ...sampleAttempts(anchor).map((a) => ({ ...a, sample: true }))].map((a) => ({
    ...a, start: a.events[0]?.at || 0, end: a.events.find((e) => e.k === "submit")?.at || null, flags: flagsOf(a.events),
  })).sort((a, b) => b.start - a.start);
}
export type CaseSt = "open" | "review" | "cleared" | "noted" | "held" | "appeal" | "upheld" | "overturned";
export interface CaseStep { at: number; by: string; st: CaseSt; note?: string }
interface IgStore { c: Record<string, { st: CaseSt; heldBy?: string; hist: CaseStep[] }> }
export const igCase = (E: Engine, sid: string) => E.get<IgStore>("admintegrity", { c: {} }).c[sid] || { st: "open" as CaseSt, hist: [] as CaseStep[] };
const MIN: Partial<Record<CaseSt, number>> = { noted: 10, held: 20, appeal: 10, upheld: 10, overturned: 10 };
const NEXT: Record<CaseSt, CaseSt[]> = { open: ["review"], review: ["cleared", "noted", "held"], held: ["appeal"], appeal: ["upheld", "overturned"], cleared: [], noted: [], upheld: [], overturned: [] };
export const caseNext = (st: CaseSt) => NEXT[st];
/** Flags are signals, not conclusions. Withholding a score needs a written reason and can be appealed; the appeal is decided by a different role. */
export function igStep(E: Engine, sid: string, st: CaseSt, note: string) {
  const s = E.get<IgStore>("admintegrity", { c: {} }), cur = s.c[sid] || { st: "open" as CaseSt, hist: [] }, me = adminState(E).role;
  if (!NEXT[cur.st].includes(st)) throw new Error("step");
  if ((MIN[st] || 0) > note.trim().length) throw new Error("note");
  if ((st === "upheld" || st === "overturned") && cur.heldBy === me) throw new Error("self");
  s.c[sid] = { st, heldBy: st === "held" ? me : cur.heldBy, hist: [...cur.hist, { at: Date.now(), by: me, st, note: note.trim() || undefined }] };
  E.set("admintegrity", s);
  audit(E, { action: "ig_" + st, target: sid, before: { status: cur.st }, after: { status: st }, reason: note.trim() || undefined });
}
