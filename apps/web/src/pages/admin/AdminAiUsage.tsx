/* AI-A07 AI usage & cost: provider metrics (requests, latency, tokens, cost, errors, cache) come only from real provider records,
   so they stay empty until an AI provider is connected. Tutor activity recorded in this browser is shown separately, and the
   monthly budget and alert threshold can be set now so alerts work from the first real request. */
import { useState } from "react";
import { toast } from "sonner";
import { Activity, Clock, Coins, Cpu, Database, Gauge, Percent, Save, ShieldAlert, Users, Wallet } from "lucide-react";
import { AI_KINDS, aiBudget, budgetErr, PROVIDER_RECORDS, saveAiBudget, tutorActivity } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { BarChart } from "@/components/charts";
import { Note } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AdminAiUsage() {
  const { t, date } = useT();
  useTitle(t("aiu_t"));
  const { E, can } = useAdmin();
  const edit = can("settings.edit");
  const [f, setF] = useState({ days: "30", mode: "all", sub: "all", model: "all", lang: "all", plan: "all" });
  const b = aiBudget(E);
  const [bud, setBud] = useState({ monthly: String(b.monthly), alert: String(b.alert) }), [err, setErr] = useState("");
  const act = tutorActivity(E, +f.days, f.mode, f.sub);
  const rec = PROVIDER_RECORDS.length;
  const tiles: [string, typeof Activity][] = [["aiu_m_req", Activity], ["aiu_m_p50", Clock], ["aiu_m_p95", Clock], ["aiu_m_tin", Cpu], ["aiu_m_tout", Cpu],
    ["aiu_m_cost", Coins], ["aiu_m_err", ShieldAlert], ["aiu_m_cache", Database], ["aiu_m_learner", Users], ["aiu_m_quota", Gauge]];
  const fSel = (k: keyof typeof f, label: string, opts: [string, string][], disabled = false) => (
    <div className="grid min-w-0 gap-1"><Label className="text-xs text-ink-2">{label}</Label>
      <Select value={f[k]} onValueChange={(v) => setF({ ...f, [k]: v })} disabled={disabled}><SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
        <SelectContent>{opts.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select></div>
  );
  const saveB = () => {
    const n = { monthly: +bud.monthly, alert: Math.round(+bud.alert) }, e = budgetErr(n);
    if (e) { setErr(e); return; }
    saveAiBudget(E, n); setErr(""); toast.success(t("aiu_budget_saved"));
  };
  const step = Math.max(1, Math.ceil(act.byDay.length / 10));

  return (
    <Guard perm="analytics.view">
      <AdminHead title={t("aiu_t")} sub={t("aiu_s")} crumb={t("adn_ai_usage")} />
      <Note>{t("aiu_note")}</Note>

      <Card className="min-w-0"><CardContent className="grid gap-3 p-5 sm:grid-cols-3 lg:grid-cols-6">
        {fSel("days", t("aiu_f_days"), [["7", t("aiu_d", { n: 7 })], ["30", t("aiu_d", { n: 30 })], ["90", t("aiu_d", { n: 90 })]])}
        {fSel("mode", t("aiu_f_mode"), [["all", t("all")], ...AI_KINDS.map((k) => [k, t("aiu_k_" + k)] as [string, string])])}
        {fSel("sub", t("aq_f_sub"), [["all", t("all")], ["math", t("math")], ["rw", t("rw")]])}
        {fSel("model", t("aiu_f_model"), [["all", t("all")]], true)}
        {fSel("lang", t("aiu_f_lang"), [["all", t("all")]], true)}
        {fSel("plan", t("aiu_f_plan"), [["all", t("all")]], true)}
        <small className="text-xs text-ink-2 sm:col-span-3 lg:col-span-6">{t("aiu_f_off")}</small>
      </CardContent></Card>

      <Card className="min-w-0 border-gold/50 bg-gold/10"><CardContent className="flex flex-wrap items-center gap-3 p-4 text-sm"><Wallet className="size-5 text-gold" />
        <b>{t("aiu_budget_alert")}</b><span className="flex-1">{b.monthly ? t("aiu_budget_wait", { b: b.monthly, a: b.alert }) : t("aiu_budget_unset")}</span></CardContent></Card>

      <section aria-label={t("aiu_provider")} className="grid gap-2">
        <div className="flex flex-wrap items-center gap-2"><h2 className="text-lg font-bold">{t("aiu_provider")}</h2><Badge variant="muted">{t("aiu_records", { n: rec })}</Badge></div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {tiles.map(([k, I]) => (<Card key={k}><CardContent className="grid gap-1 p-4"><span className="flex items-center gap-2 text-xs text-ink-2"><I className="size-4" />{t(k)}</span><b className="text-2xl">—</b><small className="text-xs text-ink-2">{t("aiu_no_data")}</small></CardContent></Card>))}
        </div>
      </section>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Card className="min-w-0"><CardContent className="grid gap-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2"><b>{t("aiu_local")}</b><Badge variant="outline">{t("aiu_local_n", { n: act.total })}</Badge></div>
          <p className="text-sm text-ink-2">{t("aiu_local_d")}</p>
          {act.total ? <BarChart values={act.byDay.map((x) => x.n)} labels={act.byDay.map((x, i) => (i % step ? "" : date(x.d, { month: "short", day: "numeric" })))} label={t("aiu_local")} width={720} />
            : <p className="py-8 text-center text-sm text-ink-2">{t("aiu_local_empty")}</p>}
          <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3 lg:grid-cols-6">
            {act.byMode.map((m) => <div key={m.k} className="rounded-lg border border-line p-2.5"><small className="text-ink-2">{t("aiu_k_" + m.k)}</small><b className="block text-lg">{m.n}</b></div>)}
            <div className="rounded-lg border border-line p-2.5"><small className="text-ink-2">{t("aiu_fallback")}</small><b className="block text-lg">{act.total ? "100%" : "—"}</b></div>
          </div>
          <small className="text-xs text-ink-2">{t("aiu_fallback_d", { q: act.questions })}</small>
        </CardContent></Card>

        <Card className="min-w-0"><CardContent className="grid content-start gap-3 p-5"><b className="flex items-center gap-2"><Percent className="size-4" />{t("aiu_budget")}</b>
          <fieldset disabled={!edit} className="grid gap-3">
            <div className="grid gap-1"><Label htmlFor="aiu-b">{t("aiu_budget_m")}</Label><Input id="aiu-b" type="number" min={0} step={1} value={bud.monthly} onChange={(e) => { setBud({ ...bud, monthly: e.target.value }); setErr(""); }} aria-invalid={err === "aiu_e_budget"} /></div>
            <div className="grid gap-1"><Label htmlFor="aiu-a">{t("aiu_budget_a")}</Label><Input id="aiu-a" type="number" min={50} max={100} value={bud.alert} onChange={(e) => { setBud({ ...bud, alert: e.target.value }); setErr(""); }} aria-invalid={err === "aiu_e_alert"} /></div>
          </fieldset>
          {err && <p className="text-sm text-err" role="alert">{t(err)}</p>}
          <small className="text-xs text-ink-2">{t("aiu_budget_d")}</small>
          {edit ? <Button className="justify-self-start" onClick={saveB}><Save />{t("save")}</Button> : <p className="text-sm text-ink-2">{t("bpb_readonly")}</p>}
          {b.at && <small className="text-xs text-ink-2">{t("aiu_budget_v", { v: b.v, d: date(b.at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) })}</small>}
        </CardContent></Card>
      </div>
    </Guard>
  );
}
