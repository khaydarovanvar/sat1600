/* W-A02 Student management: filterable table, detail drawer, suspend/reactivate with a reason, audit trail. */
import { Fragment, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Ban, ChevronLeft, ChevronRight, Download, Eye, MailX, MoreVertical, RotateCcw, Search, UserPlus, X } from "lucide-react";
import { adminState, adminStudents, audit, DAY, dayAnchor, maskEmail, saveAdmin, SCHOOLS, okEmail, type AdminStudent, type Plan, type StudentStatus } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, SheetContent } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const ST_V = { active: "default", suspended: "err", pending: "warn" } as const;
const PL_V = { free: "muted", plus: "purple", pro: "solid" } as const;
const PER = 10;

export default function AdminStudents() {
  const { t, date } = useT();
  useTitle(t("as_t"));
  const { E, can } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const [q, setQ] = useState(""), [page, setPage] = useState(0);
  const [sel, setSel] = useState<string | null>(null), [act, setAct] = useState<{ s: AdminStudent; to: StudentStatus } | null>(null), [reason, setReason] = useState(""), [rErr, setRErr] = useState(false);
  const [add, setAdd] = useState(false), [nf, setNf] = useState({ name: "", email: "", school: SCHOOLS[0], plan: "free" as Plan }), [nErr, setNErr] = useState<Record<string, boolean>>({});
  const f = { status: sp.get("status") || "all", school: sp.get("school") || "all", plan: sp.get("plan") || "all", joined: sp.get("joined") || "all" };
  const setF = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v === "all") n.delete(k); else n.set(k, v); setSp(n, { replace: true }); setPage(0); };
  const pii = can("students.pii"), email = (s: AdminStudent) => (pii ? maskEmail(s.email) : "•••@•••");
  const all = adminStudents(E), now = dayAnchor();
  const s = q.trim().toLowerCase();
  const list = all.filter((x) => (f.status === "all" || x.status === f.status) && (f.school === "all" || x.school === f.school) && (f.plan === "all" || x.plan === f.plan)
    && (f.joined === "all" || x.joined >= now - Number(f.joined) * DAY) && (!s || x.name.toLowerCase().includes(s) || x.id.toLowerCase().includes(s) || (pii && x.email.includes(s))));
  list.sort((a, b) => b.joined - a.joined);
  const pages = Math.max(1, Math.ceil(list.length / PER)), pg = Math.min(page, pages - 1), rows = list.slice(pg * PER, pg * PER + PER);
  const cur = sel ? all.find((x) => x.id === sel) : null;
  const ago = (ms: number) => { const d = Math.floor((Date.now() - ms) / DAY); return d < 1 ? t("adm_today") : t("adm_d_ago", { n: d }); };

  const doStatus = () => {
    if (!act) return;
    if (reason.trim().length < 10) { setRErr(true); return; }
    const a = adminState(E); a.changes[act.s.id] = { ...a.changes[act.s.id], status: act.to, note: reason.trim() }; saveAdmin(E, a);
    audit(E, { action: act.to === "suspended" ? "suspend" : "reactivate", target: act.s.id, reason: reason.trim() });
    toast.success(t(act.to === "suspended" ? "as_suspended_t" : "as_reactivated_t", { s: act.s.id })); setAct(null); setReason("");
  };
  const doAdd = () => {
    const e = { name: nf.name.trim().length < 2, email: !okEmail(nf.email.trim()) || all.some((x) => x.email === nf.email.trim().toLowerCase()) };
    setNErr(e); if (e.name || e.email) return;
    const a = adminState(E), id = "STU-N" + String(a.added.length + 1).padStart(3, "0");
    a.added.unshift({ id, name: nf.name.trim(), email: nf.email.trim().toLowerCase(), status: "pending", school: nf.school, plan: nf.plan, joined: Date.now(), last: Date.now(), mocks: 0, answered: 0, lang: "en", added: true });
    saveAdmin(E, a); audit(E, { action: "add", target: id });
    toast.success(t("as_added_t", { s: id })); setAdd(false); setNf({ name: "", email: "", school: SCHOOLS[0], plan: "free" });
  };
  const exportCsv = () => {
    const head = ["id", "name", "email", "status", "school", "plan", "joined", "last_activity"];
    const body = list.map((x) => [x.id, x.name, maskEmail(x.email), x.status, x.school, x.plan, new Date(x.joined).toISOString().slice(0, 10), new Date(x.last).toISOString().slice(0, 10)].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([[head.join(","), ...body].join("\n")], { type: "text/csv" })); a.download = "sat1600-students-sample.csv"; a.click(); URL.revokeObjectURL(a.href);
    audit(E, { action: "export", target: t("as_n_rows", { n: list.length }) });
  };
  const StatusBadge = ({ x }: { x: AdminStudent }) => <Badge variant={ST_V[x.status]}>{t("as_st_" + x.status)}</Badge>;
  const RowMenu = ({ x }: { x: AdminStudent }) => (
    <div className="flex items-center gap-1">
      <Button size="sm" variant="outline" onClick={() => setSel(x.id)}><Eye />{t("view")}</Button>
      {can("students.edit") && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button size="icon-sm" variant="ghost" aria-label={t("as_more", { s: x.name })}><MoreVertical /></Button></DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {x.status === "suspended"
              ? <DropdownMenuItem onSelect={() => { setAct({ s: x, to: "active" }); setRErr(false); }}><RotateCcw />{t("as_reactivate")}</DropdownMenuItem>
              : <DropdownMenuItem onSelect={() => { setAct({ s: x, to: "suspended" }); setRErr(false); }} className="text-err"><Ban />{t("as_suspend")}</DropdownMenuItem>}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
  const FSel = ({ k, label, opts }: { k: keyof typeof f; label: string; opts: [string, string][] }) => (
    <Select value={f[k]} onValueChange={(v) => setF(k, v)}>
      <SelectTrigger className="w-auto min-w-[150px] max-sm:w-full" aria-label={label}><SelectValue /></SelectTrigger>
      <SelectContent>{opts.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
    </Select>
  );

  return (
    <Guard perm="students.view">
      <AdminHead title={t("as_t")} sub={t("as_s")} crumb={t("adn_students")}>
        {can("students.export") && <Button variant="outline" onClick={exportCsv} disabled={!list.length}><Download />{t("as_export")}</Button>}
        {can("students.edit") && <Button onClick={() => { setAdd(true); setNErr({}); }}><UserPlus />{t("as_add")}</Button>}
      </AdminHead>

      <Card className="min-w-0"><CardContent className="flex flex-wrap items-center gap-2 pt-5">
        <div className="relative min-w-[220px] flex-1 max-sm:w-full">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <Label htmlFor="asq" className="sr-only">{t("as_search")}</Label>
          <Input id="asq" type="search" className="pl-9" placeholder={t(pii ? "as_search" : "as_search_np")} value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} />
        </div>
        <FSel k="status" label={t("status")} opts={[["all", t("as_all_status")], ["active", t("as_st_active")], ["pending", t("as_st_pending")], ["suspended", t("as_st_suspended")]]} />
        <FSel k="school" label={t("as_school")} opts={[["all", t("as_all_schools")], ...SCHOOLS.map((x) => [x, x] as [string, string])]} />
        <FSel k="plan" label={t("as_plan")} opts={[["all", t("as_all_plans")], ["free", "Free"], ["plus", "Plus"], ["pro", "Pro"]]} />
        <FSel k="joined" label={t("as_joined")} opts={[["all", t("as_any_join")], ["7", t("mp_last", { n: 7 })], ["30", t("mp_last", { n: 30 })], ["90", t("mp_last", { n: 90 })]]} />
        {(Object.values(f).some((v) => v !== "all") || s) && <Button variant="ghost" size="sm" onClick={() => { setSp({}, { replace: true }); setQ(""); }}><X />{t("mi_clear")}</Button>}
      </CardContent></Card>

      <Card className="min-w-0"><CardContent className="pt-5">
        {rows.length ? <>
          <div className="overflow-x-auto max-lg:hidden">
            <table className="w-full min-w-[960px] border-collapse text-sm">
              <thead><tr className="text-left text-xs font-semibold uppercase tracking-wide text-ink-2">
                {["ID", t("as_student"), t("as_email"), t("status"), t("as_school"), t("as_plan"), t("as_joined"), t("as_last"), ""].map((h, i) => <th key={i} className="border-b border-line px-3 py-3">{h}</th>)}</tr></thead>
              <tbody>{rows.map((x) => (
                <tr key={x.id} className={cn("border-b border-line last:border-0", sel === x.id && "bg-mint/50")}>
                  <td className="whitespace-nowrap px-3 py-3 font-mono text-xs text-ink-2">{x.id}</td>
                  <td className="px-3 py-3 font-semibold">{x.name}{x.added && <Badge variant="outline" className="ml-2">{t("as_new")}</Badge>}</td>
                  <td className="px-3 py-3 text-ink-2">{email(x)}</td>
                  <td className="px-3 py-3"><StatusBadge x={x} /></td>
                  <td className="px-3 py-3">{x.school}</td>
                  <td className="px-3 py-3"><Badge variant={PL_V[x.plan]}>{x.plan[0].toUpperCase() + x.plan.slice(1)}</Badge></td>
                  <td className="px-3 py-3 whitespace-nowrap">{date(x.joined)}</td>
                  <td className="px-3 py-3 whitespace-nowrap text-ink-2">{ago(x.last)}</td>
                  <td className="px-3 py-3"><RowMenu x={x} /></td>
                </tr>))}</tbody>
            </table>
          </div>
          <ul className="grid gap-3 lg:hidden">{rows.map((x) => (
            <li key={x.id} className="grid gap-2 rounded-xl border border-line p-3.5 text-sm">
              <div className="flex items-center justify-between gap-2"><b className="min-w-0 truncate">{x.name}</b><StatusBadge x={x} /></div>
              <span className="text-ink-2">{x.id} · {email(x)}</span>
              <span className="text-ink-2">{x.school} · <Badge variant={PL_V[x.plan]}>{x.plan}</Badge> · {t("as_joined")} {date(x.joined)}</span>
              <RowMenu x={x} />
            </li>))}</ul>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="text-ink-2">{t("as_showing", { a: pg * PER + 1, b: pg * PER + rows.length, n: list.length })}</span>
            <div className="flex items-center gap-1.5">
              <Button size="icon-sm" variant="outline" disabled={pg === 0} onClick={() => setPage(pg - 1)} aria-label={t("as_prev")}><ChevronLeft /></Button>
              <span className="px-2 font-semibold">{t("as_page", { a: pg + 1, b: pages })}</span>
              <Button size="icon-sm" variant="outline" disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)} aria-label={t("as_next")}><ChevronRight /></Button>
            </div>
          </div>
        </> : <p className="py-10 text-center text-ink-2">{t("as_none")}</p>}
      </CardContent></Card>

      <Dialog open={!!cur} onOpenChange={(o) => !o && setSel(null)}>
        <SheetContent className="left-auto right-0 w-[400px] overflow-y-auto data-[state=open]:slide-in-from-right" aria-describedby={undefined}>
          {cur && <>
            <div className="flex items-center justify-between border-b border-line px-5 py-4"><DialogTitle className="text-lg font-extrabold">{t("as_details")}</DialogTitle>
              <Button size="icon-sm" variant="ghost" onClick={() => setSel(null)} aria-label={t("close")}><X /></Button></div>
            <div className="grid gap-4 p-5">
              <div className="grid place-items-center gap-1.5 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-green font-display text-2xl font-extrabold text-white">{cur.name[0]}</span>
                <b className="text-lg">{cur.name}</b><span className="text-sm text-ink-2">{email(cur)}</span><StatusBadge x={cur} />
              </div>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                {[["ID", cur.id], [t("as_school"), cur.school], [t("as_plan"), cur.plan], [t("as_joined"), date(cur.joined)], [t("as_last"), ago(cur.last)], [t("as_lang"), cur.lang.toUpperCase()],
                  [t("as_mocks"), String(cur.mocks)], [t("as_answered"), String(cur.answered)]].map(([k, v]) => <Fragment key={k}><dt className="text-ink-2">{k}</dt><dd className="font-semibold">{v}</dd></Fragment>)}
              </dl>
              {cur.note && <div className="rounded-xl border border-line bg-canvas p-3 text-sm"><b>{t("as_last_reason")}</b><p className="mt-1 text-ink-2">{cur.note}</p></div>}
              {!pii && <p className="rounded-xl bg-warn-bg p-3 text-xs text-warn-ink">{t("as_no_pii")}</p>}
              <div className="grid gap-2">
                {can("students.edit") && (cur.status === "suspended"
                  ? <Button variant="outline" onClick={() => { setAct({ s: cur, to: "active" }); setRErr(false); }}><RotateCcw />{t("as_reactivate")}</Button>
                  : <Button variant="outline" className="border-err/40 text-err hover:bg-err-bg hover:text-err" onClick={() => { setAct({ s: cur, to: "suspended" }); setRErr(false); }}><Ban />{t("as_suspend")}</Button>)}
                <Button variant="outline" disabled title={t("as_msg_off")}><MailX />{t("as_message")}</Button>
                <small className="text-center text-xs text-ink-2">{t("as_msg_off")}</small>
              </div>
            </div>
          </>}
        </SheetContent>
      </Dialog>

      <Dialog open={!!act} onOpenChange={(o) => !o && setAct(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{act && t(act.to === "suspended" ? "as_suspend_t" : "as_reactivate_t", { s: act.s.name })}</DialogTitle><DialogDescription>{t("as_reason_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-1.5"><Label htmlFor="asr">{t("as_reason")}</Label>
            <Textarea id="asr" rows={3} value={reason} onChange={(e) => { setReason(e.target.value); setRErr(false); }} aria-invalid={rErr} aria-describedby="asr-e" />
            <small id="asr-e" className={cn("text-xs", rErr ? "text-err" : "text-ink-2")}>{rErr ? t("as_reason_err") : t("as_reason_h")}</small></div>
          <DialogFooter><Button variant="outline" onClick={() => setAct(null)}>{t("cancel")}</Button>
            <Button variant={act?.to === "suspended" ? "destructive" : "default"} onClick={doStatus}>{act && t(act.to === "suspended" ? "as_suspend" : "as_reactivate")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={add} onOpenChange={setAdd}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("as_add")}</DialogTitle><DialogDescription>{t("as_add_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-3">
            <div className="grid gap-1.5"><Label htmlFor="asn">{t("as_name")}</Label><Input id="asn" value={nf.name} onChange={(e) => setNf({ ...nf, name: e.target.value })} aria-invalid={nErr.name} />{nErr.name && <small className="text-xs text-err">{t("as_name_err")}</small>}</div>
            <div className="grid gap-1.5"><Label htmlFor="ase">{t("as_email")}</Label><Input id="ase" type="email" value={nf.email} onChange={(e) => setNf({ ...nf, email: e.target.value })} aria-invalid={nErr.email} />{nErr.email && <small className="text-xs text-err">{t("as_email_err")}</small>}</div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="grid gap-1.5"><Label htmlFor="ass">{t("as_school")}</Label><Select value={nf.school} onValueChange={(v) => setNf({ ...nf, school: v })}><SelectTrigger id="ass"><SelectValue /></SelectTrigger><SelectContent>{SCHOOLS.map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}</SelectContent></Select></div>
              <div className="grid gap-1.5"><Label htmlFor="asp">{t("as_plan")}</Label><Select value={nf.plan} onValueChange={(v) => setNf({ ...nf, plan: v as Plan })}><SelectTrigger id="asp"><SelectValue /></SelectTrigger><SelectContent>{["free", "plus", "pro"].map((x) => <SelectItem key={x} value={x}>{x[0].toUpperCase() + x.slice(1)}</SelectItem>)}</SelectContent></Select></div>
            </div>
            <p className="rounded-xl bg-warn-bg p-3 text-xs text-warn-ink">{t("as_invite_off")}</p>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setAdd(false)}>{t("cancel")}</Button><Button onClick={doAdd}>{t("as_add")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
