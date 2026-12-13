/* W-A21 Desmos settings: the official Desmos integration, environments, allowed origins, practice and exam access,
   a test launch and a health log. Checks are real: they load the official Desmos script from this browser and time it.
   The practice and exam switches really control where students see Desmos. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { CheckCircle2, ExternalLink, Globe, Info, KeyRound, Lock, Plus, RefreshCw, Save, ShieldCheck, Trash2, X, XCircle } from "lucide-react";
import { bpActive, bpLatest, blueprints, desmosCfg, desmosLogs, logDesmos, normOrigin, originErr, saveDesmos, type DEnv, type DesmosCfg } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { DESMOS_KEY, loadDesmos } from "@/lib/desmos";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { DesmosCalc } from "@/components/Desmos";
import { Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const ENVS: DEnv[] = ["dev", "staging", "prod"];
const API_VERSION = "1.12";
const mask = (k: string) => k.slice(0, 4) + "••••••••••••" + k.slice(-4);

export default function AdminDesmos() {
  const { t, date } = useT();
  useTitle(t("dss_t"));
  const { E, can } = useAdmin();
  const edit = can("settings.edit");
  const saved = desmosCfg(E);
  const [cfg, setCfg] = useState<DesmosCfg>(saved), [env, setEnv] = useState<DEnv>(saved.env), [o, setO] = useState(""), [oErr, setOErr] = useState("");
  const [busy, setBusy] = useState(false), [test, setTest] = useState(false), [trial, setTrial] = useState<boolean | null>(null);
  const logs = desmosLogs(E);
  const dirty = JSON.stringify(cfg) !== JSON.stringify(saved);
  const here = typeof location !== "undefined" ? location.origin : "";
  const allowedHere = Object.values(cfg.origins).some((l) => l.includes(here));
  const last = logs.find((l) => l.k === "dss_log_ok");
  const bps = blueprints(E);
  const when = (at: number) => date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

  const addOrigin = () => {
    const e = originErr(o);
    if (e) { setOErr("dss_oe_" + e); return; }
    const v = normOrigin(o);
    if (cfg.origins[env].includes(v)) { setOErr("dss_oe_dup"); return; }
    if (cfg.origins[env].length >= 10) { setOErr("dss_oe_max"); return; }
    setCfg({ ...cfg, origins: { ...cfg.origins, [env]: [...cfg.origins[env], v] } }); setO(""); setOErr("");
  };
  const delOrigin = (v: string) => setCfg({ ...cfg, origins: { ...cfg.origins, [env]: cfg.origins[env].filter((x) => x !== v) } });
  const validate = async () => {
    setBusy(true);
    const t0 = performance.now();
    try {
      await loadDesmos();
      const ms = Math.round(performance.now() - t0);
      logDesmos(E, { lv: ms > 3000 ? "warn" : "info", k: ms > 3000 ? "dss_log_slow" : "dss_log_ok", p: { ms } });
      if (!allowedHere) logDesmos(E, { lv: "warn", k: "dss_log_origin", p: { o: here } });
      toast.success(t("dss_valid_ok", { ms }));
    } catch {
      logDesmos(E, { lv: "err", k: "dss_log_fail" }); toast.error(t("dss_valid_fail"));
    }
    setBusy(false);
  };
  const save = () => { const s = saveDesmos(E, cfg); setCfg(s); logDesmos(E, { lv: "info", k: "dss_log_saved", p: { v: s.v } }); toast.success(t("dss_saved", { v: s.v })); };
  const onReady = () => {
    setTimeout(() => {
      const el = document.querySelector('[data-desmos="admin-test"]');
      const isTrial = !!el && /trial key/i.test(el.textContent || "");
      setTrial(isTrial);
      logDesmos(E, { lv: isTrial ? "warn" : "info", k: isTrial ? "dss_log_trial" : "dss_log_test" });
    }, 1200);
  };

  const toggle = (k: "practice" | "exams", label: string, desc: string) => (
    <div className="flex items-start justify-between gap-3">
      <div><Label htmlFor={"dss-" + k} className="font-semibold">{label}</Label><small className="block text-ink-2">{desc}</small></div>
      <Switch id={"dss-" + k} checked={cfg[k]} disabled={!edit} onCheckedChange={(v) => setCfg({ ...cfg, [k]: v })} />
    </div>
  );

  return (
    <Guard perm="settings.view">
      <AdminHead title={t("dss_t")} sub={t("dss_s")} crumb={t("adn_desmos")} />

      <Card><CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-green font-display text-lg font-extrabold text-white" aria-hidden>D</span>
          <div><b className="text-lg">{t("dss_integration")}</b><span className="flex flex-wrap items-center gap-2 text-sm">
            {last ? <Badge><CheckCircle2 className="size-3.5" />{t("dss_connected")}</Badge> : <Badge variant="muted">{t("dss_unverified")}</Badge>}
            <span className="text-ink-2">{t("dss_api_v", { v: API_VERSION })}</span></span></div></div>
        <small className="text-ink-2">{last ? t("dss_last_ok", { at: when(last.at) }) : t("dss_never")}</small>
      </CardContent></Card>

      {trial && <Note tone="warn"><b>{t("dss_trial_t")}</b> {t("dss_trial")}</Note>}

      <div role="tablist" aria-label={t("dss_env")} className="flex flex-wrap items-center gap-2"><span className="text-sm font-semibold">{t("dss_env")}:</span>
        {ENVS.map((e) => (
          <button key={e} type="button" role="tab" aria-selected={env === e} onClick={() => { setEnv(e); setOErr(""); }}
            className={cn("rounded-full border px-4 py-1.5 text-sm font-semibold", env === e ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2")}>{t("dss_env_" + e)}{cfg.env === e && " ✓"}</button>))}
        <label className="ml-auto flex items-center gap-2 text-sm"><span className="text-ink-2">{t("dss_env_live")}</span>
          <select className="h-9 rounded-lg border border-line bg-surface px-2 text-sm" value={cfg.env} disabled={!edit} onChange={(e) => setCfg({ ...cfg, env: e.target.value as DEnv })}>
            {ENVS.map((e) => <option key={e} value={e}>{t("dss_env_" + e)}</option>)}</select></label>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card className="min-w-0"><CardContent className="grid gap-3 p-5"><b>{t("dss_config")}</b>
          <div className="grid gap-1.5"><span className="text-sm font-semibold">{t("dss_origins", { n: cfg.origins[env].length, e: t("dss_env_" + env) })}</span>
            {cfg.origins[env].length ? <ul className="grid gap-1.5">{cfg.origins[env].map((x) => (
              <li key={x} className="flex items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-sm"><Globe className="size-4 text-ink-2" /><span className="min-w-0 flex-1 truncate font-mono text-xs">{x}</span>
                {x === here && <Badge variant="outline">{t("dss_this_site")}</Badge>}
                {edit && <Button variant="ghost" size="icon-sm" aria-label={t("dss_remove_o", { o: x })} onClick={() => delOrigin(x)}><Trash2 /></Button>}</li>))}</ul>
              : <p className="text-sm text-ink-2">{t("dss_no_origins")}</p>}
            {edit && <div className="grid gap-1"><div className="flex gap-2"><Input value={o} onChange={(e) => { setO(e.target.value); setOErr(""); }} onKeyDown={(e) => e.key === "Enter" && addOrigin()}
              placeholder="https://app.example.com" aria-label={t("dss_add_o")} aria-invalid={!!oErr} aria-describedby="dss-oerr" className="font-mono text-sm" />
              <Button variant="outline" onClick={addOrigin}><Plus />{t("dss_add")}</Button></div>
              <small id="dss-oerr" className={cn("text-xs", oErr ? "text-err" : "text-ink-2")}>{oErr ? t(oErr) : t("dss_o_hint")}</small></div>}
          </div>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
            <dt className="text-ink-2">{t("dss_key")}</dt><dd className="flex flex-wrap items-center gap-2"><KeyRound className="size-4 text-ink-2" /><span className="break-all font-mono text-xs">{mask(DESMOS_KEY)}</span><Badge variant="outline">{t("dss_key_public")}</Badge></dd>
            <dt className="text-ink-2">{t("dss_script")}</dt><dd className="break-all font-mono text-xs">desmos.com/api/v{API_VERSION}/calculator.js</dd>
            <dt className="text-ink-2">{t("dss_this_origin")}</dt><dd className="flex items-center gap-1.5">{allowedHere ? <CheckCircle2 className="size-4 text-green-ink" /> : <XCircle className="size-4 text-err" />}<span className="break-all font-mono text-xs">{here}</span></dd>
          </dl>
        </CardContent></Card>

        <Card className="min-w-0"><CardContent className="grid gap-4 p-5"><b className="flex items-center gap-2"><ShieldCheck className="size-4" />{t("dss_access")}</b>
          {toggle("practice", t("dss_practice"), t("dss_practice_d"))}
          {toggle("exams", t("dss_exams"), t("dss_exams_d"))}
          <div className="grid gap-1.5"><span className="text-sm font-semibold">{t("dss_bp")}</span>
            <ul className="grid gap-1 text-sm">{bps.map((b) => { const v = bpActive(b) || bpLatest(b), calc = v.data.modules.some((m) => m.calc);
              return <li key={b.id} className="flex items-center gap-2"><span className="min-w-0 flex-1 truncate">{v.data.name}</span>
                {!cfg.exams ? <Badge variant="muted">{t("dss_bp_off")}</Badge> : calc ? <Badge>{t("dss_bp_on")}</Badge> : <Badge variant="outline">{t("dss_bp_none")}</Badge>}</li>; })}</ul>
            <small className="text-xs text-ink-2">{t("dss_bp_d")} <Link to="/admin/mock-tests" className="font-semibold text-green-ink">{t("adn_mocks")}</Link></small></div>
          <p className="flex items-start gap-2 rounded-lg bg-mint/40 p-3 text-xs"><Info className="mt-0.5 size-3.5 shrink-0 text-green-ink" />{t("dss_no_fake")}</p>
        </CardContent></Card>
      </div>

      <Card><CardContent className="grid gap-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2"><b>{t("dss_logs")}</b>
          <Button variant="outline" size="sm" onClick={validate} disabled={busy}><RefreshCw className={cn(busy && "animate-spin")} />{t("dss_validate")}</Button></div>
        {logs.length ? <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-sm">
          <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wide text-ink-2"><th className="py-2 pr-3">{t("dss_l_time")}</th><th className="py-2 pr-3">{t("dss_l_level")}</th><th className="py-2">{t("dss_l_msg")}</th></tr></thead>
          <tbody>{logs.slice(0, 10).map((l, i) => (
            <tr key={i} className="border-b border-line last:border-0"><td className="whitespace-nowrap py-2 pr-3">{when(l.at)}</td>
              <td className="py-2 pr-3"><Badge variant={l.lv === "err" ? "err" : l.lv === "warn" ? "warn" : "default"}>{t("dss_lv_" + l.lv)}</Badge></td><td className="py-2">{t(l.k, l.p)}</td></tr>))}</tbody>
        </table></div> : <p className="text-sm text-ink-2">{t("dss_no_logs")}</p>}
      </CardContent></Card>

      <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" onClick={validate} disabled={busy}><ShieldCheck />{t("dss_validate")}</Button>
        <Button variant="outline" onClick={() => { setTrial(null); setTest(true); }}><ExternalLink />{t("dss_test")}</Button>
        {edit ? <Button onClick={save} disabled={!dirty}><Save />{t("dss_save")}</Button> : <Button disabled><Lock />{t("dss_save")}</Button>}
      </div>
      {!edit && <p className="flex items-center gap-2 text-sm text-ink-2"><Lock className="size-4" />{t("dss_readonly")}</p>}

      <Dialog open={test} onOpenChange={setTest}>
        <DialogContent className="max-w-3xl">
          <DialogHeader><DialogTitle>{t("dss_test_t")}</DialogTitle><DialogDescription>{t("dss_test_d")}</DialogDescription></DialogHeader>
          {test && <DesmosCalc id="admin-test" force className="h-[min(440px,60vh)]" onReady={onReady} fallback={<p className="text-sm text-err">{t("dss_valid_fail")}</p>} />}
          {trial != null && <p role="status" className={cn("flex items-center gap-2 text-sm", trial ? "text-warn-ink" : "text-green-ink")}>{trial ? <Info className="size-4" /> : <CheckCircle2 className="size-4" />}{t(trial ? "dss_log_trial" : "dss_log_test")}</p>}
          <Button variant="outline" className="justify-self-end" onClick={() => setTest(false)}><X />{t("close")}</Button>
        </DialogContent>
      </Dialog>
    </Guard>
  );
}
