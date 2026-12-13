/* AI-10 Mistake Intelligence: every wrong answer, its evidence and a category the student can correct. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, CheckCircle2, Filter, Lightbulb, Target, XCircle } from "lucide-react";
import { BANK, DAY, fmtClock, MCAT_COLOR, MCATS, mistakeCat, pct, setMistakeCat, SKILL, type MistakeCat, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { TEST_KEY } from "@/lib/exam";
import { EmptyState, LETTERS, Mascot, SubjectBadge } from "@/components/common";
import { Donut, LineChart } from "@/components/charts";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Fl = { sub: "all" | Subject; skill: string; test: string; days: string; cat: "all" | MistakeCat };
const strip = (s: string) => s.replace(/\\\(|\\\)/g, "").replace(/\\[a-z]+/g, "").slice(0, 110);

export default function MistakeIntel() {
  const { t, date } = useT();
  useTitle(t("mi_t"));
  const E = useEngine();
  const [tab, setTab] = useState("list");
  const [f, setF] = useState<Fl>({ sub: "all", skill: "all", test: "all", days: "all", cat: "all" });
  const mocks = E.mockResults();
  const all = E.mistakes().map((m) => ({ ...m, q: BANK[m.qid], ...mistakeCat(E, m) })).filter((m) => m.q);
  const testName = (m: { src: string; mid?: string }) => m.src === "mock" ? `${t(TEST_KEY[mocks.find((x) => x.id === m.mid)?.t || "full"])} · ${date(mocks.find((x) => x.id === m.mid)?.at || 0)}` : t(m.src === "diag" ? "mi_src_diag" : "mi_src_prac");
  const list = all.filter((m) => (f.sub === "all" || m.q.sub === f.sub) && (f.skill === "all" || m.q.skill === f.skill)
    && (f.test === "all" || (f.test === "practice" ? m.src === "practice" : f.test === "diag" ? m.src === "diag" : m.mid === f.test))
    && (f.days === "all" || m.at >= Date.now() - Number(f.days) * DAY) && (f.cat === "all" || m.cat === f.cat));
  const catN = MCATS.map((c) => ({ c, n: list.filter((m) => m.cat === c).length })).filter((x) => x.n);
  const bySkill = Object.entries(list.reduce<Record<string, number>>((a, m) => { a[m.q.skill] = (a[m.q.skill] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
  const top3 = bySkill.slice(0, 3), topShare = list.length ? top3.reduce((a, [, n]) => a + n, 0) / list.length : 0;
  const trend = mocks.slice(0, 5).reverse().map((m, i) => ({ v: m.items.filter((id) => m.ans[id] != null && m.ans[id] !== BANK[id].answer).length, l: `T${i + 1}` }));
  const skills = [...new Set(all.map((m) => m.q.skill))];
  const set = (p: Partial<Fl>) => setF({ ...f, ...p });

  const filters = (
    <Card className="flex flex-wrap items-center gap-2 p-3">
      <Filter className="ml-1 size-4 text-ink-2" />
      {([["sub", [["all", t("all")], ["math", t("math")], ["rw", t("rw_long")]]],
        ["skill", [["all", t("mi_all_skills")], ...skills.map((s) => [s, SKILL[s]?.name || s])]],
        ["test", [["all", t("mi_all_tests")], ["diag", t("mi_src_diag")], ["practice", t("mi_src_prac")], ...mocks.map((m) => [m.id, `${t(TEST_KEY[m.t])} · ${date(m.at)}`])]],
        ["days", [["all", t("mi_any_time")], ["7", t("mi_days", { n: 7 })], ["30", t("mi_days", { n: 30 })]]],
        ["cat", [["all", t("mi_all_cats")], ...MCATS.map((c) => [c, t("mc_" + c)])]]] as [keyof Fl, string[][]][]).map(([k, opts]) => (
        <Select key={k} value={f[k]} onValueChange={(v) => set({ [k]: v } as Partial<Fl>)}>
          <SelectTrigger className="h-9 w-auto min-w-[130px] max-w-[220px] max-sm:w-full max-sm:max-w-none" aria-label={t("mi_f_" + k)}><SelectValue /></SelectTrigger>
          <SelectContent>{opts.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
        </Select>
      ))}
      {JSON.stringify(f) !== JSON.stringify({ sub: "all", skill: "all", test: "all", days: "all", cat: "all" }) &&
        <Button variant="ghost" size="sm" onClick={() => setF({ sub: "all", skill: "all", test: "all", days: "all", cat: "all" })}>{t("mi_clear")}</Button>}
    </Card>
  );

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl"><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{t("mi_t")}</h1><p className="mt-1.5 text-ink-2">{t("mi_s")}</p></div>
        <Mascot name="glasses" className="h-[110px] w-auto max-md:hidden" />
      </div>
      {!all.length ? <Card><EmptyState icon={<CheckCircle2 />} title={t("mi_none_t")} desc={t("mi_none_d")} action={<Button asChild><Link to="/practice">{t("nav_practice")}</Link></Button>} /></Card> : <>
        {filters}
        <Tabs value={tab} onValueChange={setTab} className="min-w-0">
          <TabsList><TabsTrigger value="list">{t("mi_tab_list", { n: list.length })}</TabsTrigger><TabsTrigger value="pat">{t("mi_tab_pat")}</TabsTrigger><TabsTrigger value="topic">{t("mi_tab_topic")}</TabsTrigger><TabsTrigger value="plan">{t("mi_tab_plan")}</TabsTrigger></TabsList>

          <TabsContent value="list" className="mt-4 grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
            <Card className="min-w-0"><CardContent className="pt-5">
              {list.length ? <ul className="grid gap-3">{list.map((m) => (
                <li key={m.qid} className="grid gap-2 rounded-xl border border-line p-4">
                  <div className="flex flex-wrap items-center gap-2 text-sm"><SubjectBadge sub={m.q.sub} /><b className="min-w-[9rem] flex-1">{SKILL[m.q.skill]?.name}</b>
                    {m.times > 1 && <Badge variant="warn">{t("mi_times", { n: m.times })}</Badge>}<span className="text-xs text-ink-2">{testName(m)} · {date(m.at)}</span></div>
                  <p className="line-clamp-2 text-sm text-ink-2"><MathText text={strip(m.q.stem)} /></p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <span className="flex items-center gap-1"><XCircle className="size-4 text-err" />{t("your_ans")}: <b>{LETTERS[m.ch]}</b></span>
                    <span className="flex items-center gap-1"><CheckCircle2 className="size-4 text-green-ink" />{t("qr_correct")}: <b>{LETTERS[m.q.answer]}</b></span>
                    {m.ms > 0 && <span className="text-ink-2">{t("mi_time", { t: fmtClock(m.ms / 1000) })}</span>}
                    <span className="flex-1" />
                    <Select value={m.cat} onValueChange={(v) => setMistakeCat(E, m.qid, v as MistakeCat)}>
                      <SelectTrigger className="h-9 w-52" aria-label={t("an_cat_for", { q: SKILL[m.q.skill]?.name })}><span className="mr-1 size-2.5 shrink-0 rounded-full" style={{ background: MCAT_COLOR[m.cat] }} /><SelectValue /></SelectTrigger>
                      <SelectContent>{MCATS.map((c) => <SelectItem key={c} value={c}>{t("mc_" + c)}</SelectItem>)}</SelectContent>
                    </Select>
                    {m.by === "auto" && <Badge variant="outline">{t("an_auto")}</Badge>}
                    <Button variant="ghost" size="sm" asChild><Link to={`/similar?q=${m.qid}`}>{t("mi_similar")}</Link></Button>
                    <Button variant="outline" size="sm" asChild><Link to={`/solution?q=${m.qid}`}>{t("an_review")}<ArrowRight /></Link></Button>
                  </div>
                </li>))}</ul> : <p className="py-8 text-center text-sm text-ink-2">{t("mi_filtered_none")}</p>}
            </CardContent></Card>
            <Card className="min-w-0 h-fit"><CardHeader><CardTitle>{t("an_cats")}</CardTitle></CardHeader><CardContent>
              {list.length ? <><div className="flex justify-center"><Donut size={150} center={String(list.length)} sub={t("mi_total")} parts={catN.map((x) => ({ v: x.n, c: MCAT_COLOR[x.c], l: t("mc_" + x.c) }))} /></div>
                <ul className="mt-4 grid gap-1.5 text-sm">{catN.map((x) => (
                  <li key={x.c}><button type="button" onClick={() => set({ cat: x.c })} className="flex w-full items-center gap-2 rounded-lg px-1.5 py-1 text-left hover:bg-canvas">
                    <span className="size-2.5 rounded-full" style={{ background: MCAT_COLOR[x.c] }} /><span className="flex-1">{t("mc_" + x.c)}</span><b>{x.n}</b><small className="w-10 text-right text-ink-2">{pct(x.n / list.length)}</small></button></li>))}</ul>
                <p className="mt-3 text-xs text-ink-2">{t("mi_cat_note")}</p></> : <p className="text-sm text-ink-2">—</p>}
            </CardContent></Card>
          </TabsContent>

          <TabsContent value="pat" className="mt-4 grid min-w-0 gap-4 lg:grid-cols-2">
            <Card className="min-w-0"><CardHeader><CardTitle>{t("mi_trend")}</CardTitle><p className="text-sm text-ink-2">{t("mi_trend_d")}</p></CardHeader><CardContent>
              {trend.length >= 2 ? <LineChart points={trend} lo={0} hi={Math.max(5, ...trend.map((x) => x.v)) + 2} label={t("mi_trend")} height={200} width={460} /> : <p className="text-sm text-ink-2">{t("mi_trend_few")}</p>}
            </CardContent></Card>
            <Card className="min-w-0"><CardHeader><CardTitle>{t("mi_repeat")}</CardTitle></CardHeader><CardContent>
              {list.filter((m) => m.times > 1).length ? <ul className="grid gap-2 text-sm">{list.filter((m) => m.times > 1).slice(0, 6).map((m) => (
                <li key={m.qid} className="flex items-center gap-2"><Badge variant="warn">{m.times}×</Badge><span className="min-w-0 flex-1 truncate">{SKILL[m.q.skill]?.name}</span><Link to={`/solution?q=${m.qid}`} className="font-semibold text-green-ink hover:underline">{t("an_review")}</Link></li>))}</ul>
                : <p className="text-sm text-ink-2">{t("mi_repeat_none")}</p>}
            </CardContent></Card>
          </TabsContent>

          <TabsContent value="topic" className="mt-4">
            <Card className="min-w-0"><CardHeader><CardTitle>{t("mi_top")}</CardTitle></CardHeader><CardContent>
              {bySkill.length ? <ul className="grid gap-2">{bySkill.map(([s, n]) => (
                <li key={s} className="flex flex-wrap items-center gap-3 rounded-xl border border-line px-4 py-3 text-sm">
                  <span className="grid size-9 place-items-center rounded-lg bg-mint text-green-ink"><Target className="size-4" /></span>
                  <span className="min-w-0 flex-1"><b>{SKILL[s]?.name}</b><small className="block text-xs text-ink-2">{t("d_" + SKILL[s]?.dom)}</small></span>
                  <Badge variant="err">{t("mi_n_mistakes", { n })}</Badge>
                  <Button variant="outline" size="sm" asChild><Link to={`/ai-practice?skills=${s}&sub=${SKILL[s]?.sub}`}>{t("nav_practice")}<ArrowRight /></Link></Button>
                </li>))}</ul> : <p className="text-sm text-ink-2">{t("mi_filtered_none")}</p>}
            </CardContent></Card>
          </TabsContent>

          <TabsContent value="plan" className="mt-4 grid gap-4">
            {top3.length > 0 && (
              <Card className="flex flex-wrap items-center gap-4 border-green/30 bg-mint/40 p-5">
                <BarChart3 className="size-8 text-green-ink" />
                <p className="min-w-0 flex-1 text-sm"><b>{t("mi_insight_l")}</b> {t("mi_insight", { p: pct(topShare), n: top3.length, s: top3.map(([s]) => SKILL[s]?.name).join(", ") })}</p>
                <Button asChild><Link to={`/ai-practice?skills=${top3.map(([s]) => s).join(",")}&sub=both`}>{t("mi_create_plan")}<ArrowRight /></Link></Button>
              </Card>
            )}
            <Card className="min-w-0"><CardContent className="grid gap-3 pt-5 text-sm">
              {[["concept", "mi_p_concept"], ["calc", "mi_p_calc"], ["misread", "mi_p_misread"], ["time", "mi_p_time"], ["none", "mi_p_none"]].filter(([c]) => list.some((m) => m.cat === c)).map(([c, k]) => (
                <p key={c} className="flex gap-3"><Lightbulb className="mt-0.5 size-5 shrink-0 text-gold" /><span><b>{t("mc_" + c)} ({list.filter((m) => m.cat === c).length})</b><br /><span className="text-ink-2">{t(k)}</span></span></p>))}
              <p className="text-xs text-ink-2">{t("mi_rule_note")}</p>
            </CardContent></Card>
          </TabsContent>
        </Tabs>
      </>}
    </>
  );
}
