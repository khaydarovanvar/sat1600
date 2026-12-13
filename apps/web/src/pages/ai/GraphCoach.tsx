/* AI-12 Graphing coach, built on the official Desmos calculator (SAT1600's own tool if Desmos can't load).
   The coach only reports what it can read from the student's graph: matching expressions and computed points. */
import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Circle, Eye, Info, LineChart, Plus, RotateCcw, Send, XCircle } from "lucide-react";
import { COACH } from "@sat1600/shared";
import { logAi } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { engine } from "@/lib/store";
import { compile, fmtNum } from "@/lib/expr";
import { Mascot, LETTERS } from "@/components/common";
import { Grapher, PointList, findPoints, GCOLORS, type Point } from "@/components/Grapher";
import { DesmosCalc } from "@/components/Desmos";
import { latexToPlain, type DesmosCalculator } from "@/lib/desmos";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/** True when two expressions draw the same graph (checked at sample x values), so "y=(x-2)(x+4)" matches "y=x^2+2x-8". */
function same(a: string, b: string) {
  const A = compile(a), B = compile(b);
  if (!A.ok || !B.ok) return false;
  return [-3.7, -1.2, 0.4, 1.9, 3.3, 5.1].every((x) => { const p = A.f(x), q = B.f(x); return Number.isFinite(p) && Number.isFinite(q) && Math.abs(p - q) < 1e-6 * (1 + Math.abs(q)); });
}

