/* Report for one finished mock attempt: SAT1600 score estimate (Exam Mode) or guided-learning results
 * (AI Companion Mode, kept apart), sections, modules, time, topics, recommendations and a full
 * question review with explanations. Everything comes from mock_review. */
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Calculator, CheckCircle2, ChevronDown, Clock, Info, Loader2, RotateCcw, Sparkles, Target, TrendingUp, XCircle } from "lucide-react";
import { SKILL } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, useCloud } from "@/lib/cloud";
import { mockErr, mockMax, mockReview, mockTitle, type Review, type ReviewQ } from "@/lib/mocks";
import { BankQuestion, BankText } from "@/components/BankText";
import { EmptyState, Mascot, Note } from "@/components/common";
import { Bar } from "@/components/kit";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const answered = (q: ReviewQ) => q.mine != null && q.mine !== "";
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const skillLink = (name: string) => { const s = Object.values(SKILL).find((x) => x.name.toLowerCase() === name.toLowerCase()); return s ? `/practice?skill=${s.id}` : "/practice"; };

export default function MockReport() {
  const { id = "" } = useParams();
  const { t, date } = useT();
  const nav = useNavigate();
  const { session, ready } = useCloud();
  const [r, setR] = useState<Review | null>(null), [err, setErr] = useState("");
  useTitle(r?.title ? `${mockTitle(t, r.title, r.part)} — ${t("mk_report")}` : t("mk_report"));
  useEffect(() => { if (ready && session) mockReview(id).then(setR, (e) => setErr(mockErr(e))); }, [id, ready, session]);
  const all = useMemo(() => r?.stages.flatMap((s, k) => s.questions.map((q, n) => ({ q, k, n, sec: s.sec, module: s.module }))) ?? [], [r]);
  const skills = useMemo(() => {
    const m = new Map<string, { sec: string; dom: string; ok: number; n: number }>();
    for (const { q, sec } of all) {
      const k = q.skill || q.domain || t("mk_other");
      const v = m.get(k) ?? { sec, dom: q.domain, ok: 0, n: 0 };
      v.n++; if (q.correct) v.ok++; m.set(k, v);
    }
    return [...m.entries()].map(([skill, v]) => ({ skill, ...v, p: v.ok / v.n })).sort((a, b) => a.sec.localeCompare(b.sec) || a.p - b.p);
  }, [all, t]);
  const [filter, setFilter] = useState<"all" | "wrong" | "blank">("wrong");
  const [open, setOpen] = useState<string | null>(null);

  if (!cloudOn || (ready && !session)) return <Card><EmptyState icon={<Info />} title={t("mk_signin_t")} desc={t("mk_signin_note")} action={<Button asChild><Link to="/login">{t("signin")}</Link></Button>} /></Card>;
  if (err) return <Card><EmptyState icon={<Info />} title={t("mk_err_t")} desc={t("mk_err_" + err, { defaultValue: t("mk_err_error") })} action={<Button asChild><Link to="/mock-lobby">{t("mk_back_lib")}</Link></Button>} /></Card>;
  if (!r) return <div className="grid place-items-center py-24"><Loader2 className="size-7 animate-spin text-ink-2" aria-label={t("loading")} /></div>;

  const ai = r.mode === "ai";
  const total = all.length, right = all.filter((x) => x.q.correct).length, blank = all.filter((x) => !answered(x.q)).length;
  const weak = skills.filter((s) => s.n >= 2 && s.p < 0.6).sort((a, b) => a.p - b.p).slice(0, 3);
  const strong = skills.filter((s) => s.n >= 2 && s.p >= 0.8).sort((a, b) => b.p - a.p).slice(0, 3);
  const shown = all.filter((x) => filter === "all" || (filter === "wrong" ? !x.q.correct : !answered(x.q)));

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline" size="sm" asChild><Link to="/mock-lobby"><ArrowLeft />{t("mk_back_lib")}</Link></Button>
        <span className="flex-1" />
        <Button variant="outline" size="sm" onClick={() => nav(`/mock-lobby?retake=${r.test}`)}><RotateCcw />{t("mk_retake")}</Button>
      </div>

      {/* Score */}
      <Card className="relative overflow-hidden p-6 max-sm:p-4">
        <div className="flex flex-wrap items-center gap-6">
          <div className="min-w-0 flex-1 basis-[280px]">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-[clamp(22px,2.4vw,30px)] font-extrabold">{r.title ? mockTitle(t, r.title, r.part) : r.test}</h1>
              {ai ? <Badge variant="purple"><Sparkles className="size-3.5" />{t("mk_ai")}</Badge> : <Badge><CheckCircle2 className="size-3.5" />{t("mk_exam")}</Badge>}
            </div>
            <p className="text-sm text-ink-2">{t("mk_done_on", { d: date(r.completed) })}</p>
            {ai ? (
              <>
                <p className="mt-4 font-display text-5xl font-extrabold tabular-nums">{right}<span className="text-2xl text-ink-2">/{total}</span></p>
                <p className="mt-1 text-sm font-semibold">{t("mk_ai_score_lbl")}</p>
                <Note className="mt-3"><Info className="mt-0.5 size-4 shrink-0 text-green-ink" />{t("mk_ai_score_note")}</Note>
              </>
            ) : (
              <>
                <p className="mt-4 font-display text-6xl font-extrabold tabular-nums text-green-ink">{r.result.total}<span className="text-2xl text-ink-2"> / {mockMax(r.part)}</span></p>
                <p className="mt-1 text-sm font-semibold">{t("mk_estimate_lbl")}</p>
                <p className="mt-1 text-xs text-ink-2">{t("mk_estimate_note")}</p>
              </>
            )}
          </div>
          <Mascot name="mk-trophy" w={278} h={243} className="h-[150px] w-auto max-sm:hidden" />
          <div className="grid w-full gap-3 sm:w-auto sm:min-w-[280px]">
            {r.result.sections.map((s) => (
              <div key={s.sec} className="rounded-2xl border border-line p-4">
                <div className="flex items-center gap-2 text-sm font-bold">{s.sec === "math" ? <Calculator className="size-4 text-green-ink" /> : <BookOpen className="size-4 text-green-ink" />}{t(s.sec === "math" ? "math" : "rw_long")}</div>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  {!ai && <b className="font-display text-3xl tabular-nums">{s.scaled}</b>}
                  <span className="text-sm text-ink-2">{t("mk_raw", { r: s.raw, n: s.total })}</span>
                </div>
                <Bar className="mt-2" value={s.raw / Math.max(1, s.total)} />
                <p className="mt-1.5 text-xs text-ink-2">{t(s.variant === "hard" ? "mk_m2_hard" : "mk_m2_easy")}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Modules and time */}
        <Card className="p-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><Clock className="size-5 text-green-ink" />{t("mk_modules_t")}</h2>
          <ul className="mt-3 grid gap-3">
            {r.stages.map((s, k) => {
              const ok = s.questions.filter((q) => q.correct).length, n = s.questions.length;
              const used = s.secs ?? null, lim = (s.minutes ?? 0) * 60;
              return (
                <li key={k} className="rounded-xl bg-canvas p-3 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <b>{t(s.sec === "math" ? "math" : "rw_long")} — {t("module_n", { n: s.module })}</b>
                    <span className="tabular-nums">{t("mk_raw", { r: ok, n })}</span>
                  </div>
                  <Bar className="mt-2" value={ok / Math.max(1, n)} />
                  {used != null && (
                    <p className="mt-1.5 text-xs text-ink-2">
                      {ai ? t("mk_time_ai", { u: mmss(used) }) : t("mk_time_used", { u: mmss(Math.min(used, lim)), l: mmss(lim) })}
                      {!ai && n > 0 && ` · ${t("mk_per_q", { s: Math.round(Math.min(used, lim) / n) })}`}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-xs text-ink-2">{t("mk_blank_n", { n: blank })}</p>
        </Card>

        {/* Strengths, weaknesses, recommendations */}
        <Card className="p-5">
          <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><Target className="size-5 text-green-ink" />{t("mk_reco_t")}</h2>
          {weak.length ? (
            <ul className="mt-3 grid gap-2">
              {weak.map((s) => (
                <li key={s.skill} className="flex flex-wrap items-center gap-3 rounded-xl border border-err-line bg-err-bg/40 px-3 py-2.5 text-sm">
                  <span className="min-w-0 flex-1"><b>{s.skill}</b><span className="block text-xs text-ink-2">{t("mk_raw", { r: s.ok, n: s.n })}</span></span>
                  <Button asChild size="sm" variant="outline"><Link to={skillLink(s.skill)}>{t("mk_practice")}<ArrowRight /></Link></Button>
                </li>
              ))}
            </ul>
          ) : <p className="mt-2 text-sm text-ink-2">{t("mk_no_weak")}</p>}
          {!!strong.length && (
            <>
              <h3 className="mt-4 flex items-center gap-2 text-sm font-bold"><TrendingUp className="size-4 text-green-ink" />{t("mk_strong_t")}</h3>
              <p className="mt-1 text-sm">{strong.map((s) => s.skill).join(" · ")}</p>
            </>
          )}
          <Button asChild variant="link" className="mt-2 h-auto px-0"><Link to="/solution">{t("mk_ask_ai_plan")}<ArrowRight className="size-4" /></Link></Button>
        </Card>
      </div>

      {/* Topics */}
      <Card className="p-5">
        <h2 className="font-display text-lg font-extrabold">{t("mk_topics_t")}</h2>
        <div className="mt-3 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
          {skills.map((s) => (
            <div key={s.skill} className="text-sm">
              <div className="flex items-center justify-between gap-2"><span className="min-w-0 truncate">{s.skill}</span><span className="shrink-0 tabular-nums text-ink-2">{s.ok}/{s.n}</span></div>
              <Bar className="mt-1" value={s.p} tone={s.p >= 0.8 ? "green" : s.p >= 0.6 ? "warn" : "err"} />
            </div>
          ))}
        </div>
      </Card>

      {/* Question review */}
      <Card className="p-5 max-sm:p-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-extrabold">{t("mk_qreview_t")}</h2>
          <div role="group" aria-label={t("mk_qreview_t")} className="flex flex-wrap gap-1.5">
            {([["wrong", t("mk_f_wrong", { n: total - right })], ["blank", t("mk_f_blank", { n: blank })], ["all", t("mk_f_all", { n: total })]] as const).map(([k, l]) => (
              <Button key={k} size="sm" variant={filter === k ? "default" : "outline"} aria-pressed={filter === k} onClick={() => setFilter(k)}>{l}</Button>
            ))}
          </div>
        </div>
        {!shown.length ? <p className="mt-4 text-sm text-ink-2">{t("mk_none_here")}</p> : (
          <ul className="mt-4 grid gap-2">
            {shown.map(({ q, k, n, sec, module }) => {
              const key = `${k}-${q.id}`, isOpen = open === key;
              return (
                <li key={key} className="rounded-xl border border-line">
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : key)} className="flex w-full items-center gap-3 px-3.5 py-3 text-left text-sm">
                    {q.correct ? <CheckCircle2 className="size-5 shrink-0 text-green-ink" aria-label={t("mk_right")} /> : <XCircle className={cn("size-5 shrink-0", answered(q) ? "text-err" : "text-ink-2")} aria-label={t(answered(q) ? "mk_wrong" : "mk_blank")} />}
                    <span className="shrink-0 font-bold">{t(sec === "math" ? "math" : "rw_short")} M{module} · Q{n + 1}</span>
                    <span className="min-w-0 flex-1 truncate text-ink-2">{q.skill || q.domain}</span>
                    {q.difficulty && <Badge variant={q.difficulty === "hard" ? "err" : q.difficulty === "medium" ? "warn" : "default"} className="max-sm:hidden">{t(q.difficulty === "hard" ? "diff_h" : q.difficulty === "medium" ? "diff_m" : "diff_e")}</Badge>}
                    <ChevronDown className={cn("size-4 shrink-0 transition", isOpen && "rotate-180")} />
                  </button>
                  {isOpen && (
                    <div className="border-t border-line p-4 max-sm:p-3">
                      <BankQuestion q={q} value={q.mine} split={sec === "rw"} result={{ correct: q.correct, answer: q.answer, answerDisp: q.answerDisp, accept: q.accept }} />
                      {!answered(q) && <p className="mt-3 text-sm font-semibold text-warn-ink">{t("mk_left_blank")}</p>}
                      <div className="mt-4 rounded-xl bg-canvas p-4">
                        <h3 className="mb-1 text-sm font-bold">{t("mk_expl")}</h3>
                        {q.rationale ? <BankText text={q.rationale} className="text-sm" /> : <p className="text-sm text-ink-2">{t("mk_no_expl")}</p>}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Card>
      <p className="text-xs text-ink-2">{t("mk_disclaimer")}</p>
    </>
  );
}
