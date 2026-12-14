/* Staff accounts (W-A14), role permissions (W-A15) and the audit log (W-A16).
   Staff are a fixed, labelled SAMPLE team until real admin accounts exist. Every change here is local to this browser,
   checked against the viewing role and written to the audit log. Real enforcement must happen on the server. */
import { adminState, ALL_PERMS, audit, dayAnchor, maskEmail, PERMS, permsOf, permStore, ROLES, STAFF, type AdminRole, type AuditEntry, type Perm } from "./admin";
import { DAY, type Engine } from "./engine";

const H = 36e5;
/** FNV-1a with a final avalanche step, so IDs that differ by one digit still get unrelated values. */
const hash = (s: string) => {
  let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};

/* ---------- Staff accounts ---------- */
export type StaffStatus = "active" | "invited" | "suspended" | "expired" | "revoked";
export interface StaffAccount {
  id: string; name: string; email: string; role: AdminRole; status: StaffStatus;
  created: number; last?: number; expires?: number; invitedBy?: string; sample: boolean;
}
interface StaffStore { changes: Record<string, Partial<StaffAccount>>; invites: StaffAccount[] }
const store = (E: Engine): StaffStore => { const s = E.get<StaffStore>("admstaff", { changes: {}, invites: [] }); s.changes ||= {}; s.invites ||= []; return s; };
const put = (E: Engine, s: StaffStore) => E.set("admstaff", s);
export const INVITE_DAYS = 7;
const email = (name: string) => name.toLowerCase().replace(/\./g, "").replace(/\s+/g, ".") + "@sat1600.example";

/** The sample team, three sample invitations and this browser's changes. Invitations past their expiry show as expired. */
export function staffAccounts(E: Engine, now = Date.now()): StaffAccount[] {
  const d = dayAnchor(), s = store(E);
  const base: StaffAccount[] = STAFF.map((x, i) => ({
    id: x.id, name: x.name, email: email(x.name), role: x.role, sample: true,
    status: x.id === "ADM-012" ? "suspended" : "active",
    created: d - (60 + i * 9) * DAY, last: x.id === "ADM-001" ? now - 20 * 60000 : d - Math.floor(hash(x.id) * 6) * DAY + Math.floor(hash(x.id + "h") * 20) * H,
  }));
  const inv: StaffAccount[] = [
    { id: "INV-3101", name: "James Cooper", email: "james.cooper@sat1600.example", role: "instructor", status: "invited", created: d - 2 * DAY, expires: d + 5 * DAY, invitedBy: "ADM-001", sample: true },
    { id: "INV-3102", name: "Olivia Davis", email: "olivia.davis@sat1600.example", role: "content", status: "invited", created: d - 4 * DAY, expires: d + 3 * DAY, invitedBy: "ADM-011", sample: true },
    { id: "INV-3103", name: "Liam Carter", email: "liam.carter@sat1600.example", role: "support", status: "invited", created: d - 9 * DAY, expires: d - 2 * DAY, invitedBy: "ADM-001", sample: true },
  ];
  return [...s.invites, ...base, ...inv].map((x) => {
    const y = { ...x, ...s.changes[x.id] };
    if (y.status === "invited" && y.expires && y.expires < now) y.status = "expired";
    return y;
  });
}

/** Why an action is not allowed, or "" when it is. These are the rules a real server must also enforce. */
export function staffBlock(E: Engine, by: AdminRole, target: StaffAccount | null, change: { role?: AdminRole; status?: StaffStatus }): string {
  const mine = permsOf(E, by);
  if (!mine.includes("staff.manage")) return "no_perm";
  if (change.role) {
    if (change.role === "super" && by !== "super") return "escalate_super";
    if (permsOf(E, change.role).some((p) => !mine.includes(p))) return "escalate";
  }
  if (target) {
    if (target.role === "super" && by !== "super") return "touch_super";
    const supers = staffAccounts(E).filter((x) => x.role === "super" && x.status === "active");
    const losing = target.role === "super" && target.status === "active" && ((change.role && change.role !== "super") || (change.status && change.status !== "active"));
    if (losing && supers.length <= 1) return "last_super";
  }
  return "";
}

