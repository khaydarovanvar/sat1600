/* AI-05 Mock results: unofficial estimate, raw counts, domains and pacing for one timed test. */
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CalendarDays, CheckCircle2, Circle, ClipboardList, Info, Search, Sparkles, Timer, XCircle } from "lucide-react";
import { confidence, examReport, fmtClock, METHOD, pct, TARGET_MS, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { TEST_KEY } from "@/lib/exam";
import { ConfBadge, EmptyState, IconBox, Mascot, SubjectIcon } from "@/components/common";
import { Bar, Crumbs, Table } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const sec = (ms: number) => (ms ? fmtClock(ms / 1000) : "—");

export default function ExamResults() {
  const { t, date } = useT();
  useTitle(t("xr_t"));
  const E = useEngine();
  const [sp, setSp] = useSearchParams();
  const [method, setMethod] = useState(false);
  const all = E.mockResults();
  if (!all.length) return (
    <>
      <h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold">{t("xr_t")}</h1>
      <Card><EmptyState icon={<ClipboardList />} title={t("no_mock_t")} desc={t("no_mock_d")} action={<Button asChild><Link to="/mock-lobby">{t("lb_t")}</Link></Button>} /></Card>
    </>
  );
  const R = all.find((r) => r.id === sp.get("id")) || all[0];
  const rep = examReport(R), e = R.est;
  const one = R.t !== "full", s1: Subject = R.t === "rw" ? "rw" : "math";
  const big = one ? e[s1]?.est ?? 200 : e.total ?? (e.math?.est || 200) + (e.rw?.est || 200);
  const q = `?id=${R.id}`;
  const subName = (s: Subject) => t(s === "math" ? "math" : "rw_long");

  return (
    <>
      <Crumbs items={[{ to: "/mock-lobby", label: t("mk_t") }, { label: t(TEST_KEY[R.t]) }]} />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{t("xr_t")}</h1>
          <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-2">
            <span className="flex items-center gap-1.5"><CalendarDays className="size-4" />{t("xr_done", { d: date(R.at, { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" }) })}</span>
            <span className="flex items-center gap-1.5"><Timer className="size-4" />{t("xr_dur", { d: fmtClock(R.dur / 1000) })}</span>
          </p>
        </div>
        {all.length > 1 && (
          <Select value={R.id} onValueChange={(v) => setSp({ id: v }, { replace: true })}>
            <SelectTrigger className="w-64 max-sm:w-full" aria-label={t("choose_res")}><SelectValue /></SelectTrigger>
            <SelectContent>{all.map((r) => <SelectItem key={r.id} value={r.id}>{t(TEST_KEY[r.t])} · {date(r.at)}</SelectItem>)}</SelectContent>
          </Select>
        )}
      </div>

      <div className="grid min-w-0 items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
        <Card className="relative overflow-hidden border-0 bg-deep p-7 text-white max-sm:p-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-bold text-deep">{t("xr_badge")}</span>
          <p className="mt-4 font-display text-[64px] font-extrabold leading-none max-sm:text-5xl">{big} <span className="text-2xl font-bold text-white/70">/ {one ? 800 : 1600}</span></p>
          <p className="mt-2 text-white/80">{one ? subName(s1) : t("sat_est")}</p>
        </Card>
        <Card className="flex items-center justify-center p-3 max-lg:hidden"><Mascot name="trophy" className="h-[180px] w-auto" /></Card>
      </div>
      <p className="flex items-start gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm">
        <Info className="mt-0.5 size-4 shrink-0 text-green-ink" />
        <span>{t("xr_method", { v: METHOD })} <button type="button" className="font-semibold text-green-ink hover:underline" onClick={() => setMethod(true)}>{t("xr_how")}</button></span>
      </p>

      <div className={cn("grid min-w-0 gap-4", rep.sec.length > 1 && "md:grid-cols-2")}>
        {rep.sec.map((s) => { const est = e[s.sub]?.est; return (
          <Card key={s.sub} className="p-5">
            <div className="flex items-center gap-3">
              <IconBox tone={s.sub === "math" ? "green" : "purple"}><SubjectIcon sub={s.sub} /></IconBox>
              <div><b className="block">{subName(s.sub)}</b><span className="font-display text-2xl font-extrabold">{est ?? "—"}</span> <span className="text-sm text-ink-2">/ 800</span></div>
            </div>
            <Bar className="mt-4" value={s.acc} tone={s.sub === "math" ? "green" : "purple"} />
            <ul className="mt-3 grid gap-1.5 text-sm">
              <li className="flex items-center gap-2"><CheckCircle2 className="size-4 text-green-ink" /><span className="flex-1">{t("correct")}</span><b>{s.ok}</b></li>
              <li className="flex items-center gap-2"><XCircle className="size-4 text-err" /><span className="flex-1">{t("incorrect")}</span><b>{s.bad}</b></li>
              <li className="flex items-center gap-2"><Circle className="size-4 text-ink-2" /><span className="flex-1">{t("rs_unanswered")}</span><b>{s.un}</b></li>
              <li className="flex items-center gap-2 border-t border-line pt-1.5"><span className="flex-1 font-semibold">{t("accuracy")}</span><b>{pct(s.acc)}</b></li>
            </ul>
          </Card>); })}
      </div>

      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card className="min-w-0">
          <CardHeader><CardTitle>{t("xr_domains")}</CardTitle></CardHeader>
          <CardContent>
            <Table head={[t("xr_domain"), t("xr_ct"), t("accuracy"), t("xr_conf")]} rows={rep.domains.sort((a, b) => (a.sub > b.sub ? 1 : -1)).map((d) => [
              <span key="n" className="flex items-center gap-2"><span className={cn("size-2 shrink-0 rounded-full", d.sub === "math" ? "bg-green" : "bg-purple")} />{t("d_" + d.id)}</span>,
              `${d.ok} / ${d.n}`, <span key="a" className="flex items-center gap-2"><Bar className="w-16" value={d.acc} tone={d.sub === "math" ? "green" : "purple"} />{pct(d.acc)}</span>,
              <ConfBadge key="c" n={d.n} />])} />
            <p className="mt-3 text-xs text-ink-2">{t("xr_conf_note")}</p>
          </CardContent>
        </Card>
        <Card className="min-w-0">
          <CardHeader><CardTitle>{t("xr_pacing")}</CardTitle></CardHeader>
          <CardContent className="grid gap-3 text-sm">
            {rep.sec.map((s) => (
              <div key={s.sub} className="flex items-center justify-between gap-3">
                <span>{subName(s.sub)} <small className="text-ink-2">({t("xr_avg")})</small></span>
                <span className="text-right"><b>{sec(s.avg)}</b> <small className="block text-xs text-ink-2">{t("xr_target", { t: sec(TARGET_MS[s.sub]) })}</small></span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3 border-t border-line pt-3"><span className="font-semibold">{t("xr_overall")}</span><b>{sec(rep.total.avg)}</b></div>
            <p className="text-ink-2">{rep.sec.some((s) => s.over) ? t("xr_over", { n: rep.sec.reduce((a, s) => a + s.over, 0) }) : t("xr_no_over")}</p>
            {confidence(rep.total.n) !== "high" && <p className="text-xs text-ink-2">{t("xr_small")}</p>}
          </CardContent>
        </Card>
      </div>
      <p className="text-xs text-ink-2">{t("xr_module1")}</p>

      <div className="flex flex-wrap gap-3">
        <Button asChild><Link to={`/exam-question-review${q}`}><Search />{t("xr_review")}<ArrowRight /></Link></Button>
        <Button variant="outline" asChild><Link to={`/exam-analysis${q}`}><Sparkles />{t("xr_analysis")}</Link></Button>
        <Button variant="outline" asChild><Link to="/planner"><CalendarDays />{t("xr_plan")}</Link></Button>
      </div>

      <Dialog open={method} onOpenChange={setMethod}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("xr_how")}</DialogTitle><DialogDescription>{t("xr_how_d", { v: METHOD })}</DialogDescription></DialogHeader>
          <ul className="grid gap-1.5 text-sm">{(["math", "rw"] as Subject[]).filter((s) => rep.sec.some((x) => x.sub === s)).map((s) => { const x = rep.sec.find((y) => y.sub === s)!; return (
            <li key={s}>{subName(s)}: 200 + 600 × {pct(x.acc)} = <b>{e[s]?.est ?? "—"}</b></li>); })}</ul>
        </DialogContent>
      </Dialog>
    </>
  );
}
