/* Admin preview data (W-A01 onwards).
   No server is connected, so student records are a fixed, clearly labelled SAMPLE set generated from a seed.
   Content counts (questions, lessons, translations) are real: they come from the app's own content.
   Role checks here only decide what the preview shows; real enforcement must happen on the server. */
import { BANK } from "./content/questions";
import { LESSONS } from "./content/curriculum";
import { DAY, type Engine } from "./engine";

export type AdminRole = "super" | "admin" | "instructor" | "content" | "editor" | "support" | "finance" | "analyst";
export const ROLES: AdminRole[] = ["super", "admin", "instructor", "content", "editor", "support", "finance", "analyst"];
export type Perm =
  | "dash.view" | "students.view" | "students.edit" | "students.export" | "students.pii"
  | "content.view" | "content.edit" | "content.publish" | "exams.view" | "exams.edit" | "exams.publish"
  | "analytics.view" | "analytics.export" | "analytics.revenue" | "settings.edit" | "audit.view" | "audit.export"
  | "billing.view" | "billing.manage" | "billing.export" | "billing.refund"
  | "support.view" | "support.reply" | "staff.view" | "staff.manage" | "roles.manage"
  | "notify.view" | "notify.send" | "settings.view" | "system.view" | "integrity.view" | "integrity.review"
  | "connect.view" | "connect.moderate" | "connect.manage";
export const ALL_PERMS: Perm[] = ["dash.view", "students.view", "students.edit", "students.export", "students.pii", "content.view", "content.edit", "content.publish",
  "exams.view", "exams.edit", "exams.publish", "analytics.view", "analytics.export", "analytics.revenue", "settings.edit", "audit.view", "audit.export",
  "billing.view", "billing.manage", "billing.export", "billing.refund", "support.view", "support.reply", "staff.view", "staff.manage", "roles.manage",
  "notify.view", "notify.send", "settings.view", "system.view", "integrity.view", "integrity.review", "connect.view", "connect.moderate", "connect.manage"];
/** Default permissions per role. Admins can change these on Role Permissions (W-A15); Super admin always keeps everything. */
export const PERMS: Record<AdminRole, Perm[]> = {
  super: ALL_PERMS,
  admin: ["dash.view", "students.view", "students.edit", "students.export", "students.pii", "content.view", "content.edit", "content.publish", "exams.view", "exams.edit", "exams.publish",
    "analytics.view", "analytics.export", "audit.view", "billing.view", "support.view", "support.reply", "staff.view", "staff.manage",
    "notify.view", "notify.send", "settings.view", "system.view", "integrity.view", "integrity.review", "connect.view", "connect.moderate", "connect.manage"],
  instructor: ["dash.view", "students.view", "content.view", "exams.view", "analytics.view"],
  content: ["dash.view", "content.view", "content.edit", "content.publish", "exams.view", "exams.edit", "exams.publish", "notify.view", "notify.send", "connect.view", "connect.manage"],
  editor: ["dash.view", "content.view", "content.edit", "exams.view"],
  support: ["dash.view", "students.view", "students.edit", "students.pii", "content.view", "audit.view", "billing.view", "support.view", "support.reply", "notify.view", "system.view", "connect.view", "connect.moderate"],
  finance: ["dash.view", "students.view", "billing.view", "billing.manage", "billing.export", "billing.refund", "analytics.view", "analytics.revenue"],
  analyst: ["dash.view", "students.view", "students.export", "analytics.view", "analytics.export", "content.view", "exams.view", "notify.view", "settings.view", "system.view", "connect.view"],
};
/** Role permissions with this browser's saved changes (W-A15) applied. */
export interface PermStore { roles: Partial<Record<AdminRole, Perm[]>>; v: number; at?: number }
export const permStore = (E: Engine): PermStore => E.get<PermStore>("admperm", { roles: {}, v: 1 });
export const permsOf = (E: Engine, r: AdminRole): Perm[] => (r === "super" ? ALL_PERMS : permStore(E).roles[r] || PERMS[r]);
export const canE = (E: Engine, r: AdminRole, p: Perm) => permsOf(E, r).includes(p);
export const can = (r: AdminRole, p: Perm) => PERMS[r].includes(p);

