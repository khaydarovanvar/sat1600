/* Support tickets (W-A17) and payment details (W-A18).
   Tickets: this browser's real student tickets plus a labelled sample queue. Agent replies on a real ticket are
   delivered into the student's own support chat; internal notes never are.
   Payments: no payment provider is connected and no prices are set, so transactions are a labelled sample with no
   amounts, card numbers are never stored (only brand and last 4 digits), and refunds become provider requests. */
import { adminState, adminStudents, audit, dayAnchor, maskEmail, STAFF, permsOf, type Plan } from "./admin";
import { DAY, type Engine } from "./engine";
import type { Ticket, TicketMsg } from "./types";

const H = 36e5, MIN = 60000;
/** FNV-1a with a final avalanche step, so IDs that differ by one digit still get unrelated values. */
const hash = (s: string) => {
  let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};
const pick = <T,>(a: T[], x: number) => a[Math.floor(x * a.length) % a.length];

/* ====================== Support tickets ====================== */
export type TkStatus = "open" | "pending" | "progress" | "resolved";
export type Prio = "low" | "medium" | "high" | "urgent";
export const TK_STATUS: TkStatus[] = ["open", "pending", "progress", "resolved"];
export const PRIOS: Prio[] = ["low", "medium", "high", "urgent"];
/** First-response targets in hours. */
export const SLA_H: Record<Prio, number> = { urgent: 2, high: 8, medium: 24, low: 48 };
export interface QMsg { from: "student" | "agent" | "note" | "system"; by?: string; text: string; at: number; files?: { name: string; size: number; type: string }[] }
export interface QTicket {
  id: string; subject: string; cat: string; requester: { id: string; name: string; email: string }; status: TkStatus; prio: Prio;
  assignee?: string; escalated?: boolean; created: number; updated: number; msgs: QMsg[]; sample: boolean;
}
interface TkOver { status?: TkStatus; prio?: Prio; assignee?: string; escalated?: boolean; msgs?: QMsg[] }
const overs = (E: Engine) => E.get<Record<string, TkOver>>("admtk", {});

const SUBJ: [string, string, string][] = [
  ["Cannot access my mock test", "account", "Hi, I can't open my mock test. It shows \"Access denied\". My subscription is active."],
  ["Video not loading", "content", "The lesson video on linear functions keeps buffering and never starts."],
  ["Payment confirmation", "billing", "I paid for Plus yesterday but my account still shows Free."],
  ["Request to change plan", "billing", "Can I switch from monthly to yearly without losing my progress?"],
  ["Desmos not working", "tech", "The graphing calculator is blank in the Math module."],
  ["Wrong answer key?", "content", "Question 14 in the algebra set says B, but I think the answer is C."],
  ["Forgot which email I used", "account", "I signed up last month and can't remember the email address."],
  ["Timer kept running", "tech", "I closed the tab during a mock test and the timer kept going."],
  ["Uzbek translation mistake", "content", "One explanation in Uzbek has a typo in the formula."],
  ["Refund question", "billing", "I was charged twice this month. Could you check?"],
];
function sampleTickets(E: Engine): QTicket[] {
  const S = adminStudents(E).filter((s) => !s.added).slice(0, 40), d = dayAnchor(), now = Date.now();
  const agents = STAFF.filter((x) => x.role === "support" || x.role === "admin");
  const out: QTicket[] = [];
  for (let i = 0; i < 24; i++) {
    const s = S[(i * 7) % S.length], h = hash("tk" + i), [subject, cat, text] = SUBJ[i % SUBJ.length];
    const ageH = Math.floor(Math.pow(hash("ta" + i), 1.4) * 140) + 0.1 * i;
    const created = Math.min(now - 5 * MIN, d + 9 * H - ageH * H);
    const status: TkStatus = ageH > 70 ? "resolved" : h < 0.35 ? "open" : h < 0.55 ? "pending" : h < 0.8 ? "progress" : "open";
    const prio: Prio = cat === "billing" || cat === "account" ? (h < 0.5 ? "high" : "medium") : h < 0.15 ? "urgent" : h < 0.6 ? "medium" : "low";
    const assignee = status === "open" && h < 0.3 ? undefined : pick(agents, hash("as" + i)).id;
    const msgs: QMsg[] = [{ from: "student", text, at: created, files: i % 4 === 0 ? [{ name: "screenshot_" + (1000 + i) + ".png", size: 180000 + i * 9000, type: "image/png" }] : undefined }];
    if (status !== "open" && assignee) msgs.push({ from: "agent", by: assignee, at: created + (1 + hash("r" + i) * 9) * H, text: "Thanks for reaching out. I'm checking this now and will update you shortly." });
    out.push({ id: "T-0" + (3200 + 24 - i), subject, cat, requester: { id: s.id, name: s.name, email: s.email }, status, prio, assignee, created,
      updated: msgs[msgs.length - 1].at, msgs, sample: true });
  }
  return out;
}
/** Real tickets this browser's student opened in Help & Support. */
function localTickets(E: Engine): QTicket[] {
  const u = E.user();
  return E.get<Ticket[]>("tickets", []).map((t) => ({
    id: t.id, subject: t.subject, cat: t.cat, requester: { id: "YOU", name: u.name || "Student (this browser)", email: u.email || "" },
    status: (t.status === "open" ? (t.msgs.some((m) => m.from === "agent") ? "progress" : "open") : "resolved") as TkStatus, prio: "medium" as Prio,
    created: t.created, updated: t.msgs[t.msgs.length - 1]?.at || t.created, sample: false,
    msgs: t.msgs.map((m): QMsg => ({ from: m.from === "you" ? "student" : m.from === "agent" ? "agent" : "system", by: m.by, text: m.text, at: m.at, files: m.files })),
  }));
}
export function supportQueue(E: Engine): QTicket[] {
  const o = overs(E);
  return [...localTickets(E), ...sampleTickets(E)].map((t) => {
    const x = o[t.id]; if (!x) return t;
    const extra = (x.msgs || []).filter((m) => t.sample || m.from === "note");
    const msgs = [...t.msgs, ...extra].sort((a, b) => a.at - b.at);
    return { ...t, ...x, msgs, updated: Math.max(t.updated, ...msgs.map((m) => m.at)) };
  }).sort((a, b) => b.updated - a.updated);
}
/** First-response clock: minutes left (negative when breached), or null once an agent has replied or the ticket is closed. */
export function slaLeft(t: QTicket, now = Date.now()) {
  if (t.status === "resolved" || t.msgs.some((m) => m.from === "agent")) return null;
  return Math.round((t.created + SLA_H[t.prio] * H - now) / MIN);
}
/** Share of tickets whose first reply came within the target (computed from the queue itself). */
export function slaOnTime(list: QTicket[]) {
  const done = list.filter((t) => t.msgs.some((m) => m.from === "agent"));
  if (!done.length) return null;
  const ok = done.filter((t) => t.msgs.find((m) => m.from === "agent")!.at - t.created <= SLA_H[t.prio] * H).length;
  return Math.round((ok / done.length) * 100);
}
export const supportAgents = (E: Engine) => STAFF.filter((s) => permsOf(E, s.role).includes("support.reply"));

