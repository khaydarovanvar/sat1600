/* AI-06 Exam analysis. Verified facts are counted from the answers; interpretations are rule-based until the AI server is connected. */
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertTriangle, ArrowRight, CheckCircle2, Circle, ClipboardList, Clock, Flag, Lightbulb, Play, ShieldCheck, Sparkles, Target, XCircle } from "lucide-react";
import { examReport, fmtClock, LESSONS, MCAT_COLOR, MCATS, mistakeCat, pct, setMistakeCat, SKILL, TARGET_MS, type ExamRow, type MistakeCat } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { TEST_KEY } from "@/lib/exam";
import { ConfBadge, EmptyState, Mascot } from "@/components/common";
import { Bar, Crumbs, Table } from "@/components/kit";
import { Donut } from "@/components/charts";
import { TicketDialog } from "@/components/TicketDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const sec = (ms: number) => (ms ? fmtClock(ms / 1000) : "—");

export default function ExamAnalysis() {
  const { t, l3 } = useT();
  useTitle(t("ea_t"));
  const E = useEngine();
  const [sp] = useSearchParams();
  const [tab, setTab] = useState("o"), [report, setReport] = useState(false);
  const all = E.mockResults();
  if (!all.length) return <><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold">{t("ea_t")}</h1>
    <Card><EmptyState icon={<ClipboardList />} title={t("no_mock_t")} desc={t("no_mock_d")} action={<Button asChild><Link to="/mock-lobby">{t("lb_t")}</Link></Button>} /></Card></>;
  const R = all.find((r) => r.id === sp.get("id")) || all[0];
  const rep = examReport(R), T = rep.total, q = `?id=${R.id}`;
  const wrong = rep.rows.filter((r) => r.st === "bad"), un = rep.rows.filter((r) => r.st === "un");
  const cats = wrong.map((r) => ({ r, ...mistakeCat(E, { qid: r.id, ms: r.ms }) }));
  const catN = MCATS.map((c) => ({ c, n: cats.filter((x) => x.cat === c).length })).filter((x) => x.n);
  const top = rep.priorities.slice(0, 3);
  const est = R.est.total ?? R.est.math?.est ?? R.est.rw?.est;
  const strongSec = rep.sec.slice().sort((a, b) => b.acc - a.acc)[0];
  const over = rep.sec.reduce((a, s) => a + s.over, 0);
  const practiceTo = `/ai-practice?skills=${top.map((x) => x.id).join(",")}&sub=${R.t === "full" ? "both" : R.t}`;
  const qLink = (r: ExamRow) => `/exam-question-review${q}&q=${r.id}`;
  const label = (r: ExamRow) => `${r.sub === "math" ? "M" : "RW"}${r.n}`;

  const hyp = [
    { k: "an_h_overall", v: { e: est ?? "—", s: t(strongSec.sub === "math" ? "math" : "rw_long"), a: pct(strongSec.acc) } },
    top[0] ? { k: "an_h_main", v: { s: SKILL[top[0].id]?.name || top[0].id, a: pct(top[0].acc), n: top[0].n } } : { k: "an_h_main_none", v: {} },
    { k: over ? "an_h_time" : un.length ? "an_h_un" : "an_h_steady", v: { n: over || un.length } },
  ];

  const Evidence = (
    <Card className="min-w-0">
      <CardHeader><CardTitle className="flex items-center gap-2"><ShieldCheck className="size-5 text-green-ink" />{t("an_evidence")}</CardTitle><p className="text-sm text-ink-2">{t("an_evidence_d")}</p></CardHeader>
      <CardContent>
        <ul className="grid gap-2 text-sm">
          {[[<ClipboardList key="a" className="text-ink-2" />, "an_total", T.n], [<CheckCircle2 key="b" className="text-green-ink" />, "correct", `${T.ok} (${pct(T.ok / T.n)})`],
            [<XCircle key="c" className="text-err" />, "incorrect", `${T.bad} (${pct(T.bad / T.n)})`], [<Circle key="d" className="text-ink-2" />, "rs_unanswered", `${T.un} (${pct(T.un / T.n)})`],
            [<Clock key="e" className="text-ink-2" />, "an_avg_q", sec(T.avg)], [<Flag key="f" className="text-gold" />, "an_changed", T.changed]].map(([ic, k, v]) => (
            <li key={k as string} className="flex items-center gap-2.5 [&_svg]:size-4"><span aria-hidden>{ic}</span><span className="flex-1">{t(k as string)}</span><b>{v as string}</b></li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
  const Interp = (
    <Card className="min-w-0">
      <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles className="size-5 text-purple" />{t("an_interp")}</CardTitle><p className="text-sm text-ink-2">{t("an_interp_d")}</p></CardHeader>
      <CardContent className="grid gap-3 text-sm">
        {hyp.map((h, i) => <p key={i} className="flex gap-2"><Badge variant="outline" className="h-fit shrink-0">{t("an_hyp")}</Badge><span>{t(h.k, h.v as Record<string, string | number>)}</span></p>)}
      </CardContent>
    </Card>
  );

  return (
    <>
      <Crumbs items={[{ to: "/mock-lobby", label: t("mk_t") }, { to: `/exam-results${q}`, label: t("xr_t") }, { label: t("ea_t") }]} />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl"><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{t("ea_t")}</h1>
          <p className="mt-1.5 text-ink-2">{t("ea_s", { n: t(TEST_KEY[R.t]) })}</p></div>
        <Mascot name="glasses" className="h-[120px] w-auto max-md:hidden" />
      </div>
      <Tabs value={tab} onValueChange={setTab} className="min-w-0">
        <TabsList><TabsTrigger value="o">{t("an_tab_o")}</TabsTrigger><TabsTrigger value="d">{t("an_tab_d")}</TabsTrigger><TabsTrigger value="m">{t("an_tab_m")} ({wrong.length})</TabsTrigger><TabsTrigger value="p">{t("an_tab_p")}</TabsTrigger><TabsTrigger value="r">{t("an_tab_r")}</TabsTrigger></TabsList>

        <TabsContent value="o" className="mt-4 grid min-w-0 gap-4">
          <div className="grid min-w-0 gap-4 lg:grid-cols-2">{Evidence}{Interp}</div>
          <div className="grid min-w-0 gap-4 lg:grid-cols-3">
            <Card className="min-w-0"><CardHeader><CardTitle>{t("an_strengths")}</CardTitle></CardHeader><CardContent>
              {rep.strengths.length ? <ul className="grid gap-2 text-sm">{rep.strengths.slice(0, 4).map((d) => <li key={d.id} className="flex items-center gap-2"><CheckCircle2 className="size-4 shrink-0 text-green-ink" /><span className="flex-1">{t("d_" + d.id)}</span><b>{pct(d.acc)}</b><small className="text-ink-2">({d.ok}/{d.n})</small></li>)}</ul>
                : <p className="text-sm text-ink-2">{t("an_no_strengths")}</p>}</CardContent></Card>
            <Card className="min-w-0"><CardHeader><CardTitle>{t("an_priorities")}</CardTitle></CardHeader><CardContent>
              {top.length ? <ol className="grid gap-2 text-sm">{top.map((d, i) => <li key={d.id} className="flex items-center gap-2"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-purple-bg text-xs font-bold text-purple-ink">{i + 1}</span><span className="flex-1">{SKILL[d.id]?.name}</span><b>{pct(d.acc)}</b><small className="text-ink-2">({d.ok}/{d.n})</small></li>)}</ol>
                : <p className="text-sm text-ink-2">{t("an_no_prior")}</p>}</CardContent></Card>
            <Card className="min-w-0"><CardHeader><CardTitle>{t("an_cats")}</CardTitle></CardHeader><CardContent>
              {wrong.length ? <div className="flex flex-wrap items-center gap-4">
                <Donut size={120} center={String(wrong.length)} sub={t("an_wrong")} parts={catN.map((x) => ({ v: x.n, c: MCAT_COLOR[x.c], l: t("mc_" + x.c) }))} />
                <ul className="grid flex-1 gap-1 text-xs">{catN.map((x) => <li key={x.c} className="flex items-center gap-1.5"><span className="size-2.5 rounded-full" style={{ background: MCAT_COLOR[x.c] }} /><span className="flex-1">{t("mc_" + x.c)}</span><b>{x.n}</b></li>)}</ul>
                <p className="w-full text-xs text-ink-2">{t("an_cats_note")}</p>
              </div> : <p className="text-sm text-ink-2">{t("an_no_wrong")}</p>}</CardContent></Card>
          </div>
          <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <Card className="min-w-0"><CardHeader><CardTitle>{t("an_links")}</CardTitle></CardHeader><CardContent className="grid gap-3 text-sm">
              {([["bad", wrong, <XCircle key="x" className="size-4 text-err" />], ["un", un, <Circle key="u" className="size-4 text-ink-2" />]] as [string, ExamRow[], JSX.Element][]).map(([k, list, ic]) => (
                <div key={k} className="flex flex-wrap items-center gap-2">
                  {ic}<b className="min-w-[150px]">{t(k === "bad" ? "an_wrong_q" : "an_un_q", { n: list.length })}</b>
                  <span className="flex flex-wrap gap-1.5">{list.slice(0, 8).map((r) => <Link key={r.id} to={qLink(r)} className="rounded-md border border-line px-1.5 py-0.5 text-xs font-semibold hover:border-green">{label(r)}</Link>)}
                    {list.length > 8 && <Link to={`/exam-question-review${q}&f=${k}`} className="text-xs font-semibold text-green-ink">+{list.length - 8}</Link>}
                    {!list.length && <span className="text-ink-2">—</span>}</span>
                </div>))}
            </CardContent></Card>
            <Card className="min-w-0 border-warn-line bg-warn-bg/60"><CardHeader><CardTitle className="flex items-center gap-2"><AlertTriangle className="size-5 text-gold" />{t("an_limits")}</CardTitle></CardHeader>
              <CardContent className="text-sm">{t("an_limits_d", { n: T.n })}</CardContent></Card>
          </div>
        </TabsContent>

        <TabsContent value="d" className="mt-4">
          <Card className="min-w-0"><CardContent className="pt-5">
            <Table head={[t("xr_skill"), t("xr_domain"), t("xr_ct"), t("accuracy"), t("xr_conf")]} rows={rep.skills.sort((a, b) => a.acc - b.acc).map((s) => [
              SKILL[s.id]?.name || s.id, t("d_" + (SKILL[s.id]?.dom || "")), `${s.ok} / ${s.n}`,
              <span key="a" className="flex items-center gap-2"><Bar className="w-16" value={s.acc} tone={s.acc < 0.5 ? "err" : s.acc < 0.75 ? "warn" : "green"} />{pct(s.acc)}</span>, <ConfBadge key="c" n={s.n} />])} />
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="m" className="mt-4">
          <Card className="min-w-0"><CardHeader className="flex-row flex-wrap items-start justify-between gap-3 space-y-0"><div><CardTitle>{t("an_tab_m")}</CardTitle><p className="mt-1 text-sm text-ink-2">{t("an_m_d")}</p></div><Button variant="outline" size="sm" asChild><Link to="/mistake-intel">{t("mi_t")}<ArrowRight /></Link></Button></CardHeader><CardContent>
            {wrong.length ? <ul className="grid gap-2">{cats.map(({ r, cat, by }) => (
              <li key={r.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-line p-3 text-sm">
                <b className="w-12">{label(r)}</b><span className="min-w-0 flex-1">{SKILL[r.skill]?.name}<small className="block text-xs text-ink-2">{t("d_" + r.domain)} · {sec(r.ms)}</small></span>
                <Select value={cat} onValueChange={(v) => setMistakeCat(E, r.id, v as MistakeCat)}>
                  <SelectTrigger className="w-48" aria-label={t("an_cat_for", { q: label(r) })}><SelectValue /></SelectTrigger>
                  <SelectContent>{MCATS.map((c) => <SelectItem key={c} value={c}>{t("mc_" + c)}</SelectItem>)}</SelectContent>
                </Select>
                {by === "auto" && <Badge variant="outline">{t("an_auto")}</Badge>}
                <Button variant="ghost" size="sm" asChild><Link to={qLink(r)}>{t("an_review")}<ArrowRight /></Link></Button>
              </li>))}</ul> : <p className="text-sm text-ink-2">{t("an_no_wrong")}</p>}
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="p" className="mt-4 grid min-w-0 gap-4 lg:grid-cols-2">
          <Card className="min-w-0"><CardHeader><CardTitle>{t("xr_pacing")}</CardTitle></CardHeader><CardContent className="grid gap-4 text-sm">
            {rep.sec.map((s) => { const rows = rep.rows.filter((r) => r.sub === s.sub && r.ms), b = (p: string) => rows.filter((r) => r.pace === p).length; return (
              <div key={s.sub}><div className="flex justify-between"><b>{t(s.sub === "math" ? "math" : "rw_long")}</b><span>{t("xr_avg")}: <b>{sec(s.avg)}</b> · {t("xr_target", { t: sec(TARGET_MS[s.sub]) })}</span></div>
                <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-canvas" role="img" aria-label={`${b("ok")} / ${b("slow")} / ${b("over")}`}>
                  {rows.length > 0 && <><span className="bg-green" style={{ width: `${(b("ok") / rows.length) * 100}%` }} /><span className="bg-gold" style={{ width: `${(b("slow") / rows.length) * 100}%` }} /><span className="bg-err" style={{ width: `${(b("over") / rows.length) * 100}%` }} /></>}
                </div>
                <p className="mt-1.5 text-xs text-ink-2">{t("an_pace_split", { a: b("ok"), b: b("slow"), c: b("over") })}</p></div>); })}
          </CardContent></Card>
          <Card className="min-w-0"><CardHeader className="flex-row flex-wrap items-center justify-between gap-3 space-y-0"><CardTitle>{t("an_slowest")}</CardTitle><Button variant="outline" size="sm" asChild><Link to={`/time-analysis${q}`}>{t("tm_t")}<ArrowRight /></Link></Button></CardHeader><CardContent>
            {rep.slowest.length ? <ul className="grid gap-2 text-sm">{rep.slowest.map((r) => <li key={r.id} className="flex items-center gap-2"><Link to={qLink(r)} className="w-12 font-bold text-green-ink hover:underline">{label(r)}</Link><span className="flex-1">{SKILL[r.skill]?.name}</span><b>{sec(r.ms)}</b>{r.st === "ok" ? <CheckCircle2 className="size-4 text-green-ink" /> : r.st === "bad" ? <XCircle className="size-4 text-err" /> : <Circle className="size-4 text-ink-2" />}</li>)}</ul>
              : <p className="text-sm text-ink-2">{t("an_no_time")}</p>}</CardContent></Card>
        </TabsContent>

        <TabsContent value="r" className="mt-4">
          <Card className="min-w-0"><CardHeader><CardTitle>{t("an_plan")}</CardTitle></CardHeader><CardContent>
            <ol className="grid gap-3 text-sm">
              {top.length > 0 && <li className="flex gap-3"><Target className="mt-0.5 size-5 shrink-0 text-green-ink" /><span><b>{t("an_r1", { s: top.map((x) => SKILL[x.id]?.name).join(", ") })}</b><br /><span className="text-ink-2">{t("an_r1_d")}</span></span></li>}
              {wrong.length > 0 && <li className="flex gap-3"><Lightbulb className="mt-0.5 size-5 shrink-0 text-green-ink" /><span><b>{t("an_r2", { n: wrong.length })}</b><br /><span className="text-ink-2">{t("an_r2_d")}</span></span></li>}
              {over > 0 && <li className="flex gap-3"><Clock className="mt-0.5 size-5 shrink-0 text-green-ink" /><span><b>{t("an_r3", { n: over })}</b><br /><span className="text-ink-2">{t("an_r3_d")}</span></span></li>}
              {top[0] && LESSONS.filter((l) => l.skill === top[0].id && !l.soon).slice(0, 1).map((l) => <li key={l.id} className="flex gap-3"><Play className="mt-0.5 size-5 shrink-0 text-green-ink" /><span><b>{t("an_r4")}</b> <Link to={`/lesson/${l.id}`} className="font-semibold text-green-ink hover:underline">{l3(l.title)}</Link></span></li>)}
              {!top.length && !wrong.length && over === 0 && <li className="text-ink-2">{t("an_r_none")}</li>}
            </ol>
          </CardContent></Card>
        </TabsContent>
      </Tabs>

      <div className="flex flex-wrap gap-3">
        <Button size="lg" asChild><Link to={practiceTo}><Play />{t("an_start_ai")}<ArrowRight /></Link></Button>
        <Button size="lg" variant="outline" onClick={() => setReport(true)}><AlertTriangle />{t("hp_report")}</Button>
      </div>
      <TicketDialog open={report} onOpenChange={setReport} report cat="content" subject={t("an_report_subj")} context={`${t(TEST_KEY[R.t])} · ${R.id}`} />
    </>
  );
}

