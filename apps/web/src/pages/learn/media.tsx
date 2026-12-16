/* Lesson media: the video panel (YouTube, loaded only when played) and real SAT examples from the question bank. */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Eye, Loader2, LogIn, Play, RotateCcw, Sparkles, Video, XCircle } from "lucide-react";
import type { Question } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { aiOn, askTutor } from "@/lib/ai";
import { lcExamples, useLessonVideo, type LcExample } from "@/lib/lcmedia";
import type { Ans } from "@/lib/mocks";
import { BankQuestion, BankText } from "@/components/BankText";
import { stepsOf } from "@/components/MockTutor";
import { SafeMathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Tag } from "../lc/kit";

/* ---------- video ---------- */
export function LessonVideo({ id }: { id: string }) {
  const { t, lang } = useT();
  const v = useLessonVideo(id, lang);
  const [play, setPlay] = useState(false);
  useEffect(() => setPlay(false), [id, v?.yt]);
  if (!v) return null;
  const foreign = !v.custom && lang !== "en";
  return (
    <Card className="min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <Video className="size-4 text-green-ink" />
        <p className="text-[13px] font-bold uppercase tracking-wide text-ink-2">{t("lcv_title")}</p>
        <span className="flex-1" />
        {v.mins && <Tag tone="gray">{t("lc_min", { n: v.mins })}</Tag>}
        {foreign && <Tag tone="blue">{t("lcv_in_en")}</Tag>}
      </div>
      <div className="relative aspect-video w-full bg-black">
        {play ? (
          <iframe className="absolute inset-0 size-full" title={v.title || t("lcv_title")}
            src={`https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0&modestbranding=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        ) : (
          <button className="group absolute inset-0 grid place-items-center" onClick={() => setPlay(true)} aria-label={t("lcv_play") + (v.title ? ": " + v.title : "")}>
            <img src={`https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-80 transition group-hover:opacity-95" />
            <span className="relative grid size-16 place-items-center rounded-full bg-green text-white shadow-lg transition group-hover:scale-105"><Play className="ml-1 size-7 fill-current" /></span>
          </button>
        )}
      </div>
      <div className="grid gap-0.5 px-4 py-3">
        {v.title && <p className="font-semibold leading-snug">{v.title}</p>}
        <p className="text-[12.5px] text-ink-2">{v.ch ? t("lcv_by", { ch: v.ch }) : t("lcv_custom")}{foreign ? " · " + t("lcv_en_note") : ""}</p>
      </div>
    </Card>
  );
}

/* ---------- real SAT examples ---------- */
const DIFF_TONE = { easy: "mint", medium: "gold", hard: "err" } as const;
const norm = (s: string) => s.replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/^\+/, "").toLowerCase();
function num(s: string): number | null {
  const v = norm(s);
  const f = /^(-?\d*\.?\d+)\/(-?\d*\.?\d+)$/.exec(v);
  if (f) return +f[2] === 0 ? null : +f[1] / +f[2];
  return /^-?\d*\.?\d+$/.test(v) ? +v : null;
}
function sprRight(a: string, ex: LcExample) {
  const keys = [...(ex.accept || []), ex.answerDisp || ""].filter(Boolean);
  const n = num(a);
  return keys.some((k) => norm(k) === norm(a) || (n != null && num(k) != null && Math.abs(num(k)! - n) < 1e-9));
}

export function RealExamples({ skill, lessonId }: { skill: string; lessonId: string }) {
  const { t } = useT();
  const { session, ready } = useCloud();
  const signed = !!session && !isSample();
  const [list, setList] = useState<LcExample[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    if (!signed) return;
    let on = true; setList(null); setErr(null);
    lcExamples(skill, lessonId, 3).then((r) => on && setList(r), (e: Error) => on && setErr(e.message));
    return () => { on = false; };
  }, [skill, lessonId, signed]);

  const intro = <p className="text-[14.5px] text-ink-2">{t("lcx_intro")}</p>;
  if (!ready) return <div className="grid place-items-center py-10"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (!signed) return (
    <div className="grid gap-3">{intro}
      <div className="grid place-items-center gap-3 rounded-2xl bg-canvas px-4 py-8 text-center">
        <p className="max-w-md text-[14.5px]">{t("lcx_signin")}</p>
        {cloudOn && <Button asChild className="rounded-full"><Link to="/login"><LogIn />{t("signin")}</Link></Button>}
      </div>
    </div>
  );
  if (err) return <div className="grid gap-3">{intro}<p className="rounded-2xl bg-canvas px-4 py-6 text-center text-ink-2">{t(err === "network" ? "lcx_err_net" : "lcx_err")}</p></div>;
  if (!list) return <div className="grid gap-3">{intro}<div className="grid place-items-center py-10"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div></div>;
  if (!list.length) return <div className="grid gap-3">{intro}<p className="rounded-2xl bg-canvas px-4 py-6 text-center text-ink-2">{t("lcx_none")}</p></div>;
  return (
    <div className="grid min-w-0 gap-4">{intro}
      {list.map((ex, i) => <ExampleCard key={ex.id} ex={ex} n={i + 1} />)}
    </div>
  );
}

