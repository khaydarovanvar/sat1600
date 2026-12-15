/* Grammar Lab: topics by CEFR level with theory from the lessons, common mistakes,
   a quick drill of the lesson's exercises, and a mastery score. */
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, Dumbbell, Lightbulb, PartyPopper, RotateCcw, XCircle } from "lucide-react";
import {
  CEFR, GRAMMAR, GRAM_TOPIC, XP_EN, checkEx, enState, finishGramRun, gramMastery, gramRec, loadLesson,
  type EAns, type EBlock, type EEx, type ELesson, type GramTopic,
} from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Bar, Crumbs } from "@/components/kit";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CefrBadge, Explain, Say, TrLine, useSupport, useXL } from "@/components/english/xl";
import { Exercise, checkAnswer } from "@/components/english/Exercise";

export function EnGrammar() {
  const { t } = useT();
  useTitle(t("eng_gl_t"));
  const E = useEngine();
  const x = useXL();
  return (
    <div className="grid gap-5">
      <div><h1 className="text-[clamp(24px,3vw,34px)] font-extrabold">{t("eng_gl_t")}</h1><p className="max-w-2xl text-ink-2">{t("eng_gl_sub")}</p></div>
      {CEFR.filter((c) => GRAMMAR.some((g) => g.level === c)).map((c) => (
        <div key={c} className="grid gap-3">
          <CefrBadge level={c} className="justify-self-start" />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {GRAMMAR.filter((g) => g.level === c).map((g) => {
              const m = gramMastery(E, g), r = gramRec(E, g.id), ready = !!g.lesson;
              const inner = (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <b lang="en" className="font-display text-lg leading-tight">{g.title}</b>
                    {!ready && <span className="shrink-0 rounded-full bg-track px-2 py-0.5 text-[11px] font-bold text-ink-2">{t("eng_in_prep")}</span>}
                  </div>
                  <p lang={x.xl} className="text-sm text-ink-2">{x.x3(g.blurb)}</p>
                  {ready && (
                    <div className="mt-auto grid gap-1 pt-2">
                      <div className="flex items-center justify-between text-xs font-bold text-ink-2"><span>{t("eng_gl_mastery")}</span><span>{m.tried ? m.pct + "%" : t("eng_gl_not_tried")}</span></div>
                      <Bar value={m.tried ? m.pct : 0} tone={m.pct >= 70 ? "green" : "warn"} />
                      {r && <span className="text-xs text-ink-2">{t("eng_gl_runs", { n: r.runs, p: r.best })}</span>}
                    </div>
                  )}
                </>
              );
              return ready ? (
                <Link key={g.id} to={"/english/grammar/" + g.id} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-5 no-underline shadow-card transition hover:-translate-y-0.5 hover:border-green">{inner}</Link>
              ) : (
                <div key={g.id} className="flex flex-col gap-2 rounded-2xl border border-dashed border-line bg-canvas p-5 opacity-80">{inner}<p className="mt-auto pt-2 text-xs text-ink-2">{t("eng_gt_soon")}</p></div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function Hl({ ex }: { ex: { en: string; hl?: string } }) {
  if (!ex.hl || !ex.en.includes(ex.hl)) return <>{ex.en}</>;
  const [a, b] = ex.en.split(ex.hl);
  return <>{a}<mark className="rounded bg-gold-bg px-1 text-gold-ink">{ex.hl}</mark>{b}</>;
}

export function EnGrammarTopic() {
  const { t } = useT();
  const { id = "" } = useParams();
  const g = GRAM_TOPIC[id];
  useTitle(g ? g.title : t("eng_gl_t"));
  const [L, setL] = useState<ELesson | null | undefined>(undefined);
  useEffect(() => { let on = true; setL(undefined); if (g?.lesson) void loadLesson(g.lesson).then((l) => on && setL(l || null)); else setL(null); return () => { on = false; }; }, [g]);
  if (!g || !g.lesson || L === null) return (
    <div className="grid gap-3"><p className="text-ink-2">{t("eng_gt_soon")}</p>
      <Button asChild className="justify-self-start"><Link to="/english/grammar"><ArrowLeft />{t("eng_gl_t")}</Link></Button></div>
  );
  if (!L) return <p className="p-6 text-center text-ink-2">…</p>;
  return <Topic g={g} L={L} />;
}

function Topic({ g, L }: { g: GramTopic; L: ELesson }) {
  const { t } = useT();
  const E = useEngine();
  const x = useXL();
  const support = useSupport(g.level);
  const exs = useMemo(() => {
    const list = L.blocks.filter((b) => b.t === "ex").map((b) => (b as Extract<EBlock, { t: "ex" }>).ex);
    return L.quiz ? [...list, ...L.quiz] : list;
  }, [L]);
  const [phase, setPhase] = useState<"view" | "run" | "done">("view");
  const [order, setOrder] = useState<EEx[]>([]);
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<Record<string, EAns>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [retry, setRetry] = useState<string[]>([]);
  const [res, setRes] = useState<{ right: number; total: number; first: boolean; xp: number } | null>(null);
  const m = gramMastery(E, g), r = gramRec(E, g.id);

  const start = () => {
    setOrder([...exs].sort(() => Math.random() - 0.5));
    setI(0); setAns({}); setChecked({}); setRetry([]); setPhase("run"); window.scrollTo(0, 0);
  };
  const explains = L.blocks.filter((b) => b.t === "explain") as Extract<EBlock, { t: "explain" }>[];
  const examples = (L.blocks.find((b) => b.t === "examples") as Extract<EBlock, { t: "examples" }> | undefined)?.items || [];
  const mistakes = (L.blocks.find((b) => b.t === "mistakes") as Extract<EBlock, { t: "mistakes" }> | undefined)?.items || [];

  if (phase === "run") {
    const ex = order[i], done = ex.id in checked && !retry.includes(ex.id);
    const result = done ? checkAnswer(ex, ans[ex.id]) : undefined;
    return (
      <div className="mx-auto grid w-full max-w-3xl gap-4">
        <div className="flex items-center gap-3"><Bar value={(i / order.length) * 100} className="flex-1" /><span className="shrink-0 text-xs font-bold text-ink-2">{t("eng_gt_ex_of", { n: i + 1, of: order.length })}</span></div>
        <Card><CardContent className="grid gap-5 p-6 max-sm:p-4">
          <Exercise ex={ex} value={ans[ex.id]} result={result} support={support}
            onChange={(v) => setAns({ ...ans, [ex.id]: v as EAns })}
            onCheck={() => { const ok = checkAnswer(ex, ans[ex.id]); if (!(ex.id in checked)) setChecked({ ...checked, [ex.id]: ok }); setRetry(retry.filter((z) => z !== ex.id)); }}
            onRetry={() => { const a = { ...ans }; delete a[ex.id]; setAns(a); setRetry([...retry, ex.id]); }}
            onNext={() => {
              if (i + 1 < order.length) { setI(i + 1); window.scrollTo(0, 0); return; }
              const right = order.filter((z) => checked[z.id]).length;
              setRes({ right, total: order.length, ...finishGramRun(E, g, right, order.length) });
              setPhase("done"); window.scrollTo(0, 0);
            }}
            nextLabel={i + 1 >= order.length ? t("eng_gt_done") : undefined} />
        </CardContent></Card>
      </div>
    );
  }

  if (phase === "done" && res) return (
    <div className="mx-auto grid w-full max-w-xl gap-4 text-center">
      <PartyPopper className="mx-auto size-12 text-gold" />
      <h1 className="text-2xl font-extrabold">{t("eng_gt_done")}</h1>
      <p className="text-ink-2">{t("eng_gt_score", { r: res.right, n: res.total })}{res.xp > 0 && <b className="ml-2 text-green-ink">{t("eng_xp_note", { n: res.xp })}</b>}</p>
      <Bar value={(res.right / res.total) * 100} tone={res.right / res.total >= 0.7 ? "green" : "warn"} />
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={start}><RotateCcw />{t("eng_gt_again")}</Button>
        <Button variant="outline" asChild><Link to={"/english/lesson/" + L.id}><BookOpenText />{t("eng_gl_lesson")}</Link></Button>
        <Button variant="ghost" asChild><Link to="/english/grammar">{t("eng_gl_t")}</Link></Button>
      </div>
    </div>
  );

  return (
    <div className="grid gap-4">
      <Crumbs items={[{ to: "/english/grammar", label: t("eng_gl_t") }, { label: g.title }]} />
      <div className="flex flex-wrap items-center gap-3"><CefrBadge level={g.level} /><h1 lang="en" className="text-[clamp(22px,2.6vw,30px)] font-extrabold">{g.title}</h1></div>
      <p lang={x.xl} className="max-w-2xl text-ink-2">{x.x3(g.blurb)}</p>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="grid content-start gap-4">
          {explains.map((b, k) => (
            <Card key={k}><CardContent className="grid gap-3 p-6 max-sm:p-4">
              <h2 lang={x.xl} className="font-display text-xl font-extrabold">{x.x3(b.head)}</h2>
              <Explain o={b.body} support={support} />
              {b.pattern && <p lang="en" className="justify-self-start rounded-xl bg-deep px-3.5 py-2 font-mono text-sm font-bold text-white">{b.pattern}</p>}
              {b.rules && <div className="grid gap-1.5">{b.rules.map((ru, j) => <p key={j} lang={x.xl} className="flex gap-2 text-sm"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" />{x.x3(ru)}</p>)}</div>}
            </CardContent></Card>
          ))}
          {examples.length > 0 && <Card><CardHeader><CardTitle>{t("eng_gt_examples")}</CardTitle></CardHeader><CardContent className="grid gap-2.5">
            {examples.map((e2, k) => (
              <div key={k} className="grid gap-0.5 rounded-xl border border-line bg-canvas p-3">
                <p lang="en" className="font-semibold text-ink"><Hl ex={e2} /> <Say text={e2.en} /></p>
                <TrLine tr={e2.tr} support={support} />
              </div>
            ))}
          </CardContent></Card>}
          {mistakes.length > 0 && <Card><CardHeader><CardTitle className="flex items-center gap-2"><Lightbulb className="size-4 text-gold" />{t("eng_gt_mistakes")}</CardTitle></CardHeader><CardContent className="grid gap-2.5">
            {mistakes.map((mi, k) => (
              <div key={k} className="grid gap-1 rounded-xl border border-line p-3">
                <p className="flex flex-wrap items-center gap-2 font-semibold"><XCircle className="size-4 shrink-0 text-err" /><s lang="en" className="text-err">{mi.wrong}</s><ArrowRight className="size-4 shrink-0 text-ink-2" /><span lang="en" className="text-green-ink">{mi.right}</span></p>
                <p lang={x.xl} className="text-sm text-ink-2">{x.x3(mi.why)}</p>
              </div>
            ))}
          </CardContent></Card>}
        </div>

        <div className="grid content-start gap-4">
          <Card className="border-green/40"><CardHeader><CardTitle className="flex items-center gap-2"><Dumbbell className="size-4 text-green-ink" />{t("eng_gt_drill")}</CardTitle></CardHeader>
            <CardContent className="grid gap-3">
              <p className="text-sm text-ink-2">{t("eng_gt_drill_d", { n: exs.length })}</p>
              <div className="grid gap-1">
                <div className="flex items-center justify-between text-xs font-bold text-ink-2"><span>{t("eng_gl_mastery")}</span><span>{m.tried ? m.pct + "%" : t("eng_gl_not_tried")}</span></div>
                <Bar value={m.tried ? m.pct : 0} tone={m.pct >= 70 ? "green" : "warn"} />
                {r && <span className="text-xs text-ink-2">{t("eng_gl_runs", { n: r.runs, p: r.best })}</span>}
              </div>
              <Button size="lg" onClick={start}>{t("eng_gt_start")}<ArrowRight /></Button>
              <p className="text-xs text-ink-2">{t("eng_xp_note", { n: XP_EN.gram })}</p>
            </CardContent></Card>
          <Button variant="outline" asChild><Link to={"/english/lesson/" + L.id}><BookOpenText />{t("eng_gl_lesson")}</Link></Button>
        </div>
      </div>
    </div>
  );
}
