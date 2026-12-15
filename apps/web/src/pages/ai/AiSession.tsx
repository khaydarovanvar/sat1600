/* AI-09 AI practice session: question workspace on the left, AI Companion on the right. Full screen, outside the app shell.
   Feedback appears only after Submit. Typed questions go to the live AI tutor when it is switched on (lib/ai.ts);
   the quick buttons and every fallback answer from the verified solution. */
import { ThemeToggle } from "@/components/ThemeToggle";
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Bookmark, Bot, Calculator, CheckCircle2, ChevronUp, Clock, Flag, LineChart, ListChecks, Lightbulb, MessageSquare, NotebookPen, PanelRightClose, PanelRightOpen, Send, Sparkles, Target, Timer, XCircle } from "lucide-react";
import { BANK, SKILL, type AiMsg, type AiSession as Sess } from "@sat1600/shared";
import { logAi } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { useTick } from "@/lib/exam";
import { LanguageMenu, LETTERS, Logo, SubjectBadge } from "@/components/common";
import { QuestionBody } from "@/components/Choices";
import { Grapher } from "@/components/Grapher";
import { DesmosCalc } from "@/components/Desmos";
import { clock } from "@/components/exam";
import { Bar } from "@/components/kit";
import { hintCount, Reply, verified, ContentIssue, Thinking, TutorNote, TutorFace } from "@/components/tutor";
import { aiOn, askTutor, historyOf, type AiFail } from "@/lib/ai";
import { Ring } from "@/components/charts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export default function AiSession() {
  useEngine(); // re-render when the saved session changes, e.g. when it is finished
  const s = kv.get<Sess | null>("aisess", null);
  if (!s || !s.ids.length) return <Navigate to="/ai-practice" replace />;
  return s.finished ? <Summary s={s} /> : <Workspace init={s} />;
}

