/* W-A13 Admin center: a role-aware home. Shortcuts, saved views and alerts appear only for what the role may open.
   Queue counts, alerts and recent actions are real data from this browser's admin work. */
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, ArrowRight, BarChart3, Bookmark, CheckCircle2, ClipboardList, CreditCard, Database, FileQuestion, FileText, Info, Languages, Mail, PlayCircle, Sparkles, Trash2, Users, Clock } from "lucide-react";
import { adminState, centerCounts, removeView, savedViews, type Perm } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, pathPerm, useAdmin } from "@/layouts/AdminShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const ago = (t: (k: string, o?: Record<string, unknown>) => string, ms: number) => {
  const m = Math.max(1, Math.round((Date.now() - ms) / 6e4));
  return m < 60 ? t("adm_m_ago", { n: m }) : m < 1440 ? t("adm_h_ago", { n: Math.floor(m / 60) }) : t("adm_d_ago", { n: Math.floor(m / 1440) });
};

export default function AdminCenter() {
  const { t } = useT();
  useTitle(t("acn_t"));
  const { E, role, can } = useAdmin();
  const c = centerCounts(E), audit = adminState(E).audit, views = savedViews(E).filter((v) => can(pathPerm(v.path)));
  const name = E.user().name?.split(" ")[0];
  const vn = (n: string) => (n.startsWith("acn_dv_") ? t(n) : n);
  const actions: { to: string; perm: Perm; icon: React.ReactNode; k: string }[] = [
    { to: "/admin/students", perm: "students.view", icon: <Users />, k: "students" },
    { to: "/admin/questions?st=review", perm: "content.view", icon: <FileQuestion />, k: "review" },
    { to: "/admin/translations", perm: "content.view", icon: <Languages />, k: "translations" },
    { to: "/admin/mock-tests", perm: "exams.view", icon: <ClipboardList />, k: "mocks" },
    { to: "/admin/subscriptions", perm: "billing.view", icon: <CreditCard />, k: "subs" },
    { to: "/admin/analytics", perm: "analytics.view", icon: <BarChart3 />, k: "analytics" },
  ];
  const queue = [
    { to: "/admin/questions?st=review", icon: <FileText />, k: "acn_q_questions", n: c.qReview, perm: "content.view" as Perm },
    { to: "/admin/lessons", icon: <PlayCircle />, k: "acn_q_content", n: c.lReview + c.vReview, perm: "content.view" as Perm },
    { to: "/admin/translations?status=review", icon: <Languages />, k: "acn_q_tr", n: c.tReview, perm: "content.view" as Perm },
    { to: "/admin/subscriptions?tab=webhooks", icon: <CreditCard />, k: "acn_q_subs", n: c.subPending, perm: "billing.view" as Perm },
  ].filter((x) => can(x.perm));
  const alerts = [
    c.missing.uz && { to: "/admin/translations?lang=uz&status=missing", lv: "err", k: "acn_al_missing", p: { n: c.missing.uz, l: "UZ" }, perm: "content.view" as Perm },
    c.missing.ru && { to: "/admin/translations?lang=ru&status=missing", lv: "err", k: "acn_al_missing", p: { n: c.missing.ru, l: "RU" }, perm: "content.view" as Perm },
    c.machine.ru + c.machine.uz && { to: "/admin/translations?status=machine", lv: "warn", k: "acn_al_machine", p: { n: (c.machine.ru + c.machine.uz).toLocaleString() }, perm: "content.view" as Perm },
    c.bpDrafts && { to: "/admin/mock-tests", lv: "warn", k: "acn_al_bp", p: { n: c.bpDrafts }, perm: "exams.view" as Perm },
    { to: "", lv: "info", k: "acn_al_services", p: {}, perm: "dash.view" as Perm },
  ].filter((x): x is { to: string; lv: string; k: string; p: Record<string, string | number>; perm: Perm } => !!x && can(x.perm));
  const services = [{ icon: <Database />, k: "db" }, { icon: <Sparkles />, k: "ai" }, { icon: <CreditCard />, k: "pay" }, { icon: <Mail />, k: "mail" }];

  return (
    <Guard perm="dash.view">
      <AdminHead title={t("acn_t")} sub={t("acn_s")} crumb={t("adn_center")} />

      <Card><CardContent className="flex flex-wrap items-center gap-4 p-5">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-green font-display text-2xl font-extrabold text-white">{(name || t("adm_r_" + role))[0].toUpperCase()}</span>
        <div className="min-w-0 flex-1"><h2 className="text-xl font-extrabold">{name ? t("acn_hi", { n: name }) : t("acn_hi_anon")}</h2>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-2">{t("acn_role")} <Badge variant="solid">{t("adm_r_" + role)}</Badge></p></div>
        <p className="max-w-md text-sm text-ink-2 md:border-l md:border-line md:pl-4">{t("acn_role_d_" + role)}</p>
      </CardContent></Card>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Card className="min-w-0 self-start"><CardHeader><CardTitle>{t("acn_quick")}</CardTitle><p className="text-xs text-ink-2">{t("acn_quick_d")}</p></CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{actions.filter((a) => can(a.perm)).map((a) => (
            <Link key={a.k} to={a.to} className="group grid gap-1 rounded-2xl border border-line p-4 text-ink no-underline transition hover:border-green/50 hover:bg-mint/50">
              <span className="text-green-ink [&_svg]:size-6">{a.icon}</span>
              <b className="mt-1">{t("acn_a_" + a.k)}</b>
              <span className="flex items-end justify-between gap-2 text-[13px] text-ink-2">{t("acn_a_" + a.k + "_d")}<ArrowRight className="size-4 shrink-0 text-green-ink transition group-hover:translate-x-0.5" /></span>
            </Link>))}</CardContent></Card>

        <div className="grid min-w-0 content-start gap-4">
          <Card className="min-w-0"><CardHeader className="flex flex-row items-center justify-between space-y-0"><CardTitle>{t("acn_queue")}</CardTitle><Badge>{t("adm_real")}</Badge></CardHeader>
            <CardContent><ul className="grid gap-1">{queue.map((x) => (
              <li key={x.k}><Link to={x.to} className="flex items-center gap-3 rounded-xl px-2 py-2 text-sm text-ink no-underline hover:bg-mint">
                <span className="text-green-ink [&_svg]:size-4">{x.icon}</span><span className="min-w-0 flex-1">{t(x.k)}</span>
                <Badge variant={x.n ? "warn" : "muted"}>{x.n}</Badge><ArrowRight className="size-4 text-ink-2" /></Link></li>))}</ul>
              {queue.every((x) => !x.n) && <p className="mt-2 flex items-center gap-2 text-xs text-ink-2"><CheckCircle2 className="size-4 text-green-ink" />{t("acn_queue_empty")}</p>}</CardContent></Card>

          <Card className="min-w-0"><CardHeader><CardTitle>{t("acn_alerts")}</CardTitle></CardHeader>
            <CardContent><ul className="grid gap-1.5 text-sm">{alerts.map((a, i) => {
              const icon = a.lv === "err" ? <AlertTriangle className="size-4 shrink-0 text-err" /> : a.lv === "warn" ? <AlertTriangle className="size-4 shrink-0 text-gold" /> : <Info className="size-4 shrink-0 text-ink-2" />;
              return (
                <li key={i}>{a.to ? <Link to={a.to} className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-ink no-underline hover:bg-mint">{icon}<span className="min-w-0 flex-1">{t(a.k, a.p)}</span><ArrowRight className="size-4 shrink-0 text-ink-2" /></Link>
                  : <div className="grid gap-2 px-2 py-1.5"><span className="flex items-center gap-2.5">{icon}{t(a.k)}</span>
                    <span className="flex flex-wrap gap-1.5 pl-6">{services.map((s) => <Badge key={s.k} variant="muted" className="[&_svg]:size-3">{s.icon}{t("acn_svc_" + s.k)}</Badge>)}</span></div>}</li>); })}</ul></CardContent></Card>
        </div>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <Card className="min-w-0"><CardHeader><CardTitle>{t("acn_recent")}</CardTitle></CardHeader>
          <CardContent>{audit.length ? <ul className="grid gap-2.5 text-sm">{audit.slice(0, 6).map((a) => (
            <li key={a.id} className="flex items-start gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-ink-2" />
              <span className="min-w-0 flex-1"><span>{t("adm_act_" + a.action)}</span> <b className="break-all">{a.target}</b><small className="block text-ink-2">{t("adm_r_" + a.role)}</small></span>
              <small className="shrink-0 text-ink-2">{ago(t, a.at)}</small></li>))}</ul>
            : <p className="py-6 text-center text-sm text-ink-2">{t("acn_recent_none")}</p>}</CardContent></Card>

        <Card className="min-w-0"><CardHeader><CardTitle>{t("acn_views")}</CardTitle><p className="text-xs text-ink-2">{t("acn_views_d")}</p></CardHeader>
          <CardContent>{views.length ? <ul className="grid gap-1">{views.map((v) => (
            <li key={v.id} className="flex items-center gap-1">
              <Link to={v.path} className={cn("flex min-w-0 flex-1 items-center gap-3 rounded-xl px-2 py-2 text-sm text-ink no-underline hover:bg-mint")}>
                <Bookmark className="size-4 shrink-0 text-green-ink" /><span className="min-w-0 flex-1 truncate">{vn(v.name)}</span><ArrowRight className="size-4 shrink-0 text-ink-2" /></Link>
              <Button variant="ghost" size="icon-sm" aria-label={t("acn_view_rm", { n: vn(v.name) })} onClick={() => { removeView(E, v.id); toast.success(t("acn_view_removed")); }}><Trash2 /></Button>
            </li>))}</ul>
            : <p className="py-6 text-center text-sm text-ink-2">{t("acn_views_none")}</p>}</CardContent></Card>
      </div>
    </Guard>
  );
}
