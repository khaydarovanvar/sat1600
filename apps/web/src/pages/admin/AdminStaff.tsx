/* W-A14 User Roles & Accounts: staff and admin identities, invitations and roles.
   The team is a labelled sample. Rules shown here (expiring invitations, no privilege escalation, never removing the
   last active Super admin) are checked in @sat1600/shared and must also be enforced by the server. */
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Ban, Calendar, Clock, KeyRound, Mail, RefreshCw, Search, Send, ShieldCheck, UserCheck, UserPlus, X, XCircle } from "lucide-react";
import { changeStaff, INVITE_DAYS, inviteStaff, maskEmail, resendInvite, ROLES, staffAccounts, staffBlock, type AdminRole, type StaffAccount, type StaffStatus } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Pager } from "@/components/admin";
import { Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { cloudOn } from "@/lib/cloud";
import { TeamAccess } from "@/components/TeamAccess";

const PER = 10;
const SV: Record<StaffStatus, "default" | "warn" | "err" | "muted" | "purple"> = { active: "default", invited: "warn", suspended: "err", expired: "muted", revoked: "muted" };
const TABS = ["all", "active", "invited", "suspended"] as const;
const initials = (n: string) => n.split(/\s+/).map((x) => x[0]).join("").slice(0, 2).toUpperCase();
type Act = { kind: "role" | "suspend" | "reactivate" | "revoke"; a: StaffAccount } | null;

export default function AdminStaff() {
  const { t, date } = useT();
  useTitle(t("su_t"));
  const { E, can, role: me } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const tab = (sp.get("tab") || "all") as (typeof TABS)[number], rf = sp.get("role") || "all";
  const [q, setQ] = useState(""), [page, setPage] = useState(0), [selId, setSel] = useState<string | null>("ADM-001");
  const [act, setAct] = useState<Act>(null), [newRole, setNewRole] = useState<AdminRole>("editor"), [why, setWhy] = useState(""), [err, setErr] = useState("");
  const [inv, setInv] = useState(false), [iName, setIName] = useState(""), [iMail, setIMail] = useState(""), [iRole, setIRole] = useState<AdminRole>("editor"), [iErr, setIErr] = useState<Record<string, string>>({});
  const setP = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v === "all") n.delete(k); else n.set(k, v); setSp(n, { replace: true }); setPage(0); };
  const manage = can("staff.manage");
  const all = staffAccounts(E);
  const inTab = (x: StaffAccount) => tab === "all" || (tab === "invited" ? ["invited", "expired"].includes(x.status) : x.status === tab);
  const s = q.trim().toLowerCase();
  const list = all.filter((x) => inTab(x) && (rf === "all" || x.role === rf) && (!s || x.name.toLowerCase().includes(s) || x.email.toLowerCase().includes(s) || x.id.toLowerCase().includes(s)));
  const pg = Math.min(page, Math.max(0, Math.ceil(list.length / PER) - 1)), shown = list.slice(pg * PER, pg * PER + PER);
  const sel = all.find((x) => x.id === selId) || null;
  const em = (x: StaffAccount) => (manage ? x.email : maskEmail(x.email));
  const when = (at?: number) => (at ? date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "—");
  const left = (x: StaffAccount) => { const d = Math.ceil(((x.expires || 0) - Date.now()) / 864e5); return x.status === "expired" ? t("su_expired") : t("su_expires_in", { n: Math.max(0, d) }); };
  const count = (k: (typeof TABS)[number]) => all.filter((x) => k === "all" || (k === "invited" ? ["invited", "expired"].includes(x.status) : x.status === k)).length;
  const blockMsg = (code: string) => t("su_b_" + code);

  const open = (kind: NonNullable<Act>["kind"], a: StaffAccount) => { setAct({ kind, a }); setWhy(""); setErr(""); setNewRole(a.role === "editor" ? "content" : "editor"); };
  const confirm = () => {
    if (!act) return;
    if (why.trim().length < 10) { setErr(t("as_reason_err")); return; }
    const change = act.kind === "role" ? { role: newRole } : { status: (act.kind === "suspend" ? "suspended" : act.kind === "revoke" ? "revoked" : "active") as StaffStatus };
    try { changeStaff(E, act.a.id, change, why.trim()); setAct(null); toast.success(t("su_done_" + act.kind, { n: act.a.name })); }
    catch (e) { setErr(blockMsg((e as Error).message)); }
  };
  const roleBlock = act?.kind === "role" ? staffBlock(E, me, act.a, { role: newRole }) : act ? staffBlock(E, me, act.a, { status: act.kind === "reactivate" ? "active" : "suspended" }) : "";
  const sendInvite = () => {
    const e: Record<string, string> = {};
    if (iName.trim().length < 2) e.name = t("su_e_name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(iMail.trim())) e.mail = t("su_e_mail");
    setIErr(e); if (Object.keys(e).length) return;
    try { const r = inviteStaff(E, { name: iName, email: iMail, role: iRole }); setInv(false); setSel(r.id); toast.success(t("su_invited", { e: iMail.trim() })); }
    catch (x) { const c = (x as Error).message; setIErr(c === "dup" ? { mail: t("su_e_dup") } : { role: blockMsg(c) }); }
  };
  const resend = (a: StaffAccount) => { try { resendInvite(E, a.id); toast.success(t("su_resent", { e: em(a), n: INVITE_DAYS })); } catch (x) { toast.error(blockMsg((x as Error).message)); } };

  const details = sel && (
    <Card className="min-w-0 self-start lg:sticky lg:top-[84px]"><CardContent className="grid gap-4 p-5">
      <div className="flex items-start gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-deep font-bold text-white" aria-hidden>{initials(sel.name)}</span>
        <div className="min-w-0 flex-1"><b className="block text-lg leading-tight">{sel.name}</b><small className="block truncate text-ink-2">{em(sel)}</small>
          <div className="mt-1.5 flex flex-wrap gap-1.5"><Badge variant={SV[sel.status]}>{t("su_s_" + sel.status)}</Badge>{sel.sample && <Badge variant="warn">{t("adm_sample")}</Badge>}</div></div>
        <Button variant="ghost" size="icon-sm" aria-label={t("close")} onClick={() => setSel(null)}><X /></Button>
      </div>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2.5 text-sm">
        <dt className="flex items-center gap-1.5 text-ink-2"><ShieldCheck className="size-4" />{t("su_role")}</dt><dd className="font-semibold">{t("adm_r_" + sel.role)}</dd>
        <dt className="flex items-center gap-1.5 text-ink-2"><Mail className="size-4" />{t("su_invitation")}</dt><dd>{sel.expires ? <>{left(sel)}<small className="block text-ink-2">{t("su_inv_by", { n: sel.invitedBy === "you" ? t("su_you") : all.find((x) => x.id === sel.invitedBy)?.name || "—" })}</small></> : t("su_na")}</dd>
        <dt className="flex items-center gap-1.5 text-ink-2"><Calendar className="size-4" />{t("su_created")}</dt><dd>{date(sel.created, { dateStyle: "medium" })}</dd>
        <dt className="flex items-center gap-1.5 text-ink-2"><Clock className="size-4" />{t("su_last")}</dt><dd>{when(sel.last)}</dd>
        <dt className="text-ink-2">ID</dt><dd className="font-mono text-xs">{sel.id}</dd>
      </dl>
      <Button variant="link" className="h-auto justify-start p-0" asChild><Link to={`/admin/roles?role=${sel.role}`}><KeyRound />{t("su_see_perms")}</Link></Button>
      {manage ? (
        <div className="grid gap-2">
          {["active", "suspended"].includes(sel.status) && <Button variant="outline" onClick={() => open("role", sel)}><UserCheck />{t("su_change_role")}</Button>}
          {["invited", "expired"].includes(sel.status) && <Button variant="outline" onClick={() => resend(sel)}><RefreshCw />{t("su_resend")}</Button>}
          {["invited", "expired"].includes(sel.status) && <Button variant="outline" className="border-err/40 text-err" onClick={() => open("revoke", sel)}><XCircle />{t("su_revoke_inv")}</Button>}
          {sel.status === "active" && <Button variant="outline" className="border-err/40 text-err" onClick={() => open("suspend", sel)}><Ban />{t("su_revoke_access")}</Button>}
          {sel.status === "suspended" && <Button variant="outline" onClick={() => open("reactivate", sel)}><UserCheck />{t("su_reactivate")}</Button>}
        </div>) : <Note>{t("su_readonly")}</Note>}
    </CardContent></Card>
  );

  return (
    <Guard perm="staff.view">
      <AdminHead title={t("su_t")} sub={t("su_s")} crumb={t("adn_staff")}>
        {manage && <Button onClick={() => { setIName(""); setIMail(""); setIRole("editor"); setIErr({}); setInv(true); }}><UserPlus />{t("su_invite")}</Button>}
      </AdminHead>
      {cloudOn && <TeamAccess />}
      <Tabs value={tab} onValueChange={(v) => setP("tab", v)}>
        <TabsList className="max-w-full flex-wrap justify-start">{TABS.map((x) => <TabsTrigger key={x} value={x}>{t("su_tab_" + x)} ({count(x)})</TabsTrigger>)}</TabsList>
      </Tabs>
      <div className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
        <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={t("su_search")} aria-label={t("su_search")} className="pl-9" /></div>
        <Select value={rf} onValueChange={(v) => setP("role", v)}><SelectTrigger aria-label={t("su_role")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("su_all_roles")}</SelectItem>{ROLES.map((r) => <SelectItem key={r} value={r}>{t("adm_r_" + r)}</SelectItem>)}</SelectContent></Select>
      </div>
      <div className={cn("grid min-w-0 gap-4", sel && "lg:grid-cols-[minmax(0,1fr)_340px]")}>
        <Card className="min-w-0 overflow-hidden">
          <table className="w-full text-sm max-lg:hidden">
            <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-2"><th className="px-4 py-3">{t("su_name")}</th><th className="px-3 py-3">{t("su_role")}</th><th className="px-3 py-3">{t("status")}</th><th className="px-3 py-3">{t("su_last")}</th><th className="px-3 py-3">{t("su_invitation")}</th><th className="px-3 py-3 text-right">{t("view")}</th></tr></thead>
            <tbody>{shown.map((x) => (
              <tr key={x.id} className={cn("border-b border-line last:border-0", sel?.id === x.id && "bg-mint")}>
                <td className="px-4 py-2.5"><b className="block">{x.name}</b><small className="text-ink-2">{em(x)}</small></td>
                <td className="px-3 py-2.5"><Badge variant="outline">{t("adm_r_" + x.role)}</Badge></td>
                <td className="px-3 py-2.5"><Badge variant={SV[x.status]}>{t("su_s_" + x.status)}</Badge></td>
                <td className="px-3 py-2.5 whitespace-nowrap">{when(x.last)}</td>
                <td className={cn("px-3 py-2.5 text-xs", x.status === "expired" ? "text-err" : "text-ink-2")}>{x.expires && ["invited", "expired"].includes(x.status) ? left(x) : "—"}</td>
                <td className="px-3 py-2.5 text-right"><Button variant="outline" size="sm" onClick={() => setSel(x.id)} aria-label={t("asb_open", { s: x.name })}>{t("view")}</Button></td>
              </tr>))}</tbody>
          </table>
          <ul className="lg:hidden">{shown.map((x) => (
            <li key={x.id} className="border-b border-line last:border-0"><button type="button" onClick={() => setSel(x.id)} className={cn("flex w-full items-center gap-3 px-4 py-3 text-left", sel?.id === x.id && "bg-mint")}>
              <span className="min-w-0 flex-1"><b className="block truncate">{x.name}</b><small className="block truncate text-ink-2">{t("adm_r_" + x.role)} · {when(x.last)}</small></span><Badge variant={SV[x.status]}>{t("su_s_" + x.status)}</Badge></button></li>))}</ul>
          {!shown.length && <p className="px-4 py-10 text-center text-sm text-ink-2">{t("su_none")}</p>}
          <Pager n={list.length} pg={pg} per={PER} setPage={setPage} />
        </Card>
        {details}
      </div>
      <p className="text-xs text-ink-2">{t("su_note")}</p>

      <Dialog open={!!act} onOpenChange={(o) => !o && setAct(null)}>
        <DialogContent>
          {act && <>
            <DialogHeader><DialogTitle>{t("su_d_" + act.kind, { n: act.a.name })}</DialogTitle><DialogDescription>{t("su_dd_" + act.kind)}</DialogDescription></DialogHeader>
            {act.kind === "role" && <div className="grid gap-1.5"><Label htmlFor="sunr">{t("su_new_role")}</Label>
              <Select value={newRole} onValueChange={(v) => { setNewRole(v as AdminRole); setErr(""); }}><SelectTrigger id="sunr"><SelectValue /></SelectTrigger>
                <SelectContent>{ROLES.filter((r) => r !== act.a.role).map((r) => <SelectItem key={r} value={r}>{t("adm_r_" + r)}</SelectItem>)}</SelectContent></Select></div>}
            {roleBlock && <Note tone="warn">{blockMsg(roleBlock)}</Note>}
            <div className="grid gap-1.5"><Label htmlFor="suwhy">{t("as_reason")}</Label>
              <Textarea id="suwhy" value={why} onChange={(e) => { setWhy(e.target.value); setErr(""); }} aria-invalid={!!err} aria-describedby={err ? "suwhye" : undefined} />
              {err && <p id="suwhye" className="text-sm text-err">{err}</p>}</div>
            <DialogFooter><Button variant="outline" onClick={() => setAct(null)}>{t("cancel")}</Button>
              <Button variant={act.kind === "suspend" || act.kind === "revoke" ? "destructive" : "default"} disabled={!!roleBlock} onClick={confirm}>{t("su_c_" + act.kind)}</Button></DialogFooter>
          </>}
        </DialogContent>
      </Dialog>

      <Dialog open={inv} onOpenChange={setInv}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("su_invite")}</DialogTitle><DialogDescription>{t("su_invite_d", { n: INVITE_DAYS })}</DialogDescription></DialogHeader>
          <div className="grid gap-3">
            <div className="grid gap-1.5"><Label htmlFor="suin">{t("su_name")}</Label><Input id="suin" value={iName} onChange={(e) => setIName(e.target.value)} aria-invalid={!!iErr.name} aria-describedby={iErr.name ? "suine" : undefined} />{iErr.name && <p id="suine" className="text-sm text-err">{iErr.name}</p>}</div>
            <div className="grid gap-1.5"><Label htmlFor="suim">{t("email")}</Label><Input id="suim" type="email" value={iMail} onChange={(e) => setIMail(e.target.value)} aria-invalid={!!iErr.mail} aria-describedby={iErr.mail ? "suime" : undefined} />{iErr.mail && <p id="suime" className="text-sm text-err">{iErr.mail}</p>}</div>
            <div className="grid gap-1.5"><Label htmlFor="suir">{t("su_role")}</Label>
              <Select value={iRole} onValueChange={(v) => { setIRole(v as AdminRole); setIErr({}); }}><SelectTrigger id="suir"><SelectValue /></SelectTrigger>
                <SelectContent>{ROLES.map((r) => <SelectItem key={r} value={r}>{t("adm_r_" + r)}</SelectItem>)}</SelectContent></Select>
              {(iErr.role || staffBlock(E, me, null, { role: iRole })) && <p className="text-sm text-err">{iErr.role || blockMsg(staffBlock(E, me, null, { role: iRole }))}</p>}</div>
            <Note>{t("su_invite_note")}</Note>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setInv(false)}>{t("cancel")}</Button><Button disabled={!!staffBlock(E, me, null, { role: iRole })} onClick={sendInvite}><Send />{t("su_send_inv")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
