/* W-S14 SAT Math and W-S15 SAT Reading & Writing */
import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronDown, Clock, HelpCircle, List, Play, Target, Video } from "lucide-react";
import { DOM, DOMAINS, LESSONS, pct, questions, SKILL, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { IconBox, PageHeader } from "@/components/common";
import { Bar, Crumbs, DomainIcon, LinkRow, SkillDot } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function Course() {
  const { sub: p } = useParams();
  const sub = p as Subject;
  const { t } = useT();
  const loc = useLocation();
  const E = useEngine();
  const [sel, setSel] = useState(() => (loc.hash.slice(1) && DOM[loc.hash.slice(1)] ? loc.hash.slice(1) : DOMAINS[sub]?.[0]?.id));
  useTitle(t(sub === "math" ? "math_t" : "rw_t"));
  useEffect(() => { const h = loc.hash.slice(1); if (h && DOM[h]) { setSel(h); setTimeout(() => document.getElementById(h)?.scrollIntoView({ block: "start" }), 50); } }, [loc.hash]);
  if (sub !== "math" && sub !== "rw") return <Navigate to="/learn" replace />;
  const tone = sub === "math" ? "green" : "purple";
  const atts = E.allAttempts(), dm = E.domainMastery(atts), sm = E.skillMastery(atts);
  const w = E.weakSkills(sub).find((s) => s.dom === sel) || E.weakSkills(sub)[0], wm = sm[w.id];
  const vw = E.viewed().filter((v) => v.type === "skill" && SKILL[v.id]?.sub === sub).slice(0, 3);

  return (
    <>
      <Crumbs items={[{ to: "/learn", label: t("lc_t") }, { label: t(sub === "math" ? "math" : "rw_long") }]} />
      <PageHeader title={t(sub + "_t")} sub={t(sub + "_ds")} mascot={sub === "math" ? "glasses" : "pencil"} />
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[1fr_340px]">
        <div className="grid min-w-0 gap-4 md:grid-cols-2">
          {DOMAINS[sub].map((d) => {
            const m = dm[d.id], ms = d.skills.filter((s) => sm[s.id].mastered).length;
            const nl = LESSONS.filter((l) => SKILL[l.skill].dom === d.id && !l.soon).length, nq = questions((x) => x.domain === d.id).length;
            return (
              <Card key={d.id} id={d.id} className={cn("scroll-mt-24 p-5", d.id === sel && "border-green ring-1 ring-green")}>
                <div className="flex gap-3"><IconBox tone={tone}><DomainIcon name={d.icon} /></IconBox>
                  <div className="min-w-0"><h3 className="font-display text-[17px] font-bold">{t("d_" + d.id)}</h3><p className="text-sm text-ink-2">{t("d_" + d.id + "_d")}</p></div></div>
                <div className="mt-4 flex items-center gap-3"><Bar className="flex-1" value={m.acc} tone={tone} /><b className="text-sm">{m.n ? pct(m.acc) : "–"}</b></div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-2 [&_svg]:size-3.5 [&_span]:flex [&_span]:items-center [&_span]:gap-1">
                  <span><CheckCircle2 />{ms} / {d.skills.length}</span><span><Video />{t("lessons_n", { n: nl })}</span><span><HelpCircle />{t("questions_n", { n: nq })}</span>
                </div>
                <details className="group mt-3 border-t border-line pt-3" open={d.id === sel} onToggle={(e) => { if ((e.target as HTMLDetailsElement).open) setSel(d.id); }}>
                  <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-green-ink">{t("exp_sk")}<ChevronDown className="size-4 transition group-open:rotate-180" /></summary>
                  <ul className="mt-2 grid gap-1">
                    {d.skills.map((s) => { const x = sm[s.id]; return (
                      <li key={s.id}><Link to={`/topic/${s.id}`} className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-mint">
                        <SkillDot mastered={x.mastered} started={x.n > 0} /><span className="flex-1">{s.name}</span>
                        <small className="text-ink-2">{x.n ? pct(x.acc) : t("q_n", { n: questions((q) => q.skill === s.id).length })}</small></Link></li>); })}
                  </ul>
                </details>
              </Card>
            );
          })}
        </div>
        <div className="grid min-w-0 gap-4">
          <Card>
            <CardHeader><CardTitle><Target />{t(sub === "math" ? "rec_topic" : "rec_skill")}</CardTitle></CardHeader>
            <CardContent>
              <h3 className="font-display text-[19px] font-bold">{w.name}</h3>
              <p className="mt-1 text-sm text-ink-2">{t("d_" + w.dom)} · {t("q_n", { n: questions((q) => q.skill === w.id).length })}</p>
              <p className="mt-3 font-bold">{t("mastery")}: {wm.n ? pct(wm.acc) : t("no_data")}</p>
              <Bar className="mt-1.5" value={wm.acc} />
              <div className="mt-4 grid gap-2.5">
                <Button asChild><Link to={`/topic/${w.id}`}>{t("cont_learn")}<ArrowRight /></Link></Button>
                <Button variant="outline" asChild><Link to={`/practice?skill=${w.id}`}><Target />{t("prac_q")}</Link></Button>
              </div>
            </CardContent>
          </Card>
          {sel && DOM[sel] && (
            <Card>
              <CardHeader><CardTitle><List />{t("skills_t", { d: t("d_" + sel) })}</CardTitle></CardHeader>
              <CardContent>
                <ul className="grid gap-1">{DOM[sel].skills.map((s) => (
                  <li key={s.id}><Link to={`/topic/${s.id}`} className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-mint"><SkillDot mastered={sm[s.id].mastered} started={sm[s.id].n > 0} />{s.name}</Link></li>))}</ul>
                <p className="mt-3 text-xs text-ink-2">{t("mastery_rule")}</p>
              </CardContent>
            </Card>
          )}
          {vw.length > 0 && (
            <Card><CardHeader><CardTitle><Clock />{t("recent")}</CardTitle></CardHeader>
              <CardContent className="grid gap-2">{vw.map((v) => <LinkRow key={v.id} to={`/topic/${v.id}`} icon={<Play />} title={SKILL[v.id].name} />)}</CardContent></Card>
          )}
        </div>
      </div>
    </>
  );
}
