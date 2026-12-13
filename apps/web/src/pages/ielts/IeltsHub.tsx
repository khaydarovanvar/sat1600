/* IELTS Study Hub: short strategy lessons per skill, with read status, then a link to practise. */
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Circle, Clock, Headphones, Lightbulb, Mic, PenLine } from "lucide-react";
import { hubRead, IELTS_LESSONS, LESSON_BY_ID, markLesson, type IeltsSkill } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Note } from "@/components/common";
import { Bar, Crumbs } from "@/components/kit";
import { IeltsHero } from "@/components/ieltsws";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const SK: { k: IeltsSkill; I: typeof Headphones }[] = [{ k: "listening", I: Headphones }, { k: "reading", I: BookOpen }, { k: "writing", I: PenLine }, { k: "speaking", I: Mic }];

export default function IeltsHub() {
  const { id } = useParams();
  return id ? <Lesson id={id} /> : <Hub />;
}

function Hub() {
  const { t } = useT();
  useTitle(t("ie_hub_t"));
  const E = useEngine();
  const [sp, setSp] = useSearchParams();
  const read = hubRead(E);
  const skill = (SK.find((s) => s.k === sp.get("skill"))?.k || null) as IeltsSkill | null;
  const list = IELTS_LESSONS.filter((l) => !skill || l.skill === skill);
  const doneAll = IELTS_LESSONS.filter((l) => read[l.id]).length;
  const next = IELTS_LESSONS.find((l) => !read[l.id]);
  return (
    <div className="grid gap-5">
      <IeltsHero title={t("ie_hub_t")} sub={t("ie_hub_sub")} mascot="ie-read" stat={{ label: t("ie_hub_progress"), value: `${doneAll} / ${IELTS_LESSONS.length}`, sub: t("ie_hub_lessons_read") }}>
        {next && <Button variant="secondary" asChild><Link to={"/ielts/hub/" + next.id}>{doneAll ? t("ie_hub_continue") : t("ie_hub_start")}<ArrowRight /></Link></Button>}
      </IeltsHero>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {SK.map(({ k, I }) => {
          const ls = IELTS_LESSONS.filter((l) => l.skill === k), d = ls.filter((l) => read[l.id]).length;
          return (
            <button key={k} onClick={() => setSp(skill === k ? {} : { skill: k }, { replace: true })} aria-pressed={skill === k} className={cn("grid gap-2 rounded-2xl border bg-surface p-4 text-left shadow-card transition-colors", skill === k ? "border-green ring-2 ring-green/30" : "border-line hover:border-green/50")}>
              <span className="flex items-center gap-2"><I className="size-5 text-green-ink" /><b>{t("ie_sk_" + k)}</b></span>
              <Bar value={ls.length ? d / ls.length : 0} />
              <span className="text-xs text-ink-2">{t("ie_hub_n_of", { a: d, b: ls.length })}</span>
            </button>
          );
        })}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {list.map((l) => {
          const S = SK.find((s) => s.k === l.skill)!;
          return (
            <Link key={l.id} to={"/ielts/hub/" + l.id} className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 shadow-card hover:border-green/50">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-green-ink"><S.I className="size-5" /></span>
              <div className="min-w-0 flex-1">
                <b className="block">{l.title}</b>
                <p className="mt-0.5 line-clamp-2 text-sm text-ink-2">{l.intro}</p>
                <span className="mt-1.5 flex items-center gap-2 text-xs text-ink-2"><Clock className="size-3.5" />{t("ie_n_min", { n: l.minutes })} · {t("ie_sk_" + l.skill)}</span>
              </div>
              {read[l.id] ? <CheckCircle2 className="size-5 shrink-0 text-green-ink" aria-label={t("ie_hub_read")} /> : <Circle className="size-5 shrink-0 text-line" aria-label={t("ie_hub_unread")} />}
            </Link>
          );
        })}
      </div>
      <Note>{t("ie_hub_note")}</Note>
    </div>
  );
}

function Lesson({ id }: { id: string }) {
  const { t } = useT();
  const l = LESSON_BY_ID[id];
  useTitle(l ? l.title : t("ie_hub_t"));
  const E = useEngine();
  if (!l) return <Navigate to="/ielts/hub" replace />;
  const read = !!hubRead(E)[l.id];
  const same = IELTS_LESSONS.filter((x) => x.skill === l.skill);
  const i = same.findIndex((x) => x.id === l.id), nxt = same[i + 1];
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-4">
      <Crumbs items={[{ to: "/ielts", label: t("ie_home_t") }, { to: "/ielts/hub", label: t("ie_hub_t") }, { label: l.title }]} />
      <Card>
        <CardHeader>
          <div className="flex flex-wrap gap-2"><Badge>{t("ie_sk_" + l.skill)}</Badge><Badge variant="muted">{t("ie_n_min", { n: l.minutes })}</Badge><Badge variant="muted">{t("ie_hub_lesson_n", { a: i + 1, b: same.length })}</Badge></div>
          <CardTitle className="mt-2 text-2xl">{l.title}</CardTitle>
          <p className="text-[16px] leading-relaxed text-ink-2">{l.intro}</p>
        </CardHeader>
        <CardContent className="grid gap-4">
          <ul className="grid gap-2.5">
            {l.points.map((p) => <li key={p} className="flex gap-2.5 text-[15.5px] leading-relaxed"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-ink" />{p}</li>)}
          </ul>
          {l.example && <div className="rounded-xl bg-warn-bg p-4 text-[15px] leading-relaxed"><b className="mb-1 flex items-center gap-1.5"><Lightbulb className="size-4" />{t("ie_hub_example")}</b>{l.example}</div>}
          <p className="text-xs text-ink-2">{t("ie_hub_en_note")}</p>
        </CardContent>
      </Card>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button variant="ghost" asChild><Link to="/ielts/hub"><ArrowLeft />{t("ie_hub_all")}</Link></Button>
        <div className="flex flex-wrap gap-2">
          <Button variant={read ? "outline" : "default"} onClick={() => markLesson(E, l.id, !read)} aria-pressed={read}>{read ? <><CheckCircle2 />{t("ie_hub_marked")}</> : t("ie_hub_mark")}</Button>
          <Button variant="outline" asChild><Link to={l.practice}>{t("ie_hub_practise")}<ArrowRight /></Link></Button>
          {nxt && <Button variant="outline" asChild><Link to={"/ielts/hub/" + nxt.id}>{t("ie_hub_next")}<ArrowRight /></Link></Button>}
        </div>
      </div>
    </div>
  );
}
