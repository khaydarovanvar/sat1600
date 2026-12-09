/* W-S13 Learning Center */
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, BookOpen, Calculator, Clock, HelpCircle, Layers, Play, Search, Sparkles, Target, Video } from "lucide-react";
import { DOMAINS, LES, LESSONS, pct, questions, SKILL, type Mastery, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { IconBox, Note, PageHeader } from "@/components/common";
import { Bar, DomainIcon, Grid, LinkRow } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Sub = Subject | "both";
const status = (m: Mastery) => (m.n === 0 ? "ns" : m.n >= 5 && (m.acc ?? 0) >= 0.8 ? "ms" : "ip");
const ALL = "_all";

export default function Learn() {
  const { t, l3 } = useT();
  useTitle(t("lc_t"));
  const E = useEngine();
  const [params] = useSearchParams();
  const [sub, setSubState] = useState<Sub>((params.get("s") as Sub) || kv.get<Sub>("lcsub", "both"));
  const setSub = (s: Sub) => { setSubState(s); kv.set("lcsub", s); };
  const [q, setQ] = useState(""), [lv, setLv] = useState(ALL), [pg, setPg] = useState(ALL), [du, setDu] = useState(ALL);
  const atts = E.allAttempts(), dm = E.domainMastery(atts);
  const subs: Subject[] = sub === "both" ? ["math", "rw"] : [sub];
  const qs = q.trim().toLowerCase();

  const recs = LESSONS.filter((l) => !l.soon && subs.includes(SKILL[l.skill].sub) && (lv === ALL || l.level === lv) &&
    (du === ALL || (du === "5" ? (l.dur || 0) < 300 : (l.dur || 0) >= 300 && (l.dur || 0) <= 900)))
    .map((l) => <LinkRow key={l.id} to={`/lesson/${l.id}`} icon={<span className="grid size-9 shrink-0 place-items-center rounded-full bg-green text-white [&_svg]:size-4"><Play fill="currentColor" /></span>}
      title={l3(l.title)} meta={`${SKILL[l.skill].name} · ~${t("min_short", { n: Math.max(1, Math.round((l.dur || 0) / 60)) })} · ${t("lv_" + l.level)}`} />);
  if (lv === ALL && du === ALL) subs.forEach((s) => { const w = E.weakSkills(s)[0]; if (w) recs.push(
    <LinkRow key={"w" + s} to={`/practice?skill=${w.id}`} icon={<Target />} title={`${t("prac_set")}: ${w.name}`} meta={t("q_n", { n: questions((x) => x.skill === w.id).length })} />); });
  const vw = E.viewed().map((v) => v.type === "lesson" && LES[v.id]
    ? <LinkRow key={"l" + v.id} to={`/lesson/${v.id}`} icon={<Video />} title={l3(LES[v.id].title)} />
    : v.type === "skill" && SKILL[v.id] ? <LinkRow key={"s" + v.id} to={`/topic/${v.id}`} icon={<Layers />} title={SKILL[v.id].name} /> : null).filter(Boolean).slice(0, 4);

  const filterSel = (id: string, val: string, set: (v: string) => void, opts: [string, string][], label: string) => (
    <Select value={val} onValueChange={set}>
      <SelectTrigger id={id} aria-label={label} className="w-full sm:w-44"><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value={ALL}>{label}</SelectItem>{opts.map(([v, k]) => <SelectItem key={v} value={v}>{t(k)}</SelectItem>)}</SelectContent>
    </Select>
  );

  return (
    <>
      <PageHeader title={t("lc_t")} sub={t("lc_s")} mascot="reading" />
      <Tabs value={sub} onValueChange={(v) => setSub(v as Sub)}>
        <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
          <TabsTrigger value="math"><Calculator />{t("math")}</TabsTrigger>
          <TabsTrigger value="rw"><BookOpen />{t("rw_long")}</TabsTrigger>
          <TabsTrigger value="both"><Layers />{t("both")}</TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-0 flex-1 basis-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <Input type="search" aria-label={t("search")} placeholder={t("lc_search")} value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" />
        </div>
        {filterSel("lv", lv, setLv, [["f", "lv_f"], ["i", "lv_i"], ["a", "lv_a"]], t("f_level"))}
        {filterSel("pg", pg, setPg, [["ns", "pg_ns"], ["ip", "pg_ip"], ["ms", "pg_ms"]], t("f_prog"))}
        {filterSel("du", du, setDu, [["5", "du_5"], ["15", "du_15"]], t("f_dur"))}
      </div>
      {qs && (() => {
        const ms = Object.values(SKILL).filter((s) => subs.includes(s.sub) && (s.name.toLowerCase().includes(qs) || t("d_" + s.dom).toLowerCase().includes(qs)));
        const ml = LESSONS.filter((l) => l3(l.title).toLowerCase().includes(qs));
        return (
          <Card><CardHeader><CardTitle><Search />{t("skill_res")}</CardTitle></CardHeader>
            <CardContent className="grid gap-2">
              {ms.map((s) => <LinkRow key={s.id} to={`/topic/${s.id}`} icon={<Layers />} title={s.name} meta={`${t("d_" + s.dom)} · ${t("q_n", { n: questions((x) => x.skill === s.id).length })}`} />)}
              {ml.map((l) => <LinkRow key={l.id} to={l.soon ? `/topic/${l.skill}` : `/lesson/${l.id}`} icon={<Video />} title={l3(l.title)} meta={SKILL[l.skill].name} />)}
              {!ms.length && !ml.length && <p className="text-sm text-ink-2">{t("no_results")}</p>}
            </CardContent>
          </Card>
        );
      })()}
      <Grid cols={subs.length === 1 ? undefined : 2} className={subs.length === 1 ? "md:grid-cols-1" : ""}>
        {subs.map((s) => {
          const doms = DOMAINS[s].filter((d) => pg === ALL || status(dm[d.id]) === pg);
          return (
            <Card key={s}>
              <CardHeader><CardTitle>{s === "math" ? <Calculator /> : <BookOpen />}{t(s === "math" ? "math_doms" : "rw_doms")}</CardTitle></CardHeader>
              <div className="divide-y divide-line border-t border-line">
                {!doms.length && <p className="p-5 text-sm text-ink-2">{t("no_results")}</p>}
                {doms.map((d) => {
                  const m = dm[d.id], nl = LESSONS.filter((l) => SKILL[l.skill].dom === d.id && !l.soon).length, nq = questions((x) => x.domain === d.id).length;
                  return (
                    <div key={d.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                      <IconBox tone={s === "math" ? "green" : "purple"}><DomainIcon name={d.icon} /></IconBox>
                      <div className="min-w-0 flex-1 basis-48">
                        <b>{t("d_" + d.id)}</b>
                        <small className="block text-ink-2">{t("d_" + d.id + "_d")}</small>
                        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-2 [&_svg]:size-3.5">
                          <span className="flex items-center gap-1"><Video />{t("lessons_n", { n: nl })}</span>
                          <span className="flex items-center gap-1"><HelpCircle />{t("questions_n", { n: nq })}</span>
                          <span>{t("pg_" + status(m))}</span>
                        </div>
                        <div className="mt-2 flex items-center gap-3"><Bar className="flex-1" value={m.acc} tone={s === "math" ? "green" : "purple"} /><b className="text-sm">{m.n ? pct(m.acc) : "–"}</b></div>
                      </div>
                      <Button variant="outline" size="sm" asChild><Link to={`/learn/${s}#${d.id}`}>{t("explore_btn")}<ArrowRight /></Link></Button>
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </Grid>
      <div className="grid min-w-0 gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card><CardHeader><CardTitle><Sparkles />{t("rec_for")}</CardTitle></CardHeader>
          <CardContent className="grid gap-2 sm:grid-cols-2">{recs.length ? recs : <p className="text-sm text-ink-2">{t("no_lessons_f")}</p>}</CardContent></Card>
        <Card><CardHeader><CardTitle><Clock />{t("recent")}</CardTitle></CardHeader>
          <CardContent className="grid gap-2">{vw.length ? vw : <p className="text-sm text-ink-2">{t("none_yet")}</p>}</CardContent></Card>
      </div>
      <Note>{t("lc_note")}</Note>
    </>
  );
}
