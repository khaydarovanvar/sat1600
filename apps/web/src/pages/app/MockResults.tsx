/* W-S25 Mock test results */
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle, ArrowRight, BookOpen, Calculator, Calendar, Check, CheckCircle2, ClipboardList, Clock, RefreshCw, Search, Sparkles, Target, Timer } from "lucide-react";
import { BANK, byDomain, DOM, DOMAINS, fmtClock, METHOD, pct, SKILL, type MockType, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { EmptyState, IconBox, LETTERS, PageHeader, SubjectBadge, SubjectIcon } from "@/components/common";
import { Bar, CheckList, Grid, Table, TLink } from "@/components/kit";
import { SessionCelebration } from "@/components/Mascot";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const mockName = (x: MockType) => (x === "full" ? "full_sat" : x === "math" ? "math_only" : "rw_only");

export default function MockResults() {
  const { t, date } = useT();
  useTitle(t("mr2_t"));
  const E = useEngine();
  const [sp, setSp] = useSearchParams();
  const [rev, setRev] = useState(false), [modal, setModal] = useState<null | "method" | "ai">(null);
  const all = E.mockResults();
  const head = (extra?: JSX.Element) => <PageHeader title={t("mr2_t")} sub={t("mr2_s")}>{extra}</PageHeader>;
  if (!all.length) return <>{head()}<Card><EmptyState icon={<ClipboardList />} title={t("no_mock_t")} desc={t("no_mock_d")} action={<Button asChild><Link to="/mock-tests">{t("start_test")}</Link></Button>} /></Card></>;
  const R = all.find((r) => r.id === sp.get("id")) || all[0];
  const e = R.est, one = !e.total, sec: Subject | null = one ? (e.math ? "math" : "rw") : null;
  const dom = byDomain(R.atts), ds = Object.keys(dom).map((id) => ({ id, ...dom[id] }));
  const strong = ds.filter((d) => d.acc >= 0.8).sort((a, b) => b.acc - a.acc), areas = ds.filter((d) => d.acc < 0.7).sort((a, b) => a.acc - b.acc);
  const tm = Object.entries(R.times || {}), avg = tm.length ? tm.reduce((a, [, v]) => a + v, 0) / tm.length / 1000 : 0;
  const slow = tm.slice().sort((a, b) => b[1] - a[1]).slice(0, 3);
  const best = ds.slice().sort((a, b) => b.acc - a.acc);
  const picker = all.length > 1 ? (
    <div className="flex items-center gap-2 text-sm"><span>{t("choose_res")}</span>
      <Select value={R.id} onValueChange={(v) => setSp({ id: v }, { replace: true })}><SelectTrigger className="w-64" aria-label={t("choose_res")}><SelectValue /></SelectTrigger>
        <SelectContent>{all.map((r) => <SelectItem key={r.id} value={r.id}>{t(mockName(r.t))} · {date(r.at)}</SelectItem>)}</SelectContent></Select></div>) : undefined;

  return (
    <>
      {head(picker)}
      {/* The mascot congratulates the finished test using the counts already worked out above. */}
      <SessionCelebration right={R.atts.filter((a) => a.ok).length} total={R.atts.length} className="mx-auto w-full max-w-xl" />
      <div className="grid min-w-0 gap-4 md:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr]">
        <Card className="p-6 md:col-span-2 xl:col-span-1">
          <Badge variant="warn" className="uppercase">{t("unoff_est")}</Badge>
          <div className="mt-2.5 text-sm font-semibold text-ink-2">{t(one ? "sec_est" : "sat_est")}</div>
          <div className="mt-1 font-display text-[56px] font-extrabold leading-none text-deep-ink">{one ? e[sec!]!.est : e.total} <small className="text-xl text-ink-2">/ {one ? 800 : 1600}</small></div>
        </Card>
        {(["rw", "math"] as Subject[]).map((s) => { const x = e[s]; return (
          <Card key={s} className="p-5">
            <div className="flex items-center gap-3"><IconBox size="sm" tone={s === "math" ? "green" : "purple"}><SubjectIcon sub={s} /></IconBox><b>{t(s === "math" ? "math" : "rw_long")}</b></div>
            {x ? <><div className="mt-2.5 font-display text-[32px] font-extrabold">{x.est} <small className="text-sm text-ink-2">/ 800</small></div><Bar value={x.acc} tone={s === "math" ? "green" : "purple"} />
              <p className="mt-2 text-xs text-ink-2">{t("raw_acc", { p: pct(x.acc) })} ({x.c}/{x.n})</p></> : <p className="mt-2.5 text-sm text-ink-2">—</p>}
          </Card>); })}
      </div>
      <Card className="flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 text-sm [&>span]:flex [&>span]:items-center [&>span]:gap-1.5 [&_svg]:size-4 [&_svg]:text-green-ink">
        <span><ClipboardList />{t("test")}: <b>{t(mockName(R.t))}</b></span>
        <span><Clock />{t("duration")}: <b>{fmtClock(R.dur / 1000)}</b></span>
        <span><Calendar />{t("completed_on")}: <b>{date(R.at)}</b></span>
        <span>{t("answered_x", { a: Object.keys(R.ans).length, n: R.items.length })}</span>
        <button type="button" className="ml-auto font-semibold text-green-ink hover:underline" onClick={() => setModal("method")}>{t("method")}</button>
      </Card>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card><CardHeader><CardTitle>{t("sec_break")}</CardTitle></CardHeader>
          <CardContent className="grid gap-6 md:grid-cols-2">
            {(["rw", "math"] as Subject[]).filter((s) => e[s]).map((s) => (
              <div key={s} className="min-w-0">
                <h3 className="mb-2 flex items-center gap-2 font-bold [&_svg]:size-4 [&_svg]:text-green-ink">{s === "math" ? <Calculator /> : <BookOpen />}{t(s === "math" ? "math" : "rw_long")} — {e[s]!.est}</h3>
                <table className="w-full text-sm"><tbody>{DOMAINS[s].map((d) => { const x = dom[d.id], n = R.items.filter((id) => BANK[id].domain === d.id).length; return (
                  <tr key={d.id} className="border-b border-line last:border-0"><td className="py-2 pr-2">{t("d_" + d.id)}</td><td className="py-2 text-right tabular-nums">{x ? x.c : 0} / {n}</td><td className="w-14 py-2 text-right font-bold">{n ? Math.round(((x ? x.c : 0) / n) * 100) + "%" : "–"}</td></tr>); })}</tbody></table>
              </div>))}
          </CardContent></Card>
        <div className="grid min-w-0 gap-4">
          <Card><CardHeader><CardTitle>{t("insights")}</CardTitle></CardHeader>
            <CardContent>
              <h3 className="flex items-center gap-1.5 font-bold text-green-ink"><CheckCircle2 className="size-4" />{t("strengths")}</h3>
              {strong.length ? <CheckList className="mt-2" items={strong.map((d) => ({ key: d.id, icon: <Check className="text-green-ink" />, body: `${t("d_" + d.id)} (${pct(d.acc)})` }))} /> : <p className="mt-1 text-sm text-ink-2">{t("none_yet")}</p>}
              <h3 className="mt-4 flex items-center gap-1.5 font-bold text-err"><AlertCircle className="size-4" />{t("areas")}</h3>
              {areas.length ? <CheckList className="mt-2" items={areas.map((d) => ({ key: d.id, icon: <ArrowRight className="text-err" />, body: <TLink to={`/learn/${DOM[d.id].sub}#${d.id}`}>{t("d_" + d.id)} ({pct(d.acc)})</TLink> }))} /> : <p className="mt-1 text-sm text-ink-2">{t("none_yet")}</p>}
            </CardContent></Card>
          <Card><CardHeader><CardTitle><Timer />{t("pacing")}</CardTitle></CardHeader>
            <CardContent><p>{t("avg_q")}: <b>{fmtClock(avg)}</b></p>
              {slow.length > 0 && <p className="mt-2 text-xs text-ink-2">{t("slowest")}: {slow.map(([id, v], i) => <span key={id}>{i > 0 && ", "}<TLink to={`/solution?q=${id}`}>{id.toUpperCase()}</TLink> ({fmtClock(v / 1000)})</span>)}</p>}</CardContent></Card>
        </div>
      </div>
      <Grid cols={4}>
        <Button aria-expanded={rev} onClick={() => setRev(!rev)}><Search />{t("rev_qs")}</Button>
        <Button variant="outline" onClick={() => setModal("ai")}><Sparkles />{t("ai_an")}</Button>
        <Button variant="outline" asChild><Link to="/planner"><Calendar />{t("build_plan")}</Link></Button>
        <Button variant="outline" asChild><Link to={`/mock-test/${R.t}?new=1`}><RefreshCw />{t("retake")}</Link></Button>
      </Grid>
      {rev && (
        <Card>
          <Table head={["#", t("questions"), t("r_your"), t("r_correct"), t("time_used"), ""]} rows={R.items.map((id, i) => { const q = BANK[id], a = R.ans[id], ok = a === q.answer; return [
            i + 1, <span className="flex flex-wrap items-center gap-2"><SubjectBadge sub={q.sub} /><span className="text-xs text-ink-2">{SKILL[q.skill].name}</span></span>,
            a == null ? <Badge variant="muted">{t("unans")}</Badge> : <Badge variant={ok ? "default" : "err"}>{LETTERS[a]}</Badge>, <b>{LETTERS[q.answer]}</b>,
            <span className="tabular-nums">{fmtClock(((R.times || {})[id] || 0) / 1000)}</span>, <TLink to={`/solution?q=${id}`}>{t("r_sol")}</TLink>]; })} />
        </Card>
      )}
      <Dialog open={!!modal} onOpenChange={(o) => !o && setModal(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t(modal === "ai" ? "ai_an" : "method")}</DialogTitle></DialogHeader>
          {modal === "method" ? <p className="text-sm">{t("method_d", { m: METHOD })}</p> : <>
            <p className="text-sm">{t("ai_an_d")}</p>
            <CheckList items={[
              ...(best.length ? [{ key: "1", icon: <CheckCircle2 className="text-green-ink" />, body: t("auto1", { d: t("d_" + best[0].id), p: pct(best[0].acc) }) },
                { key: "2", icon: <Target className="text-green-ink" />, body: t("auto2", { d: t("d_" + best[best.length - 1].id), p: pct(best[best.length - 1].acc) }) }] : []),
              { key: "3", icon: <Timer className="text-green-ink" />, body: t("auto3", { s: fmtClock(avg) }) }]} />
          </>}
          <DialogFooter><Button onClick={() => setModal(null)}>{t("close")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
