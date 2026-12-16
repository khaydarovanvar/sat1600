/* Lesson player: sections with explanations, Desmos, worked examples and checks; notes, saving, finish. */
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, Check, CheckCircle2, ClipboardCheck, Dumbbell, FileQuestion, Loader2, NotebookPen, Target, Trophy } from "lucide-react";
import { LC_SKILL, LC_SLOT, lcFinishLesson, lcOpenSection, lcSetNote, lcToggleSaved } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Confetti } from "@/components/reaction";
import { cn } from "@/lib/utils";
import { Panel, Tag } from "../lc/kit";
import { MathText } from "@/components/MathText";
import { LessonVideo, RealExamples } from "./media";
import { Block, Crumb, Rich, fmt, domOf, domPath, lessonPath, skillPath, useLc, useLessonContent } from "./common";

export default function LcLesson() {
  const { id = "" } = useParams();
  const { t, l3 } = useT();
  const { E, s } = useLc();
  const slot = LC_SLOT[id];
  useTitle(slot ? l3(slot.title) : t("lc_t"));
  const { les, err } = useLessonContent(id);
  const rec = s.les[id];
  const [sec, setSec] = useState(() => rec?.sec ?? 0);
  const [finished, setFinished] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [note, setNote] = useState(() => s.notes[id]?.text ?? "");
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => { setSec(s.les[id]?.sec ?? 0); setFinished(false); setNote(s.notes[id]?.text ?? ""); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  // parts: the lesson sections, then "Real SAT examples" (index n), then the summary (n + 1)
  const n = les?.sections.length ?? 0, onEx = !!les && sec === n, onSummary = !!les && sec > n;
  useEffect(() => { if (les && sec < n) lcOpenSection(E, id, sec); }, [les, sec, id]); // eslint-disable-line react-hooks/exhaustive-deps
  // save the note shortly after typing stops
  useEffect(() => { const h = setTimeout(() => { if ((s.notes[id]?.text ?? "") !== note) lcSetNote(E, id, note); }, 600); return () => clearTimeout(h); }, [note]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!slot) return <Navigate to="/learn" replace />;
  const sk = LC_SKILL[slot.skill], d = domOf(slot.skill);
  const ready = sk.lessons.filter((l) => l.ready), idx = ready.findIndex((l) => l.id === id), next = ready[idx + 1];
  const saved = s.saved.includes(id), done = !!rec?.done;
  const go = (k: number) => { setSec(k); top.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const finish = () => { lcFinishLesson(E, id); setFinished(true); };

  const head = (
    <div ref={top} className="scroll-mt-20">
      <Crumb items={[{ to: "/learn", label: t("lc_t") }, { to: domPath(d.id), label: l3(d.name) }, { to: skillPath(sk.id), label: l3(sk.name) }, { label: t("lcl_lesson_n", { n: slot.n + 1 }) }]} />
      <div className="flex flex-wrap items-start gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-[27px] font-extrabold leading-tight tracking-tight max-sm:text-[22px]">{l3(slot.title)}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-[13.5px] text-ink-2"><Tag>{t("lck_" + slot.kind)}</Tag>{t("lc_min", { n: slot.mins })}{done && <Tag tone="mint"><Check />{t("lcl_completed")}</Tag>}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="rounded-full" aria-pressed={saved} onClick={() => lcToggleSaved(E, id)}>{saved ? <BookmarkCheck className="text-green-ink" /> : <Bookmark />}{t(saved ? "lcl_saved" : "lcl_save")}</Button>
          <Button variant="outline" size="sm" className="rounded-full" aria-expanded={noteOpen} onClick={() => setNoteOpen((v) => !v)}><NotebookPen />{t("lcl_notes")}{note.trim() && <span className="size-2 rounded-full bg-green" />}</Button>
        </div>
      </div>
      {noteOpen && (
        <Card className="mt-3 p-3">
          <Textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4} maxLength={4000} placeholder={t("lcl_note_ph")} aria-label={t("lcl_notes")} />
          <p className="mt-1.5 text-[12px] text-ink-2">{t("lcl_note_saved")}</p>
        </Card>
      )}
    </div>
  );

  if (err) return (
    <div className="grid min-w-0 gap-5">{head}
      <Panel><div className="grid place-items-center gap-3 py-8 text-center">
        <p className="max-w-md text-ink-2">{t(slot.ready ? "lcl_load_err" : "lcl_soon")}</p>
        <div className="flex flex-wrap justify-center gap-2">
          <Button asChild className="rounded-full"><Link to={`/learn/p/${sk.id}/guided`}><Dumbbell />{t("lcs_guided")}</Link></Button>
          <Button asChild variant="outline" className="rounded-full"><Link to={skillPath(sk.id)}>{t("lcl_back_skill")}</Link></Button>
        </div>
      </div></Panel>
    </div>
  );
  if (!les) return <div className="grid min-w-0 gap-5">{head}<div className="grid place-items-center py-20"><Loader2 className="size-7 animate-spin text-ink-2" aria-label={t("loading")} /></div></div>;

  const seen = new Set(rec?.seen || []);
  const progress = Math.round((100 * Math.min(sec, n + 1)) / (n + 1));

  return (
    <div className="grid min-w-0 gap-5">
      {head}
      <div className="grid min-w-0 gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="min-w-0 lg:sticky lg:top-[84px] lg:self-start">
          <Card className="p-3">
            <div className="mb-2 flex items-center gap-2 px-1"><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line/70"><div className="h-full rounded-full bg-green transition-all" style={{ width: `${onSummary ? 100 : progress}%` }} /></div><span className="text-[12px] tabular-nums text-ink-2">{onSummary ? 100 : progress}%</span></div>
            <ol className="grid gap-1 max-lg:flex max-lg:overflow-x-auto max-lg:pb-1">
              {les.sections.map((x, k) => (
                <li key={k} className="max-lg:shrink-0">
                  <button onClick={() => go(k)} aria-current={k === sec ? "step" : undefined}
                    className={cn("flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[13.5px] transition max-lg:whitespace-nowrap", k === sec ? "bg-mint font-bold text-green-ink" : "hover:bg-canvas")}>
                    <span className={cn("grid size-6 shrink-0 place-items-center rounded-full text-[12px] font-bold", seen.has(k) && k !== sec ? "bg-green text-white" : k === sec ? "bg-green text-white" : "bg-canvas text-ink-2")}>{seen.has(k) && k !== sec ? <Check className="size-3.5" /> : k + 1}</span>
                    <MathText text={fmt(l3(x.h))} className="min-w-0 flex-1 lg:line-clamp-2" />
                  </button>
                </li>))}
              <li className="max-lg:shrink-0"><button onClick={() => go(n)} aria-current={onEx ? "step" : undefined}
                className={cn("flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[13.5px] transition max-lg:whitespace-nowrap", onEx ? "bg-mint font-bold text-green-ink" : "hover:bg-canvas")}>
                <span className={cn("grid size-6 shrink-0 place-items-center rounded-full", onEx || onSummary ? "bg-green text-white" : "bg-canvas text-ink-2")}><FileQuestion className="size-3.5" /></span>{t("lcx_t")}</button></li>
              <li className="max-lg:shrink-0"><button onClick={() => go(n + 1)} aria-current={onSummary ? "step" : undefined}
                className={cn("flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[13.5px] transition max-lg:whitespace-nowrap", onSummary ? "bg-mint font-bold text-green-ink" : "hover:bg-canvas")}>
                <span className={cn("grid size-6 shrink-0 place-items-center rounded-full", done ? "bg-green text-white" : "bg-canvas text-ink-2")}><Trophy className="size-3.5" /></span>{t("lcl_summary")}</button></li>
            </ol>
          </Card>
          {sec === 0 && (
            <Card className="mt-3 p-4 max-lg:hidden">
              <p className="mb-2 flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-ink-2"><Target className="size-4" />{t("lcl_goals")}</p>
              <ul className="grid gap-1.5">{les.goals.map((g, i) => <li key={i} className="flex gap-2 text-[13.5px]"><Check className="mt-0.5 size-4 shrink-0 text-green-ink" /><Rich text={l3(g)} /></li>)}</ul>
            </Card>
          )}
        </aside>

        <main className="grid min-w-0 content-start gap-5">
          {onEx ? (
            <>
              <Card className="grid min-w-0 gap-5 p-6 max-sm:p-4">
                <p className="text-[13px] font-bold uppercase tracking-wide text-green-ink">{t("lcl_part", { i: n + 1, n: n + 1 })}</p>
                <h2 className="-mt-3 font-display text-[22px] font-extrabold leading-tight">{t("lcx_t")}</h2>
                <RealExamples skill={sk.bank} lessonId={id} />
              </Card>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="outline" className="rounded-full" onClick={() => go(n - 1)}><ArrowLeft />{t("lcl_prev")}</Button>
                <span className="flex-1" />
                <Button className="rounded-full" onClick={() => go(n + 1)}>{t("lcl_to_summary")}<ArrowRight /></Button>
              </div>
            </>
          ) : !onSummary ? (
            <>
              {sec === 0 && (
                <Card className="p-4 lg:hidden">
                  <p className="mb-2 flex items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-ink-2"><Target className="size-4" />{t("lcl_goals")}</p>
                  <ul className="grid gap-1.5">{les.goals.map((g, i) => <li key={i} className="flex gap-2 text-[14px]"><Check className="mt-0.5 size-4 shrink-0 text-green-ink" /><Rich text={l3(g)} /></li>)}</ul>
                </Card>
              )}
              {sec === 0 && <LessonVideo id={id} />}
              <Card className="grid min-w-0 gap-5 p-6 max-sm:p-4">
                <p className="text-[13px] font-bold uppercase tracking-wide text-green-ink">{t("lcl_part", { i: sec + 1, n: n + 1 })}</p>
                <h2 className="-mt-3 font-display text-[22px] font-extrabold leading-tight"><MathText text={fmt(l3(les.sections[sec].h))} /></h2>
                {les.sections[sec].blocks.map((b, k) => <Block key={`${id}-${sec}-${k}`} b={b} lessonId={id} k={`${id.replace(/\W/g, "")}_${sec}_${k}`} />)}
              </Card>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="outline" className="rounded-full" disabled={sec === 0} onClick={() => go(sec - 1)}><ArrowLeft />{t("lcl_prev")}</Button>
                <span className="flex-1" />
                <Button className="rounded-full" onClick={() => go(sec + 1)}>{t(sec === n - 1 ? "lcx_next" : "lcl_next")}<ArrowRight /></Button>
              </div>
            </>
          ) : (
            <Card className="relative grid min-w-0 gap-5 overflow-hidden p-6 max-sm:p-4">
              {finished && <Confetti n={46} />}
              <h2 className="font-display text-[22px] font-extrabold">{t("lcl_summary_t")}</h2>
              <ul className="grid gap-2">{les.summary.map((x, i) => <li key={i} className="flex gap-3 rounded-xl bg-canvas px-3.5 py-2.5 text-[15px]"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-ink" /><Rich text={l3(x)} /></li>)}</ul>
              {!done ? (
                <div className="flex flex-wrap items-center gap-3">
                  <Button className="rounded-full" onClick={finish}><Trophy />{t("lcl_finish")}</Button>
                  <span className="text-[13px] text-ink-2">{t("lcl_finish_s")}</span>
                </div>
              ) : (
                <div className="grid gap-3 rounded-2xl border border-green/40 bg-mint/50 p-4" role="status">
                  <p className="flex items-center gap-2 font-bold"><Trophy className="size-5 text-gold" />{t(finished ? "lcl_done_now" : "lcl_done_before")}</p>
                  <div className="flex flex-wrap gap-2">
                    {next ? <Button asChild className="rounded-full"><Link to={lessonPath(next.id)}>{t("lcl_next_lesson")}<ArrowRight /></Link></Button>
                      : <Button asChild className="rounded-full"><Link to={`/learn/p/${sk.id}/check`}><ClipboardCheck />{t("lcs_check")}</Link></Button>}
                    <Button asChild variant="outline" className="rounded-full"><Link to={`/learn/p/${sk.id}/guided`}><Dumbbell />{t("lcs_guided")}</Link></Button>
                    <Button asChild variant="ghost" className="rounded-full"><Link to={skillPath(sk.id)}>{t("lcl_back_skill")}</Link></Button>
                  </div>
                </div>
              )}
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}
