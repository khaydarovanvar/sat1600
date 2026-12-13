/* AI-03 Timed exam workspace. Full screen, outside the app shell. The clock lives in the saved session (endsAt). */
import { ThemeToggle } from "@/components/ThemeToggle";
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Bookmark, BookOpen, ChevronUp, CheckCircle2, Coffee, Expand, Eye, EyeOff, LineChart, LogOut, PanelRightClose, PanelRightOpen, Timer, Type } from "lucide-react";
import { BANK, examLeft, MOCK, type ExamSession, type MockType } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { loadExam, logExamEv, moduleItems, nextSection, pauseExam, resumeExam, saveExam, submitModule, TEST_KEY, useTick } from "@/lib/exam";
import { LanguageMenu, Logo } from "@/components/common";
import { QuestionBody } from "@/components/Choices";
import { Grapher } from "@/components/Grapher";
import { DesmosCalc } from "@/components/Desmos";
import { clock, QuestionGrid, REF } from "@/components/exam";
import { Bar } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export default function ExamWorkspace() {
  const { type } = useParams();
  const first = loadExam();
  if (!first || first.t !== type) return <Navigate to={`/exam-check/${type && type in MOCK ? type : "full"}`} replace />;
  return <Workspace init={first} />;
}

function Workspace({ init }: { init: ExamSession }) {
  const { t } = useT();
  const E = useEngine();
  const nav = useNavigate();
  const [S, setS] = useState<ExamSession>(() => resumeExam(init));
  const Sref = useRef(S); Sref.current = S;
  const [exit, setExit] = useState(false), [hideT, setHideT] = useState(false), [jump, setJump] = useState(false), [savedAt, setSavedAt] = useState(Date.now());
  const [exprs, setExprs] = useState<string[]>([""]);
  const qT0 = useRef(Date.now()), headRef = useRef<HTMLHeadingElement>(null), paneRef = useRef<HTMLDivElement>(null);
  useTick(250);
  const T: MockType = S.t, secs = MOCK[T].sections, sub = secs[S.sec], mod = moduleItems(S);
  useTitle(`${t(TEST_KEY[T])} — ${t(sub === "math" ? "math" : "rw_long")}`);
  const left = examLeft(S);

  const upd = (p: Partial<ExamSession>) => { const n = { ...Sref.current, ...p }; Sref.current = n; setS(n); saveExam(n); setSavedAt(Date.now()); };
  /** Adds the time spent on the current question, and records a skip if it was left unanswered. */
  const track = (): Partial<ExamSession> => {
    const s = Sref.current, id = moduleItems(s)[s.i];
    if (!id || s.phase !== "q") return {};
    const times = { ...s.times, [id]: (s.times[id] || 0) + (Date.now() - qT0.current) };
    qT0.current = Date.now();
    const skip = s.ans[id] == null ? { ...s.skip, [id]: (s.skip[id] || 0) + 1 } : s.skip;
    return { times, skip };
  };
  const busy = useRef(false);
  const finish = () => {
    if (busy.current) return;
    busy.current = true;
    const s = { ...Sref.current, ...track() };
    const r = submitModule(E, s);
    busy.current = r.next === "break" ? false : true;
    if (r.next === "break") { const b = loadExam(); if (b) { Sref.current = b; setS(b); } }
    else nav(`/exam-results?id=${r.rid}`, { replace: true });
  };
  const startNext = () => { const n = nextSection(Sref.current); Sref.current = n; setS(n); qT0.current = Date.now(); };

  // Time is up: submit the module, or end the break.
  useEffect(() => {
    if (left > 0 || !S.endsAt || busy.current) return;
    if (S.phase === "q") finish(); else startNext();
  }); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const h = () => { if (!busy.current && loadExam()) saveExam({ ...Sref.current, ...track() }); };
    window.addEventListener("pagehide", h);
    return () => window.removeEventListener("pagehide", h);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // Connection changes are recorded as objective events for the integrity console (AI-A08).
  useEffect(() => {
    const ev = (k: "offline" | "online") => () => { const s = Sref.current; logExamEv({ sid: s.id, k, sec: s.sec, q: s.i }); };
    const off = ev("offline"), on = ev("online");
    window.addEventListener("offline", off); window.addEventListener("online", on);
    return () => { window.removeEventListener("offline", off); window.removeEventListener("online", on); };
  }, []);

  const go = (i: number) => { upd({ ...track(), i: Math.max(0, Math.min(mod.length - 1, i)) }); setJump(false); setTimeout(() => headRef.current?.focus(), 0); };
  const choose = (id: string, v: number) => {
    const prev = Sref.current.ans[id];
    upd({ ans: { ...Sref.current.ans, [id]: v }, chg: prev != null && prev !== v ? { ...Sref.current.chg, [id]: (Sref.current.chg[id] || 0) + 1 } : Sref.current.chg });
  };
  const toReview = () => { upd(track()); nav("/exam-review"); };
  const leave = () => { saveExam(Sref.current); pauseExam(); nav("/mock-lobby"); };

  /* ---------- Break between sections ---------- */
  if (S.phase === "break") {
    return (
      <div className="grid min-h-dvh place-items-center bg-canvas p-4">
        <Card className="w-full max-w-lg p-8 text-center max-sm:p-5">
          <Coffee className="mx-auto size-9 text-green-ink" />
          <h1 className="mt-2 text-[26px] font-extrabold">{t("ex_break_t")}</h1>
          <p className="mt-2 text-ink-2">{t("ex_break_d", { s: t(secs[S.sec + 1] === "math" ? "math" : "rw_long") })}</p>
          <p role="timer" aria-label={t("time_left")} className="mt-5 font-display text-5xl font-extrabold tabular-nums text-green-ink">{clock(left)}</p>
          <p className="mt-1 text-xs text-ink-2">{t("ex_break_auto")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={leave}><LogOut />{t("ex_save_exit")}</Button>
            <Button onClick={startNext}>{t("resume_t")}<ArrowRight /></Button>
          </div>
        </Card>
      </div>
    );
  }

  const id = mod[S.i], q = BANK[id], isMath = sub === "math", tools = isMath && S.tools !== false;
  const answered = mod.filter((x) => S.ans[x] != null).length, marked = mod.filter((x) => S.mk[x]).length;
  const split = S.split ?? 0.6, warn = left < 5 * 60000, crit = left < 60000;
  const setSplit = (v: number) => upd({ split: Math.min(0.75, Math.max(0.35, v)) });
  const drag = (e: React.PointerEvent) => {
    const box = paneRef.current?.getBoundingClientRect(); if (!box) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => { const v = (ev.clientX - box.left) / box.width; const n = { ...Sref.current, split: Math.min(0.75, Math.max(0.35, v)) }; Sref.current = n; setS(n); };
    const up = () => { saveExam(Sref.current); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
  };

  return (
    <div className={cn("min-h-dvh bg-canvas", S.big && "text-[17px]")}>
      <header className="sticky top-0 z-30 border-b border-line bg-surface">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-3 px-5 max-md:gap-2 max-md:px-3">
          <Logo compact to="/dashboard" />
          <Button variant="outline" size="sm" onClick={() => { upd(track()); setExit(true); }}><ArrowLeft /><span className="max-sm:sr-only">{t("exit_x")}</span></Button>
          <span className="font-display font-extrabold max-lg:hidden">{t(isMath ? "math" : "rw_long")} — {t("module_n", { n: 1 })}</span>
          <span className="flex-1" />
          <div role="timer" aria-label={t("time_left")} className={cn("flex items-center gap-2 rounded-xl border px-3 py-1.5",
            crit ? "border-err bg-err text-white" : warn ? "border-err-line bg-err-bg text-err" : "border-line", hideT && !warn && "invisible")}>
            <Timer className="size-[18px]" /><b className="font-display text-lg tabular-nums">{clock(left)}</b>
          </div>
          {!warn && <Button variant="ghost" size="icon" aria-label={t(hideT ? "show_t" : "hide_t")} onClick={() => setHideT(!hideT)}>{hideT ? <Eye /> : <EyeOff />}</Button>}
          <span className="flex-1" />
          <div className="flex items-center gap-2 text-sm font-semibold max-md:hidden"><Bar className="w-28" value={(S.i + 1) / mod.length} /><span>{t("of_n", { i: S.i + 1, n: mod.length })}</span></div>
          {isMath && <Button variant="ghost" size="icon" aria-label={t("tools")} aria-pressed={tools} onClick={() => upd({ tools: !tools })}>{tools ? <PanelRightClose /> : <PanelRightOpen />}</Button>}
          <Button variant="ghost" size="icon" aria-label={t("font_size")} aria-pressed={!!S.big} onClick={() => upd({ big: !S.big })} className="max-sm:hidden"><Type /></Button>
          <Button variant="ghost" size="icon" aria-label={t("fullscreen")} className="max-md:hidden" onClick={() => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); }}><Expand /></Button>
          <ThemeToggle className="max-sm:hidden" />
          <LanguageMenu className="max-sm:hidden" />
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] p-5 pb-28 max-md:p-3 max-md:pb-28">
        {crit && <p className="mb-3 rounded-xl border border-err/30 bg-err-bg px-4 py-2 text-sm font-semibold text-err" role="alert">{t("ex_1min")}</p>}
        <div ref={paneRef} className={cn("min-w-0", tools ? "grid gap-4 lg:flex lg:items-start lg:gap-0" : "")}>
          <Card className="min-w-0" style={tools ? { flexBasis: `${split * 100}%`, flexShrink: 0 } : undefined}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-3.5 max-sm:px-4">
              <h1 ref={headRef} tabIndex={-1} className="font-bold outline-none">{t("q_of", { n: S.i + 1, t: mod.length })}</h1>
              <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
                <Bookmark className={cn("size-4", S.mk[id] ? "fill-gold text-gold" : "text-ink-2")} />{t("ex_mark")}
                <Switch checked={!!S.mk[id]} onCheckedChange={(v) => upd({ mk: { ...S.mk, [id]: v } })} />
              </label>
            </div>
            <div className="p-6 max-sm:p-4"><QuestionBody key={id} q={q} name="a" big={S.big} value={S.ans[id]} onChange={(v) => choose(id, v)} /></div>
          </Card>
          {tools && <>
            <div role="separator" aria-orientation="vertical" aria-label={t("ex_divider")} aria-valuemin={35} aria-valuemax={75} aria-valuenow={Math.round(split * 100)} tabIndex={0}
              onPointerDown={drag} onKeyDown={(e) => { if (e.key === "ArrowLeft") setSplit(split - 0.05); if (e.key === "ArrowRight") setSplit(split + 0.05); }}
              className="group hidden w-4 shrink-0 cursor-col-resize touch-none items-center justify-center self-stretch lg:flex focus-visible:outline-none">
              <span className="h-16 w-1.5 rounded-full bg-line group-hover:bg-green group-focus-visible:bg-green" />
            </div>
            <Card className="min-w-0 lg:flex-1">
              <div className="flex items-center justify-between gap-2 border-b border-line px-5 py-3 font-bold">
                <span>{t("tools")}</span>
                <Button variant="ghost" size="sm" onClick={() => upd({ tools: false })}><PanelRightClose />{t("ex_collapse")}</Button>
              </div>
              <Tabs value={S.tt === "r" ? "r" : "g"} onValueChange={(v) => upd({ tt: v as "g" | "r" })} className="p-4">
                <TabsList className="w-full"><TabsTrigger value="g" className="flex-1"><LineChart />{t("ex_graph")}</TabsTrigger><TabsTrigger value="r" className="flex-1"><BookOpen />{t("reference")}</TabsTrigger></TabsList>
                <TabsContent value="g" className="mt-4"><DesmosCalc id={"exam-" + S.t} compact className="h-[min(480px,62vh)]" fallback={<Grapher compact exprs={exprs} onChange={setExprs} />} /><p className="mt-2 text-xs text-ink-2">{t("ex_graph_note")}</p></TabsContent>
                <TabsContent value="r" className="mt-4"><h3 className="mb-2 font-bold">{t("ref_t")}</h3>
                  <ul className="grid gap-1.5 text-sm">{REF.map(([k, v], i) => <li key={i}>{k && <b>{k} </b>}{v}</li>)}</ul></TabsContent>
              </Tabs>
            </Card>
          </>}
        </div>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface shadow-[0_-6px_20px_rgba(6,69,47,.06)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-5 py-2.5 max-md:px-3">
          <Button variant="outline" disabled={S.i === 0} onClick={() => go(S.i - 1)}><ArrowLeft /><span className="max-sm:sr-only">{t("prev")}</span></Button>
          <Popover open={jump} onOpenChange={setJump}>
            <PopoverTrigger asChild><Button variant="outline">{t("q_of", { n: S.i + 1, t: mod.length })}<ChevronUp /></Button></PopoverTrigger>
            <PopoverContent side="top" align="center" className="w-[330px]">
              <b className="mb-2 block text-sm">{t("navigator")}</b>
              <QuestionGrid ids={mod} cur={S.i} cols={6} answered={(x) => S.ans[x] != null} marked={(x) => !!S.mk[x]} onGo={go} />
              <Button variant="link" className="mt-2 px-0" onClick={toReview}>{t("ex_review_all")}</Button>
            </PopoverContent>
          </Popover>
          <span className="text-xs text-ink-2 max-lg:hidden">{t("ex_counts", { u: mod.length - answered, m: marked })}</span>
          <span className="flex items-center gap-1.5 text-xs font-bold text-green-ink max-md:hidden" aria-live="polite" title={new Date(savedAt).toLocaleTimeString()}><CheckCircle2 className="size-4" />{t("autosaved")}</span>
          <Button onClick={() => (S.i === mod.length - 1 ? toReview() : go(S.i + 1))}>{t(S.i === mod.length - 1 ? "ex_to_review" : "next")}<ArrowRight /></Button>
        </div>
      </footer>

      <Dialog open={exit} onOpenChange={setExit}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ex_exit_t")}</DialogTitle><DialogDescription>{t("ex_exit_d")}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" autoFocus onClick={() => setExit(false)}>{t("keep")}</Button><Button onClick={leave}>{t("ex_save_exit")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Link to="/exam-review" className="sr-only">{t("ex_review_all")}</Link>
    </div>
  );
}
