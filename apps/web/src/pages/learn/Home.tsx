/* Learning Center home: overall mastery, Smart Path, due revisions, the full curriculum by section and domain. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookMarked, BookOpen, Calculator, CalendarClock, ClipboardCheck, Dumbbell, Library, PlayCircle, Route, Target } from "lucide-react";
import { LC_DOMAINS, LC_SKILL, LC_SLOT, LC_SKILLS, lcDomainMastery, lcDueRevisions, lcMastery, lcSkillsOf, lcSmartPath, type LcSec, type LcStep } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Art, Hero, Meter, Panel, Ring, Seg, Stat, Tag } from "../lc/kit";
import { domPath, lessonPath, meterTone, skillPath, useLc } from "./common";

const STEP_ICON: Record<LcStep["kind"], JSX.Element> = { continue: <PlayCircle />, revise: <CalendarClock />, lesson: <BookOpen />, check: <ClipboardCheck />, practice: <Dumbbell /> };
export const stepTo = (x: LcStep) => (x.kind === "continue" || x.kind === "lesson") && x.lesson ? lessonPath(x.lesson)
  : x.kind === "revise" ? `/learn/p/${x.skill}/rev` : x.kind === "check" ? `/learn/p/${x.skill}/check` : x.kind === "practice" ? `/learn/p/${x.skill}/guided` : skillPath(x.skill);

export function StepCard({ x, first }: { x: LcStep; first?: boolean }) {
  const { t, l3 } = useT();
  const sk = LC_SKILL[x.skill];
  const title = x.lesson ? l3(LC_SLOT[x.lesson].title) : t("lcp_k_" + x.kind, { s: l3(sk.name) });
  return (
    <Card className={cn("flex min-w-0 flex-col gap-3 p-4", first && "border-green/50 ring-1 ring-green/20")}>
      <div className="flex items-start gap-3">
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl [&_svg]:size-[22px]", x.kind === "revise" ? "bg-gold-bg text-gold-ink" : x.kind === "check" ? "bg-[#EAF0FF] text-[#2563EB] dark:bg-[#1d2c44] dark:text-[#8fb4ff]" : "bg-mint text-green-ink")}>{STEP_ICON[x.kind]}</span>
        <div className="min-w-0 flex-1">
          <b className="block text-[15px] leading-snug">{title}</b>
          <span className="text-[13px] text-ink-2">{t("lcp_kind_" + x.kind)} · {l3(sk.name)} · {t("lc_min", { n: x.mins })}</span>
        </div>
      </div>
      <p className="rounded-xl bg-canvas px-3 py-2 text-[13px] text-ink-2"><b className="text-ink">{t("lc_why")} </b>{t(x.why, x.vars)}</p>
      <Button asChild size="sm" className="self-start rounded-full"><Link to={stepTo(x)}>{t(x.kind === "continue" ? "resume" : "lc_start")}<ArrowRight /></Link></Button>
    </Card>
  );
}

export default function LcHome() {
  const { t, l3 } = useT();
  useTitle(t("lc_t"));
  const { s, prior } = useLc();
  const [sec, setSec] = useState<LcSec>("math");
  const path = lcSmartPath(s, prior).slice(0, 3);
  const due = lcDueRevisions(s);
  const all = LC_SKILLS.map((k) => lcMastery(s, k.id));
  const overall = Math.round(all.reduce((a, m) => a + m.m, 0) / all.length);
  const mastered = all.filter((m) => m.level === "mastered").length;
  const lessonsDone = Object.values(s.les).filter((r) => r.done).length;
  const started = all.some((m) => m.n) || lessonsDone > 0;

  return (
    <div className="grid min-w-0 gap-6">
      <Hero title={t("lc_t")} sub={t("lch_sub")} art="r/r-books.webp">
        <div className="flex flex-wrap items-center gap-2">
          {path[0] && <Button asChild className="rounded-full bg-white text-green-ink hover:bg-white/90"><Link to={stepTo(path[0])}>{t(path[0].kind === "continue" ? "lch_continue" : "lch_next")}<ArrowRight /></Link></Button>}
          <Button asChild variant="outline" className="rounded-full border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link to="/learn/library"><Library />{t("lcy_t")}</Link></Button>
          {!started && <Button asChild variant="outline" className="rounded-full border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link to="/diagnostic"><Target />{t("lch_diag")}</Link></Button>}
        </div>
      </Hero>

      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="flex min-w-0 items-center gap-4 p-4"><Ring v={overall} size={74} /><div className="min-w-0"><b className="block text-[15px]">{t("lch_overall")}</b><span className="text-[13px] text-ink-2">{t("lch_overall_s")}</span></div></Card>
        <Stat k={t("lch_mastered")} v={`${mastered}/${LC_SKILLS.length}`} icon={<Target />} />
        <Stat k={t("lch_lessons")} v={lessonsDone} icon={<BookOpen />} tone="blue" />
        <Stat k={t("lch_due")} v={due.length} icon={<CalendarClock />} tone={due.length ? "gold" : "green"} />
      </div>

      <Panel title={t("lch_path")} icon={<Route />} action={<Tag tone="gray" className="max-sm:hidden">{t("lch_path_tag")}</Tag>}>
        {path.length ? <div className="grid min-w-0 gap-3 lg:grid-cols-3">{path.map((x, i) => <StepCard key={x.kind + x.skill + (x.lesson || "")} x={x} first={i === 0} />)}</div>
          : <p className="text-sm text-ink-2">{t("lch_path_done")}</p>}
        <p className="mt-3 text-[13px] text-ink-2">{t("lch_path_note")}</p>
      </Panel>

      <section className="grid min-w-0 gap-4" aria-labelledby="lc-curr">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="lc-curr" className="mr-auto font-display text-[22px] font-extrabold">{t("lch_curriculum")}</h2>
          <Seg value={sec} onChange={setSec} items={[["math", <><Calculator />{t("math")}</>], ["rw", <><BookMarked />{t("rw_long")}</>]]} />
        </div>
        <div className="grid min-w-0 gap-4 md:grid-cols-2">
          {LC_DOMAINS.filter((d) => d.sec === sec).map((d) => {
            const sks = lcSkillsOf(d.id), m = lcDomainMastery(s, sks.map((k) => k.id));
            const ready = sks.reduce((a, k) => a + k.lessons.filter((l) => l.ready).length, 0);
            return (
              <Link key={d.id} to={domPath(d.id)} className="group relative flex min-w-0 flex-col gap-3 overflow-hidden rounded-[22px] border border-line bg-surface p-5 transition hover:border-green/50 hover:shadow-md">
                <Art src={d.art} className="absolute -bottom-2 right-2 h-24 w-auto opacity-90 max-sm:h-16" />
                <div className="min-w-0 pr-24 max-sm:pr-14">
                  <div className="mb-1 flex flex-wrap items-center gap-2"><Tag tone="gray">{t("lch_share", { n: d.share })}</Tag>{ready > 0 ? <Tag>{t("lch_lessons_n", { n: ready })}</Tag> : <Tag tone="gold">{t("lch_soon")}</Tag>}</div>
                  <h3 className="font-display text-[19px] font-extrabold leading-tight">{l3(d.name)}</h3>
                  <p className="mt-1 text-[13.5px] text-ink-2">{l3(d.desc)}</p>
                </div>
                <div className="flex items-center gap-3 pr-24 max-sm:pr-14">
                  <Meter v={m} tone={meterTone(m)} className="flex-1" label={l3(d.name)} />
                  <b className="text-[14px] tabular-nums">{m}%</b>
                </div>
                <span className="text-[13px] text-ink-2">{t("lch_skills_n", { n: sks.length })}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