function patch(E: Engine, id: string, p: TkOver) {
  const o = overs(E); o[id] = { ...o[id], ...p, msgs: p.msgs ? [...(o[id]?.msgs || []), ...p.msgs] : o[id]?.msgs }; E.set("admtk", o);
}
const need = (E: Engine) => { if (!permsOf(E, adminState(E).role).includes("support.reply")) throw new Error("no_perm"); };
export function tkReply(E: Engine, t: QTicket, text: string, agentName: string, kind: "agent" | "note") {
  need(E);
  const m: QMsg = { from: kind, by: agentName, text: text.trim(), at: Date.now() };
  patch(E, t.id, { msgs: [m], status: kind === "agent" && t.status === "open" ? "progress" : undefined });
  if (kind === "agent" && !t.sample) {
    const all = E.get<Ticket[]>("tickets", []), s = all.find((x) => x.id === t.id);
    if (s) { const tm: TicketMsg = { from: "agent", by: agentName, text: m.text, at: m.at }; E.set("tickets", all.map((x) => (x.id === t.id ? { ...x, msgs: [...x.msgs, tm] } : x))); }
  }
  audit(E, { action: kind === "agent" ? "tk_reply" : "tk_note", target: t.id });
}
export function tkSet(E: Engine, t: QTicket, p: { status?: TkStatus; prio?: Prio; assignee?: string; escalated?: boolean }, reason?: string) {
  need(E);
  const clean = Object.fromEntries(Object.entries(p).filter(([, v]) => v !== undefined)) as TkOver;
  patch(E, t.id, clean);
  if (p.status === "resolved" && !t.sample) E.set("tickets", E.get<Ticket[]>("tickets", []).map((x) => (x.id === t.id ? { ...x, status: "resolved" } : x)));
  const action = p.escalated ? "tk_escalate" : p.assignee ? "tk_assign" : p.status === "resolved" ? "tk_close" : p.status ? "tk_status" : "tk_prio";
  const before: Record<string, string> = {}, after: Record<string, string> = {};
  for (const k of Object.keys(clean) as (keyof typeof clean)[]) { before[k] = String(t[k as keyof QTicket] ?? "—"); after[k] = String(clean[k]); }
  audit(E, { action, target: t.id, reason, before, after });
}