function Workspace({ init }: { init: Sess }) {
  const { t, lang } = useT();
  const E = useEngine();
  const nav = useNavigate();
  const [S, setS] = useState(init);
  const [waiting, setWaiting] = useState<string | null>(null); // question id the AI is answering
  const Sref = useRef(S); Sref.current = S;
  const t0 = useRef(Date.now()), qT0 = useRef(Date.now());
  const [panel, setPanel] = useState(true), [ptab, setPtab] = useState("ai"), [view, setView] = useState<"q" | "ai">("q");
  const [split, setSplit] = useState(0.58), [jump, setJump] = useState(false), [exit, setExit] = useState(false), [ask, setAsk] = useState("");
  const [exprs, setExprs] = useState<string[]>([""]);
  const paneRef = useRef<HTMLDivElement>(null), endRef = useRef<HTMLDivElement>(null), headRef = useRef<HTMLHeadingElement>(null);
  useTick(500);
  const cfg = S.cfg, id = S.ids[S.i], q = BANK[id], done = !!S.done[id], ok = verified(q);
  const elapsed = S.el + (Date.now() - t0.current), limit = cfg.min * 60000, left = limit ? limit - elapsed : 0;
  useTitle(`${t("ap_t")} — ${t("q_of", { n: S.i + 1, t: S.ids.length })}`);

  const save = (n: Sess) => { Sref.current = n; setS(n); kv.set("aisess", n); };
  const upd = (p: Partial<Sess>) => save({ ...Sref.current, ...p });
  const stamp = (): Partial<Sess> => {
    const s = Sref.current, k = s.ids[s.i], now = Date.now();
    const r = { el: s.el + (now - t0.current), times: s.done[k] ? s.times : { ...s.times, [k]: (s.times[k] || 0) + (now - qT0.current) } };
    t0.current = now; qT0.current = now; return r;
  };
  const say = (msgs: AiMsg[]) => { const s = Sref.current, k = s.ids[s.i]; upd({ chat: { ...s.chat, [k]: [...(s.chat[k] || []), ...msgs] } }); setView("ai"); setPanel(true); setPtab("ai");
    const ai = msgs.filter((m) => m.r === "ai"); if (ai.some((m) => m.kind === "hint")) logAi(E, { kind: "hint", qid: k }); else if (ai.some((m) => m.kind !== "off" && m.kind !== "text" && m.kind !== "ai")) logAi(E, { kind: "explain", qid: k }); };
  const finish = () => { upd({ ...stamp(), finished: Date.now() }); window.scrollTo(0, 0); };
  useEffect(() => { if (limit && left <= 0) finish(); }); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const h = () => kv.set("aisess", { ...Sref.current, ...stamp() }); window.addEventListener("pagehide", h); return () => window.removeEventListener("pagehide", h); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [S.chat[id]?.length, id, waiting]);

  const go = (i: number) => { upd({ ...stamp(), i: Math.max(0, Math.min(S.ids.length - 1, i)) }); setJump(false); setView("q"); setTimeout(() => headRef.current?.focus(), 0); };
  const submit = () => {
    const ch = S.ans[id]; if (ch == null || done) return;
    const st = stamp(), ms = st.times![id] || 0;
    E.addAttempt({ qid: id, ch, ms, src: "practice" });
    const wrong = ch !== q.answer;
    const auto: AiMsg[] = wrong && ok && cfg.mode === "guided" ? [{ r: "ai", kind: "why" }, { r: "ai", kind: "steps" }] : [];
    save({ ...Sref.current, ...st, done: { ...S.done, [id]: true }, chat: auto.length ? { ...S.chat, [id]: [...(S.chat[id] || []), ...auto] } : S.chat });
  };
  const hintsUsed = S.hints[id] || 0, wrongNow = done && S.ans[id] !== q.answer;
  const hintOk = ok && cfg.hints !== "off" && (cfg.hints === "need" || wrongNow) && hintsUsed < hintCount(q);
  const hint = () => { if (!hintOk) return; const n = hintsUsed; upd({ hints: { ...S.hints, [id]: n + 1 } }); say([{ r: "me", kind: "text", text: t("ai_q_hint") }, { r: "ai", kind: "hint", n }]); };
  const quick = (kind: "explain" | "steps" | "why", label: string) => say([{ r: "me", kind: "text", text: label }, { r: "ai", kind }]);
  /** Adds replies to one question's chat, even if the student has moved on while the AI was writing. */
  const sayTo = (k: string, msgs: AiMsg[]) => { const s = Sref.current; save({ ...s, chat: { ...s.chat, [k]: [...(s.chat[k] || []), ...msgs] } }); };
  /** The written-solution reply, used when the live AI is off or unavailable. */
  const fallback = (reason?: AiFail): AiMsg[] => {
    const reply: AiMsg[] = [{ r: "ai", kind: "off", text: reason }];
    const s = Sref.current, used = s.hints[id] || 0;
    if (done && ok) reply.push({ r: "ai", kind: "steps" });
    else if (hintOk) { reply.push({ r: "ai", kind: "hint", n: used }); upd({ hints: { ...s.hints, [id]: used + 1 } }); }
    else reply.push({ r: "ai", kind: "text", text: t("ai_after_submit") });
    return reply;
  };
  const send = async () => {
    const v = ask.trim(); if (!v || waiting) return; setAsk("");
    logAi(E, { kind: "chat", qid: id, text: v });
    if (!aiOn || !ok) { say([{ r: "me", kind: "text", text: v }, ...fallback()]); return; }
    const k = id, history = historyOf(S.chat[k] || []);
    say([{ r: "me", kind: "text", text: v }]);
    setWaiting(k);
    const r = await askTutor({ q, message: v, history, lang, revealed: done, picked: S.ans[k] });
    setWaiting(null);
    if ("text" in r) sayTo(k, [{ r: "ai", kind: "ai", text: r.text }]);
    else if (Sref.current.ids[Sref.current.i] === k) say(fallback(r.fail));
    else sayTo(k, [{ r: "ai", kind: "off", text: r.fail }]);
  };
  const drag = (e: React.PointerEvent) => {
    const box = paneRef.current?.getBoundingClientRect(); if (!box) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => setSplit(Math.min(0.72, Math.max(0.4, (ev.clientX - box.left) / box.width)));
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
  };
  const answered = Object.keys(S.done).length, correct = S.ids.filter((x) => S.done[x] && S.ans[x] === BANK[x].answer).length;
  const subLabel = cfg.sub === "both" ? t("ai_mixed") : t(cfg.sub === "math" ? "math" : "rw_long");
  const isMath = q.sub === "math", tools = isMath && cfg.calc;
  const bm = E.isBookmarked("q", id);

  const Question = (
    <Card className="min-w-0">
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-6 py-3.5 max-sm:px-4">
        <h1 ref={headRef} tabIndex={-1} className="mr-1 font-display text-lg font-bold outline-none">{t("q_of", { n: S.i + 1, t: S.ids.length })}</h1>
        <SubjectBadge sub={q.sub} /><Badge variant="outline" className="whitespace-normal">{SKILL[q.skill]?.name}</Badge>
        <span className="flex-1" />
        <Button variant="outline" size="sm" aria-pressed={!!S.mk[id]} onClick={() => upd({ mk: { ...S.mk, [id]: !S.mk[id] } })} className={cn(S.mk[id] && "border-gold bg-warn-bg")}><Flag className={cn(S.mk[id] && "fill-gold text-gold")} />{t(S.mk[id] ? "marked" : "mark")}</Button>
      </div>
      <div className="p-6 max-sm:p-4">
        <QuestionBody key={id} q={q} name={"ai" + id} value={S.ans[id]} reveal={done && ok} onChange={done ? undefined : (v) => upd({ ans: { ...S.ans, [id]: v } })} />
        {done && (ok ? (
          <div role="status" className={cn("mt-4 flex flex-wrap items-center gap-3 rounded-xl p-3.5 text-sm", wrongNow ? "bg-err-bg" : "bg-mint")}>
            {wrongNow ? <XCircle className="size-5 text-err" /> : <CheckCircle2 className="size-5 text-green-ink" />}
            <span className="flex-1"><b>{t(wrongNow ? "st_bad" : "st_ok")}</b>{wrongNow && <> · {t("ai_correct_is", { l: LETTERS[q.answer] })}</>}</span>
            <Button size="sm" variant="outline" onClick={() => quick("steps", t("ai_q_steps"))}>{t("ai_q_steps")}</Button>
          </div>) : <div className="mt-4"><ContentIssue /></div>)}
      </div>
    </Card>
  );
  const quickBtns: [string, JSX.Element, () => void, boolean][] = [
    [t("ai_q_explain"), <MessageSquare key="e" />, () => quick("explain", t("ai_q_explain")), done && ok],
    [t("ai_q_hint"), <Lightbulb key="h" />, hint, hintOk],
    [t("ai_q_steps"), <ListChecks key="s" />, () => quick("steps", t("ai_q_steps")), done && ok],
    [t("ai_q_why"), <Target key="w" />, () => quick("why", t("ai_q_why")), done && ok],
  ];
  const Companion = (
    <Card className="flex min-w-0 flex-col lg:max-h-[calc(100dvh-180px)]">
      <Tabs value={ptab} onValueChange={setPtab} className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <TabsList className="flex-1"><TabsTrigger value="ai" className="flex-1"><Bot />{t("ai_companion")}</TabsTrigger>
            {tools && <TabsTrigger value="g" className="flex-1"><LineChart />{t("ex_graph")}</TabsTrigger>}
            <TabsTrigger value="n" className="flex-1"><NotebookPen />{t("notes")}</TabsTrigger></TabsList>
          <Button variant="ghost" size="icon" className="max-lg:hidden" aria-label={t("ai_hide_panel")} onClick={() => setPanel(false)}><PanelRightClose /></Button>
        </div>
        <TabsContent value="ai" className="mt-0 flex min-h-0 flex-1 flex-col">
          <div className="grid grid-cols-2 gap-2 p-4">
            {quickBtns.map(([l, ic, fn, en]) => (
              <button key={l} type="button" onClick={fn} disabled={!en} title={en ? undefined : t(l === t("ai_q_hint") ? (cfg.hints === "off" ? "ai_hints_off" : hintsUsed >= hintCount(q) ? "ai_hints_done" : "ai_hint_after_wrong") : "ai_after_submit_s")}
                className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5 text-left text-sm font-semibold hover:border-purple/50 disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-purple">{ic}<span className="min-w-0">{l}</span></button>
            ))}
            {!done && <p className="col-span-2 text-xs text-ink-2">{t("ai_locked")}</p>}
          </div>
          <div className="min-h-[160px] flex-1 overflow-y-auto border-t border-line px-4 py-3 text-sm" aria-live="polite">
            {!(S.chat[id] || []).length && <p className="text-ink-2">{t("ai_empty")}</p>}
            <div className="grid gap-2">
              {(S.chat[id] || []).map((m, k) => m.r === "me"
                ? <div key={k} className="max-w-[85%] justify-self-end rounded-2xl rounded-br-sm bg-green px-3.5 py-2 text-white">{m.text}</div>
                : <div key={k} className="flex gap-2"><TutorFace m={m} /><div className="min-w-0 flex-1 rounded-2xl rounded-bl-sm bg-canvas px-3.5 py-2.5"><Reply q={q} m={m} picked={S.ans[id]} /></div></div>)}
              {waiting === id && <Thinking />}
            </div>
            <div ref={endRef} />
          </div>
          <form className="flex gap-2 border-t border-line p-3" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <label htmlFor="aic" className="sr-only">{t("ask_ph")}</label>
            <Input id="aic" placeholder={t("ask_ph")} value={ask} onChange={(e) => setAsk(e.target.value)} autoComplete="off" />
            <Button type="submit" size="icon" aria-label={t("send_btn")} disabled={!!waiting}><Send /></Button>
          </form>
          <TutorNote className="px-4 pb-3 text-xs text-ink-2" />
        </TabsContent>
        {tools && <TabsContent value="g" className="mt-0 overflow-y-auto p-4"><DesmosCalc id="ai-session" compact className="h-[min(480px,62vh)]" fallback={<Grapher compact exprs={exprs} onChange={setExprs} />} /><p className="mt-2 text-xs text-ink-2">{t("ex_graph_note")}</p></TabsContent>}
        <TabsContent value="n" className="mt-0 p-4">
          <label htmlFor="ain" className="mb-1.5 block text-sm font-semibold">{t("ai_notes_l")}</label>
          <Textarea id="ain" rows={10} value={S.notes} onChange={(e) => upd({ notes: e.target.value })} placeholder={t("ai_notes_ph")} />
          <p className="mt-1.5 text-xs text-ink-2">{t("ai_notes_d")}</p>
        </TabsContent>
      </Tabs>
    </Card>
  );

  return (
    <div className="min-h-dvh bg-canvas">
      <header className="sticky top-0 z-30 border-b border-line bg-surface">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-3 px-5 max-md:gap-2 max-md:px-3">
          <Logo compact to="/dashboard" />
          <Button variant="outline" size="sm" onClick={() => { upd(stamp()); setExit(true); }}><ArrowLeft /><span className="max-sm:sr-only">{t("exit_x")}</span></Button>
          <div className="min-w-0 max-lg:hidden"><b className="flex items-center gap-1.5 font-display"><Sparkles className="size-4 text-purple" />{t("ap_t")} — {subLabel}</b><small className="text-xs text-ink-2">{t("ap_not_mock")}</small></div>
          <span className="flex-1" />
          <div className="flex items-center gap-2 text-sm font-semibold max-md:hidden"><Bar className="w-28" value={answered / S.ids.length} /><span>{t("ai_done_n", { a: answered, n: S.ids.length })}</span></div>
          <div role="timer" aria-label={t(limit ? "time_left" : "ai_elapsed")} className={cn("flex items-center gap-2 rounded-xl border px-3 py-1.5", limit && left < 60000 ? "border-err-line bg-err-bg text-err" : "border-line")}>
            {limit ? <Timer className="size-[18px]" /> : <Clock className="size-[18px]" />}<b className="font-display text-lg tabular-nums">{clock(limit ? left : elapsed)}</b>
          </div>
          {tools && <Button variant="ghost" size="icon" aria-label={t("calc")} onClick={() => { setPanel(true); setPtab("g"); setView("ai"); }}><Calculator /></Button>}
          <Button variant="ghost" size="icon" aria-label={t("notes")} onClick={() => { setPanel(true); setPtab("n"); setView("ai"); }}><NotebookPen /></Button>
          <Button variant="ghost" size="icon" aria-label={t(bm ? "ai_unbookmark" : "ai_bookmark")} aria-pressed={bm} onClick={() => E.toggleBookmark("q", id)}><Bookmark className={cn(bm && "fill-gold text-gold")} /></Button>
          <Button variant="ghost" size="icon" className="max-lg:hidden" aria-label={t("ai_companion")} aria-pressed={panel} onClick={() => setPanel(!panel)}>{panel ? <PanelRightClose /> : <PanelRightOpen />}</Button>
          <ThemeToggle className="max-sm:hidden" />
          <LanguageMenu className="max-sm:hidden" />
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] p-5 pb-28 max-md:p-3 max-md:pb-28">
        <div className="mb-3 grid grid-cols-2 gap-1 rounded-xl border border-line bg-surface p-1 lg:hidden" role="tablist">
          {(["q", "ai"] as const).map((v) => <button key={v} role="tab" aria-selected={view === v} type="button" onClick={() => setView(v)} className={cn("rounded-lg py-2 text-sm font-semibold", view === v ? "bg-green text-white" : "text-ink-2")}>{t(v === "q" ? "ai_tab_q" : "ai_companion")}</button>)}
        </div>
        <div ref={paneRef} className="min-w-0 lg:flex lg:items-start">
          <div className={cn("min-w-0", view === "ai" && "max-lg:hidden")} style={panel ? { flexBasis: `${split * 100}%`, flexShrink: 0 } : { flex: 1 }}>{Question}</div>
          {panel && <>
            <div role="separator" aria-orientation="vertical" aria-label={t("ex_divider")} aria-valuemin={40} aria-valuemax={72} aria-valuenow={Math.round(split * 100)} tabIndex={0}
              onPointerDown={drag} onKeyDown={(e) => { if (e.key === "ArrowLeft") setSplit(Math.max(0.4, split - 0.04)); if (e.key === "ArrowRight") setSplit(Math.min(0.72, split + 0.04)); }}
              className="group hidden w-4 shrink-0 cursor-col-resize touch-none items-center justify-center self-stretch lg:flex focus-visible:outline-none">
              <span className="h-16 w-1.5 rounded-full bg-line group-hover:bg-purple group-focus-visible:bg-purple" />
            </div>
            <div className={cn("min-w-0 lg:sticky lg:top-[88px] lg:flex-1", view === "q" && "max-lg:hidden")}>{Companion}</div>
          </>}
        </div>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface shadow-[0_-6px_20px_rgba(6,69,47,.06)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-5 py-2.5 max-md:px-3">
          <Button variant="outline" disabled={S.i === 0} onClick={() => go(S.i - 1)}><ArrowLeft /><span className="max-sm:sr-only">{t("prev")}</span></Button>
          <Popover open={jump} onOpenChange={setJump}>
            <PopoverTrigger asChild><Button variant="outline"><span className="max-sm:hidden">{t("q_of", { n: S.i + 1, t: S.ids.length })}</span><span className="sm:hidden">{S.i + 1}/{S.ids.length}</span><ChevronUp /></Button></PopoverTrigger>
            <PopoverContent side="top" align="center" className="w-[300px]">
              <b className="mb-2 block text-sm">{t("navigator")}</b>
              <div className="grid grid-cols-5 gap-1.5">{S.ids.map((x, k) => { const d = S.done[x], good = d && S.ans[x] === BANK[x].answer; return (
                <button key={x} type="button" onClick={() => go(k)} aria-current={k === S.i ? "true" : undefined} aria-label={`${t("q_of", { n: k + 1, t: S.ids.length })}${d ? ", " + t(good ? "st_ok" : "st_bad") : ""}`}
                  className={cn("flex h-10 items-center justify-center gap-0.5 rounded-lg border-[1.5px] text-sm font-bold", k === S.i ? "border-green bg-green text-white" : d ? (good ? "border-green/50 bg-mint" : "border-err-line bg-err-bg text-err") : "border-line bg-surface")}>
                  {k + 1}{d && k !== S.i && (good ? <CheckCircle2 className="size-3" /> : <XCircle className="size-3" />)}</button>); })}</div>
            </PopoverContent>
          </Popover>
          <div className="flex gap-2">
            {!done && <Button variant="secondary" disabled={S.ans[id] == null} onClick={submit}>{t("ai_submit")}</Button>}
            {S.i < S.ids.length - 1 ? <Button onClick={() => go(S.i + 1)}><span className="max-sm:sr-only">{t("next")}</span><ArrowRight /></Button> : <Button onClick={finish}>{t("ai_finish")}<CheckCircle2 /></Button>}
          </div>
        </div>
      </footer>

      <Dialog open={exit} onOpenChange={setExit}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ai_exit_t")}</DialogTitle><DialogDescription>{t("ai_exit_d", { a: answered, n: S.ids.length, c: correct })}</DialogDescription></DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" autoFocus onClick={() => setExit(false)}>{t("keep")}</Button>
            <Button variant="outline" onClick={() => nav("/ai-practice")}>{t("ex_save_exit")}</Button>
            <Button onClick={finish}>{t("ai_finish")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Summary({ s }: { s: Sess }) {
  const { t } = useT();
  useTitle(t("ai_sum_t"));
  const nav = useNavigate();
  const done = s.ids.filter((x) => s.done[x]), ok = done.filter((x) => s.ans[x] === BANK[x].answer).length;
  const hints = Object.values(s.hints).reduce((a, b) => a + b, 0);
  const again = () => { kv.del("aisess"); nav("/ai-practice"); };
  return (
    <div className="min-h-dvh bg-canvas">
      <header className="border-b border-line bg-surface"><div className="mx-auto flex h-[68px] max-w-[1100px] items-center gap-3 px-5"><Logo compact to="/dashboard" /><span className="flex-1" /><LanguageMenu /></div></header>
      <main className="mx-auto grid max-w-[1100px] gap-4 p-5 max-md:p-3">
        <Card className="flex flex-wrap items-center gap-6 p-6">
          <Ring value={done.length ? ok / done.length : 0} size={96} />
          <div className="min-w-0 flex-1"><Badge variant="warn">{t("ap_not_mock")}</Badge><h1 className="mt-2 text-[28px] font-extrabold">{t("ai_sum_t")}</h1>
            <p className="text-ink-2">{t("ai_sum_d", { c: ok, a: done.length, n: s.ids.length })}</p></div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm"><span className="text-ink-2">{t("ai_time")}</span><b>{clock(s.el)}</b><span className="text-ink-2">{t("ai_hints_used")}</span><b>{hints}</b></div>
        </Card>
        <Card className="p-5">
          <h2 className="mb-3 font-display text-lg font-bold">{t("ai_sum_list")}</h2>
          <ul className="grid gap-1.5">{s.ids.map((x, k) => { const q = BANK[x], d = s.done[x], g = d && s.ans[x] === q.answer; return (
            <li key={x} className="flex flex-wrap items-center gap-3 rounded-lg border border-line px-3 py-2 text-sm">
              <b className="w-8">{k + 1}</b>{d ? (g ? <CheckCircle2 className="size-4 text-green-ink" /> : <XCircle className="size-4 text-err" />) : <span className="size-4 rounded-full border-2 border-line" />}
              <span className="min-w-0 flex-1">{SKILL[q.skill]?.name}<small className="ml-2 text-ink-2">{t(d ? (g ? "st_ok" : "st_bad") : "ai_skipped")}</small></span>
              <Button variant="ghost" size="sm" asChild><Link to={`/solution?q=${x}`}>{t("an_review")}<ArrowRight /></Link></Button>
            </li>); })}</ul>
        </Card>
        <div className="flex flex-wrap gap-3"><Button onClick={again}><Sparkles />{t("ai_new")}</Button><Button variant="outline" asChild><Link to="/dashboard">{t("nav_home")}</Link></Button></div>
      </main>
    </div>
  );
}