export type StudentStatus = "active" | "suspended" | "pending";
export type Plan = "free" | "plus" | "pro";
export interface AdminStudent {
  id: string; name: string; email: string; status: StudentStatus; school: string; plan: Plan;
  joined: number; last: number; mocks: number; answered: number; lang: "en" | "ru" | "uz"; note?: string; added?: boolean;
}
export const SCHOOLS = ["Greenwood HS", "Riverside School", "West School", "Northfield Academy", "Lakeside Lyceum", "Independent learner"];
const FIRST_F = ["Aziza", "Maria", "Sophia", "Dilnoza", "Elena", "Kamila", "Nodira", "Anna", "Laylo", "Olga", "Malika", "Zarina"];
const FIRST_M = ["Timur", "Alex", "David", "James", "Rustam", "Sardor", "Ivan", "Bekzod", "Jasur", "Mark", "Sherzod", "Daniel"];
const LAST = ["Karimov", "Rakhimov", "Johnson", "Garcia", "Kim", "Lee", "Wilson", "Usmonov", "Aliev", "Petrov", "Yusupov", "Tursunov", "Smirnov", "Saidov", "Nazarov", "Ivanov", "Ergashev", "Sobirov", "Brown", "Kuznetsov"];
/** Slavic and Uzbek surnames take a feminine ending. */
const surname = (l: string, f: boolean) => (f && /(ov|ev|in)$/.test(l) ? l + "a" : l);

/** Masks an email so the preview never shows a full address: "alex***@example.com". */
export const maskEmail = (e: string) => { const [u, d] = e.split("@"); return u.slice(0, Math.min(4, u.length)) + "***@" + d; };

/** The fixed sample set (240 students). Same seed, same records, so screenshots and numbers stay consistent. */
export function sampleStudents(now = Date.now()): AdminStudent[] {
  let s = 77001; const r = () => (s = (s * 48271) % 2147483647) / 2147483647;
  const out: AdminStudent[] = [];
  for (let i = 0; i < 240; i++) {
    const fem = r() < 0.5, f = (fem ? FIRST_F : FIRST_M)[Math.floor(r() * 12)], l = surname(LAST[Math.floor(r() * LAST.length)], fem);
    const joinedAgo = Math.floor(Math.pow(r(), 1.6) * 150), lastAgo = Math.min(joinedAgo, Math.floor(Math.pow(r(), 2.2) * 40));
    const x = r(), st: StudentStatus = x < 0.06 ? "suspended" : x < 0.13 ? "pending" : "active";
    const y = r(), plan: Plan = y < 0.55 ? "free" : y < 0.85 ? "plus" : "pro";
    const z = r(), lang = z < 0.45 ? "uz" : z < 0.75 ? "ru" : "en";
    out.push({ id: "STU-" + String(1001 + i), name: `${f} ${l}`, email: `${f}.${l}${i}`.toLowerCase() + "@example.com", status: st,
      school: SCHOOLS[Math.floor(r() * SCHOOLS.length)], plan, joined: now - joinedAgo * DAY - Math.floor(r() * DAY), last: now - lastAgo * DAY - Math.floor(r() * 20) * 36e5,
      mocks: st === "pending" ? 0 : Math.floor(r() * 7), answered: st === "pending" ? 0 : Math.floor(r() * 900), lang });
  }
  return out;
}

