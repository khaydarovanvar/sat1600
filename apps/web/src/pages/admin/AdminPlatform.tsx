/* W-A22 Platform settings: brand, languages, curriculum, plans, integrations, security and notification defaults.
   Every save is validated, versioned and written to the audit log with before/after values. Only roles with settings.edit can save.
   Figures shown (language coverage, curriculum counts) come from the app's real content. */
import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, Bell, BookOpen, CheckCircle2, CreditCard, Globe, Layers, Lock, Plug, Save, ShieldCheck, Upload, X } from "lucide-react";
import {
  aiActive, approvedUi, curriculumStats, desmosLogs, langCoverage, platform, platformErrors, PLAN_ROWS, savePlatform, settingsDiff,
  type Lang, type Plan, type PSettings,
} from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const LS: Lang[] = ["en", "ru", "uz"];
const PLANS: Plan[] = ["free", "plus", "pro"];
const TZ = ["Asia/Tashkent", "Asia/Almaty", "Europe/Moscow", "Europe/London", "America/New_York", "UTC"];
const TABS = ["general", "languages", "curriculum", "plans", "integrations", "security", "notifications"] as const;
const MAX_LOGO = 2 * 1024 * 1024;

export default function AdminPlatform() {
  const { t, date } = useT();
  useTitle(t("pst_t"));
  const { E, can, role } = useAdmin();
  const edit = can("settings.edit");
  const p = platform(E);
  const [s, setS] = useState<PSettings>(p.cur), [tab, setTab] = useState<(typeof TABS)[number]>("general");
  const [logo, setLogo] = useState<string | null>(null), [logoErr, setLogoErr] = useState(""), [tried, setTried] = useState(false);
  const errs = platformErrors(s), changes = settingsDiff(p.cur, s), dirty = changes.length > 0;
  const cov = langCoverage(), reviewed = approvedUi(E), cur = curriculumStats();
  const dsmOk = desmosLogs(E).some((l) => l.k === "dss_log_ok");
  const when = (at: number) => date(at, { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });
  const up = (patch: Partial<PSettings>) => setS((o) => ({ ...o, ...patch }));
  const err = (k: string) => tried && errs[k] ? <small className="text-xs text-err" role="alert">{t(errs[k])}</small> : null;

  const health = [
    { k: "pst_h_general", ok: !errs.name && !errs.short && !errs.support },
    { k: "pst_h_langs", ok: LS.every((l) => cov[l] >= 95) },
    { k: "pst_h_curr", ok: cur.questions > 0 && cur.lessonsLive > 0 },
    { k: "pst_h_plans", ok: !errs.plans },
    { k: "pst_h_sec", ok: s.sec.admin2fa && s.sec.pwMin >= 8 },
    { k: "pst_h_notif", ok: !errs.quiet && !errs.cap },
    { k: "pst_h_integ", ok: dsmOk, warn: true },
  ];
  const score = Math.round((health.filter((h) => h.ok).length / health.length) * 100);

  const save = () => {
    setTried(true);
    if (Object.keys(errs).length) { toast.error(t("pst_fix")); return; }
    const out = savePlatform(E, s, role); setTried(false); toast.success(t("pst_saved", { v: out.v, n: changes.length }));
  };
  const pickLogo = (f?: File) => {
    setLogoErr(""); if (!f) return;
    if (!["image/png", "image/svg+xml"].includes(f.type)) { setLogoErr("pst_logo_type"); return; }
    if (f.size > MAX_LOGO) { setLogoErr("pst_logo_size"); return; }
    setLogo(URL.createObjectURL(f));
  };
  const num = (id: string, label: string, v: number, on: (n: number) => void, min: number, max: number, ek: string, hint?: string) => (
    <div className="grid gap-1"><Label htmlFor={id}>{label}</Label>
      <Input id={id} type="number" inputMode="numeric" min={min} max={max} value={v} disabled={!edit} onChange={(e) => on(Math.round(+e.target.value))} aria-invalid={tried && !!errs[ek]} className="w-36" />
      {err(ek) || (hint && <small className="text-xs text-ink-2">{hint}</small>)}</div>
  );
  const sw = (id: string, label: string, v: boolean, on: (b: boolean) => void, desc?: string) => (
    <div className="flex items-start justify-between gap-3"><div><Label htmlFor={id} className="font-semibold">{label}</Label>{desc && <small className="block text-ink-2">{desc}</small>}</div>
      <Switch id={id} checked={v} disabled={!edit} onCheckedChange={on} /></div>
  );
  const integ: { k: string; to: string; icon: ReactNode; st: "ok" | "off" | "warn" }[] = [
    { k: "pst_i_desmos", to: "/admin/desmos", icon: <Layers />, st: dsmOk ? "ok" : "warn" },
    { k: "pst_i_ai", to: "/admin/ai-tutor", icon: <BookOpen />, st: "off" },
    { k: "pst_i_pay", to: "/admin/payments", icon: <CreditCard />, st: "off" },
    { k: "pst_i_email", to: "/admin/notifications", icon: <Bell />, st: "off" },
    { k: "pst_i_db", to: "/admin/system", icon: <Plug />, st: "off" },
  ];

  return (
    <Guard perm="settings.view">
      <AdminHead title={t("pst_t")} sub={t("pst_s")} crumb={t("adn_platform")}>
        <Badge variant="outline"><CheckCircle2 className="size-3.5" />{t("pst_version", { v: p.v })}</Badge>
        <Badge variant="outline"><ShieldCheck className="size-3.5" />{t("pst_audited")}</Badge>
      </AdminHead>

      <Tabs value={tab} onValueChange={(v) => setTab(v as (typeof TABS)[number])}>
        <div className="flex flex-wrap items-center gap-2">
          <TabsList className="max-w-full flex-wrap justify-start">{TABS.map((x) => <TabsTrigger key={x} value={x}>{t("pst_tab_" + x)}</TabsTrigger>)}</TabsList>
          {dirty && <Badge variant="warn" className="ml-auto" aria-live="polite">{t("pst_unsaved", { n: changes.length })}</Badge>}
        </div>

        <div className="mt-4 grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
          <Card className="min-w-0"><CardContent className="p-5">
            <fieldset disabled={!edit} className="min-w-0">
              <TabsContent value="general" className="mt-0 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-1"><Label htmlFor="pst-name">{t("pst_name")} *</Label><Input id="pst-name" value={s.name} maxLength={40} onChange={(e) => up({ name: e.target.value })} aria-invalid={tried && !!errs.name} />{err("name")}</div>
                  <div className="grid gap-1"><Label htmlFor="pst-short">{t("pst_short")} *</Label><Input id="pst-short" value={s.short} maxLength={12} onChange={(e) => up({ short: e.target.value })} aria-invalid={tried && !!errs.short} />{err("short")}</div>
                  <div className="grid gap-1"><Label htmlFor="pst-locale">{t("pst_locale")}</Label>
                    <Select value={s.locale} onValueChange={(v) => up({ locale: v as Lang })} disabled={!edit}><SelectTrigger id="pst-locale"><SelectValue /></SelectTrigger>
                      <SelectContent>{LS.map((l) => <SelectItem key={l} value={l}>{t("atc_l_" + l)}</SelectItem>)}</SelectContent></Select>{err("locale")}</div>
                  <div className="grid gap-1"><Label htmlFor="pst-tz">{t("pst_tz")}</Label>
                    <Select value={s.tz} onValueChange={(v) => up({ tz: v })} disabled={!edit}><SelectTrigger id="pst-tz"><SelectValue /></SelectTrigger>
                      <SelectContent>{TZ.map((z) => <SelectItem key={z} value={z}>{z}</SelectItem>)}</SelectContent></Select></div>
                  <div className="grid gap-1 sm:col-span-2"><Label htmlFor="pst-support">{t("pst_support")}</Label><Input id="pst-support" type="email" value={s.support} onChange={(e) => up({ support: e.target.value })} aria-invalid={tried && !!errs.support} />{err("support")}</div>
                </div>
                <div className="grid gap-2"><span className="text-sm font-semibold">{t("pst_logo")}</span>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="grid size-24 place-items-center overflow-hidden rounded-xl border border-line bg-canvas">{logo ? <img src={logo} alt={t("pst_logo_new")} className="max-h-full max-w-full" /> : <img src="assets/logo.webp" alt={t("pst_logo_cur")} className="max-h-20" />}</span>
                    <div className="grid gap-1.5">
                      <Button variant="outline" size="sm" asChild={edit} disabled={!edit}>{edit ? <label className="cursor-pointer"><Upload />{t("pst_upload")}<input type="file" accept="image/png,image/svg+xml" className="sr-only" onChange={(e) => pickLogo(e.target.files?.[0])} /></label> : <span><Upload />{t("pst_upload")}</span>}</Button>
                      {logo && <Button variant="ghost" size="sm" onClick={() => setLogo(null)}><X />{t("pst_remove")}</Button>}
                      <small className={cn("text-xs", logoErr ? "text-err" : "text-ink-2")}>{logoErr ? t(logoErr) : t("pst_logo_hint")}</small>
                    </div></div>
                  {logo && <small className="text-xs text-warn-ink">{t("pst_logo_local")}</small>}</div>
              </TabsContent>

              <TabsContent value="languages" className="mt-0 grid gap-3">
                <p className="text-sm text-ink-2">{t("pst_langs_d")}</p>
                {LS.map((l) => (
                  <div key={l} className="grid gap-2 rounded-xl border border-line p-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                    <div><b>{t("atc_l_" + l)}</b><small className="block text-ink-2">{t("pst_cov", { p: cov[l] })}{l !== "en" && " · " + t("pst_reviewed", { n: reviewed.filter((x) => x.l === l).length })}</small>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-canvas" role="progressbar" aria-label={t("pst_cov", { p: cov[l] })} aria-valuenow={cov[l]} aria-valuemin={0} aria-valuemax={100}><div className="h-full bg-green" style={{ width: cov[l] + "%" }} /></div></div>
                    <label className="flex items-center gap-2 text-sm"><Switch checked={s.langs[l]} disabled={!edit || l === "en"} onCheckedChange={(v) => up({ langs: { ...s.langs, [l]: v } })} aria-label={t("pst_lang_on", { l: t("atc_l_" + l) })} />{t(s.langs[l] ? "pst_on" : "pst_off")}</label>
                  </div>))}
                {err("locale")}
                <small className="text-xs text-ink-2">{t("pst_langs_note")} <Link to="/admin/translations" className="font-semibold text-green-ink">{t("adn_translations")}</Link></small>
              </TabsContent>

              <TabsContent value="curriculum" className="mt-0 grid gap-3">
                <p className="text-sm text-ink-2">{t("pst_curr_d")}</p>
                <dl className="grid gap-3 sm:grid-cols-2">{([["pst_c_math", t("pst_c_skills", { n: cur.mathSkills, q: cur.math })], ["pst_c_rw", t("pst_c_skills", { n: cur.rwSkills, q: cur.rw })],
                  ["pst_c_lessons", t("pst_c_live", { n: cur.lessonsLive, all: cur.lessons })], ["pst_c_nosol", String(cur.noSolution)]] as const).map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-line p-3"><dt className="text-xs text-ink-2">{t(k)}</dt><dd className="font-bold">{v}</dd></div>))}</dl>
                <small className="text-xs text-ink-2">{t("pst_curr_edit")} <Link to="/admin/courses" className="font-semibold text-green-ink">{t("adn_courses")}</Link></small>
              </TabsContent>

              <TabsContent value="plans" className="mt-0 grid gap-3">
                <div className="grid gap-2 sm:grid-cols-3">{PLANS.map((pl) => (
                  <label key={pl} className="flex items-center justify-between gap-2 rounded-xl border border-line p-3"><b>{t("sb_p_" + pl)}</b><Switch checked={s.plans[pl]} disabled={!edit} onCheckedChange={(v) => up({ plans: { ...s.plans, [pl]: v } })} aria-label={t("pst_plan_on", { p: t("sb_p_" + pl) })} /></label>))}</div>
                {err("plans")}
                <div className="overflow-x-auto"><table className="w-full min-w-[420px] text-sm"><thead><tr className="border-b border-line text-left text-xs uppercase text-ink-2"><th className="py-2 pr-2">{t("pst_feature")}</th>{PLANS.map((pl) => <th key={pl} className="px-2 py-2">{t("sb_p_" + pl)}</th>)}</tr></thead>
                  <tbody>{PLAN_ROWS.map((r) => <tr key={r[0]} className="border-b border-line last:border-0"><td className="py-2 pr-2">{t(r[0])}</td>{r.slice(1).map((c, i) => <td key={i} className="px-2 py-2">{t(c)}</td>)}</tr>)}</tbody></table></div>
                <small className="text-xs text-ink-2">{t("pst_no_prices")}</small>
              </TabsContent>

              <TabsContent value="integrations" className="mt-0 grid gap-2">
                {integ.map((x) => (
                  <Link key={x.k} to={x.to} className="flex items-center gap-3 rounded-xl border border-line p-3 no-underline hover:bg-mint/40 [&>svg]:size-5">
                    {x.icon}<b className="flex-1 text-ink">{t(x.k)}</b>
                    <Badge variant={x.st === "ok" ? "default" : x.st === "warn" ? "warn" : "muted"}>{t("pst_ist_" + x.st)}</Badge></Link>))}
                <small className="text-xs text-ink-2">{t("pst_integ_d")}</small>
              </TabsContent>

              <TabsContent value="security" className="mt-0 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  {num("pst-sess", t("pst_session"), s.sec.sessionMin, (n) => up({ sec: { ...s.sec, sessionMin: n } }), 5, 1440, "sessionMin", t("pst_session_h"))}
                  {num("pst-pw", t("pst_pw"), s.sec.pwMin, (n) => up({ sec: { ...s.sec, pwMin: n } }), 8, 64, "pwMin", t("pst_pw_h"))}
                  {num("pst-lock", t("pst_lock"), s.sec.lockAfter, (n) => up({ sec: { ...s.sec, lockAfter: n } }), 3, 20, "lockAfter", t("pst_lock_h"))}
                </div>
                {sw("pst-2fa", t("pst_2fa"), s.sec.admin2fa, (v) => up({ sec: { ...s.sec, admin2fa: v } }), t("pst_2fa_d"))}
                {!s.sec.admin2fa && <p className="flex items-center gap-2 text-sm text-warn-ink"><AlertTriangle className="size-4" />{t("pst_2fa_warn")}</p>}
                <small className="text-xs text-ink-2">{t("pst_sec_server")}</small>
              </TabsContent>

              <TabsContent value="notifications" className="mt-0 grid gap-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="grid gap-1"><Label htmlFor="pst-qf">{t("pst_quiet_from")}</Label><Input id="pst-qf" type="time" value={s.notif.quietFrom} onChange={(e) => up({ notif: { ...s.notif, quietFrom: e.target.value } })} className="w-36" /></div>
                  <div className="grid gap-1"><Label htmlFor="pst-qt">{t("pst_quiet_to")}</Label><Input id="pst-qt" type="time" value={s.notif.quietTo} onChange={(e) => up({ notif: { ...s.notif, quietTo: e.target.value } })} className="w-36" /></div>
                  {num("pst-cap", t("pst_cap"), s.notif.cap, (n) => up({ notif: { ...s.notif, cap: n } }), 0, 7, "cap", t("pst_cap_h"))}
                </div>
                {err("quiet")}
                {sw("pst-digest", t("pst_digest"), s.notif.digest, (v) => up({ notif: { ...s.notif, digest: v } }), t("pst_digest_d"))}
                {sw("pst-pause", t("pst_pause"), s.exam.pause, (v) => up({ exam: { ...s.exam, pause: v } }), t("pst_pause_d"))}
                {num("pst-resume", t("pst_resume"), s.exam.resumeH, (n) => up({ exam: { ...s.exam, resumeH: n } }), 1, 72, "resumeH")}
              </TabsContent>
            </fieldset>
          </CardContent></Card>

          <div className="grid min-w-0 content-start gap-4">
            <Card><CardContent className="grid gap-2 p-5"><b>{t("pst_overview")}</b>
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-sm">
                <dt className="flex items-center gap-1.5 text-ink-2"><Globe className="size-4" />{t("pst_tab_languages")}</dt><dd className="flex flex-wrap gap-1">{LS.filter((l) => s.langs[l]).map((l) => <Badge key={l} variant="outline">{l.toUpperCase()} {cov[l]}%</Badge>)}</dd>
                <dt className="flex items-center gap-1.5 text-ink-2"><BookOpen className="size-4" />{t("pst_tab_curriculum")}</dt><dd>{t("pst_c_short", { n: cur.mathSkills + cur.rwSkills })}</dd>
                <dt className="flex items-center gap-1.5 text-ink-2"><CreditCard className="size-4" />{t("pst_tab_plans")}</dt><dd>{PLANS.filter((pl) => s.plans[pl]).map((pl) => t("sb_p_" + pl)).join(", ")}</dd>
                <dt className="flex items-center gap-1.5 text-ink-2"><Plug className="size-4" />{t("pst_tab_integrations")}</dt><dd>{t("pst_i_short", { n: integ.filter((x) => x.st === "ok").length, all: integ.length })}</dd>
                <dt className="flex items-center gap-1.5 text-ink-2"><ShieldCheck className="size-4" />{t("pst_tab_security")}</dt><dd>{t("pst_sec_short", { m: s.sec.sessionMin, p: s.sec.pwMin })}</dd>
                <dt className="flex items-center gap-1.5 text-ink-2"><Bell className="size-4" />{t("pst_tab_notifications")}</dt><dd>{t("pst_n_short", { a: s.notif.quietFrom, b: s.notif.quietTo })}</dd>
                <dt className="flex items-center gap-1.5 text-ink-2"><BookOpen className="size-4" />{t("adn_ai")}</dt><dd>v{aiActive(E).v}</dd>
              </dl></CardContent></Card>
            <Card><CardContent className="grid gap-3 p-5"><b>{t("pst_health")}</b>
              <div className="flex items-center gap-3"><span className="grid size-16 place-items-center rounded-full border-[6px] border-green font-display text-lg font-extrabold" aria-hidden>{score}%</span><span className="sr-only">{t("pst_health")}: {score}%</span>
                <ul className="grid gap-1 text-sm">{health.map((h) => <li key={h.k} className="flex items-center gap-1.5">{h.ok ? <CheckCircle2 className="size-4 text-green-ink" aria-label={t("chk_ok")} /> : <AlertTriangle className="size-4 text-gold" aria-label={t("chk_warn")} />}{t(h.k)}</li>)}</ul></div>
            </CardContent></Card>
          </div>
        </div>
      </Tabs>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="min-w-0"><CardContent className="grid gap-2 p-5"><b>{t("pst_history")}</b>
          {p.hist.length ? <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-sm"><thead><tr className="border-b border-line text-left text-xs uppercase text-ink-2"><th className="py-2 pr-3">{t("pst_ver")}</th><th className="py-2 pr-3">{t("pst_changes")}</th><th className="py-2 pr-3">{t("pst_by")}</th><th className="py-2">{t("py_date")}</th></tr></thead>
            <tbody>{p.hist.slice(0, 8).map((h) => <tr key={h.v} className="border-b border-line last:border-0"><td className="py-2 pr-3 font-mono">v{h.v}</td><td className="py-2 pr-3"><span className="line-clamp-2 break-all font-mono text-xs">{h.changes.join(", ")}</span></td><td className="py-2 pr-3">{t("adm_r_" + h.by)}</td><td className="whitespace-nowrap py-2">{when(h.at)}</td></tr>)}</tbody></table></div>
            : <p className="text-sm text-ink-2">{t("pst_no_hist")}</p>}</CardContent></Card>
        <Card className="min-w-0"><CardContent className="grid gap-2 p-5 text-sm"><b className="flex items-center gap-2"><Lock className="size-4" />{t("pst_access")}</b>
          <p>{t("pst_access_d")}</p><p className="text-ink-2">{t(edit ? "pst_you_edit" : "pst_you_view", { r: t("adm_r_" + role) })}</p>
          <p className="text-ink-2">{t("pst_audit_note")} <Link to="/admin/audit" className="font-semibold text-green-ink">{t("adn_audit")}</Link></p></CardContent></Card>
      </div>

      {edit && <div className="flex flex-wrap justify-end gap-2">
        <Button variant="outline" disabled={!dirty} onClick={() => { setS(p.cur); setTried(false); }}>{t("cancel")}</Button>
        <Button disabled={!dirty} onClick={save}><Save />{t("pst_save")}</Button>
      </div>}
      {!edit && <p className="flex items-center gap-2 text-sm text-ink-2"><Lock className="size-4" />{t("pst_readonly")}</p>}
    </Guard>
  );
}
