/* W-A01 Admin dashboard. Student figures come from the labelled sample set; content figures and system alerts are real. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, BookOpen, Building2, Calendar, CheckCircle2, ClipboardList, Database, FileText, Languages, LayoutGrid, Mail, Sparkles, UserPlus, Users, CreditCard, ShieldAlert } from "lucide-react";
import { adminState, adminStudents, contentStats, DAY, dayAnchor, MESSAGES } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { BarChart, LineChart } from "@/components/charts";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function Kpi({ to, icon, label, value, sub, kind }: { to?: string; icon: React.ReactNode; label: string; value: string; sub?: React.ReactNode; kind: "sample" | "real" }) {
  const { t } = useT();
  const body = (
    <>
      <div className="flex items-start justify-between gap-2"><span className="grid size-10 place-items-center rounded-xl bg-mint text-green-ink [&_svg]:size-5">{icon}</span>
        <Badge variant={kind === "real" ? "default" : "warn"} className="text-[10px]">{t(kind === "real" ? "adm_real" : "adm_sample")}</Badge></div>
      <b className="mt-3 block font-display text-[26px] font-extrabold leading-tight">{value}</b>
      <span className="text-sm font-semibold text-ink-2">{label}</span>
      {sub && <small className="mt-0.5 block text-xs">{sub}</small>}
    </>
  );
  const cls = "min-w-0 rounded-2xl border border-line bg-surface p-4 shadow-card no-underline text-ink";
  return to ? <Link to={to} className={cn(cls, "transition hover:border-green/50 hover:shadow-lift")}>{body}</Link> : <div className={cls}>{body}</div>;
}

const ago = (t: (k: string, o?: Record<string, unknown>) => string, ms: number) => {
  const m = Math.max(1, Math.round((Date.now() - ms) / 6e4));
  return m < 60 ? t("adm_m_ago", { n: m }) : m < 1440 ? t("adm_h_ago", { n: Math.floor(m / 60) }) : t("adm_d_ago", { n: Math.floor(m / 1440) });
};

export default function AdminDashboard() {
  const { t, date } = useT();
  useTitle(t("adm_dash_t"));
  const { E, can } = useAdmin();
  const [range, setRange] = useState("30");
  const R = Number(range), now = dayAnchor(), from = now - R * DAY, prevFrom = from - R * DAY;
  const S = adminStudents(E), cs = contentStats();
  const reg = S.filter((s) => s.joined >= from).length, prev = S.filter((s) => s.joined >= prevFrom && s.joined < from).length;
  const active = S.filter((s) => s.status === "active" && s.last >= from).length;
  const chg = (a: number, b: number) => (b ? `${a >= b ? "+" : ""}${Math.round(((a - b) / b) * 100)}%` : "—");
  const step = R <= 30 ? 1 : 7, buckets = Math.ceil(R / step);
  const regSeries = Array.from({ length: buckets }, (_, i) => { const a = from + i * step * DAY, b = a + step * DAY; return S.filter((s) => s.joined >= a && s.joined < b).length; });
  const lbl = (i: number) => (i % Math.max(1, Math.round(buckets / 6)) === 0 ? date(from + i * step * DAY, { month: "short", day: "numeric" }) : "");
  const total = Array.from({ length: 6 }, (_, i) => { const d = from + ((i + 1) * R * DAY) / 6; return { v: S.filter((s) => s.joined <= d).length, l: date(d, { month: "short", day: "numeric" }) }; });
  const drafts = Object.keys(MESSAGES.en).length;
  const audit = adminState(E).audit;
  const feed = [
    ...audit.slice(0, 4).map((a) => ({ at: a.at, icon: <ShieldAlert />, text: t("adm_ev_audit", { a: t("adm_act_" + a.action), s: a.target }) })),
    ...[...S].sort((a, b) => b.joined - a.joined).slice(0, 4).map((s) => ({ at: s.joined, icon: <UserPlus />, text: t("adm_ev_reg", { s: s.id }) })),
    ...[...S].filter((s) => s.mocks > 0).sort((a, b) => b.last - a.last).slice(0, 2).map((s) => ({ at: s.last, icon: <ClipboardList />, text: t("adm_ev_active", { s: s.id }) })),
  ].sort((a, b) => b.at - a.at).slice(0, 6);
  const alerts = [
    { icon: <Database />, k: "db" }, { icon: <Sparkles />, k: "ai" }, { icon: <CreditCard />, k: "pay" }, { icon: <Mail />, k: "mail" },
  ];

  return (
    <Guard perm="dash.view">
      <AdminHead title={t("adm_dash_t")} sub={t("adm_dash_s")}>
        <Calendar className="size-4 text-ink-2" aria-hidden />
        <Select value={range} onValueChange={setRange}>
          <SelectTrigger className="w-44" aria-label={t("adm_range")}><SelectValue /></SelectTrigger>
          <SelectContent>{["7", "30", "90"].map((r) => <SelectItem key={r} value={r}>{t("mp_last", { n: r })}</SelectItem>)}</SelectContent>
        </Select>
      </AdminHead>

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <Kpi kind="sample" to={can("students.view") ? `/admin/students?joined=${R}` : undefined} icon={<UserPlus />} label={t("adm_k_reg")} value={reg.toLocaleString()} sub={<span className={reg >= prev ? "text-green-ink" : "text-err"}>{t("adm_vs_prev", { c: chg(reg, prev) })}</span>} />
        <Kpi kind="sample" to={can("students.view") ? "/admin/students?status=active" : undefined} icon={<Users />} label={t("adm_k_active")} value={active.toLocaleString()} sub={t("adm_k_active_d", { n: R })} />
        <Kpi kind="sample" to={can("students.view") ? "/admin/students" : undefined} icon={<Users />} label={t("adm_k_total")} value={S.length.toLocaleString()} />
        <Kpi kind="sample" icon={<Building2 />} label={t("adm_k_schools")} value={String(new Set(S.map((s) => s.school)).size)} />
        <Kpi kind="real" icon={<FileText />} label={t("adm_k_questions")} value={String(cs.questions)} sub={t("adm_k_q_d", { m: cs.math, r: cs.rw })} />
        <Kpi kind="real" icon={<BookOpen />} label={t("adm_k_courses")} value={String(cs.courses)} sub={t("adm_k_c_d", { n: cs.lessonsLive, t: cs.lessons })} />
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-3">
        <Card className="min-w-0"><CardHeader><CardTitle>{t("adm_new_reg")}</CardTitle><p className="text-xs text-ink-2">{t(step === 1 ? "adm_per_day" : "adm_per_week")}</p></CardHeader>
          <CardContent><BarChart label={t("adm_new_reg")} values={regSeries} labels={regSeries.map((_, i) => lbl(i))} /></CardContent></Card>
        <Card className="min-w-0"><CardHeader><CardTitle>{t("adm_growth")}</CardTitle><p className="text-xs text-ink-2">{t("adm_growth_d")}</p></CardHeader>
          <CardContent><LineChart label={t("adm_growth")} points={total} lo={Math.max(0, Math.floor((total[0].v - 20) / 20) * 20)} hi={Math.ceil((S.length + 10) / 20) * 20} width={440} /></CardContent></Card>
        <Card className="min-w-0"><CardHeader className="flex flex-row items-center justify-between space-y-0"><CardTitle>{t("adm_recent")}</CardTitle></CardHeader>
          <CardContent><ul className="grid gap-3 text-sm">{feed.map((f, i) => (
            <li key={i} className="flex items-center gap-3"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-mint text-green-ink [&_svg]:size-4">{f.icon}</span><span className="min-w-0 flex-1">{f.text}</span><small className="shrink-0 text-ink-2">{ago(t, f.at)}</small></li>))}</ul></CardContent></Card>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-3">
        <Card className="min-w-0"><CardHeader className="flex flex-row items-center justify-between space-y-0"><CardTitle>{t("adm_review")}</CardTitle><Badge>{t("adm_real")}</Badge></CardHeader>
          <CardContent className="grid gap-2.5 text-sm">
            <div className="flex items-center gap-3 rounded-xl border border-warn-line bg-warn-bg/60 p-3"><Languages className="size-5 text-gold" /><span className="flex-1">{t("adm_rq_tr", { n: drafts })}</span></div>
            <div className="flex items-center gap-3 rounded-xl border border-line p-3"><FileText className="size-5 text-green-ink" /><span className="flex-1">{cs.noSolution ? t("adm_rq_sol", { n: cs.noSolution }) : t("adm_rq_sol_ok")}</span>{!cs.noSolution && <CheckCircle2 className="size-5 text-green-ink" />}</div>
          </CardContent></Card>
        <Card className="min-w-0"><CardHeader className="flex flex-row items-center justify-between space-y-0"><CardTitle>{t("adm_alerts")}</CardTitle><Badge variant="err">{t("adm_n_alerts", { n: alerts.length })}</Badge></CardHeader>
          <CardContent><ul className="grid gap-2 text-sm">{alerts.map((a) => (
            <li key={a.k} className="flex items-center gap-2.5"><span className="grid size-7 shrink-0 place-items-center rounded-lg bg-warn-bg text-gold [&_svg]:size-4">{a.icon}</span><span className="min-w-0 flex-1">{t("adm_al_" + a.k)}</span><AlertTriangle className="size-4 shrink-0 text-gold" /></li>))}</ul></CardContent></Card>
        <Card className="min-w-0"><CardHeader><CardTitle>{t("adm_quick")}</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-3 gap-2 text-center text-xs font-semibold">
            {[
              can("students.view") && { to: "/admin/students", icon: <Users />, k: "adm_q_students" },
              { to: "/dashboard", icon: <ArrowRight />, k: "adm_student_app" },
              { to: "/screens", icon: <LayoutGrid />, k: "adm_q_screens" },
            ].filter(Boolean).map((q) => { const x = q as { to: string; icon: React.ReactNode; k: string }; return (
              <Link key={x.k} to={x.to} className="grid place-items-center gap-1.5 rounded-xl border border-line p-3 text-ink no-underline hover:border-green/50 hover:bg-mint [&_svg]:size-5 [&_svg]:text-green-ink">{x.icon}{t(x.k)}</Link>); })}
          </CardContent></Card>
      </div>
      <p className="text-xs text-ink-2">{t("adm_fresh", { d: date(now), t: date(Date.now(), { hour: "2-digit", minute: "2-digit" }) })}</p>
    </Guard>
  );
}