export type AuditOutcome = "success" | "denied" | "failed";
export interface AuditEntry {
  id: string; at: number; role: AdminRole; action: string; target: string; reason?: string;
  outcome?: AuditOutcome; before?: Record<string, string>; after?: Record<string, string>; sample?: boolean; actor?: string;
}
export interface AdminState { role: AdminRole; changes: Record<string, Partial<AdminStudent>>; added: AdminStudent[]; audit: AuditEntry[] }
export const adminState = (E: Engine): AdminState => {
  const a = E.get<AdminState>("adm", { role: "super", changes: {}, added: [], audit: [] });
  a.changes ||= {}; a.added ||= []; a.audit ||= []; if (!ROLES.includes(a.role)) a.role = "super"; return a;
};
export const saveAdmin = (E: Engine, a: AdminState) => E.set("adm", a);
/** Sample records with this browser's local admin changes applied. */
export function adminStudents(E: Engine): AdminStudent[] {
  const a = adminState(E);
  return [...a.added, ...sampleStudents(dayAnchor())].map((x) => ({ ...x, ...a.changes[x.id] }));
}
/** Sample dates are anchored to the start of today so they don't shift during a session. */
export const dayAnchor = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
/** Appends to the audit log. Entries are never edited or removed; values that look secret or personal are redacted on the way in. */
export function audit(E: Engine, e: Omit<AuditEntry, "id" | "at" | "role">) {
  const a = adminState(E);
  const n = a.audit.length + 1;
  a.audit.unshift({ ...e, before: redact(e.before), after: redact(e.after), id: "EVT-" + String(200000 + n) + "-" + Date.now().toString(36).slice(-4).toUpperCase(), at: Date.now(), role: a.role });
  saveAdmin(E, a);
}

const SECRET = /pass|token|secret|key|card|pan|cvv|cvc|iban/i;
/** Hides secrets entirely and masks emails, so the audit log never holds them in clear text. */
export function redact(o?: Record<string, string>) {
  if (!o) return o;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(o)) out[k] = SECRET.test(k) ? "[redacted]" : /@/.test(v) ? v.replace(/[^\s@,]+@[^\s,]+/g, (m) => maskEmail(m)) : v;
  return out;
}

/** Real content figures from the app's own content. */
export function contentStats() {
  const qs = Object.values(BANK);
  return {
    questions: qs.length, math: qs.filter((q) => q.sub === "math").length, rw: qs.filter((q) => q.sub === "rw").length,
    noSolution: qs.filter((q) => !q.steps.length).length,
    lessons: LESSONS.length, lessonsLive: LESSONS.filter((l) => !l.soon).length, courses: 2,
  };
}

/** Sample admin team used for assignments until real admin accounts exist. Fictional people, labelled as sample in the UI. */
export interface Staff { id: string; name: string; role: AdminRole; langs: ("en" | "ru" | "uz")[]; job: "translator" | "reviewer" | "support" | "analyst" | "owner" | "teacher" | "finance" | "editor" }
export const STAFF: Staff[] = [
  { id: "ADM-001", name: "Alex Johnson", role: "super", langs: ["en", "ru"], job: "owner" },
  { id: "ADM-002", name: "Maria K.", role: "content", langs: ["en", "ru"], job: "translator" },
  { id: "ADM-003", name: "Ivan P.", role: "content", langs: ["en", "ru"], job: "reviewer" },
  { id: "ADM-004", name: "Dilnoza R.", role: "content", langs: ["en", "uz"], job: "translator" },
  { id: "ADM-005", name: "Jasur T.", role: "content", langs: ["en", "uz", "ru"], job: "reviewer" },
  { id: "ADM-006", name: "Elena S.", role: "support", langs: ["en", "ru"], job: "support" },
  { id: "ADM-007", name: "Timur A.", role: "analyst", langs: ["en", "uz"], job: "analyst" },
  { id: "ADM-008", name: "David Brown", role: "instructor", langs: ["en"], job: "teacher" },
  { id: "ADM-009", name: "Daniel Kim", role: "finance", langs: ["en"], job: "finance" },
  { id: "ADM-010", name: "Emily Wilson", role: "editor", langs: ["en"], job: "editor" },
  { id: "ADM-011", name: "Sardor N.", role: "admin", langs: ["en", "uz", "ru"], job: "owner" },
  { id: "ADM-012", name: "Noah Miller", role: "analyst", langs: ["en"], job: "analyst" },
];
