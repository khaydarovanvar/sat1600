/* W-S28 Progress analytics */
import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ClipboardList, Clock, Crown, Layers, Lightbulb, LineChart as LineIcon, Target, TrendingUp } from "lucide-react";
import { BANK, byDomain, bySub, DOM, fmtClock, pct, weekStart } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { EmptyState, PageHeader, StatCard } from "@/components/common";
import { Bar, Grid, Table, TLink } from "@/components/kit";
import { BarChart, Donut, LineChart } from "@/components/charts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockName } from "./MockResults";

export default function Analytics() {
  const { t, date } = useT();
  useTitle(t("an_t"));
  const E = useEngine();
  const [sp] = useSearchParams();
  const [rg, setRg] = useState("30"), [sub, setSub] = useState("both");
  const mocksRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (sp.get("tab") === "mocks") setTimeout(() => mocksRef.current?.scrollIntoView({ block: "start" }), 60); }, [sp]);
  const all = E.allAttempts();
  const head = <PageHeader title={t("an_t")} sub={t("an_s")}><Button variant="outline" asChild><Link to="/progress"><TrendingUp />{t("mp_open")}</Link></Button></PageHeader>;
  if (!all.length) return <>{head}<Card><EmptyState icon={<LineIcon />} title={t("an_none_t")} desc={t("an_none_d")} action={<Button asChild><Link to="/practice">{t("start_prac")}</Link></Button>} /></Card></>;

  const days = +rg, now = Date.now();
  const atts = all.filter((a) => (!days || now - a.at <= days * 864e5) && (sub === "both" || BANK[a.qid].sub === sub));
  const c = atts.filter((a) => a.ok).length, timed = atts.filter((a) => a.ms > 0);
  const avg = timed.length ? timed.reduce((x, a) => x + a.ms, 0) / timed.length / 1000 : 0, le = E.latestEstimate();
  const pts: { at: number; v: number }[] = [];
  const dr = E.diagResult(); if (dr?.est.total) pts.push({ at: dr.at, v: dr.est.total });
  E.mockResults().forEach((m) => { if (m.est.total) pts.push({ at: m.at, v: m.est.total }); });
  pts.sort((a, b) => a.at - b.at);
  const bs = bySub(atts), tot = atts.length;
  const dm = byDomain(atts), dl = Object.keys(dm).map((id) => ({ id, ...dm[id] })).sort((a, b) => b.acc - a.acc);
  const ws = Array.from({ length: 8 }, (_, j) => { const k = 7 - j, s = weekStart(now - k * 7 * 864e5), e = s.getTime() + 7 * 864e5; return { l: date(s, { month: "short", day: "numeric" }), v: atts.filter((a) => a.at >= s.getTime() && a.at < e).length }; });
  const bk = [0, 0, 0, 0]; timed.forEach((a) => { const s = a.ms / 1000; bk[s < 45 ? 0 : s < 75 ? 1 : s < 105 ? 2 : 3]++; });
  const ms = E.mockResults().filter((m) => !days || now - m.at <= days * 864e5);
  const weak = dl.slice().reverse().find((d) => d.n >= 3);
  const skillFor = (dom: string) => E.weakSkills(DOM[dom].sub).find((s) => s.dom === dom)?.id;

  return (
    <>
      {head}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm"><span>{t("range")}</span>
          <Select value={rg} onValueChange={setRg}><SelectTrigger className="w-40" aria-label={t("range")}><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="7">{t("last7")}</SelectItem><SelectItem value="30">{t("last30")}</SelectItem><SelectItem value="90">{t("last90")}</SelectItem><SelectItem value="0">{t("all_time")}</SelectItem></SelectContent></Select></div>
        <Tabs value={sub} onValueChange={setSub}><TabsList><TabsTrigger value="math">{t("math")}</TabsTrigger><TabsTrigger value="rw">{t("rw_short")}</TabsTrigger><TabsTrigger value="both">{t("both")}</TabsTrigger></TabsList></Tabs>
      </div>
      <Grid cols={4}>
        <StatCard tone="dark" icon={<Crown />} label={t("k_est")} value={<>{le ? le.v : "–"} <small className="text-[15px] font-bold text-[#BDE3CB]">/ 1600</small></>} sub={t("est_unoff")} />
        <StatCard icon={<Target />} label={t("k_acc")} value={atts.length ? pct(c / atts.length) : "–"} sub={t("c_of", { c, n: atts.length })} />
        <StatCard icon={<Layers />} label={t("k_qc")} value={atts.length} sub={t("in_range")} />
        <StatCard icon={<Clock />} label={t("k_avg")} value={timed.length ? fmtClock(avg) : "–"} sub={t("n_q", { n: timed.length })} />
      </Grid>
      <div className="grid min-w-0 gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card><CardHeader><CardTitle><LineIcon />{t("trend")}</CardTitle></CardHeader>
          <CardContent>{pts.length ? <LineChart points={pts.map((p) => ({ v: p.v, l: date(p.at, { month: "short", day: "numeric" }) }))} lo={400} hi={1600} label={t("trend")} /> : <p className="text-ink-2">{t("need_more")}</p>}
            <p className="mt-1 text-xs text-ink-2">{t("trend_src")}</p></CardContent></Card>
        <Card><CardHeader><CardTitle><Target />{t("by_sec")}</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap items-center gap-4">
            <Donut parts={[{ l: t("math"), v: bs.math?.c || 0, c: "#078443" }, { l: t("rw_short"), v: bs.rw?.c || 0, c: "#7C4DDB" }, { l: "–", v: tot - c, c: "#DDE8E2" }]} center={tot ? pct(c / tot) : "–"} sub={t("overall")} />
            <ul className="grid min-w-[150px] flex-1 gap-2 text-sm">{(["math", "rw"] as const).map((s) => (
              <li key={s} className="flex items-center gap-2"><span className={s === "math" ? "size-2.5 rounded-full bg-green" : "size-2.5 rounded-full bg-purple"} /><span className="flex-1">{t(s === "math" ? "math" : "rw_short")}</span><b>{bs[s] ? `${pct(bs[s].acc)} (${bs[s].c}/${bs[s].n})` : "–"}</b></li>))}</ul>
          </CardContent></Card>
      </div>
      <Grid cols={3}>
        <Card><CardHeader><CardTitle>{t("dom_mast")}</CardTitle></CardHeader>
          <CardContent className="grid gap-2.5">{dl.length ? dl.map((d) => (
            <div key={d.id}><div className="flex justify-between gap-2 text-sm">{skillFor(d.id) ? <TLink to={`/practice?skill=${skillFor(d.id)}`} className="font-medium">{t("d_" + d.id)}</TLink> : t("d_" + d.id)}<b>{pct(d.acc)} <span className="font-medium text-ink-2">({d.c}/{d.n})</span></b></div>
              <Bar className="mt-1" value={d.acc} tone={DOM[d.id].sub === "rw" ? "purple" : "green"} /></div>)) : <p className="text-ink-2">{t("need_more")}</p>}</CardContent></Card>
        <Card><CardHeader><CardTitle>{t("q_week")}</CardTitle></CardHeader><CardContent><BarChart values={ws.map((w) => w.v)} labels={ws.map((w) => w.l)} label={t("q_week")} /></CardContent></Card>
        <Card><CardHeader><CardTitle>{t("t_dist")}</CardTitle></CardHeader>
          <CardContent><BarChart values={bk} labels={[t("u_lt", { s: "45s" }), "45–75s", "75–105s", t("u_gt", { s: "105s" })]} label={t("t_dist")} color="#7C4DDB" />
            <p className="text-xs text-ink-2">{t("n_q", { n: timed.length })}</p></CardContent></Card>
      </Grid>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[1.5fr_1fr]">
        <Card ref={mocksRef} id="mocks" className="scroll-mt-24"><CardHeader><CardTitle><ClipboardList />{t("mock_hist")}</CardTitle></CardHeader>
          {ms.length ? <Table head={[t("test"), t("date"), t("score_u"), t("math"), "R&W", ""]} rows={ms.map((m) => [t(mockName(m.t)), date(m.at), <b>{m.est.total || "–"}</b>, m.est.math?.est ?? "–", m.est.rw?.est ?? "–", <TLink to={`/mock-results?id=${m.id}`}>{t("view")}</TLink>])} />
            : <p className="px-5 pb-5 text-sm text-ink-2">{t("no_mock_t")}</p>}</Card>
        {weak && <Card className="border-warn-line bg-warn-bg"><CardHeader><CardTitle className="[&_svg]:text-gold"><Lightbulb />{t("rec_an")}</CardTitle></CardHeader>
          <CardContent><p>{t("rec_an_d", { d: t("d_" + weak.id), p: pct(weak.acc), n: weak.n, s: t(DOM[weak.id].sub === "math" ? "math" : "rw_long") })}</p>
            {skillFor(weak.id) && <Button size="sm" className="mt-3" asChild><Link to={`/practice?skill=${skillFor(weak.id)}`}>{t("prac_dom", { d: t("d_" + weak.id) })}<ArrowRight /></Link></Button>}</CardContent></Card>}
      </div>
    </>
  );
}