function ExampleCard({ ex, n }: { ex: LcExample; n: number }) {
  const { t, lang } = useT();
  const [val, setVal] = useState<Ans | null>(null);
  const [shown, setShown] = useState<null | { mine: boolean; correct: boolean | null }>(null);
  const [ai, setAi] = useState<{ busy: boolean; text?: string; fail?: string }>({ busy: false });
  const answered = val != null && String(val).trim() !== "";
  const check = () => setShown({ mine: true, correct: ex.qtype === "mc" ? val === ex.answer : sprRight(String(val), ex) });
  const reveal = () => setShown({ mine: false, correct: null });
  const again = () => { setVal(null); setShown(null); };
  const ansText = ex.qtype === "mc" && ex.answer != null ? "ABCD"[ex.answer] : ex.answerDisp || ex.accept?.[0] || "";

  const explain = async () => {
    setAi({ busy: true });
    const steps = stepsOf(ex.rationale);
    const q: Question = {
      id: ex.id.slice(0, 80), sub: ex.section, domain: "", skill: "", difficulty: "m",
      stem: ex.stem.slice(0, 4000), passage: ex.stimulus ? ex.stimulus.slice(0, 8000) : undefined,
      choices: ex.qtype === "mc" ? ex.choices ?? [] : [], answer: ex.qtype === "mc" && ex.answer != null ? ex.answer : -1,
      steps: steps.length ? steps : [`The correct answer is ${ansText}.`],
    };
    const r = await askTutor({ q, message: t("lcx_ai_q"), history: [], lang, revealed: true, picked: typeof val === "number" ? val : undefined, answerText: ex.qtype === "spr" ? ansText : undefined });
    setAi("text" in r ? { busy: false, text: r.text } : { busy: false, fail: t("lcx_ai_" + r.fail) });
  };

  return (
    <Card className="grid min-w-0 gap-4 p-5 max-sm:p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-display text-[15px] font-extrabold">{t("lcx_n", { n })}</span>
        {ex.difficulty && <Tag tone={DIFF_TONE[ex.difficulty]}>{t("diff_" + ex.difficulty[0])}</Tag>}
        <Tag tone="gray">{t("lcx_real")}</Tag>
      </div>
      <BankQuestion q={ex} value={val} onChange={shown ? undefined : setVal}
        result={shown ? { correct: !!shown.correct, answer: ex.answer, answerDisp: ex.answerDisp, accept: ex.accept } : undefined} />
      {!shown ? (
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-full" disabled={!answered} onClick={check}><CheckCircle2 />{t("lcx_check")}</Button>
          <Button variant="outline" className="rounded-full" onClick={reveal}><Eye />{t("lcx_show")}</Button>
        </div>
      ) : (
        <div className="grid gap-3">
          <div role="status" className={cn("flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-[14.5px]",
            shown.mine ? (shown.correct ? "bg-mint text-green-ink" : "bg-err-bg text-err") : "bg-canvas")}>
            {shown.mine ? (shown.correct ? <CheckCircle2 className="mt-0.5 size-5 shrink-0" /> : <XCircle className="mt-0.5 size-5 shrink-0" />) : <Eye className="mt-0.5 size-5 shrink-0 text-ink-2" />}
            <span>{shown.mine ? t(shown.correct ? "lcx_right" : "lcx_wrong") + " " : ""}{t("lcx_answer_is")} <b><SafeMathText text={ansText} /></b></span>
          </div>
          {ex.rationale ? (
            <div className="rounded-xl border border-line p-4">
              <p className="mb-1.5 text-[13px] font-bold uppercase tracking-wide text-ink-2">{t("lcx_solution")}</p>
              <BankText text={ex.rationale} />
            </div>
          ) : null}
          {aiOn && (ai.text ? (
            <div className="rounded-xl border border-[#2F6FE4]/30 bg-[#EEF4FF] p-4 dark:bg-[#1d2c44]">
              <p className="mb-1.5 flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wide text-[#2F6FE4]"><Sparkles className="size-4" />{t("lcx_ai_t")}</p>
              <SafeMathText as="div" className="whitespace-pre-line text-[14.5px] leading-relaxed" text={ai.text} />
            </div>
          ) : (
            <div>
              <Button variant="outline" className="rounded-full" disabled={ai.busy} onClick={explain}>
                {ai.busy ? <Loader2 className="animate-spin" /> : <Sparkles />}{t(ex.rationale ? "lcx_ai_more" : "lcx_ai")}
              </Button>
              {ai.fail ? <p role="alert" className="mt-1.5 text-[12.5px] text-err">{ai.fail}</p>
                : !ex.rationale && <p className="mt-1.5 text-[12.5px] text-ink-2">{t("lcx_no_sol")}</p>}
            </div>
          ))}
          {!ex.rationale && !aiOn && <p className="text-[13px] text-ink-2">{t("lcx_no_sol_off")}</p>}
          <div><Button variant="ghost" size="sm" className="rounded-full" onClick={again}><RotateCcw />{t("lcx_again")}</Button></div>
        </div>
      )}
    </Card>
  );
}