/* ====================== Payments ====================== */
export type TxnStatus = "paid" | "refunded" | "failed" | "pending";
export type Provider = "stripe" | "click" | "payme";
export const PROVIDERS: Provider[] = ["stripe", "click", "payme"];
export interface Refund { id: string; at: number; reason: string; state: "completed" | "requested"; by?: string; sample: boolean }
export interface Txn {
  id: string; sid: string; customer: string; email: string; plan: Exclude<Plan, "free">; period: "month" | "year"; provider: Provider; ref: string;
  method: string; currency: "USD" | "UZS"; status: TxnStatus; at: number; invoice: string | null; refunds: Refund[]; events: { k: string; at: number }[];
}
interface PayStore { refunds: Record<string, Refund[]>; recon?: { at: number; ok: number; flagged: string[] } }
const pay = (E: Engine): PayStore => { const p = E.get<PayStore>("admpay", { refunds: {} }); p.refunds ||= {}; return p; };

/** Labelled sample transactions for the paid sample students. No amounts: no prices are set yet. */
export function transactions(E: Engine): Txn[] {
  const S = adminStudents(E).filter((s) => s.plan !== "free" && !s.added), d = dayAnchor(), p = pay(E), out: Txn[] = [];
  S.slice(0, 48).forEach((s, i) => {
    const h = hash("px" + s.id), provider = pick(PROVIDERS, hash("pv" + s.id));
    const at = d + 14 * H - Math.floor(Math.pow(hash("pt" + s.id), 1.3) * 60) * DAY - Math.floor(h * 10) * H;
    const status: TxnStatus = h < 0.06 ? "failed" : h < 0.1 ? "pending" : h < 0.16 ? "refunded" : "paid";
    const ref = (provider === "stripe" ? "pi_3Q" : provider === "click" ? "clk_" : "pm_") + Math.floor(hash("rf" + s.id) * 1e10).toString(36);
    const method = provider === "stripe" ? `${hash("br" + s.id) < 0.7 ? "Visa" : "Mastercard"} •••• ${String(1000 + Math.floor(hash("l4" + s.id) * 8999))}` : provider === "click" ? "Click wallet" : "Payme wallet";
    const invoice = status === "paid" || status === "refunded" ? "INV-" + (88400 + i) : null;
    const sampleRef: Refund[] = status === "refunded" ? [{ id: "REF-00" + (300 + i), at: at + 2 * DAY, reason: "Charged twice", state: "completed", sample: true }] : [];
    const events = [{ k: "initiated", at }, ...(status === "failed" ? [{ k: "failed", at: at + MIN }] : status === "pending" ? [] : [{ k: "confirmed", at: at + MIN }, { k: "invoice", at: at + 2 * MIN }])];
    out.push({ id: "TRX-" + (100984 - i), sid: s.id, customer: s.name, email: s.email, plan: s.plan as "plus" | "pro", period: h > 0.8 ? "year" : "month", provider, ref, method,
      currency: provider === "stripe" ? "USD" : "UZS", status, at, invoice, refunds: [...sampleRef, ...(p.refunds["TRX-" + (100984 - i)] || [])], events });
  });
  return out.sort((a, b) => b.at - a.at);
}
export function refundBlock(E: Engine, t: Txn) {
  if (!permsOf(E, adminState(E).role).includes("billing.refund")) return "no_perm";
  if (t.status !== "paid") return "not_paid";
  if (t.refunds.some((r) => r.state === "requested")) return "pending";
  return "";
}
/** Records a refund request for the provider. Asking twice is ignored. */
export function requestRefund(E: Engine, t: Txn, reason: string) {
  const why = refundBlock(E, t);
  if (why) { if (why !== "pending") audit(E, { action: "pay_refund_denied", target: t.id, reason: why, outcome: "denied" }); throw new Error(why); }
  const p = pay(E), r: Refund = { id: "REF-L" + Date.now().toString(36).toUpperCase(), at: Date.now(), reason: reason.trim(), state: "requested", by: adminState(E).role, sample: false };
  p.refunds[t.id] = [...(p.refunds[t.id] || []), r]; E.set("admpay", p);
  audit(E, { action: "pay_refund", target: `${t.id} · ${t.ref}`, reason: r.reason });
  return r;
}
/** Local consistency check until a provider is connected: paid needs an invoice, refunded needs a refund record, pending older than a day is flagged. */
export function reconcile(E: Engine) {
  const list = transactions(E), now = Date.now(), flagged: string[] = [];
  for (const t of list) {
    if ((t.status === "paid" && !t.invoice) || (t.status === "refunded" && !t.refunds.length) || (t.status === "pending" && now - t.at > DAY) || t.refunds.some((r) => r.state === "requested")) flagged.push(t.id);
  }
  const p = pay(E); p.recon = { at: now, ok: list.length - flagged.length, flagged }; E.set("admpay", p);
  audit(E, { action: "pay_reconcile", target: `${list.length} transactions`, after: { flagged: String(flagged.length) } });
  return p.recon;
}
export const lastRecon = (E: Engine) => pay(E).recon;
export const maskIf = (pii: boolean, e: string) => (pii || !e ? e : maskEmail(e));
