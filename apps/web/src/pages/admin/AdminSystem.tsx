/* W-A23 System & maintenance: service health, uptime, incidents, backups and maintenance windows.
   Health checks are real but read-only and run from this browser: the web app, browser storage and Desmos.
   Services that need a server (API, database, auth, email, payments, AI) are shown as not connected.
   Maintenance windows show a banner to students; restore is a separate guarded workflow and is not available without a database. */
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Activity, AlertTriangle, Bot, CalendarClock, CheckCircle2, Cloud, CreditCard, Database, HardDrive, KeyRound, Lock, Mail, Plus, RefreshCw, RotateCcw, Server, Trash2, Wrench, XCircle } from "lucide-react";
import {
  addIncident, CHECKABLE, cancelWindow, incidents, mWindows, recordRun, resetPlatform, scheduleWindow, SERVICES, setIncident, sysRuns, uptime, windowErr,
  type CheckRun, type Incident, type Sev, type Svc, type SvcState,
} from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { kv } from "@/lib/store";
import { loadDesmos } from "@/lib/desmos";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { EmptyState, Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const ICON: Record<Svc, ReactNode> = { web: <Cloud />, api: <Server />, db: <Database />, auth: <KeyRound />, storage: <HardDrive />, email: <Mail />, payments: <CreditCard />, desmos: <Activity />, ai: <Bot /> };
const STV: Record<SvcState, "default" | "warn" | "err" | "muted"> = { online: "default", degraded: "warn", down: "err", none: "muted" };
const SEVS: Sev[] = ["low", "medium", "high", "critical"];
const SEVV: Record<Sev, "default" | "warn" | "err" | "purple"> = { low: "default", medium: "warn", high: "err", critical: "err" };
const toLocal = (at: number) => { const d = new Date(at); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };

async function runChecks(): Promise<CheckRun> {
  const res: CheckRun["res"] = {};
  const time = async (f: () => Promise<unknown>) => { const t0 = performance.now(); await f(); return Math.round(performance.now() - t0); };
  try { const ms = await time(async () => { const r = await fetch(location.href.split("#")[0].split("?")[0] + "?hc=" + Date.now(), { cache: "no-store" }); if (!r.ok) throw new Error(); }); res.web = { st: ms > 1500 ? "degraded" : "online", ms }; }
  catch { res.web = { st: "down" }; }
  try { const ms = await time(async () => { kv.set("hc", Date.now()); if (!kv.get("hc", 0)) throw new Error(); kv.del("hc"); }); res.storage = { st: "online", ms }; }
  catch { res.storage = { st: "down" }; }
  try { const ms = await time(() => Promise.race([loadDesmos(), new Promise((_, rej) => setTimeout(rej, 8000))])); res.desmos = { st: ms > 3000 ? "degraded" : "online", ms }; }
  catch { res.desmos = { st: "down" }; }
  return { at: Date.now(), res };
}

export default function AdminSystem() {
  const { t, date } = useT();
  useTitle(t("sys_t"));
  const { E, can, role } = useAdmin();
  const superA = role === "super", inc = can("settings.edit") || can("support.reply");
  const [busy, setBusy] = useState(false), [usage, setUsage] = useState<number | null>(null);
  const [iOpen, setIOpen] = useState(false), [ni, setNi] = useState<{ svc: Svc; sev: Sev; title: string; desc: string }>({ svc: "web", sev: "low", title: "", desc: "" }), [iErr, setIErr] = useState("");
  const [mOpen, setMOpen] = useState(false), [from, setFrom] = useState(""), [to, setTo] = useState(""), [msg, setMsg] = useState(""), [typed, setTyped] = useState(""), [mErr, setMErr] = useState("");
  const [cw, setCw] = useState<string | null>(null), [why, setWhy] = useState("");
  const [rOpen, setROpen] = useState(false), [rTyped, setRTyped] = useState(""), [rWhy, setRWhy] = useState("");
  const runs = sysRuns(E), latest = runs[0];
  const incs = incidents(E), wins = mWindows(E).filter((w) => w.status === "scheduled" && w.to > Date.now());
  const when = (at: number) => date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const state = (s: Svc): SvcState => (CHECKABLE.includes(s) ? latest?.res[s]?.st || "none" : "none");
  const checked = CHECKABLE.map(state), bad = checked.filter((x) => x === "down").length, slow = checked.filter((x) => x === "degraded").length;
  const overall = !latest ? "unknown" : bad ? "down" : slow ? "degraded" : "ok";
  const openInc = incs.filter((i) => i.status !== "resolved").length;
  const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
  const heap = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize;

  const check = async (quiet = false) => { setBusy(true); const r = await runChecks(); recordRun(E, r); setBusy(false); if (!quiet) toast.success(t("sys_checked")); };
  useEffect(() => {
    void check(true);
    navigator.storage?.estimate?.().then((e) => setUsage(e.usage ?? null)).catch(() => undefined);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const report = () => {
    if (ni.title.trim().length < 5 || ni.desc.trim().length < 10) { setIErr("sys_inc_err"); return; }
    const x = addIncident(E, { ...ni, title: ni.title.trim(), desc: ni.desc.trim(), by: role }); setIOpen(false); setNi({ svc: "web", sev: "low", title: "", desc: "" }); toast.success(t("sys_inc_added", { id: x.id }));
  };
  const schedule = () => {
    const a = new Date(from).getTime(), b = new Date(to).getTime(), e = windowErr(a, b, msg, E);
    if (e) { setMErr(e); return; }
    if (typed !== "MAINTENANCE") { setMErr("mw_e_type"); return; }
    const w = scheduleWindow(E, a, b, msg, role); setMOpen(false); toast.success(t("mw_done", { id: w.id }));
  };
  const openSchedule = () => { const a = Date.now() + 2 * 86400e3; const d = new Date(a); d.setHours(2, 0, 0, 0); setFrom(toLocal(d.getTime())); setTo(toLocal(d.getTime() + 2 * 3600e3)); setMsg(""); setTyped(""); setMErr(""); setMOpen(true); };

  return (
    <Guard perm="system.view">
      <AdminHead title={t("sys_t")} sub={t("sys_s")} crumb={t("adn_system")}>
        <Button variant="outline" onClick={() => check()} disabled={busy}><RefreshCw className={cn(busy && "animate-spin")} />{t("sys_run")}</Button>
      </AdminHead>
      <Note>{t("sys_note")}</Note>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-live="polite">
          {SERVICES.map((s) => { const st = state(s), up = uptime(E, s); return (
            <Card key={s} className="min-w-0"><CardContent className="grid gap-1 p-3">
              <span className={cn("flex items-center gap-2 font-semibold [&_svg]:size-5", st === "none" ? "text-ink-2" : st === "online" ? "text-green-ink" : st === "degraded" ? "text-gold" : "text-err")}>{ICON[s]}<span className="truncate text-sm text-ink">{t("sys_svc_" + s)}</span></span>
              <Badge variant={STV[st]} className="w-fit">{t("sys_st_" + st)}</Badge>
              <small className="text-xs text-ink-2">{st === "none" ? t("sys_no_server") : latest?.res[s]?.ms != null ? t("sys_ms", { ms: latest.res[s]!.ms! }) + (up != null ? " · " + up + "%" : "") : "—"}</small>
            </CardContent></Card>); })}
        </div>
        <Card className="min-w-0"><CardContent className="grid gap-2 p-5"><b>{t("sys_overall")}</b>
          <span className={cn("flex items-center gap-2 text-xl font-extrabold", overall === "ok" ? "text-green-ink" : overall === "unknown" ? "text-ink-2" : overall === "degraded" ? "text-gold" : "text-err")}>
            {overall === "ok" ? <CheckCircle2 /> : overall === "unknown" ? <Activity /> : overall === "degraded" ? <AlertTriangle /> : <XCircle />}{t("sys_ov_" + overall)}</span>
          <small className="text-ink-2">{t("sys_ov_d", { n: CHECKABLE.length, m: SERVICES.length - CHECKABLE.length })}</small>
          <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-y-1 text-sm"><dt className="text-ink-2">{t("sys_uptime30")}</dt><dd className="font-bold">{uptime(E, "web") ?? "—"}{uptime(E, "web") != null && "%"}</dd>
            <dt className="text-ink-2">{t("sys_open_inc")}</dt><dd className="font-bold">{openInc}</dd><dt className="text-ink-2">{t("sys_last_check")}</dt><dd>{latest ? when(latest.at) : "—"}</dd></dl>
        </CardContent></Card>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card className="min-w-0"><CardContent className="grid gap-3 p-5"><b>{t("sys_metrics")}</b>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[
            ["sys_m_load", nav ? Math.round(nav.duration) + " ms" : "—"], ["sys_m_latency", latest?.res.web?.ms != null ? latest.res.web.ms + " ms" : "—"],
            ["sys_m_storage", usage != null ? (usage / 1024 / 1024).toFixed(1) + " MB" : "—"], ["sys_m_heap", heap ? Math.round(heap / 1024 / 1024) + " MB" : "—"],
          ].map(([k, v]) => <div key={k} className="rounded-xl border border-line p-3"><dt className="text-xs text-ink-2">{t(k)}</dt><dd className="text-lg font-bold">{v}</dd></div>)}</dl>
          <small className="text-xs text-ink-2">{t("sys_metrics_d")}</small></CardContent></Card>
        <Card className="min-w-0"><CardContent className="grid gap-3 p-5"><div className="flex items-center justify-between gap-2"><b>{t("sys_history")}</b><small className="text-ink-2">{t("sys_runs", { n: runs.length })}</small></div>
          {runs.length ? <div className="flex h-14 items-end gap-[3px]" role="img" aria-label={t("sys_history_aria", { n: runs.length, up: uptime(E, "web") ?? 0 })}>
            {runs.slice(0, 40).reverse().map((r, i) => { const st = CHECKABLE.map((s) => r.res[s]?.st); const c = st.includes("down") ? "bg-err" : st.includes("degraded") ? "bg-gold" : "bg-green";
              return <span key={i} className={cn("w-full max-w-[12px] flex-1 rounded-sm", c)} style={{ height: "100%" }} title={when(r.at)} />; })}</div> : <p className="text-sm text-ink-2">{t("sys_no_runs")}</p>}
          <small className="text-xs text-ink-2">{t("sys_history_d")}</small></CardContent></Card>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="min-w-0"><CardContent className="grid gap-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2"><b>{t("sys_incidents")}</b>{inc && <Button variant="outline" size="sm" onClick={() => { setIErr(""); setIOpen(true); }}><Plus />{t("sys_report")}</Button>}</div>
          {incs.length ? <ul className="grid gap-2">{incs.slice(0, 8).map((i: Incident) => (
            <li key={i.id} className="grid gap-1 rounded-xl border border-line p-3 text-sm">
              <div className="flex flex-wrap items-center gap-2"><b className="font-mono text-xs">{i.id}</b><Badge variant={SEVV[i.sev]}>{t("sys_sev_" + i.sev)}</Badge><span className="text-ink-2">{t("sys_svc_" + i.svc)}</span>
                <Badge variant={i.status === "resolved" ? "default" : i.status === "monitoring" ? "purple" : "warn"} className="ml-auto">{t("sys_is_" + i.status)}</Badge></div>
              <b>{i.title}</b><p className="text-ink-2">{i.desc}</p><small className="text-xs text-ink-2">{when(i.at)}{i.resolved && " → " + when(i.resolved)}</small>
              {inc && i.status !== "resolved" && <div className="flex gap-2">{i.status === "open" && <Button size="sm" variant="outline" onClick={() => setIncident(E, i.id, "monitoring")}>{t("sys_monitor")}</Button>}
                <Button size="sm" variant="outline" onClick={() => { setIncident(E, i.id, "resolved"); toast.success(t("sys_resolved", { id: i.id })); }}>{t("sys_resolve")}</Button></div>}
            </li>))}</ul> : <EmptyState icon={<CheckCircle2 />} title={t("sys_no_inc")} desc={t("sys_no_inc_d")} />}
        </CardContent></Card>

        <div className="grid min-w-0 content-start gap-4">
          <Card><CardContent className="grid gap-2 p-5 text-sm"><b className="flex items-center gap-2"><Database className="size-4" />{t("sys_backup")}</b>
            <p className="text-ink-2">{t("sys_backup_none")}</p>
            <Button variant="outline" size="sm" disabled title={t("sys_restore_off")}><RotateCcw />{t("sys_restore")}</Button>
            <small className="text-xs text-ink-2">{t("sys_restore_d")}</small></CardContent></Card>
          <Card><CardContent className="grid gap-2 p-5 text-sm"><b className="flex items-center gap-2"><Wrench className="size-4" />{t("sys_maint")}</b>
            {wins.length ? <ul className="grid gap-1.5">{wins.map((w) => (
              <li key={w.id} className="rounded-lg border border-line p-2.5"><div className="flex items-center justify-between gap-2"><b className="font-mono text-xs">{w.id}</b>
                {superA && <Button variant="ghost" size="sm" onClick={() => { setWhy(""); setCw(w.id); }}>{t("cancel")}</Button>}</div>
                <span className="flex items-center gap-1.5"><CalendarClock className="size-4 text-ink-2" />{when(w.from)} – {when(w.to)}</span><small className="block text-ink-2">{w.msg}</small></li>))}</ul>
              : <p className="text-ink-2">{t("sys_no_maint")}</p>}
            {superA ? <Button variant="outline" size="sm" onClick={openSchedule}><CalendarClock />{t("sys_schedule")}</Button> : <p className="flex items-center gap-1.5 text-xs text-ink-2"><Lock className="size-3.5" />{t("sys_super_only")}</p>}
          </CardContent></Card>
        </div>
      </div>

      <Card className="border-err/30"><CardContent className="flex flex-wrap items-center justify-between gap-3 p-5 text-sm">
        <div><b className="text-err">{t("sys_reset")}</b><p className="text-ink-2">{t("sys_reset_d")}</p></div>
        {superA ? <Button variant="outline" className="border-err/40 text-err" onClick={() => { setRTyped(""); setRWhy(""); setROpen(true); }}><Trash2 />{t("sys_reset_btn")}</Button>
          : <Button variant="outline" disabled><Lock />{t("sys_reset_btn")}</Button>}
      </CardContent></Card>
      <p className="text-sm text-ink-2">{t("sys_audit_link")} <Link to="/admin/audit" className="font-semibold text-green-ink">{t("adn_audit")}</Link></p>

      <Dialog open={iOpen} onOpenChange={setIOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("sys_report")}</DialogTitle><DialogDescription>{t("sys_report_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid gap-1"><Label htmlFor="sys-svc">{t("sys_service")}</Label><Select value={ni.svc} onValueChange={(v) => setNi({ ...ni, svc: v as Svc })}><SelectTrigger id="sys-svc"><SelectValue /></SelectTrigger>
              <SelectContent>{SERVICES.map((s) => <SelectItem key={s} value={s}>{t("sys_svc_" + s)}</SelectItem>)}</SelectContent></Select></div>
            <div className="grid gap-1"><Label htmlFor="sys-sev">{t("sys_severity")}</Label><Select value={ni.sev} onValueChange={(v) => setNi({ ...ni, sev: v as Sev })}><SelectTrigger id="sys-sev"><SelectValue /></SelectTrigger>
              <SelectContent>{SEVS.map((s) => <SelectItem key={s} value={s}>{t("sys_sev_" + s)}</SelectItem>)}</SelectContent></Select></div>
          </div>
          <div className="grid gap-1"><Label htmlFor="sys-it">{t("sys_inc_title")}</Label><Input id="sys-it" value={ni.title} maxLength={100} onChange={(e) => setNi({ ...ni, title: e.target.value })} /></div>
          <div className="grid gap-1"><Label htmlFor="sys-id">{t("sys_inc_desc")}</Label><Textarea id="sys-id" rows={3} value={ni.desc} maxLength={600} onChange={(e) => setNi({ ...ni, desc: e.target.value })} /></div>
          {iErr && <p className="text-sm text-err" role="alert">{t(iErr)}</p>}
          <DialogFooter><Button variant="outline" onClick={() => setIOpen(false)}>{t("cancel")}</Button><Button onClick={report}>{t("sys_report")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={mOpen} onOpenChange={setMOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("sys_schedule")}</DialogTitle><DialogDescription>{t("mw_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid gap-1"><Label htmlFor="mw-from">{t("mw_from")}</Label><Input id="mw-from" type="datetime-local" value={from} onChange={(e) => { setFrom(e.target.value); setMErr(""); }} /></div>
            <div className="grid gap-1"><Label htmlFor="mw-to">{t("mw_to")}</Label><Input id="mw-to" type="datetime-local" value={to} onChange={(e) => { setTo(e.target.value); setMErr(""); }} /></div>
          </div>
          <div className="grid gap-1"><Label htmlFor="mw-msg">{t("mw_msg")}</Label><Textarea id="mw-msg" rows={2} value={msg} maxLength={200} onChange={(e) => { setMsg(e.target.value); setMErr(""); }} placeholder={t("mw_msg_ph")} /></div>
          <div className="grid gap-1"><Label htmlFor="mw-type">{t("mw_type")}</Label><Input id="mw-type" value={typed} onChange={(e) => { setTyped(e.target.value); setMErr(""); }} autoComplete="off" className="font-mono" /></div>
          {mErr && <p className="text-sm text-err" role="alert">{t(mErr, { h: 8 })}</p>}
          <DialogFooter><Button variant="outline" onClick={() => setMOpen(false)}>{t("cancel")}</Button><Button onClick={schedule}>{t("sys_schedule")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={cw != null} onOpenChange={(o) => !o && setCw(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("mw_cancel_t", { id: cw ?? "" })}</DialogTitle><DialogDescription>{t("mw_cancel_d")}</DialogDescription></DialogHeader>
          <div className="grid gap-1"><Label htmlFor="mw-why">{t("ac_reason")}</Label><Textarea id="mw-why" rows={2} value={why} onChange={(e) => setWhy(e.target.value)} /></div>
          <DialogFooter><Button variant="outline" onClick={() => setCw(null)}>{t("close")}</Button>
            <Button disabled={why.trim().length < 10} onClick={() => { if (cw) { cancelWindow(E, cw, why.trim()); toast.success(t("mw_canceled", { id: cw })); setCw(null); } }}>{t("mw_cancel_ok")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={rOpen} onOpenChange={setROpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("sys_reset")}</DialogTitle><DialogDescription>{t("sys_reset_confirm")}</DialogDescription></DialogHeader>
          <div className="grid gap-1"><Label htmlFor="rs-why">{t("ac_reason")}</Label><Textarea id="rs-why" rows={2} value={rWhy} onChange={(e) => setRWhy(e.target.value)} /></div>
          <div className="grid gap-1"><Label htmlFor="rs-type">{t("sys_reset_type")}</Label><Input id="rs-type" value={rTyped} onChange={(e) => setRTyped(e.target.value)} autoComplete="off" className="font-mono" /></div>
          <DialogFooter><Button variant="outline" onClick={() => setROpen(false)}>{t("cancel")}</Button>
            <Button className="bg-err hover:bg-err/90" disabled={rTyped !== "RESET" || rWhy.trim().length < 10} onClick={() => { resetPlatform(E, rWhy.trim(), (k) => kv.del(k)); setROpen(false); toast.success(t("sys_reset_done")); }}><Trash2 />{t("sys_reset_btn")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
