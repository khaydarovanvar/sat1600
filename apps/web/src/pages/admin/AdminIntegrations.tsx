/* W-A24 Integrations: directory of external services with status, environment, last verified time, webhook health,
   configure/test controls and recent events. Desmos is the only service the browser can actually check; every other
   service needs a server, so it shows Not connected. Secrets are never entered, stored or shown here: only their names. */
import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Activity, BarChart3, Bot, CheckCircle2, CreditCard, Database, KeyRound, Lock, Mail, PlayCircle, Search, Settings2, ShieldCheck, Video, Webhook } from "lucide-react";
import { audit, INTEGRATIONS, intCfg, intEvents, intState, lastVerified, logDesmos, logInt, saveInt, webhookErr, type IntEnv, type IntId, type IntState } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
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
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const ICON: Record<IntId, ReactNode> = { desmos: <Activity />, payments: <CreditCard />, email: <Mail />, sso: <KeyRound />, video: <Video />, analytics: <BarChart3 />, ai: <Bot />, db: <Database /> };
const SV: Record<IntState, "default" | "warn" | "muted" | "outline"> = { connected: "default", attention: "warn", off: "outline", none: "muted" };
const ENVS: IntEnv[] = ["dev", "staging", "prod"];

export default function AdminIntegrations() {
  const { t, date } = useT();
  useTitle(t("int_t"));
  const { E, can } = useAdmin();
  const edit = can("settings.edit");
  const [f, setF] = useState<"all" | "connected" | "attention" | "none">("all"), [q, setQ] = useState("");
  const [cfgId, setCfgId] = useState<IntId | null>(null), [env, setEnv] = useState<IntEnv>("prod"), [on, setOn] = useState(true), [hook, setHook] = useState(""), [err, setErr] = useState("");
  const [busy, setBusy] = useState<IntId | null>(null);
  const ev = intEvents(E);
  const when = (at: number | null) => (at ? date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "—");
  const rows = INTEGRATIONS.map((x) => ({ ...x, st: intState(E, x.id), cfg: intCfg(E, x.id), last: lastVerified(E, x.id) }));
  const count = (k: typeof f) => rows.filter((r) => k === "all" || r.st === k).length;
  const s = q.trim().toLowerCase();
  const list = rows.filter((r) => (f === "all" || r.st === f) && (!s || (t("int_n_" + r.id) + " " + t("int_d_" + r.id)).toLowerCase().includes(s)));

  const test = async (id: IntId) => {
    setBusy(id);
    if (id === "desmos") {
      const t0 = performance.now();
      try {
        await loadDesmos(); const ms = Math.round(performance.now() - t0);
        logDesmos(E, { lv: "info", k: "dss_log_ok", p: { ms } }); logInt(E, { id, lv: "info", k: "int_ev_ok", p: { ms } }); toast.success(t("int_test_ok", { ms }));
      } catch { logDesmos(E, { lv: "err", k: "dss_log_fail" }); logInt(E, { id, lv: "err", k: "int_ev_fail" }); toast.error(t("int_test_fail")); }
    } else { logInt(E, { id, lv: "warn", k: "int_ev_none" }); toast.error(t("int_test_none")); }
    audit(E, { action: "int_test", target: id });
    setBusy(null);
  };
  const open = (id: IntId) => { const c = intCfg(E, id); setEnv(c.env); setOn(c.enabled); setHook(c.webhook); setErr(""); setCfgId(id); };
  const save = () => {
    if (!cfgId) return;
    const e = webhookErr(hook); if (e) { setErr(e); return; }
    saveInt(E, cfgId, { env, enabled: on, webhook: hook }); setCfgId(null); toast.success(t("int_saved"));
  };
  const cur = cfgId ? INTEGRATIONS.find((x) => x.id === cfgId)! : null;
  const hooks = rows.filter((r) => r.webhook);

  return (
    <Guard perm="settings.view">
      <AdminHead title={t("int_t")} sub={t("int_s")} crumb={t("adn_integrations")} />
      <Note><Lock className="mr-1 inline size-4" />{t("int_note")}</Note>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("status")}>{(["all", "connected", "attention", "none"] as const).map((k) => (
          <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}
            className={cn("rounded-full border px-3 py-1 text-xs font-semibold", f === k ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2")}>{t("int_f_" + k)} ({count(k)})</button>))}</div>
        <div className="relative ml-auto w-full sm:w-64"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("int_search")} aria-label={t("int_search")} className="pl-9" /></div>
      </div>

      <Card className="min-w-0 overflow-hidden">
        {list.length ? <>
          <table className="w-full text-sm max-lg:hidden">
            <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-2">
              <th className="px-4 py-3">{t("int_service")}</th><th className="px-3 py-3">{t("status")}</th><th className="px-3 py-3">{t("int_env")}</th><th className="px-3 py-3">{t("int_verified")}</th><th className="px-3 py-3">{t("int_secrets")}</th><th className="px-3 py-3 text-right">{t("ac_actions")}</th></tr></thead>
            <tbody>{list.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-0">
                <td className="px-4 py-3"><span className="flex items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-mint text-green-ink [&_svg]:size-5">{ICON[r.id]}</span>
                  <span><b className="block">{t("int_n_" + r.id)}</b><small className="text-ink-2">{t("int_d_" + r.id)}</small></span></span></td>
                <td className="px-3 py-3"><Badge variant={SV[r.st]}>{t("int_st_" + r.st)}</Badge></td>
                <td className="px-3 py-3">{t("dss_env_" + r.cfg.env)}</td>
                <td className="whitespace-nowrap px-3 py-3">{when(r.last)}</td>
                <td className="px-3 py-3">{r.secrets.length ? <span className="flex items-center gap-1 text-xs text-ink-2"><KeyRound className="size-3.5" />{t("int_secret_n", { n: r.secrets.length })}</span> : <span className="text-xs text-ink-2">{t("int_secret_none")}</span>}</td>
                <td className="px-3 py-3 text-right"><span className="inline-flex gap-1.5">
                  <Button variant="outline" size="sm" onClick={() => open(r.id)} aria-label={t("int_configure_x", { x: t("int_n_" + r.id) })}><Settings2 />{t("int_configure")}</Button>
                  <Button variant="outline" size="sm" disabled={busy === r.id} onClick={() => test(r.id)} aria-label={t("int_test_x", { x: t("int_n_" + r.id) })}><PlayCircle />{t("int_test")}</Button></span></td>
              </tr>))}</tbody>
          </table>
          <ul className="lg:hidden">{list.map((r) => (
            <li key={r.id} className="grid gap-2 border-b border-line px-4 py-3 last:border-0">
              <div className="flex items-start gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-mint text-green-ink [&_svg]:size-5">{ICON[r.id]}</span>
                <div className="min-w-0 flex-1"><b className="block">{t("int_n_" + r.id)}</b><small className="text-ink-2">{t("int_d_" + r.id)}</small></div><Badge variant={SV[r.st]}>{t("int_st_" + r.st)}</Badge></div>
              <small className="text-ink-2">{t("dss_env_" + r.cfg.env)} · {t("int_verified")}: {when(r.last)}</small>
              <div className="flex gap-2"><Button variant="outline" size="sm" onClick={() => open(r.id)} aria-label={t("int_configure_x", { x: t("int_n_" + r.id) })}><Settings2 />{t("int_configure")}</Button>
                <Button variant="outline" size="sm" disabled={busy === r.id} onClick={() => test(r.id)} aria-label={t("int_test_x", { x: t("int_n_" + r.id) })}><PlayCircle />{t("int_test")}</Button></div>
            </li>))}</ul>
        </> : <EmptyState icon={<Search />} title={t("int_empty")} />}
      </Card>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Card className="min-w-0"><CardContent className="grid gap-3 p-5"><b className="flex items-center gap-2"><Webhook className="size-4" />{t("int_hooks")}</b>
          <ul className="grid gap-2 text-sm">{hooks.map((r) => (
            <li key={r.id} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2"><span className="min-w-0 flex-1"><b className="block">{t("int_n_" + r.id)}</b>
              <small className="block truncate font-mono text-xs text-ink-2">{r.cfg.webhook || t("int_hook_unset")}</small></span>{r.cfg.webhook && <Badge variant="muted" className="shrink-0">{t("int_hook_zero")}</Badge>}</li>))}</ul>
          <p className="flex items-start gap-2 text-xs text-ink-2"><ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-green-ink" />{t("int_hook_rule")}</p>
        </CardContent></Card>
        <Card className="min-w-0"><CardContent className="grid gap-3 p-5"><b>{t("int_events")}</b>
          {ev.length ? <ul className="grid gap-1.5 text-sm">{ev.slice(0, 8).map((e, i) => (
            <li key={i} className="flex items-start gap-2">{e.lv === "info" ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" /> : <Activity className={cn("mt-0.5 size-4 shrink-0", e.lv === "err" ? "text-err" : "text-gold")} />}
              <span className="min-w-0 flex-1"><b>{t("int_n_" + e.id)}:</b> {t(e.k, e.p)}</span><small className="whitespace-nowrap text-ink-2">{when(e.at)}</small></li>))}</ul>
            : <p className="text-sm text-ink-2">{t("int_no_events")}</p>}
          <small className="text-xs text-ink-2">{t("int_audit")} <Link to="/admin/audit" className="font-semibold text-green-ink">{t("adn_audit")}</Link></small>
        </CardContent></Card>
      </div>

      <Dialog open={!!cfgId} onOpenChange={(o) => !o && setCfgId(null)}>
        <DialogContent>
          {cur && <>
            <DialogHeader><DialogTitle>{t("int_cfg_t", { x: t("int_n_" + cur.id) })}</DialogTitle><DialogDescription>{t("int_d_" + cur.id)}</DialogDescription></DialogHeader>
            <fieldset disabled={!edit} className="grid gap-3">
              <div className="flex items-center justify-between gap-3"><Label htmlFor="int-on">{t("int_enabled")}</Label><Switch id="int-on" checked={on} onCheckedChange={setOn} /></div>
              <div className="grid gap-1"><Label htmlFor="int-env">{t("int_env")}</Label>
                <Select value={env} onValueChange={(v) => setEnv(v as IntEnv)} disabled={!edit}><SelectTrigger id="int-env"><SelectValue /></SelectTrigger>
                  <SelectContent>{ENVS.map((e) => <SelectItem key={e} value={e}>{t("dss_env_" + e)}</SelectItem>)}</SelectContent></Select></div>
              {cur.webhook && <div className="grid gap-1"><Label htmlFor="int-hook">{t("int_hook_url")}</Label>
                <Input id="int-hook" value={hook} onChange={(e) => { setHook(e.target.value); setErr(""); }} placeholder="https://api.example.com/webhooks/…" aria-invalid={!!err} aria-describedby="int-hook-h" className="font-mono text-sm" />
                <small id="int-hook-h" className={cn("text-xs", err ? "text-err" : "text-ink-2")}>{err ? t(err) : t("int_hook_hint")}</small></div>}
            </fieldset>
            <div className="grid gap-1.5 rounded-xl bg-canvas p-3 text-sm"><b className="flex items-center gap-1.5"><KeyRound className="size-4" />{t("int_secrets")}</b>
              {cur.secrets.length ? cur.secrets.map((x) => <span key={x} className="flex items-center justify-between gap-2"><code className="text-xs">{x}</code><Badge variant="muted">{t("int_secret_unset")}</Badge></span>) : <span className="text-ink-2">{t("int_secret_none_d")}</span>}
              <small className="text-xs text-ink-2">{t("int_secret_rule")}</small></div>
            {cur.to && <Link to={cur.to} className="text-sm font-semibold text-green-ink" onClick={() => setCfgId(null)}>{t("int_open_page")}</Link>}
            <DialogFooter><Button variant="outline" onClick={() => setCfgId(null)}>{t("cancel")}</Button>{edit ? <Button onClick={save}>{t("save")}</Button> : <Button disabled><Lock />{t("save")}</Button>}</DialogFooter>
          </>}
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
