/* W-S24 Digital SAT mock test (exam mode). The preview plays Module 1 of each section. */
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, Calculator as CalcIcon, Check, CheckCircle2, ChevronUp, Circle, Clock, Expand, Pause, Settings2, Timer, Type } from "lucide-react";
import { BANK, MOCK, mockItems, MODULE, type MockRecord, type MockType } from "@sat1600/shared";
import { useInterval, useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { LanguageMenu, Logo } from "@/components/common";
import { QuestionBody } from "@/components/Choices";
import { Calculator } from "@/components/Calculator";
import { clock, QuestionGrid } from "@/components/exam";
import { Bar } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface MockSession {
  t: MockType; items: string[]; sec: number; i: number; ans: Record<string, number>; mk: Record<string, boolean>; times: Record<string, number>;
  left: number; phase: "q" | "review" | "break"; started: number; used: number; tools: boolean; big: boolean; tt?: "c" | "r"; done?: boolean;
}

const REF: [string, string][] = [["Circle", "A = πr², C = 2πr"], ["Rectangle", "A = ℓw"], ["Triangle", "A = ½bh"], ["Pythagorean theorem", "c² = a² + b²"],
  ["Special right triangles", "30°-60°-90°: x, x√3, 2x · 45°-45°-90°: s, s, s√2"], ["Rectangular prism", "V = ℓwh"], ["Cylinder", "V = πr²h"],
  ["Sphere", "V = 4/3 πr³"], ["Cone", "V = 1/3 πr²h"], ["Pyramid", "V = 1/3 ℓwh"], ["", "A circle has 360° (2π radians). The angles in a triangle add up to 180°."]];

function fresh(T: MockType): MockSession {
  return { t: T, items: mockItems(T), sec: 0, i: 0, ans: {}, mk: {}, times: {}, left: MODULE[MOCK[T].sections[0]].min * 60000, phase: "q", started: Date.now(), used: 0, tools: true, big: false };
}

export default function MockTest() {
  const { type } = useParams();
  const T: MockType = type && type in MOCK ? (type as MockType) : "math";
  const [sp, setSp] = useSearchParams();
  const { t } = useT();
  useTitle(t("mk_t"));
  const E = useEngine();
  const nav = useNavigate();
  const [S, setS] = useState<MockSession>(() => {
    const old = kv.get<MockSession | null>("mocksess", null);
    if (!old || old.t !== T || old.done || sp.get("new")) { const s = fresh(T); kv.set("mocksess", s); return s; }
    return old;
  });
  useEffect(() => { if (sp.get("new")) { sp.delete("new"); setSp(sp, { replace: true }); } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const [paused, setPaused] = useState(false), [exit, setExit] = useState(false), [hideT, setHideT] = useState(false), [jump, setJump] = useState(false);
  const Sref = useRef(S); Sref.current = S;
  const last = useRef(Date.now()), savedAt = useRef(Date.now()), qT0 = useRef(Date.now());
  const headRef = useRef<HTMLHeadingElement>(null);
  const secs = MOCK[T].sections, sub = secs[S.sec];
  const mod = S.items.filter((id) => BANK[id].sub === sub);
  const persist = (s: MockSession) => { kv.set("mocksess", s); savedAt.current = Date.now(); };
  const upd = (p: Partial<MockSession>) => { const n = { ...Sref.current, ...p }; Sref.current = n; setS(n); persist(n); };
  const track = (): Record<string, number> => {
    const s = Sref.current, id = s.items.filter((x) => BANK[x].sub === secs[s.sec])[s.i];
    const times = { ...s.times }; if (id && s.phase === "q") times[id] = (times[id] || 0) + (Date.now() - qT0.current);
    qT0.current = Date.now(); return times;
  };
  const running = !paused && !exit && S.phase !== "break" && !S.done;
  useEffect(() => { last.current = Date.now(); qT0.current = Date.now(); }, [running]);

  const submitModule = () => {
    const s = Sref.current, times = track();
    if (s.sec < secs.length - 1) { upd({ times, phase: "break" }); return; }
    const rid = "m" + Date.now(), ans: Record<string, number> = {};
    s.items.forEach((id) => { if (s.ans[id] != null) ans[id] = s.ans[id]; });
    const rec: MockRecord = { id: rid, t: T, at: Date.now(), items: s.items, ans, times, dur: s.used };
    kv.set("mocks", [...kv.get<MockRecord[]>("mocks", []), rec]);
    E.logMinutes(s.used / 60000);
    kv.del("mocksess");
    nav(`/mock-results?id=${rid}`, { replace: true });
  };
  useInterval(() => {
    const n = Date.now(), dt = n - last.current; last.current = n;
    const s = Sref.current, left = s.left - dt, used = s.used + dt;
    if (left <= 0) { Sref.current = { ...s, left: 0, used }; setS(Sref.current); submitModule(); return; }
    const ns = { ...s, left, used }; Sref.current = ns; setS(ns);
    if (n - savedAt.current > 5000) persist(ns);
  }, running ? 250 : null);
  useEffect(() => { const h = () => persist({ ...Sref.current, times: track() }); window.addEventListener("pagehide", h); return () => window.removeEventListener("pagehide", h); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (i: number) => { const times = track(); upd({ times, i: Math.max(0, Math.min(mod.length - 1, i)), phase: "q" }); setJump(false); setTimeout(() => headRef.current?.focus(), 0); };
  const id = mod[S.i], q = BANK[id], showTools = sub === "math" && S.tools;
  const a = mod.filter((x) => S.ans[x] != null).length, mk = mod.filter((x) => S.mk[x]).length;

  let body: JSX.Element;
  if (S.phase === "break") {
    body = (
      <Card className="mx-auto mt-10 max-w-lg p-8 text-center">
        <Clock className="mx-auto size-8 text-green" />
        <h1 className="mt-2 text-[26px] font-extrabold">{t("break_t")}</h1>
        <p className="mt-2 text-ink-2">{t("break_d")}</p>
        <Button className="mt-5" onClick={() => upd({ sec: S.sec + 1, i: 0, phase: "q", left: MODULE[secs[S.sec + 1]].min * 60000 })}>{t("resume_t")}<ArrowRight /></Button>
      </Card>
    );
  } else if (S.phase === "review") {
    body = (
      <Card className="mx-auto mt-6 w-full max-w-3xl p-6">
        <h1 className="text-[26px] font-extrabold">{t("rev_t")}</h1>
        <p className="mt-1.5 text-ink-2">{t("rev_d")}</p>
        <div className="mt-3.5 flex flex-wrap gap-5 text-sm [&_span]:flex [&_span]:items-center [&_span]:gap-1.5">
          <span><Check className="size-4 text-green" />{t("l_ans", { n: a })}</span><span><Circle className="size-4 text-ink-2" />{t("l_un", { n: mod.length - a })}</span><span><Bookmark className="size-4 fill-gold text-gold" />{t("l_mk", { n: mk })}</span>
        </div>
        <div className="mt-4"><QuestionGrid ids={mod} cur={-1} cols={Math.min(10, mod.length)} answered={(x) => S.ans[x] != null} marked={(x) => !!S.mk[x]} onGo={go} /></div>
        <div className="mt-5 flex flex-wrap justify-between gap-3">
          <Button variant="outline" onClick={() => upd({ phase: "q" })}><ArrowLeft />{t("back_q")}</Button>
          <Button onClick={submitModule}>{t("submit_mod")}</Button>
        </div>
      </Card>
    );
  } else {
    body = (
      <div className={cn("grid min-w-0 items-start gap-4", showTools && "lg:grid-cols-[minmax(0,1fr)_340px]")}>
        <Card className="min-w-0">
          <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-3.5 max-sm:px-4">
            <h1 ref={headRef} tabIndex={-1} className="font-bold outline-none">{t("q_of", { n: S.i + 1, t: mod.length })}</h1>
            <Button variant="outline" size="sm" aria-pressed={!!S.mk[id]} onClick={() => upd({ mk: { ...S.mk, [id]: !S.mk[id] } })} className={cn(S.mk[id] && "border-gold bg-warn-bg")}>
              <Bookmark className={cn(S.mk[id] && "fill-gold text-gold")} />{t(S.mk[id] ? "marked" : "mark")}</Button>
          </div>
          <div className="p-6 max-sm:p-4"><QuestionBody key={id} q={q} name="a" big={S.big} value={S.ans[id]} onChange={(i) => upd({ ans: { ...S.ans, [id]: i } })} /></div>
        </Card>
        {showTools && (
          <Card className="min-w-0">
            <div className="flex items-center gap-2 border-b border-line px-5 py-3.5 font-bold"><Settings2 className="size-[18px] text-green" />{t("tools")}</div>
            <Tabs value={S.tt === "r" ? "r" : "c"} onValueChange={(v) => upd({ tt: v as "c" | "r" })} className="p-4">
              <TabsList className="w-full"><TabsTrigger value="c" className="flex-1"><CalcIcon />{t("calc")}</TabsTrigger><TabsTrigger value="r" className="flex-1"><BookOpen />{t("reference")}</TabsTrigger></TabsList>
              <TabsContent value="c" className="mt-4"><Calculator /></TabsContent>
              <TabsContent value="r" className="mt-4"><h3 className="mb-2 font-bold">{t("ref_t")}</h3>
                <ul className="grid gap-1.5 text-sm">{REF.map(([k, v], i) => <li key={i}>{k && <b>{k} </b>}{v}</li>)}</ul></TabsContent>
            </Tabs>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className={cn("min-h-dvh bg-canvas", S.big && "text-[17px]")}>
      <header className="sticky top-0 z-30 border-b border-line bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1360px] items-center gap-3 px-5 max-md:gap-2 max-md:px-3">
          <Logo compact to="/dashboard" />
          <Button variant="outline" size="sm" onClick={() => { upd({ times: track() }); setExit(true); }}><ArrowLeft /><span className="max-sm:sr-only">{t("exit_x")}</span></Button>
          <span className="font-display font-extrabold max-lg:hidden">{t(sub === "math" ? "math" : "rw_long")} — {t("module_n", { n: 1 })}</span>
          <div role="timer" aria-label={t("time_left")} className={cn("flex items-center gap-2 rounded-xl border px-3 py-1.5", S.left < 5 * 60000 ? "border-err-line bg-err-bg text-err" : "border-line", hideT && "invisible")}>
            <Timer className="size-[18px]" /><b className="font-display text-lg tabular-nums">{clock(S.left)}</b>
          </div>
          <button type="button" className="text-xs font-semibold text-green hover:underline max-sm:hidden" onClick={() => setHideT(!hideT)}>{t(hideT ? "show_t" : "hide_t")}</button>
          {S.phase === "q" && <div className="flex items-center gap-2 text-sm font-semibold max-md:hidden"><Bar className="w-28" value={(S.i + 1) / mod.length} /><span>{t("of_n", { i: S.i + 1, n: mod.length })}</span></div>}
          <span className="flex-1" />
          {sub === "math" && <Button variant="ghost" size="icon" aria-label={t("tools")} aria-pressed={S.tools} onClick={() => upd({ tools: !S.tools })}><CalcIcon /></Button>}
          <Button variant="ghost" size="icon" aria-label={t("font_size")} aria-pressed={S.big} onClick={() => upd({ big: !S.big })} className="max-sm:hidden"><Type /></Button>
          <Button variant="outline" size="sm" onClick={() => { upd({ times: track() }); setPaused(true); }}><Pause /><span className="max-sm:sr-only">{t("pause")}</span></Button>
          <Button variant="ghost" size="icon" aria-label={t("fullscreen")} className="max-md:hidden" onClick={() => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); }}><Expand /></Button>
          <LanguageMenu className="max-sm:hidden" />
        </div>
      </header>
      <main className="mx-auto max-w-[1360px] p-5 pb-28 max-md:p-3 max-md:pb-28">{body}</main>
      {S.phase === "q" && (
        <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white shadow-[0_-6px_20px_rgba(6,69,47,.06)]">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-5 py-2.5 max-md:px-3">
            <Button variant="outline" disabled={S.i === 0} onClick={() => go(S.i - 1)}><ArrowLeft /><span className="max-sm:sr-only">{t("prev")}</span></Button>
            <Popover open={jump} onOpenChange={setJump}>
              <PopoverTrigger asChild><Button variant="outline">{t("q_of", { n: S.i + 1, t: mod.length })}<ChevronUp /></Button></PopoverTrigger>
              <PopoverContent side="top" align="center" className="w-[320px]"><b className="mb-2 block text-sm">{t("navigator")}</b>
                <QuestionGrid ids={mod} cur={S.i} cols={6} answered={(x) => S.ans[x] != null} marked={(x) => !!S.mk[x]} onGo={go} /></PopoverContent>
            </Popover>
            <span className="flex items-center gap-1.5 text-xs font-bold text-green max-md:hidden" aria-live="polite"><CheckCircle2 className="size-4" />{t("autosaved")}</span>
            <Button onClick={() => (S.i === mod.length - 1 ? upd({ times: track(), phase: "review" }) : go(S.i + 1))}>{t("next")}<ArrowRight /></Button>
          </div>
        </footer>
      )}
      <Dialog open={exit} onOpenChange={setExit}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("exit_x")}</DialogTitle><DialogDescription>{t("exit_q")}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" autoFocus onClick={() => setExit(false)}>{t("keep")}</Button><Button asChild><Link to="/mock-tests">{t("exit_x")}</Link></Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={paused} onOpenChange={(o) => !o && setPaused(false)}>
        <DialogContent hideClose>
          <DialogHeader><DialogTitle>{t("paused_x")}</DialogTitle><DialogDescription>{t("paused_xd")}</DialogDescription></DialogHeader>
          <DialogFooter><Button autoFocus onClick={() => setPaused(false)}>{t("resume")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