export default function GraphCoach() {
  const { t } = useT();
  useTitle(t("dc_t"));
  const [sp, setSp] = useSearchParams();
  const P = COACH.find((c) => c.id === sp.get("p")) || COACH[0];
  const [exprs, setExprs] = useState<string[]>([""]), [pts, setPts] = useState<Point[]>([]);
  const [pick, setPick] = useState<number | null>(null), [checked, setChecked] = useState(false), [tab, setTab] = useState("h");
  const [chat, setChat] = useState<string[]>([]), [ask, setAsk] = useState("");
  const dc = useRef<DesmosCalculator | null>(null);
  useEffect(() => { setExprs([""]); setPick(null); setChecked(false); setTab("h"); setChat([]); dc.current = null; }, [P.id]);

  /** Reads the student's Desmos expressions, keeps their colours in step with the point list, and finds the points in view. */
  const readDesmos = useCallback((c: DesmosCalculator) => {
    dc.current = c;
    const list = c.getExpressions().filter((e) => e.type === "expression" || e.type === undefined);
    list.forEach((e, i) => { const col = GCOLORS[i % GCOLORS.length]; if (e.id && e.color !== col) c.setExpression({ id: e.id, color: col }); });
    const plain = list.map((e) => latexToPlain(e.latex || ""));
    const b = c.graphpaperBounds?.mathCoordinates || { left: -10, right: 10 };
    setExprs(plain.length ? plain : [""]);
    setPts(findPoints(plain.map((x) => compile(x)), b.left, b.right));
  }, []);

  const entered = P.exprs.map((e) => exprs.findIndex((x) => x.trim() && same(x, e.expr)));
  const allIn = entered.every((i) => i >= 0);
  const kinds = P.look === "zeros" ? ["zero"] : P.look === "intersections" ? ["cross"] : ["min", "max"];
  const relevant = pts.filter((p) => kinds.includes(p.kind) && p.of.every((k) => entered.includes(k)));
  const reset = () => { if (dc.current) dc.current.setBlank(); else setExprs([""]); };

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="flex flex-wrap items-center gap-3 text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight"><LineChart className="size-7 text-green-ink" />{t("dc_t")}</h1>
          <p className="mt-1.5 text-ink-2">{t("dc_s")}</p>
        </div>
        <Mascot name="gradcap" className="h-[110px] w-auto max-md:hidden" />
      </div>
      <p className="flex items-start gap-2 rounded-xl border border-line bg-surface px-4 py-3 text-sm"><Info className="mt-0.5 size-4 shrink-0 text-green-ink" />{t("dc_desmos")}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t("dc_problems")}>
        {COACH.map((c, i) => <button key={c.id} type="button" aria-pressed={c.id === P.id} onClick={() => setSp({ p: c.id }, { replace: true })}
          className={cn("rounded-xl border-[1.5px] px-3.5 py-1.5 text-sm font-semibold", c.id === P.id ? "border-green bg-mint text-deep-ink" : "border-line bg-surface hover:border-green/50")}>{t("dc_problem_n", { n: i + 1 })} · {t("dc_look_" + c.look)}</button>)}
      </div>

      <div className="grid min-w-0 items-start gap-4 xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)_minmax(0,340px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Card className="min-w-0 p-5">
          <h2 className="font-display text-lg font-bold">{t("dc_problem")}</h2>
          <MathText as="p" text={P.stem} className="mt-3" />
          <div className="mt-4 grid gap-2" role="radiogroup" aria-label={t("dc_problem")}>
            {P.choices.map((c, k) => {
              const st = checked ? (k === P.answer ? "ok" : k === pick ? "bad" : "") : "";
              return (
                <button key={k} type="button" role="radio" aria-checked={pick === k} disabled={checked} onClick={() => setPick(k)}
                  className={cn("flex items-center gap-3 rounded-xl border-[1.5px] px-3 py-2.5 text-left text-sm", st === "ok" ? "border-green bg-mint" : st === "bad" ? "border-err-line bg-err-bg" : pick === k ? "border-green bg-mint/50" : "border-line bg-surface hover:border-green/50")}>
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line bg-surface text-xs font-bold">{LETTERS[k]}</span><span className="flex-1">{c}</span>
                  {st === "ok" && <CheckCircle2 className="size-4 text-green-ink" />}{st === "bad" && <XCircle className="size-4 text-err" />}
                </button>);
            })}
          </div>
          {!checked ? <Button className="mt-4 w-full" disabled={pick == null} onClick={() => { setChecked(true); setTab("s"); }}>{t("check")}</Button>
            : <p role="status" className={cn("mt-4 rounded-xl p-3 text-sm font-semibold", pick === P.answer ? "bg-mint text-deep-ink" : "bg-err-bg text-err")}>{t(pick === P.answer ? "st_ok" : "st_bad")}{pick !== P.answer && ` · ${t("ai_correct_is", { l: LETTERS[P.answer] })}`}</p>}
        </Card>

        <Card className="min-w-0 p-4">
          <DesmosCalc id={"coach-" + P.id} className="h-[460px]" onChange={readDesmos} fallback={<Grapher exprs={exprs} onChange={setExprs} onPoints={setPts} />} />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={reset}><RotateCcw />{t("dc_reset")}</Button>
            <Button variant="outline" size="sm" onClick={() => { if (dc.current) dc.current.setExpression({ id: "s" + Date.now(), latex: "" }); else setExprs([...exprs.filter((x) => x.trim()), ""]); }}><Plus />{t("dc_add")}</Button>
          </div>
        </Card>

        <Card className="min-w-0 lg:col-span-2 xl:col-span-1">
          <h2 className="flex items-center gap-2 px-5 pt-5 font-display text-[17px] font-bold"><Badge variant="purple">{t("dc_coach")}</Badge></h2>
          <Tabs value={tab} onValueChange={setTab} className="px-5 pt-3">
            <TabsList className="w-full"><TabsTrigger value="h" className="flex-1">{t("hint")}</TabsTrigger><TabsTrigger value="g" className="flex-1">{t("dc_graph_steps")}</TabsTrigger><TabsTrigger value="s" className="flex-1">{t("dc_explain")}</TabsTrigger></TabsList>
            <div aria-live="polite" className="py-4 text-sm">
              <TabsContent value="h"><MathText as="p" text={P.hint} /></TabsContent>
              <TabsContent value="g" className="grid gap-3">
                <ol className="grid gap-2.5">
                  {P.exprs.map((e, k) => (
                    <li key={k} className="flex gap-2.5">
                      {entered[k] >= 0 ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-ink" /> : <Circle className="mt-0.5 size-5 shrink-0 text-ink-2" />}
                      <span><span>{t("dc_enter")}</span> <code className="rounded bg-canvas px-1.5 py-0.5 font-mono">{e.expr}</code><br /><span className="text-ink-2">{e.why}</span>
                        <br /><small className={entered[k] >= 0 ? "text-green-ink" : "text-ink-2"}>{t(entered[k] >= 0 ? "dc_seen" : "dc_not_seen")}</small></span>
                    </li>))}
                </ol>
                <div className="rounded-xl border border-line p-3">
                  <b className="flex items-center gap-2"><Eye className="size-4 text-green-ink" />{t("dc_what_i_see")}</b>
                  {!allIn ? <p className="mt-1 text-ink-2">{t("dc_wait")}</p>
                    : relevant.length ? <><p className="mt-1">{t("dc_found_" + P.look, { n: relevant.length })}</p><div className="mt-2"><PointList points={relevant} /></div></>
                    : <p className="mt-1">{t("dc_found_none_" + P.look)}</p>}
                  <p className="mt-2 text-xs text-ink-2">{t("dc_view_note")}</p>
                </div>
              </TabsContent>
              <TabsContent value="s">
                {checked ? <ol className="grid gap-2">{P.steps.map((s, k) => <li key={k} className="flex gap-2.5"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-green text-xs font-bold text-white">{k + 1}</span><MathText text={s} /></li>)}</ol>
                  : <p className="text-ink-2">{t("dc_explain_locked")}</p>}
              </TabsContent>
            </div>
          </Tabs>
          {chat.length > 0 && <div className="grid gap-2 border-t border-line px-5 py-3 text-sm">{chat.map((m, k) => <div key={k}>
            <div className="justify-self-end rounded-2xl rounded-br-sm bg-green px-3.5 py-2 text-white">{m}</div>
            <div className="mt-2 rounded-2xl rounded-bl-sm bg-canvas px-3.5 py-2.5"><p>{t("tu_off")}</p><MathText as="p" text={P.hint} className="mt-1" />
              {allIn && relevant.length > 0 && <p className="mt-1">{t("dc_chat_pts", { p: relevant.map((p) => `(${fmtNum(p.x)}, ${fmtNum(p.y)})`).join(", ") })}</p>}</div></div>)}</div>}
          <form className="flex gap-2 border-t border-line px-5 py-3" onSubmit={(e) => { e.preventDefault(); const v = ask.trim(); if (!v) return; setChat([...chat, v]); setAsk(""); logAi(engine, { kind: "chat", sub: "math", text: v }); }}>
            <label htmlFor="dca" className="sr-only">{t("ask_ph")}</label>
            <Input id="dca" placeholder={t("ask_ph")} value={ask} onChange={(e) => setAsk(e.target.value)} autoComplete="off" />
            <Button type="submit" size="icon" aria-label={t("send_btn")}><Send /></Button>
          </form>
          <p className="px-5 pb-4 text-xs text-ink-2">{t("dc_honest")}</p>
        </Card>
      </div>
    </>
  );
}