export function changeStaff(E: Engine, id: string, change: { role?: AdminRole; status?: StaffStatus }, reason: string) {
  const a = staffAccounts(E).find((x) => x.id === id); if (!a) throw new Error("not found");
  const by = adminState(E).role, why = staffBlock(E, by, a, change);
  if (why) { audit(E, { action: "st_denied", target: `${a.id} · ${a.name}`, reason: why, outcome: "denied" }); throw new Error(why); }
  const s = store(E), before: Record<string, string> = {}, after: Record<string, string> = {};
  if (change.role) { before.role = a.role; after.role = change.role; }
  if (change.status) { before.status = a.status; after.status = change.status; }
  if (a.id.startsWith("INV-L")) s.invites = s.invites.map((x) => (x.id === id ? { ...x, ...change } : x));
  else s.changes[id] = { ...s.changes[id], ...change };
  put(E, s);
  const action = change.role ? "st_role" : change.status === "suspended" ? "st_suspend" : change.status === "revoked" ? "st_revoke" : "st_reactivate";
  audit(E, { action, target: `${a.id} · ${a.name}`, reason, before, after });
}

export function inviteStaff(E: Engine, o: { name: string; email: string; role: AdminRole }) {
  const by = adminState(E).role, why = staffBlock(E, by, null, { role: o.role });
  if (why) { audit(E, { action: "st_denied", target: maskEmail(o.email), reason: why, outcome: "denied" }); throw new Error(why); }
  if (staffAccounts(E).some((x) => x.email.toLowerCase() === o.email.trim().toLowerCase() && !["revoked", "expired"].includes(x.status))) throw new Error("dup");
  const s = store(E), now = Date.now();
  const inv: StaffAccount = { id: "INV-L" + now.toString(36).toUpperCase(), name: o.name.trim(), email: o.email.trim(), role: o.role, status: "invited", created: now, expires: now + INVITE_DAYS * DAY, invitedBy: "you", sample: false };
  s.invites.unshift(inv); put(E, s);
  audit(E, { action: "st_invite", target: `${inv.id} · ${maskEmail(inv.email)}`, after: { role: o.role, email: inv.email } });
  return inv;
}

export function resendInvite(E: Engine, id: string) {
  const a = staffAccounts(E).find((x) => x.id === id); if (!a || !["invited", "expired"].includes(a.status)) throw new Error("state");
  const why = staffBlock(E, adminState(E).role, null, { role: a.role }); if (why) throw new Error(why);
  const s = store(E), expires = Date.now() + INVITE_DAYS * DAY;
  if (a.id.startsWith("INV-L")) s.invites = s.invites.map((x) => (x.id === id ? { ...x, status: "invited", expires } : x));
  else s.changes[id] = { ...s.changes[id], status: "invited", expires };
  put(E, s); audit(E, { action: "st_resend", target: `${a.id} · ${maskEmail(a.email)}` });
}

