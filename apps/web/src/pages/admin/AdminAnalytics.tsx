/* W-A12 Admin analytics. Figures are computed from the labelled sample students, never presented as real users.
   Revenue needs a payment provider, so none is shown. Exports contain only totals, never personal data. */
import { useState } from "react";
import { toast } from "sonner";
import { BookOpenCheck, Calendar, ClipboardList, Download, Info, Lock, Target, UserPlus, Users, Wallet } from "lucide-react";
import { adminStudents, audit, DAY, dayAnchor, lessonsLive, sampleLearning, type Learning, type AdminStudent } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Kpi } from "@/pages/admin/AdminDashboard";
import { BarChart, Donut, LineChart } from "@/components/charts";
import { EmptyState, MeterRow } from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Row = { s: AdminStudent; L: Learning };
const pct = (a: number, b: number) => (b ? a / b : null);
const fmt = (v: number | null) => (v == null ? "—" : Math.round(v * 100) + "%");

export default function AdminAnalytics() {
  const { t, date } = useT();
  useTitle(t("aa_t"));
  const { E, can } = useAdmin();
  const [range, setRange] = useState("30"), [sub, setSub] = useState("all"), [lang, setLang] = useState("all"), [plan, setPlan] = useState("all"), [tab, setTab] = useState("overview");
  const R = Number(range), now = dayAnchor(), from = now - R * DAY, prevFrom = from - R * DAY;
  const C: Row[] = adminStudents(E).filter((s) => (lang === "all" || s.lang === lang) && (plan === "all" || s.plan === plan)).map((s) => ({ s, L: sampleLearning(s) }));
  const learners = C.filter((r) => r.s.status !== "pending");
  const reg = C.filter((r) => r.s.joined >= from).length, regPrev = C.filter((r) => r.s.joined >= prevFrom && r.s.joined < from).length;
  const active = C.filter((r) => r.s.status === "active" && r.s.last >= from).length;
  const live = lessonsLive();
  const comp = { done: learners.filter((r) => r.L.lessons >= live).length, prog: learners.filter((r) => r.L.lessons > 0 && r.L.lessons < live).length, none: learners.filter((r) => r.L.lessons === 0).length };
  const acc = (rs: Row[], s = sub) => { let c = 0, n = 0; for (const { L } of rs) { if (s !== "rw") { c += L.mathC; n += L.mathQ; } if (s !== "math") { c += L.rwC; n += L.rwQ; } } return pct(c, n); };
  const mocksIn = (a: number, b: number) => learners.flatMap((r) => r.L.mocks.filter((m) => m.at >= a && m.at < b));
  const mocks = mocksIn(from, now + DAY), mocksPrev = mocksIn(prevFrom, from);
  const avg = (xs: number[]) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length / 10) * 10 : null);
  const chg = (a: number, b: number) => (b ? `${a >= b ? "+" : ""}${Math.round(((a - b) / b) * 100)}%` : "—");
  const W = Math.max(4, Math.ceil(R / 7)), step = R <= 7 ? DAY : 7 * DAY, n = R <= 7 ? 7 : W;
  const buckets = Array.from({ length: n }, (_, i) => { const a = now + DAY - (n - i) * step; return { a, b: a + step }; });
  const lbl = (a: number) => date(a, { month: "short", day: "numeric" });
  const activeSeries = buckets.map(({ a, b }) => ({ l: lbl(a), v: learners.filter((r) => (r.s.last >= a && r.s.last < b) || r.L.mocks.some((m) => m.at >= a && m.at < b)).length }));
  const mockSeries = buckets.map(({ a, b }) => learners.reduce((x, r) => x + r.L.mocks.filter((m) => m.at >= a && m.at < b).length, 0));
  const hi = Math.max(10, ...activeSeries.map((p) => p.v));
  const cohorts = Array.from({ length: 8 }, (_, i) => {
    const a = now + DAY - (8 - i) * 7 * DAY, b = a + 7 * DAY, rs = C.filter((r) => r.s.joined >= a && r.s.joined < b);
    return { l: lbl(a), n: rs.length, back: pct(rs.filter((r) => r.s.last >= r.s.joined + 7 * DAY).length, rs.length), recent: pct(rs.filter((r) => r.s.last >= now - 14 * DAY).length, rs.length) };
  });
  const hist = (vals: number[], edges: number[]) => edges.slice(0, -1).map((e, i) => vals.filter((v) => v >= e && (i === edges.length - 2 ? v <= edges[i + 1] : v < edges[i + 1])).length);
  const accVals = learners.map((r) => acc([r])).filter((v): v is number => v != null).map((v) => v * 100);
  const accEdges = [0, 40, 50, 60, 70, 80, 90, 100];
  const scoreVals = mocks.map((m) => m.rw + m.math), scoreEdges = [400, 800, 1000, 1200, 1400, 1600];
  const by = (k: "lang" | "plan", vals: string[]) => vals.map((v) => ({ v, a: acc(learners.filter((r) => r.s[k] === v)) }));

  const exportCsv = () => {
    const rows = [["metric", "value"], ["range_days", R], ["filter_subject", sub], ["filter_language", lang], ["filter_plan", plan], ["registrations", reg], ["active_users", active],
      ["course_completion", fmt(pct(comp.done, learners.length))], ["question_accuracy", fmt(acc(learners))], ["mock_tests_taken", mocks.length],
      ...activeSeries.map((p) => [`active_users_${p.l}`, p.v]), ["source", "sample data (not real users)"]];
    const csv = rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(",")).join("\n") + "\n";
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = `sat1600-analytics-${R}d.csv`; a.click(); URL.revokeObjectURL(a.href);
    audit(E, { action: "an_export", target: `${R}d · ${rows.length - 1} rows` }); toast.success(t("aa_exported"));
  };
  const sel = (v: string, on: (v: string) => void, label: string, opts: [string, string][], w = "w-40") => (
    <Select value={v} onValueChange={on}><SelectTrigger className={`${w} max-sm:w-full`} aria-label={label}><SelectValue /></SelectTrigger>
      <SelectContent>{opts.map(([k, l]) => <SelectItem key={k} value={k}>{l}</SelectItem>)}</SelectContent></Select>
  );
  const sampleTag = <Badge variant="warn" className="text-[10px]">{t("adm_sample")}</Badge>;
  const head = (title: string, d?: string) => (
    <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0"><div><CardTitle>{title}</CardTitle>{d && <p className="mt-0.5 text-xs text-ink-2">{d}</p>}</div>{sampleTag}</CardHeader>
  );
  const accBars = (title: string, items: { v: string; a: number | null }[], key: (v: string) => string) => (
    <Card className="min-w-0">{head(title)}<CardContent className="grid gap-3">{items.map((x) => <MeterRow key={x.v} label={t(key(x.v))} value={x.a} />)}</CardContent></Card>
  );

  return (
    <Guard perm="analytics.view">
      <AdminHead title={t("aa_t")} sub={t("aa_s")} crumb={t("adn_analytics")}>
        <Calendar className="size-4 text-ink-2" aria-hidden />
        {sel(range, setRange, t("adm_range"), ["7", "30", "90"].map((r) => [r, t("mp_last", { n: r })]), "w-44")}
        {can("analytics.export") && <Button variant="outline" onClick={exportCsv}><Download />{t("aa_export")}</Button>}
      </AdminHead>
      <div className="flex flex-wrap items-center gap-2">
        {sel(sub, setSub, t("aa_f_sub"), [["all", t("aa_both")], ["math", t("math")], ["rw", t("rw")]])}
        {sel(lang, setLang, t("as_lang"), [["all", t("aa_all_lang")], ["en", "English"], ["ru", "Русский"], ["uz", "Oʻzbekcha"]])}
        {sel(plan, setPlan, t("asb_plan"), [["all", t("asb_all_plans")], ["free", t("sb_p_free")], ["plus", t("sb_p_plus")], ["pro", t("sb_p_pro")]])}
        <span className="text-sm text-ink-2">{t("aa_n_students", { n: C.length })}</span>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="max-w-full flex-wrap justify-start">
          {["overview", "learning", "accuracy", "mocks", "revenue"].map((x) => <TabsTrigger key={x} value={x}>{t("aa_tab_" + x)}</TabsTrigger>)}
        </TabsList>

        <TabsContent value="overview" className="mt-4 grid gap-4">
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <Kpi kind="sample" icon={<UserPlus />} label={t("adm_k_reg")} value={reg.toLocaleString()} sub={<span className={reg >= regPrev ? "text-green-ink" : "text-err"}>{t("adm_vs_prev", { c: chg(reg, regPrev) })}</span>} />
            <Kpi kind="sample" icon={<Users />} label={t("adm_k_active")} value={active.toLocaleString()} sub={t("adm_k_active_d", { n: R })} />
            <Kpi kind="sample" icon={<BookOpenCheck />} label={t("aa_k_comp")} value={fmt(pct(comp.done, learners.length))} sub={t("aa_k_comp_d", { n: live })} />
            <Kpi kind="sample" icon={<Target />} label={t("aa_k_acc")} value={fmt(acc(learners))} sub={t(sub === "all" ? "aa_both" : sub)} />
            <Kpi kind="sample" icon={<ClipboardList />} label={t("aa_k_mocks")} value={mocks.length.toLocaleString()} sub={<span className={mocks.length >= mocksPrev.length ? "text-green-ink" : "text-err"}>{t("adm_vs_prev", { c: chg(mocks.length, mocksPrev.length) })}</span>} />
            <div className="min-w-0 rounded-2xl border border-dashed border-line-2 bg-surface p-4">
              <span className="grid size-10 place-items-center rounded-xl bg-muted text-ink-2"><Wallet className="size-5" /></span>
              <b className="mt-3 block font-display text-[26px] font-extrabold leading-tight text-ink-2">—</b>
              <span className="text-sm font-semibold text-ink-2">{t("aa_k_rev")}</span><small className="mt-0.5 block text-xs text-ink-2">{t("aa_rev_off")}</small>
            </div>
          </div>
          <div className="grid min-w-0 gap-4 xl:grid-cols-3">
            <Card className="min-w-0">{head(t("aa_active_trend"), t(R <= 7 ? "adm_per_day" : "adm_per_week"))}<CardContent><LineChart label={t("aa_active_trend")} points={activeSeries} lo={0} hi={Math.ceil((hi * 1.15) / 40) * 40} width={460} /></CardContent></Card>
            <Card className="min-w-0">{head(t("aa_comp_rate"))}<CardContent className="flex flex-wrap items-center justify-center gap-5">
              <Donut parts={[{ v: comp.done, c: "#078443", l: t("aa_c_done") }, { v: comp.prog, c: "#3BC57B", l: t("aa_c_prog") }, { v: comp.none, c: "#C9DAD0", l: t("aa_c_none") }]} center={fmt(pct(comp.done, learners.length))} sub={t("aa_c_done")} size={140} />
              <ul className="grid gap-1.5 text-sm">{([["done", "#078443"], ["prog", "#3BC57B"], ["none", "#C9DAD0"]] as const).map(([k, c]) => (
                <li key={k} className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: c }} />{t("aa_c_" + k)} <b>{fmt(pct(comp[k], learners.length))}</b></li>))}</ul>
            </CardContent></Card>
            {accBars(t("aa_acc_sub"), [{ v: "math", a: acc(learners, "math") }, { v: "rw", a: acc(learners, "rw") }], (v) => v)}
          </div>
          <div className="grid min-w-0 gap-4 lg:grid-cols-3">
            <Card className="min-w-0">{head(t("aa_mock_perf"), t("aa_mock_perf_d"))}<CardContent className="grid gap-3">
              <MeterRow label={t("rw")} value={(avg(mocks.map((m) => m.rw)) || 0) / 800} right={`${avg(mocks.map((m) => m.rw)) ?? "—"} / 800`} />
              <MeterRow label={t("math")} value={(avg(mocks.map((m) => m.math)) || 0) / 800} right={`${avg(mocks.map((m) => m.math)) ?? "—"} / 800`} />
              <MeterRow label={t("aa_total_est")} value={(avg(scoreVals) || 0) / 1600} right={`${avg(scoreVals) ?? "—"} / 1600`} />
            </CardContent></Card>
            <Card className="min-w-0">{head(t("aa_recent"))}<CardContent><ul className="grid gap-2.5 text-sm">
              {[["aa_r_reg", C.filter((r) => r.s.joined >= now - 6 * DAY).length], ["aa_r_active", learners.filter((r) => r.s.last >= now - 6 * DAY).length], ["aa_r_mocks", mocksIn(now - 6 * DAY, now + DAY).length]].map(([k, v]) => (
                <li key={k as string} className="flex items-center justify-between gap-3 border-b border-line pb-2 last:border-0"><span>{t(k as string)}</span><b>{(v as number).toLocaleString()}</b></li>))}
            </ul></CardContent></Card>
            <Card className="min-w-0 border-green/30 bg-mint/40"><CardHeader><CardTitle className="flex items-center gap-2"><Info className="size-4 text-green-ink" />{t("aa_defs")}</CardTitle></CardHeader>
              <CardContent><dl className="grid gap-2 text-[13px]">{["active", "comp", "acc", "mocks", "rev"].map((k) => (
                <div key={k}><dt className="inline font-bold">{t("aa_def_" + k + "_t")}: </dt><dd className="inline text-ink-2">{t("aa_def_" + k, { n: live })}</dd></div>))}</dl></CardContent></Card>
          </div>
        </TabsContent>

        <TabsContent value="learning" className="mt-4 grid gap-4">
          <Card className="min-w-0">{head(t("aa_retention"), t("aa_retention_d"))}<CardContent className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm"><thead><tr className="text-left text-xs uppercase tracking-wide text-ink-2"><th className="py-2 pr-3">{t("aa_cohort")}</th><th className="px-3 py-2 text-right">{t("aa_size")}</th><th className="px-3 py-2">{t("aa_back")}</th><th className="px-3 py-2">{t("aa_recent14")}</th></tr></thead>
              <tbody>{cohorts.map((c) => (
                <tr key={c.l} className="border-t border-line"><td className="py-2 pr-3 font-semibold">{t("aa_week_of", { d: c.l })}</td><td className="px-3 py-2 text-right">{c.n}</td>
                  <td className="px-3 py-2"><MeterRow label="" value={c.back} /></td><td className="px-3 py-2"><MeterRow label="" value={c.recent} /></td></tr>))}</tbody></table>
          </CardContent></Card>
          <div className="grid min-w-0 gap-4 lg:grid-cols-2">
            <Card className="min-w-0">{head(t("aa_lessons_dist"), t("aa_k_comp_d", { n: live }))}<CardContent>
              <BarChart label={t("aa_lessons_dist")} values={Array.from({ length: live + 1 }, (_, i) => learners.filter((r) => r.L.lessons === i).length)} labels={Array.from({ length: live + 1 }, (_, i) => String(i))} width={400} /></CardContent></Card>
            {accBars(t("aa_comp_lang"), ["en", "ru", "uz"].map((v) => ({ v, a: pct(learners.filter((r) => r.s.lang === v && r.L.lessons >= live).length, learners.filter((r) => r.s.lang === v).length) })), (v) => "aa_lang_" + v)}
          </div>
        </TabsContent>

        <TabsContent value="accuracy" className="mt-4 grid gap-4">
          <div className="grid min-w-0 gap-4 lg:grid-cols-3">
            {accBars(t("aa_acc_sub"), [{ v: "math", a: acc(learners, "math") }, { v: "rw", a: acc(learners, "rw") }], (v) => v)}
            {accBars(t("aa_acc_lang"), by("lang", ["en", "ru", "uz"]), (v) => "aa_lang_" + v)}
            {accBars(t("aa_acc_plan"), by("plan", ["free", "plus", "pro"]), (v) => "sb_p_" + v)}
          </div>
          <Card className="min-w-0">{head(t("aa_acc_hist"), t("aa_acc_hist_d"))}<CardContent>
            <BarChart label={t("aa_acc_hist")} values={hist(accVals, accEdges)} labels={accEdges.slice(0, -1).map((e, i) => `${e}–${accEdges[i + 1]}%`)} width={620} /></CardContent></Card>
        </TabsContent>

        <TabsContent value="mocks" className="mt-4 grid gap-4">
          <div className="grid min-w-0 gap-4 lg:grid-cols-2">
            <Card className="min-w-0">{head(t("aa_mocks_time"), t(R <= 7 ? "adm_per_day" : "adm_per_week"))}<CardContent>
              <BarChart label={t("aa_mocks_time")} values={mockSeries} labels={buckets.map((b, i) => (i % Math.max(1, Math.round(n / 6)) === 0 ? lbl(b.a) : ""))} width={460} /></CardContent></Card>
            <Card className="min-w-0">{head(t("aa_score_hist"), t("aa_score_hist_d"))}<CardContent>
              <BarChart label={t("aa_score_hist")} values={hist(scoreVals, scoreEdges)} labels={scoreEdges.slice(0, -1).map((e, i) => `${e}–${scoreEdges[i + 1]}`)} width={460} /></CardContent></Card>
          </div>
          <p className="text-xs text-ink-2">{t("aa_mocks_note", { n: mocks.length })}</p>
        </TabsContent>

        <TabsContent value="revenue" className="mt-4">
          {can("analytics.revenue") ? (
            <div className="grid gap-4">
              <Card><CardContent className="py-4"><EmptyState icon={<Wallet />} title={t("aa_rev_none")} desc={t("aa_rev_none_d")} /></CardContent></Card>
              {accBars(t("aa_plan_mix"), ["free", "plus", "pro"].map((v) => ({ v, a: pct(C.filter((r) => r.s.plan === v).length, C.length) })), (v) => "sb_p_" + v)}
            </div>
          ) : (
            <Card className="grid place-items-center gap-3 px-6 py-12 text-center"><span className="grid size-12 place-items-center rounded-2xl bg-err-bg text-err"><Lock className="size-6" /></span>
              <b className="text-lg">{t("aa_rev_denied")}</b><p className="max-w-md text-sm text-ink-2">{t("aa_rev_denied_d")}</p></Card>
          )}
        </TabsContent>
      </Tabs>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-warn-line bg-warn-bg px-4 py-3 text-[13px] text-warn-ink">
        <span className="flex items-center gap-2"><Info className="size-4 shrink-0" />{t("aa_sample_banner")}</span>
        <span>{t("adm_fresh", { d: date(now), t: date(Date.now(), { hour: "2-digit", minute: "2-digit" }) })}</span>
      </div>
    </Guard>
  );
}
