/* Lesson overview → interactive lesson player → lesson completion.
   Explanations, rules, hints and feedback follow the explanation language (changeable for this lesson only);
   English examples, words, dialogues and exercises stay English. Progress and answers are saved as you go. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, CircleDot, Clock, Cloud, Lightbulb, ListChecks, PartyPopper, Play, RotateCcw, Square, Target, XCircle } from "lucide-react";
import { CEFR_CODE, EN_LESSON, EN_PATH, EN_UNIT, EN_LEVEL, XP_EN, enState, finishLesson, lessonRec, saveLesson, type EAns, type EBlock, type ELesson, type Support } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { canSpeak, playLines } from "@/lib/speech";
import { cn } from "@/lib/utils";
import { Bar, Crumbs } from "@/components/kit";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CefrBadge, Explain, ExplainLangSelect, Say, SkillBadge, TrLine, XLTemp, useSupport, useXL } from "@/components/english/xl";
import { Exercise, checkAnswer, correctText } from "@/components/english/Exercise";

export default function EnLessonPage() {
  return <XLTemp><EnLesson /></XLTemp>;
}

const BLOCK_KEY: Record<EBlock["t"], string> = { explain: "eng_b_explain", examples: "eng_b_examples", vocab: "eng_b_vocab", dialog: "eng_b_dialog", mistakes: "eng_b_mistakes", ex: "eng_b_ex" };

function EnLesson() {
  const { t } = useT();
  const { id = "" } = useParams();
  const E = useEngine();
  const L = EN_LESSON[id];
  const slot = EN_PATH.find((p) => p.id === id);
  useTitle(L?.title || slot?.title || "");
  if (!L) return (
    <div className="mx-auto grid max-w-[640px] justify-items-center gap-3 rounded-3xl border border-line bg-surface p-8 text-center shadow-card">
      <img src="./assets/m-pencil.webp" alt="" className="h-[140px] w-auto" />
      <h1 lang="en" className="text-2xl font-extrabold">{slot?.title || t("eng_not_found")}</h1>
      <p className="text-ink-2">{slot ? t("eng_lesson_prep") : t("eng_not_found_d")}</p>
      <Button asChild><Link to={slot ? "/english/unit/" + slot.unit : "/english/path"}><ArrowLeft />{t("back")}</Link></Button>
    </div>
  );
  return <Player key={L.id} L={L} rec0={lessonRec(E, L.id)} />;
}

function Player({ L, rec0 }: { L: ELesson; rec0: ReturnType<typeof lessonRec> }) {
  const { t } = useT();
  const E = useEngine();
  const x = useXL();
  const nav = useNavigate();
  const support = useSupport(L.level);
  const [started, setStarted] = useState(!!rec0.step || Object.keys(rec0.ans).length > 0 || !!rec0.done);
  const [step, setStep] = useState(Math.min(rec0.step, L.blocks.length - 1));
  const [ans, setAns] = useState<Record<string, EAns>>(rec0.ans);
  const [checked, setChecked] = useState<Record<string, boolean>>(rec0.checked);
  const [retry, setRetry] = useState<string[]>(rec0.retry || []);
  const [seen, setSeen] = useState(Math.max(rec0.seen || 0, rec0.step));
  const [finished, setFinished] = useState<null | { right: number; total: number; first: boolean }>(null);
  const [allTr, setAllTr] = useState(support === 0);
  const [saved, setSaved] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const b = L.blocks[step];
  const unit = EN_UNIT[L.unit];
  const exs = useMemo(() => L.blocks.filter((k) => k.t === "ex").length, [L]);
  const rules = (L.blocks.find((k) => k.t === "explain" && k.rules) as Extract<EBlock, { t: "explain" }> | undefined)?.rules || [];

  // autosave
  useEffect(() => {
    if (!started) return;
    saveLesson(E, L.id, { step, ans, checked, retry, seen });
    setSaved(true); const h = setTimeout(() => setSaved(false), 1200); return () => clearTimeout(h);
  }, [step, ans, checked, retry, seen, started]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (n: number) => { setStep(n); setSeen((s) => Math.max(s, n)); top.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const exId = b.t === "ex" ? b.ex.id : "";
  const result = b.t === "ex" && exId in checked && !retry.includes(exId) ? checkAnswer(b.ex, ans[exId]) : undefined;
  const canNext = b.t !== "ex" || result !== undefined;
  const next = () => {
    if (step < L.blocks.length - 1) go(step + 1);
    else { setFinished(finishLesson(E, L)); top.current?.scrollIntoView({ block: "start" }); }
  };

  if (!started) return <Overview L={L} support={support} onStart={() => setStarted(true)} />;
  if (finished) return <Done L={L} r={finished} checked={checked} onReview={() => { setFinished(null); go(0); }}
    onAgain={() => { setAns({}); setChecked({}); setRetry([]); setFinished(null); go(0); }} onNext={(to) => nav(to)} />;

  return (
    <div ref={top} className="grid scroll-mt-24 gap-4">
      <Crumbs items={[{ to: "/english/level/" + L.level, label: `${CEFR_CODE[L.level]} · ${EN_LEVEL[L.level].name}` }, { to: "/english/unit/" + L.unit, label: unit?.title || "" }, { label: L.title }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3"><CefrBadge level={L.level} /><h1 lang="en" className="text-[clamp(20px,2.4vw,28px)] font-extrabold">{L.title}</h1></div>
        <div className="flex items-center gap-2">
          <span aria-live="polite" className={cn("flex items-center gap-1 text-xs font-semibold text-ink-2 transition-opacity", saved ? "opacity-100" : "opacity-0")}><Cloud className="size-3.5" />{t("eng_saved")}</span>
          <ExplainLangSelect />
        </div>
      </div>
      {x.temp && <p className="flex flex-wrap items-center gap-2 rounded-xl border border-gold/40 bg-gold-bg px-3 py-2 text-sm text-gold-ink">{t("eng_xl_temp_on")}<button type="button" className="font-bold underline" onClick={() => x.setTemp(null)}>{t("eng_xl_back")}</button></p>}
      <div className="flex items-center gap-3"><Bar value={((step + 1) / L.blocks.length) * 100} className="flex-1" /><span className="text-xs font-bold text-ink-2">{t("eng_step_of", { n: step + 1, of: L.blocks.length })}</span></div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <Card><CardContent className="grid gap-5 p-6 max-sm:p-4">
          <span className="text-xs font-extrabold uppercase tracking-[.12em] text-green-ink">{x.xt(BLOCK_KEY[b.t])}</span>
          <BlockView b={b} support={allTr ? 0 : support} L={L}
            ex={b.t === "ex" ? { value: ans[exId], result,
              onChange: (v) => setAns({ ...ans, [exId]: v as EAns }),
              onCheck: () => { const ok = checkAnswer(b.ex, ans[exId]); if (!(exId in checked)) setChecked({ ...checked, [exId]: ok }); setRetry(retry.filter((r) => r !== exId)); },
              onRetry: () => { const a = { ...ans }; delete a[exId]; setAns(a); setRetry([...retry, exId]); },
            } : undefined} />
          <div className="flex items-center justify-between gap-2 border-t border-line pt-4">
            <Button variant="outline" onClick={() => go(step - 1)} disabled={step === 0}><ArrowLeft />{t("eng_prev")}</Button>
            <Button onClick={next} disabled={!canNext}>{step === L.blocks.length - 1 ? t("eng_finish") : t("eng_next")}<ArrowRight /></Button>
          </div>
        </CardContent></Card>

        <aside className="grid content-start gap-4">
          <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Target className="size-4 text-green-ink" />{x.xt("eng_goal")}</CardTitle></CardHeader>
            <CardContent><p lang={x.xl} className="text-sm">{x.x3(L.goal)}</p></CardContent></Card>
          {rules.length > 0 && <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><Lightbulb className="size-4 text-gold" />{x.xt("eng_key_points")}</CardTitle></CardHeader>
            <CardContent className="grid gap-2">{rules.map((r, i) => <p key={i} lang={x.xl} className="flex gap-2 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{x.x3(r)}</p>)}</CardContent></Card>}
          <Card><CardHeader><CardTitle className="flex items-center gap-2 text-base"><ListChecks className="size-4 text-green-ink" />{t("eng_steps")}</CardTitle></CardHeader>
            <CardContent className="grid gap-0.5 p-3 pt-0">
              {L.blocks.map((k, i) => {
                const id = k.t === "ex" ? k.ex.id : "", st = k.t === "ex" && id in checked ? (checked[id] ? "ok" : "bad") : null;
                return (
                  <button key={i} type="button" disabled={i > seen} onClick={() => go(i)} aria-current={i === step ? "step" : undefined}
                    className={cn("flex items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm disabled:opacity-40", i === step ? "bg-mint font-bold text-deep-ink" : "hover:bg-canvas")}>
                    {st === "ok" ? <CheckCircle2 className="size-4 text-green-ink" /> : st === "bad" ? <XCircle className="size-4 text-err" /> : i < seen || i === step ? <CircleDot className="size-4 text-green-ink" /> : <span className="size-4 rounded-full border-2 border-line-2" />}
                    <span className="flex-1">{x.xt(BLOCK_KEY[k.t])}{k.t === "ex" ? ` ${L.blocks.slice(0, i + 1).filter((z) => z.t === "ex").length}/${exs}` : ""}</span>
                  </button>
                );
              })}
            </CardContent></Card>
          {x.xl !== "en" && <label className="flex items-center gap-2 rounded-2xl border border-line bg-surface p-3 text-sm font-semibold">
            <input type="checkbox" checked={allTr} onChange={(e) => setAllTr(e.target.checked)} className="size-4 accent-[#078443]" />{t("eng_all_tr")}
          </label>}
        </aside>
      </div>
    </div>
  );
}

function Overview({ L, support, onStart }: { L: ELesson; support: Support; onStart: () => void }) {
  const { t } = useT();
  const x = useXL();
  const words = L.blocks.flatMap((b) => (b.t === "vocab" ? b.words : []));
  const exs = L.blocks.filter((b) => b.t === "ex").length;
  return (
    <div className="grid gap-5">
      <Crumbs items={[{ to: "/english/level/" + L.level, label: `${CEFR_CODE[L.level]} · ${EN_LEVEL[L.level].name}` }, { to: "/english/unit/" + L.unit, label: EN_UNIT[L.unit]?.title || "" }, { label: L.title }]} />
      <section className="grid gap-5 rounded-3xl border border-line bg-surface p-6 shadow-card md:grid-cols-[1fr_auto] max-sm:p-4">
        <div className="grid content-start gap-3">
          <div className="flex flex-wrap items-center gap-2"><CefrBadge level={L.level} /><span className="text-sm font-semibold text-ink-2">{EN_UNIT[L.unit]?.title}</span></div>
          <h1 lang="en" className="text-[clamp(26px,3vw,36px)] font-extrabold leading-tight">{L.title}</h1>
          <p lang={x.xl} className="text-ink">{x.x3(L.goal)}</p>
          <div className="flex flex-wrap gap-1.5">{L.skills.map((s) => <SkillBadge key={s} skill={s} />)}</div>
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-ink-2"><span className="flex items-center gap-1"><Clock className="size-4" />{t("eng_min_n", { n: L.mins })}</span><span className="flex items-center gap-1"><BookOpenText className="size-4" />{t("eng_steps_n", { n: L.blocks.length })}</span><span>{t("eng_ex_n", { n: exs })}</span><span>{t("eng_words_n", { n: words.length })}</span></div>
          <div className="flex flex-wrap items-center gap-2 pt-1"><Button size="lg" onClick={onStart}><Play />{t("eng_start_lesson")}</Button><ExplainLangSelect /></div>
          <p className="text-xs text-ink-2">{t("eng_sup_" + support)} — {t("eng_sup_d_" + support, { l: x.xl === "en" ? "English" : x.xl === "ru" ? "Русский" : "O‘zbekcha" })}</p>
        </div>
        <img src="./assets/m-glasses.webp" alt="" className="h-[190px] w-auto max-md:hidden" />
      </section>
      {words.length > 0 && <Card><CardHeader><CardTitle>{t("eng_you_learn")}</CardTitle></CardHeader><CardContent className="flex flex-wrap gap-2">
        {words.map((w) => <span key={w.w} className="flex items-center gap-1.5 rounded-full bg-mint py-1 pl-3 pr-1 text-sm"><b lang="en">{w.w}</b>{x.tr(w.tr) && <span lang={x.xl} className="text-ink-2">· {x.tr(w.tr)}</span>}<Say text={w.w} className="size-7" /></span>)}
      </CardContent></Card>}
    </div>
  );
}

type ExProps = { value: EAns | undefined; result: boolean | undefined; onChange: (v: EAns | undefined) => void; onCheck: () => void; onRetry: () => void };
function BlockView({ b, support, ex }: { b: EBlock; support: Support; L: ELesson; ex?: ExProps }) {
  const x = useXL();
  const { t } = useT();
  switch (b.t) {
    case "explain": return (
      <div className="grid gap-4">
        <h2 lang={x.xl} className="text-2xl font-extrabold">{x.x3(b.head)}</h2>
        <Explain o={b.body} support={support} className="text-[16px] leading-relaxed" />
        {b.pattern && <p lang="en" className="w-fit rounded-xl bg-deep px-4 py-2.5 font-mono text-[15px] font-bold text-white">{b.pattern}</p>}
        {b.rules && <ul className="grid gap-2">{b.rules.map((r, i) => <li key={i} lang={x.xl} className="flex gap-2 rounded-xl bg-canvas p-3 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{x.x3(r)}</li>)}</ul>}
      </div>
    );
    case "examples": return (
      <ul className="grid gap-2">
        {b.items.map((e, i) => (
          <li key={i} className="flex items-start gap-3 rounded-2xl border border-line p-3">
            <Say text={e.en} />
            <div className="grid flex-1 gap-1">
              <p lang="en" className="text-[17px] font-bold">{e.hl ? hl(e.en, e.hl) : e.en}</p>
              <TrLine tr={e.tr} support={support} />
              {e.note && <p lang={x.xl} className="text-xs text-ink-2">{x.x3(e.note)}</p>}
            </div>
          </li>
        ))}
      </ul>
    );
    case "vocab": return (
      <div className="grid gap-3 sm:grid-cols-2">
        {b.words.map((w) => (
          <div key={w.w} className="grid gap-1.5 rounded-2xl border border-line p-4">
            <div className="flex items-center gap-2"><b lang="en" className="text-xl">{w.w}</b><Say text={w.w} /><span className="ml-auto rounded-full bg-canvas px-2 py-0.5 text-[11px] font-bold text-ink-2">{w.pos}</span></div>
            {w.ipa && <span className="font-mono text-sm text-ink-2">{w.ipa}</span>}
            {x.tr(w.tr) && <span lang={x.xl} className="w-fit rounded-lg bg-mint px-2 py-0.5 text-sm font-bold text-deep-ink">{x.tr(w.tr)}</span>}
            <p lang={x.xl} className="text-sm">{x.x3(w.def)}</p>
            <p className="flex items-start gap-2 text-sm"><Say text={w.ex} className="size-7" /><span lang="en" className="italic">{w.ex}</span></p>
            {w.exTr && <TrLine tr={w.exTr} support={support} className="pl-9" />}
          </div>
        ))}
      </div>
    );
    case "dialog": return <Dialog lines={b.lines} support={support} />;
    case "mistakes": return (
      <ul className="grid gap-3">
        {b.items.map((m, i) => (
          <li key={i} className="grid gap-2 rounded-2xl border border-line p-4">
            <p className="flex flex-wrap items-center gap-2"><XCircle className="size-4 text-err" /><span lang="en" className="font-semibold text-err line-through">{m.wrong}</span><ArrowRight className="size-4 text-ink-2" /><CheckCircle2 className="size-4 text-green-ink" /><span lang="en" className="font-bold text-green-ink">{m.right}</span></p>
            <p lang={x.xl} className="text-sm text-ink">{x.x3(m.why)}</p>
          </li>
        ))}
      </ul>
    );
    case "ex": return ex ? <Exercise ex={b.ex} support={support} value={ex.value} result={ex.result} onChange={ex.onChange} onCheck={ex.onCheck} onRetry={ex.onRetry} /> : <p>{t("eng_b_ex")}</p>;
  }
}

function hl(s: string, part: string): ReactNode {
  const i = s.indexOf(part);
  if (i < 0) return s;
  return <>{s.slice(0, i)}<mark className="rounded bg-gold-bg px-0.5 text-gold-ink">{part}</mark>{s.slice(i + part.length)}</>;
}

function Dialog({ lines, support }: { lines: Extract<EBlock, { t: "dialog" }>["lines"]; support: Support }) {
  const { t } = useT();
  const [cur, setCur] = useState<number | null>(null);
  const ctl = useRef<ReturnType<typeof playLines> | null>(null);
  useEffect(() => () => ctl.current?.stop(), []);
  const play = () => {
    ctl.current?.stop();
    ctl.current = playLines(lines.map((l) => ({ voice: l.voice, text: l.text })), { rate: 0.9, onLine: setCur, onEnd: () => setCur(null), onError: () => setCur(null) });
  };
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-2">
        {cur == null ? <Button onClick={play} disabled={!canSpeak()}><Play />{t("eng_play_dialog")}</Button> : <Button variant="outline" onClick={() => { ctl.current?.stop(); setCur(null); }}><Square />{t("eng_stop")}</Button>}
        <span className="text-xs text-ink-2">{canSpeak() ? t("eng_audio_en") : t("eng_say_none")}</span>
      </div>
      <ul className="grid gap-2">
        {lines.map((l, i) => (
          <li key={i} className={cn("flex gap-3", l.voice === "m" && "flex-row-reverse text-right")}>
            <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-sm font-extrabold text-white", l.voice === "f" ? "bg-green" : "bg-[#2D6FB2]")}>{l.who[0]}</span>
            <div className={cn("grid max-w-[80%] gap-1 rounded-2xl border px-3 py-2", cur === i ? "border-green bg-mint" : "border-line bg-surface")}>
              <small className="font-bold text-ink-2">{l.who}</small>
              <p lang="en" className="font-semibold">{l.text}</p>
              <TrLine tr={l.tr} support={support} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Done({ L, r, checked, onReview, onAgain, onNext }: { L: ELesson; r: { right: number; total: number; first: boolean }; checked: Record<string, boolean>; onReview: () => void; onAgain: () => void; onNext: (to: string) => void }) {
  const { t } = useT();
  const x = useXL();
  const E = useEngine();
  const missed = L.blocks.filter((b) => b.t === "ex" && checked[b.ex.id] === false) as Extract<EBlock, { t: "ex" }>[];
  const words = L.blocks.flatMap((b) => (b.t === "vocab" ? b.words : []));
  const i = EN_PATH.findIndex((p) => p.id === L.id);
  const nxt = EN_PATH.slice(i + 1).find((p) => p.ready && !enState(E).les[p.id]?.done);
  const pct = r.total ? Math.round((r.right / r.total) * 100) : 100;
  return (
    <div className="mx-auto grid w-full max-w-[920px] gap-5">
      <section className="grid items-center gap-5 rounded-3xl bg-gradient-to-br from-deep via-[#075a3a] to-green p-6 text-white shadow-card md:grid-cols-[1fr_auto] max-sm:p-4">
        <div className="grid gap-2">
          <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-white/75"><PartyPopper className="size-4" />{t("eng_done_k")}</span>
          <h1 lang="en" className="text-[clamp(24px,3vw,34px)] font-extrabold text-white">{L.title}</h1>
          <p className="text-white/85">{t("eng_done_score", { r: r.right, n: r.total })}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-bold">{pct}%</span>
            {r.first && <span className="rounded-full bg-gold px-3 py-1 text-sm font-extrabold text-deep">+{XP_EN.lesson} XP</span>}
            <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-bold">{t("eng_words_n", { n: words.length })}</span>
          </div>
        </div>
        <img src="./assets/m-trophy.webp" alt="" className="h-[160px] w-auto max-md:hidden" />
      </section>
      {missed.length > 0 && <Card><CardHeader><CardTitle>{t("eng_review_h")}</CardTitle></CardHeader><CardContent className="grid gap-3">
        {missed.map(({ ex }) => (
          <div key={ex.id} className="grid gap-1 rounded-xl border border-line p-3">
            <p lang="en" className="font-bold">{correctText(ex)}</p>
            <p lang={x.xl} className="text-sm text-ink-2">{x.x3(ex.why)}</p>
          </div>
        ))}
      </CardContent></Card>}
      <div className="flex flex-wrap gap-2">
        {nxt && <Button size="lg" onClick={() => onNext("/english/lesson/" + nxt.id)}>{t("eng_next_lesson")}: <span lang="en">{nxt.title}</span><ArrowRight /></Button>}
        <Button size="lg" variant="outline" onClick={onReview}><BookOpenText />{t("eng_review_lesson")}</Button>
        <Button size="lg" variant="outline" onClick={onAgain}><RotateCcw />{t("eng_again")}</Button>
        <Button size="lg" variant="ghost" asChild><Link to="/english">{t("eng_nav_dash")}</Link></Button>
      </div>
    </div>
  );
}