/* ---------- Role permissions ---------- */
export type PermAction = "view" | "edit" | "publish" | "export";
export const PERM_ACTIONS: PermAction[] = ["view", "edit", "publish", "export"];
export interface PermRow { key: string; cells: Partial<Record<PermAction, Perm>> }
export const PERM_GROUPS: { id: string; rows: PermRow[] }[] = [
  { id: "students", rows: [{ key: "students", cells: { view: "students.view", edit: "students.edit", export: "students.export" } }, { key: "pii", cells: { view: "students.pii" } }] },
  { id: "content", rows: [{ key: "content", cells: { view: "content.view", edit: "content.edit", publish: "content.publish" } }] },
  { id: "exams", rows: [{ key: "exams", cells: { view: "exams.view", edit: "exams.edit", publish: "exams.publish" } }] },
  { id: "billing", rows: [{ key: "billing", cells: { view: "billing.view", edit: "billing.manage", export: "billing.export" } }, { key: "refund", cells: { edit: "billing.refund" } }] },
  { id: "support", rows: [{ key: "support", cells: { view: "support.view", edit: "support.reply" } }] },
  { id: "reports", rows: [{ key: "reports", cells: { view: "analytics.view", export: "analytics.export" } }, { key: "revenue", cells: { view: "analytics.revenue" } }] },
  { id: "settings", rows: [{ key: "dash", cells: { view: "dash.view" } }, { key: "staff", cells: { view: "staff.view", edit: "staff.manage" } }, { key: "roles", cells: { edit: "roles.manage" } },
    { key: "audit", cells: { view: "audit.view", export: "audit.export" } }, { key: "settings", cells: { view: "settings.view", edit: "settings.edit" } },
    { key: "notify", cells: { view: "notify.view", publish: "notify.send" } }, { key: "system", cells: { view: "system.view" } },
    { key: "integrity", cells: { view: "integrity.view", edit: "integrity.review" } }] },
  { id: "connect", rows: [{ key: "cn_mod", cells: { view: "connect.view", edit: "connect.moderate" } }, { key: "cn_manage", cells: { edit: "connect.manage" } }] },
];
/** Permissions that only make sense together: you can't edit what you can't see. */
export const NEEDS: Partial<Record<Perm, Perm>> = {
  "students.edit": "students.view", "students.export": "students.view", "students.pii": "students.view",
  "content.edit": "content.view", "content.publish": "content.edit", "exams.edit": "exams.view", "exams.publish": "exams.edit",
  "billing.manage": "billing.view", "billing.export": "billing.view", "billing.refund": "billing.manage",
  "support.reply": "support.view", "analytics.export": "analytics.view", "analytics.revenue": "analytics.view",
  "staff.manage": "staff.view", "roles.manage": "staff.manage", "audit.export": "audit.view",
  "settings.edit": "settings.view", "notify.send": "notify.view", "integrity.review": "integrity.view",
  "connect.moderate": "connect.view", "connect.manage": "connect.view",
};
/** Turning a permission on also turns on what it needs; turning one off also turns off what depends on it. */
export function togglePerm(list: Perm[], p: Perm, on: boolean): Perm[] {
  const set = new Set(list);
  if (on) { let x: Perm | undefined = p; while (x) { set.add(x); x = NEEDS[x]; } }
  else { const drop = (q: Perm) => { set.delete(q); (Object.keys(NEEDS) as Perm[]).filter((k) => NEEDS[k] === q).forEach(drop); }; drop(p); }
  return ALL_PERMS.filter((x) => set.has(x));
}

export function permBlock(E: Engine, by: AdminRole, role: AdminRole, next: Perm[]): string {
  const mine = permsOf(E, by);
  if (!mine.includes("roles.manage")) return "no_perm";
  if (role === "super") return "super_locked";
  if (role === by) return "own_role";
  if (next.some((p) => !mine.includes(p))) return "escalate";
  return "";
}

export function savePerms(E: Engine, role: AdminRole, next: Perm[], reason: string) {
  const by = adminState(E).role, why = permBlock(E, by, role, next);
  if (why) { audit(E, { action: "rp_denied", target: role, reason: why, outcome: "denied" }); throw new Error(why); }
  const before = permsOf(E, role), st = permStore(E);
  const added = next.filter((p) => !before.includes(p)), removed = before.filter((p) => !next.includes(p));
  st.roles = { ...st.roles, [role]: next }; st.v += 1; st.at = Date.now(); E.set("admperm", st);
  audit(E, { action: "rp_save", target: `${role} · v${st.v}`, reason, before: { removed: removed.join(", ") || "—" }, after: { added: added.join(", ") || "—" } });
}
export function resetPerms(E: Engine, role: AdminRole, reason: string) { savePerms(E, role, PERMS[role], reason); }
export const isDefaultPerms = (E: Engine, r: AdminRole) => { const a = permsOf(E, r), b = PERMS[r]; return a.length === b.length && a.every((p) => b.includes(p)); };
export const staffCount = (E: Engine, r: AdminRole) => staffAccounts(E).filter((x) => x.role === r && ["active", "invited"].includes(x.status)).length;

