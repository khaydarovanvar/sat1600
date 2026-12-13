/* W-A16 Audit logs: an append-only record of admin and security actions.
   Real entries come from this browser's admin actions; a short labelled sample history sits underneath.
   Secrets are never stored and emails are masked when entries are written. Export needs its own permission. */
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Copy, Download, FileClock, Info, Lock, Search, ShieldAlert, X } from "lucide-react";
import { actorName, audit, auditCat, auditLog, traceId, type AuditCat, type AuditEntry, type AuditOutcome } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { csv, download, Pager } from "@/components/admin";
import { EmptyState, Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const PER = 12;
const CATS: AuditCat[] = ["users", "content", "exams", "billing", "support", "security", "reports"];
const OUT: AuditOutcome[] = ["success", "denied", "failed"];
const OV: Record<AuditOutcome, "default" | "warn" | "err"> = { success: "default", denied: "warn", failed: "err" };

export default function AdminAudit() {
  const { t, date } = useT();
  useTitle(t("au_t"));
  const { E, can } = useAdmin();
  const [sp, setSp] = useSearchParams();
  const cat = sp.get("cat") || "all", out = sp.get("out") || "all", src = sp.get("src") || "all", days = sp.get("days") || "30";
  const [q, setQ] = useState(""), [page, setPage] = useState(0), [selId, setSel] = useState<string | null>(null);
  const setP = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v === "all" || (k === "days" && v === "30")) n.delete(k); else n.set(k, v); setSp(n, { replace: true }); setPage(0); };
  const all = auditLog(E);
  const from = days === "all" ? 0 : Date.now() - +days * 864e5;
  const actor = (a: AuditEntry) => (a.sample ? actorName(a) : t("au_you"));
  const act = (a: AuditEntry) => t("adm_act_" + a.action);
  const s = q.trim().toLowerCase();
  const list = all.filter((a) => a.at >= from && (cat === "all" || auditCat(a.action) === cat) && (out === "all" || (a.outcome || "success") === out)
    && (src === "all" || (src === "sample" ? a.sample : !a.sample))
    && (!s || [a.id, a.target, actor(a), act(a), a.reason || ""].some((x) => x.toLowerCase().includes(s))));
  const pg = Math.min(page, Math.max(0, Math.ceil(list.length / PER) - 1)), shown = list.slice(pg * PER, pg * PER + PER);
  const sel = all.find((a) => a.id === selId) || null;
  const when = (at: number) => date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const exp = () => {
    const rows = [["event_id", "time_utc", "actor", "role", "action", "target", "category", "outcome", "reason", "sample"], ...list.map((a) => [a.id, new Date(a.at).toISOString(), a.sample ? actorName(a) : "this browser", a.role, a.action, a.target, auditCat(a.action), a.outcome || "success", a.reason || "", a.sample ? "yes" : "no"])];
    download(`sat1600-audit-${new Date().toISOString().slice(0, 10)}.csv`, csv(rows));
    audit(E, { action: "au_export", target: t("as_n_rows", { n: list.length }) }); toast.success(t("au_exported", { n: list.length }));
  };
  const copy = (v: string) => { navigator.clipboard?.writeText(v).then(() => toast.success(t("au_copied")), () => {}); };
  const diff = sel && (sel.before || sel.after) ? [...new Set([...Object.keys(sel.before || {}), ...Object.keys(sel.after || {})])] : [];

  const details = sel && (
    <Card className="min-w-0 self-start lg:sticky lg:top-[84px]"><CardContent className="grid gap-4 p-5">
      <div className="flex items-center justify-between gap-2"><b className="text-lg">{t("au_details")}</b><Button variant="ghost" size="icon-sm" aria-label={t("close")} onClick={() => setSel(null)}><X /></Button></div>
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
        <dt className="text-ink-2">{t("au_event")}</dt><dd className="flex items-center gap-1 font-mono text-xs">{sel.id}<Button variant="ghost" size="icon-sm" aria-label={t("au_copy")} onClick={() => copy(sel.id)}><Copy /></Button></dd>
        <dt className="text-ink-2">{t("au_trace")}</dt><dd className="font-mono text-xs">{traceId(sel)}</dd>
        <dt className="text-ink-2">{t("au_actor")}</dt><dd><b>{actor(sel)}</b><small className="block text-ink-2">{t("adm_r_" + sel.role)}</small></dd>
        <dt className="text-ink-2">{t("au_action")}</dt><dd className="font-semibold">{act(sel)}</dd>
        <dt className="text-ink-2">{t("au_target")}</dt><dd className="break-all">{sel.target}</dd>
        <dt className="text-ink-2">{t("au_cat")}</dt><dd>{t("au_c_" + auditCat(sel.action))}</dd>
        <dt className="text-ink-2">{t("au_outcome")}</dt><dd><Badge variant={OV[sel.outcome || "success"]}>{t("au_o_" + (sel.outcome || "success"))}</Badge></dd>
        <dt className="text-ink-2">{t("au_time")}</dt><dd>{date(sel.at, { dateStyle: "medium", timeStyle: "medium" })}</dd>
        {sel.reason && <><dt className="text-ink-2">{t("au_reason")}</dt><dd>{sel.reason.startsWith("no_") || /^(escalate|last_super|touch_super|super_locked|own_role|not_paid)/.test(sel.reason) ? t("au_why_" + sel.reason) : sel.reason}</dd></>}
      </dl>
      {diff.length > 0 && <div><b className="text-sm">{t("au_changes")}</b>
        <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg bg-err-bg/60 p-2.5"><b className="mb-1 block text-ink-2">{t("au_before")}</b>{diff.map((k) => <p key={k} className="break-words font-mono">{k}: {sel.before?.[k] ?? "—"}</p>)}</div>
          <div className="rounded-lg bg-mint p-2.5"><b className="mb-1 block text-ink-2">{t("au_after")}</b>{diff.map((k) => <p key={k} className="break-words font-mono">{k}: {sel.after?.[k] ?? "—"}</p>)}</div>
        </div></div>}
      {sel.sample && <Badge variant="warn" className="justify-self-start">{t("adm_sample")}</Badge>}
      <p className="flex items-start gap-2 text-xs text-ink-2"><Lock className="mt-0.5 size-3.5 shrink-0" />{t("au_redacted")}</p>
    </CardContent></Card>
  );

  return (
    <Guard perm="audit.view">
      <AdminHead title={t("au_t")} sub={t("au_s")} crumb={t("adn_audit")}>
        {can("audit.export") ? <Button variant="outline" onClick={exp} disabled={!list.length}><Download />{t("au_export")}</Button>
          : <Button variant="outline" disabled title={t("au_export_off")}><Lock />{t("au_export")}</Button>}
      </AdminHead>
      <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_170px_150px_150px_150px]">
        <div className="relative sm:col-span-2 lg:col-span-1"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder={t("au_search")} aria-label={t("au_search")} className="pl-9" /></div>
        <Select value={cat} onValueChange={(v) => setP("cat", v)}><SelectTrigger aria-label={t("au_cat")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("au_all_cats")}</SelectItem>{CATS.map((c) => <SelectItem key={c} value={c}>{t("au_c_" + c)}</SelectItem>)}</SelectContent></Select>
        <Select value={out} onValueChange={(v) => setP("out", v)}><SelectTrigger aria-label={t("au_outcome")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("au_all_out")}</SelectItem>{OUT.map((c) => <SelectItem key={c} value={c}>{t("au_o_" + c)}</SelectItem>)}</SelectContent></Select>
        <Select value={days} onValueChange={(v) => setP("days", v)}><SelectTrigger aria-label={t("au_range")}><SelectValue /></SelectTrigger>
          <SelectContent>{["7", "30", "90", "all"].map((d) => <SelectItem key={d} value={d}>{d === "all" ? t("au_all_time") : t("au_last_n", { n: d })}</SelectItem>)}</SelectContent></Select>
        <Select value={src} onValueChange={(v) => setP("src", v)}><SelectTrigger aria-label={t("au_source")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("au_all_src")}</SelectItem><SelectItem value="local">{t("au_src_local")}</SelectItem><SelectItem value="sample">{t("adm_sample")}</SelectItem></SelectContent></Select>
      </div>
      <div className={cn("grid min-w-0 gap-4", sel && "lg:grid-cols-[minmax(0,1fr)_360px]")}>
        <Card className="min-w-0 overflow-hidden">
          {shown.length ? <>
            <table className="w-full text-sm max-lg:hidden">
              <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-2"><th className="px-4 py-3">{t("au_event")}</th><th className="px-3 py-3">{t("au_actor")}</th><th className="px-3 py-3">{t("au_action")}</th><th className="px-3 py-3">{t("au_outcome")}</th><th className="px-3 py-3">{t("au_time")}</th></tr></thead>
              <tbody>{shown.map((a) => (
                <tr key={a.id} onClick={() => setSel(a.id)} className={cn("cursor-pointer border-b border-line last:border-0 hover:bg-mint/40", sel?.id === a.id && "bg-mint")}>
                  <td className="px-4 py-2.5"><button type="button" className="font-mono text-xs font-semibold text-green-ink hover:underline" onClick={(e) => { e.stopPropagation(); setSel(a.id); }} aria-label={t("au_open", { id: a.id })}>{a.id}</button>{a.sample && <Badge variant="warn" className="ml-1.5 text-[10px]">{t("adm_sample")}</Badge>}</td>
                  <td className="px-3 py-2.5">{actor(a)}<small className="block text-ink-2">{t("adm_r_" + a.role)}</small></td>
                  <td className="px-3 py-2.5"><b className="block">{act(a)}</b><small className="block max-w-[260px] truncate text-ink-2">{a.target}</small></td>
                  <td className="px-3 py-2.5"><Badge variant={OV[a.outcome || "success"]}>{t("au_o_" + (a.outcome || "success"))}</Badge></td>
                  <td className="whitespace-nowrap px-3 py-2.5">{when(a.at)}</td>
                </tr>))}</tbody>
            </table>
            <ul className="lg:hidden">{shown.map((a) => (
              <li key={a.id} className="border-b border-line last:border-0"><button type="button" onClick={() => setSel(a.id)} className={cn("flex w-full items-center gap-3 px-4 py-3 text-left", sel?.id === a.id && "bg-mint")}>
                <span className="min-w-0 flex-1"><b className="block truncate">{act(a)}</b><small className="block truncate text-ink-2">{actor(a)} · {when(a.at)}</small></span><Badge variant={OV[a.outcome || "success"]}>{t("au_o_" + (a.outcome || "success"))}</Badge></button></li>))}</ul>
            <Pager n={list.length} pg={pg} per={PER} setPage={setPage} />
          </> : <EmptyState icon={<FileClock />} title={t("au_empty")} desc={t("au_empty_d")} />}
        </Card>
        {details}
      </div>
      <Note><Info className="mr-1 inline size-4" />{t("au_append")} <ShieldAlert className="mx-1 inline size-4" />{t("au_redacted")}</Note>
    </Guard>
  );
}