/* ---------- Audit log ---------- */
export type AuditCat = "users" | "content" | "exams" | "billing" | "support" | "security" | "reports";
export function auditCat(action: string): AuditCat {
  if (/^(st_|rp_|login|ai_|dsm_|ps_|sys_|mw_|int_)/.test(action)) return "security";
  if (/^nm_/.test(action)) return "users";
  if (/^(suspend|reactivate|add|export)$/.test(action)) return "users";
  if (/^(bp_|form_|ig_)/.test(action)) return "exams";
  if (/^(sub_|pay_)/.test(action)) return "billing";
  if (/^(tk_)/.test(action)) return "support";
  if (/^(an_|view_save|au_export)/.test(action)) return "reports";
  return "content";
}

/** A short, labelled sample history so the log is readable before real activity exists. */
function sampleAudit(): AuditEntry[] {
  const d = dayAnchor();
  const rows: [number, string, string, string, Partial<AuditEntry>?][] = [
    [-0.4, "ADM-001", "st_role", "ADM-010 · Emily Wilson", { before: { role: "instructor" }, after: { role: "editor" } }],
    [-0.9, "ADM-002", "q_published", "m7 v3"],
    [-1.2, "ADM-009", "sub_refund", "SUB-1188", { reason: "Charged twice for one month" }],
    [-1.5, "ADM-011", "st_invite", "INV-3102 · oliv***@sat1600.example", { after: { role: "content" } }],
    [-1.7, "system", "login_failed", "ADM-012 · Noah Miller", { outcome: "failed", reason: "wrong password (3rd attempt)" }],
    [-2.1, "ADM-006", "suspend", "STU-1077", { reason: "Shared account between several students" }],
    [-2.6, "ADM-003", "t_approved", "Q m4 · RU v2"],
    [-3.2, "ADM-005", "bp_published", "BP-001 v2"],
    [-3.8, "ADM-001", "st_suspend", "ADM-012 · Noah Miller", { before: { status: "active" }, after: { status: "suspended" }, reason: "Left the company" }],
    [-4.4, "ADM-007", "an_export", "30d · 31 rows"],
    [-5.1, "ADM-010", "rp_denied", "content", { outcome: "denied", reason: "no_perm" }],
    [-6.0, "ADM-011", "st_resend", "INV-3101 · jame***@sat1600.example"],
  ];
  return rows.map(([dd, actor, action, target, x], i) => {
    const st = STAFF.find((s) => s.id === actor);
    return { id: "EVT-1024" + String(50 + i).padStart(2, "0"), at: d + dd * DAY + 9 * H, role: st?.role || "super", actor, action, target, outcome: "success", sample: true, ...x } as AuditEntry;
  });
}
/** Real entries from this browser plus the labelled sample history, newest first. */
export function auditLog(E: Engine): AuditEntry[] {
  return [...adminState(E).audit.map((x) => ({ ...x, outcome: x.outcome || "success" })), ...sampleAudit()].sort((a, b) => b.at - a.at);
}
export const actorName = (a: AuditEntry) => (a.actor === "system" ? "System" : a.actor ? STAFF.find((s) => s.id === a.actor)?.name || a.actor : "");
export const traceId = (a: AuditEntry) => "trc_" + Math.floor(hash(a.id) * 0xffffffff).toString(16).padStart(8, "0") + Math.floor(hash(a.id + "t") * 0xffff).toString(16);
export const ROLE_LIST = ROLES;
