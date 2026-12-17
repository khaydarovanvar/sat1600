/* Runs one SAT mock test attempt from the question bank (Exam Mode or AI Companion Mode).
 * The server holds the answers, the Exam Mode clock and the routing; this page shows one module
 * at a time, autosaves, and moves on with mock_next. Full screen, outside the app shell. */
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowLeft, ArrowRight, Bookmark, BookOpen, Bot, Calculator, CheckCircle2, ChevronUp, CloudOff, Expand, Eye, EyeOff, LineChart,
  Loader2, LogIn, PanelRightClose, PanelRightOpen, Send, Sparkles, Timer, Type, XCircle,
} from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, useCloud } from "@/lib/cloud";
import { useTick } from "@/lib/exam";
import {
  markKey, mockCheck, mockErr, mockNext, mockPause, mockResume, mockSave, type Ans, type Checked, type Stage,
} from "@/lib/mocks";
import { LanguageMenu, Logo } from "@/components/common";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BankQuestion, BankText } from "@/components/BankText";
import { MockTutor, type ChatMsg } from "@/components/MockTutor";
import { DesmosCalc } from "@/components/Desmos";
import { Grapher } from "@/components/Grapher";
import { clock, QuestionGrid, REF } from "@/components/exam";
import { Bar } from "@/components/kit";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export default function MockRun() {
  const { id = "" } = useParams();
  const { t } = useT();
  const nav = useNavigate();
  const { session, ready } = useCloud();
  const [st, setSt] = useState<Stage | null>(null), [err, setErr] = useState("");
  useEffect(() => {
    if (!ready || !session) return;
    mockResume(id).then((s) => {
      if (s.status === "completed") nav(`/mock/report/${id}`, { replace: true });
      else if (s.status === "abandoned") { toast(t("mk_abandoned")); nav("/mock-lobby", { replace: true }); }
      else setSt(s);
    }, (e) => setErr(mockErr(e)));
  }, [id, ready, session]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!cloudOn || (ready && !session)) {
    return (
      <Shell>
        <Card className="mx-auto max-w-md p-8 text-center">
          <h1 className="font-display text-xl font-extrabold">{t("mk_signin_t")}</h1>
          <p className="mt-1 text-sm text-ink-2">{t("mk_signin_note")}</p>
          <Button asChild className="mt-4"><Link to="/login"><LogIn />{t("signin")}</Link></Button>
        </Card>
      </Shell>
    );
  }
  if (err) {
    return (
      <Shell>
        <Card className="mx-auto max-w-md p-8 text-center">
          <h1 className="font-display text-xl font-extrabold">{t("mk_err_t")}</h1>
          <p className="mt-1 text-sm text-ink-2">{t("mk_err_" + err, { defaultValue: t("mk_err_error") })}</p>
          <Button asChild className="mt-4"><Link to="/mock-lobby">{t("mk_back_lib")}</Link></Button>
        </Card>
      </Shell>
    );
  }
  if (!st) return <Shell><div className="grid place-items-center py-24"><Loader2 className="size-7 animate-spin text-ink-2" aria-label={t("loading")} /></div></Shell>;
  return <Runner key={st.id} init={st} />;
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-canvas p-4 pt-16">{children}</div>;
}

/* Answers not yet confirmed by the server, kept on this device so a reload or crash in the
   last second before autosave doesn't lose them. Re-sent when the same module reopens. */
type Draft = { stage: number; answers: Record<string, Ans> };
const draftKey = (id: string) => `sat1600.mockdraft.${id}`;
const readDraft = (id: string): Draft | null => { try { return JSON.parse(localStorage.getItem(draftKey(id)) || "null"); } catch { return null; } };
const writeDraft = (id: string, d: Draft | null) => { try { if (d && Object.keys(d.answers).length) localStorage.setItem(draftKey(id), JSON.stringify(d)); else localStorage.removeItem(draftKey(id)); } catch { /* ignore */ } };

type Pref = { panel: boolean; tab: string; big: boolean; split: number };
const PREF_KEY = "sat1600.mockpref";
const loadPref = (): Pref => { try { return { panel: false, tab: "ai", big: false, split: 0.6, ...JSON.parse(localStorage.getItem(PREF_KEY) || "{}") }; } catch { return { panel: false, tab: "ai", big: false, split: 0.6 }; } };

function Runner({ init }: { init: Stage }) {
  const { t } = useT();
  const nav = useNavigate();
  const [S, setS] = useState<Stage>(init);
  const ai = S.mode === "ai", timed = !!S.timed && !ai;
  const qs = S.questions ?? [], ids = qs.map((q) => q.id);
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<Record<string, Ans>>(() => {
    const d = readDraft(init.id), own = new Set((init.questions ?? []).map((q) => q.id));
    const extra: Record<string, Ans> = {};
    if (d && d.stage === init.stage) for (const [k, v] of Object.entries(d.answers)) if (own.has(k) && !(init.checked ?? {})[k]) extra[k] = v;
    return { ...(init.answers ?? {}), ...extra };
  });
  const [checked, setChecked] = useState<Record<string, Checked>>(init.checked ?? {});
  const [marks, setMarks] = useState<Record<string, boolean>>(() => { try { return JSON.parse(localStorage.getItem(markKey(init.id)) || "{}"); } catch { return {}; } });
  const [pref, setPrefState] = useState<Pref>(loadPref);
  const setPref = (p: Partial<Pref>) => setPrefState((o) => { const n = { ...o, ...p }; try { localStorage.setItem(PREF_KEY, JSON.stringify(n)); } catch { /* ignore */ } return n; });
  const [chat, setChat] = useState<Record<string, ChatMsg[]>>({});
  const [save, setSave] = useState<"ok" | "saving" | "off">("ok");
  const [review, setReview] = useState(false), [exit, setExit] = useState(false), [jump, setJump] = useState(false), [hideT, setHideT] = useState(false);
  const [busy, setBusy] = useState(false), [checking, setChecking] = useState(false);
  const [exprs, setExprs] = useState<string[]>([""]);
  const offset = useRef(0);
  const pending = useRef<Record<string, Ans>>((() => {
    const d = readDraft(init.id), own = new Set((init.questions ?? []).map((q) => q.id)), out: Record<string, Ans> = {};
    if (d && d.stage === init.stage) for (const [k, v] of Object.entries(d.answers)) if (own.has(k) && !(init.checked ?? {})[k]) out[k] = v;
    return out;
  })());
  const timer = useRef<number | null>(null);
  const moving = useRef(false);
  const headRef = useRef<HTMLHeadingElement>(null), paneRef = useRef<HTMLDivElement>(null);
  useTick(timed ? 250 : 5000);

  const isMath = S.section === "math";
  const secName = t(isMath ? "math" : "rw_long");
  useTitle(`${secName} — ${t("module_n", { n: S.module ?? 1 })}`);
  useEffect(() => { offset.current = S.now ? Date.parse(S.now) - Date.now() : 0; }, [S.now]);
  const left = timed && S.endsAt ? Date.parse(S.endsAt) - (Date.now() + offset.current) : Infinity;
  useEffect(() => { try { localStorage.setItem(markKey(S.id), JSON.stringify(marks)); } catch { /* ignore */ } }, [marks, S.id]);

  /* ---------- autosave ---------- */
  const flush = useCallback(async () => {
    if (timer.current) { window.clearTimeout(timer.current); timer.current = null; }
    const p = pending.current; if (!Object.keys(p).length) return;
    pending.current = {};
    setSave("saving");
    try {
      const r = await mockSave(S.id, p);
      if (r.ok && r.now) offset.current = Date.parse(r.now) - Date.now();
      writeDraft(S.id, { stage: S.stage ?? 1, answers: pending.current });
      setSave("ok");
    } catch {
      pending.current = { ...p, ...pending.current };
      setSave("off");
      timer.current = window.setTimeout(() => void flush(), 5000);
    }
  }, [S.id, S.stage]);
  const queue = (qid: string, v: Ans) => {
    pending.current[qid] = v;
    writeDraft(S.id, { stage: S.stage ?? 1, answers: pending.current });
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => void flush(), 1200);
  };
  useEffect(() => { if (Object.keys(pending.current).length) void flush(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const h = () => { void flush(); };
    window.addEventListener("pagehide", h);
    return () => { window.removeEventListener("pagehide", h); if (timer.current) window.clearTimeout(timer.current); };
  }, [flush]);

  const choose = (qid: string, v: Ans) => {
    if (checked[qid]) return;
    setAns((a) => ({ ...a, [qid]: v }));
    queue(qid, v);
  };

  /* ---------- finish a module ---------- */
  const submitModule = useCallback(async () => {
    if (moving.current) return;
    moving.current = true; setBusy(true);
    if (timer.current) { window.clearTimeout(timer.current); timer.current = null; }
    const stageAns: Record<string, Ans> = {};
    for (const q of S.questions ?? []) { const v = ans[q.id]; if (v != null && v !== "" && !checked[q.id]) stageAns[q.id] = v; }
    try {
      const n = await mockNext(S.id, stageAns);
      pending.current = {}; writeDraft(S.id, null);
      if (n.status === "completed") { try { localStorage.removeItem(markKey(S.id)); } catch { /* ignore */ } nav(`/mock/report/${S.id}`, { replace: true }); return; }
      setS(n); setI(0); setAns(n.answers ?? {}); setChecked(n.checked ?? {}); setReview(false);
      toast.success(t("mk_next_module", { s: t(n.section === "math" ? "math" : "rw_long"), n: n.module ?? 1 }));
      moving.current = false;
    } catch (e) {
      moving.current = false;
      toast.error(t("mk_err_" + mockErr(e), { defaultValue: t("mk_err_error") }));
    } finally { setBusy(false); }
  }, [S, ans, checked, nav, t]);

  // Exam Mode: when the server's clock runs out, the module is handed in.
  useEffect(() => { if (timed && left <= 0 && !moving.current) void submitModule(); });

  const check = async () => {
    const q = qs[i]; const v = ans[q.id];
    if (v == null || v === "" || checked[q.id] || checking) return;
    setChecking(true);
    try {
      delete pending.current[q.id];
      const c = await mockCheck(S.id, q.id, v);
      setChecked((x) => ({ ...x, [q.id]: c }));
    } catch (e) { toast.error(t("mk_err_" + mockErr(e), { defaultValue: t("mk_err_error") })); }
    finally { setChecking(false); }
  };

  const leave = async () => {
    await flush();
    if (timed) { try { await mockPause(S.id); } catch { /* the clock keeps running; resume still works */ } }
    nav("/mock-lobby");
  };

  const go = (n: number) => { setI(Math.max(0, Math.min(ids.length - 1, n))); setJump(false); setReview(false); setTimeout(() => headRef.current?.focus(), 0); };
  const q = qs[i];
  if (!q) return null;
  const answered = ids.filter((x) => ans[x] != null && ans[x] !== "").length, marked = ids.filter((x) => marks[x]).length;
  const warn = timed && left < 5 * 60000, crit = timed && left < 60000;
  const panel = pref.panel && (ai || isMath);
  const tab = !ai && pref.tab === "ai" ? "calc" : !isMath && pref.tab !== "ai" ? "ai" : pref.tab;
  const c = checked[q.id];
  const drag = (e: React.PointerEvent) => {
    const box = paneRef.current?.getBoundingClientRect(); if (!box) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => setPref({ split: Math.min(0.78, Math.max(0.3, (ev.clientX - box.left) / box.width)) });
    document.body.style.cursor = "col-resize"; document.body.style.userSelect = "none";
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); document.body.style.cursor = ""; document.body.style.userSelect = ""; };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
  };

  return (
    <div className={cn("min-h-dvh bg-canvas", pref.big && "text-[17px]")}>
      <header className="sticky top-0 z-30 border-b border-line bg-surface">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-3 px-5 max-md:gap-2 max-md:px-3">
          <Logo compact to="/dashboard" />
          <Button variant="outline" size="sm" onClick={() => setExit(true)}><ArrowLeft /><span className="max-sm:sr-only">{t("exit_x")}</span></Button>
          <span className="min-w-0 truncate font-display font-extrabold max-lg:hidden">{secName} — {t("module_n", { n: S.module ?? 1 })}</span>
          <span className="flex-1" />
          {timed ? (
            <>
              <div role="timer" aria-label={t("time_left")} className={cn("flex items-center gap-2 rounded-xl border px-3 py-1.5",
                crit ? "border-err bg-err text-white" : warn ? "border-err-line bg-err-bg text-err" : "border-line", hideT && !warn && "invisible")}>
                <Timer className="size-[18px]" /><b className="font-display text-lg tabular-nums">{clock(left)}</b>
              </div>
              {!warn && <Button variant="ghost" size="icon" aria-label={t(hideT ? "show_t" : "hide_t")} onClick={() => setHideT(!hideT)}>{hideT ? <Eye /> : <EyeOff />}</Button>}
            </>
          ) : <Badge variant="purple" className="h-8 px-3"><Sparkles className="size-3.5" />{t("mk_ai_badge")}</Badge>}
          <span className="flex-1" />
          <div className="flex items-center gap-2 text-sm font-semibold max-md:hidden"><Bar className="w-28" value={(i + 1) / ids.length} /><span>{t("of_n", { i: i + 1, n: ids.length })}</span></div>
          {(ai || isMath) && <Button variant="ghost" size="icon" aria-label={t("tools")} aria-pressed={panel} onClick={() => setPref({ panel: !panel })}>{panel ? <PanelRightClose /> : <PanelRightOpen />}</Button>}
          <Button variant="ghost" size="icon" aria-label={t("font_size")} aria-pressed={pref.big} onClick={() => setPref({ big: !pref.big })} className="max-sm:hidden"><Type /></Button>
          <Button variant="ghost" size="icon" aria-label={t("fullscreen")} className="max-md:hidden" onClick={() => { if (document.fullscreenElement) void document.exitFullscreen(); else void document.documentElement.requestFullscreen?.(); }}><Expand /></Button>
          <ThemeToggle className="max-sm:hidden" />
          <LanguageMenu className="max-sm:hidden" />
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] p-5 pb-28 max-md:p-3 max-md:pb-28">
        {crit && <p className="mb-3 rounded-xl border border-err/30 bg-err-bg px-4 py-2 text-sm font-semibold text-err" role="alert">{t("ex_1min")}</p>}
        <div ref={paneRef} className={cn("min-w-0", panel ? "grid gap-4 lg:flex lg:items-start lg:gap-0" : "")}>
          <Card className="min-w-0" style={panel ? { flexBasis: `${pref.split * 100}%`, flexShrink: 0 } : undefined}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-3.5 max-sm:px-4">
              <h1 ref={headRef} tabIndex={-1} className="font-bold outline-none">{t("q_of", { n: i + 1, t: ids.length })}</h1>
              <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
                <Bookmark className={cn("size-4", marks[q.id] ? "fill-gold text-gold" : "text-ink-2")} />{t("ex_mark")}
                <Switch checked={!!marks[q.id]} onCheckedChange={(v) => setMarks({ ...marks, [q.id]: v })} />
              </label>
            </div>
            <div className="p-6 max-sm:p-4">
              <BankQuestion key={q.id} q={q} big={pref.big} split={!panel && !isMath} value={ans[q.id]} onChange={(v) => choose(q.id, v)}
                result={c ? { correct: c.correct, answer: c.answer, answerDisp: c.answerDisp, accept: c.accept } : undefined} />
              {ai && (
                <div className="mt-5 border-t border-line pt-4">
                  {!c ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <Button onClick={check} disabled={ans[q.id] == null || ans[q.id] === "" || checking}>{checking ? <Loader2 className="animate-spin" /> : <CheckCircle2 />}{t("mk_check")}</Button>
                      <span className="text-xs text-ink-2">{t("mk_check_note")}</span>
                    </div>
                  ) : (
                    <div className={cn("rounded-2xl border px-4 py-3", c.correct ? "border-green/40 bg-mint" : "border-err-line bg-err-bg")} role="status">
                      <p className="flex items-center gap-2 font-bold">{c.correct ? <CheckCircle2 className="size-5 text-green-ink" /> : <XCircle className="size-5 text-err" />}{t(c.correct ? "mk_right" : "mk_wrong")}</p>
                      {c.rationale ? <BankText text={c.rationale} className="mt-2 text-sm" /> : <p className="mt-1 text-sm text-ink-2">{t("mk_no_expl")}</p>}
                      <Button variant="link" className="h-auto px-0" onClick={() => setPref({ panel: true, tab: "ai" })}><Bot className="size-4" />{t("mk_ask_tutor")}</Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
          {panel && <>
            <div role="separator" aria-orientation="vertical" aria-label={t("ex_divider")} aria-valuemin={30} aria-valuemax={78} aria-valuenow={Math.round(pref.split * 100)} tabIndex={0}
              onPointerDown={drag} onKeyDown={(e) => { if (e.key === "ArrowLeft") setPref({ split: Math.max(0.3, pref.split - 0.05) }); if (e.key === "ArrowRight") setPref({ split: Math.min(0.78, pref.split + 0.05) }); }}
              onDoubleClick={() => setPref({ split: 0.6 })}
              className="group relative hidden w-5 shrink-0 cursor-col-resize touch-none items-center justify-center self-stretch lg:flex focus-visible:outline-none">
              <span className="absolute inset-y-2 w-[3px] rounded-full bg-transparent transition group-hover:bg-[#324DC7]/35 group-focus-visible:bg-[#324DC7]/55" />
              <span className="sticky top-[45vh] grid h-14 w-3.5 place-items-center rounded-full border border-line bg-surface shadow-sm transition group-hover:border-[#324DC7] group-focus-visible:border-[#324DC7]">
                <span className="flex gap-[3px]"><span className="h-6 w-[2px] rounded-full bg-ink-2/60" /><span className="h-6 w-[2px] rounded-full bg-ink-2/60" /></span>
              </span>
            </div>
            <Card className="flex min-w-0 flex-col overflow-hidden lg:sticky lg:top-[84px] lg:h-[calc(100dvh-180px)] lg:flex-1">
              <div className="flex items-center justify-between gap-2 border-b border-line px-5 py-3 font-bold">
                <span>{t("tools")}</span>
                <Button variant="ghost" size="sm" onClick={() => setPref({ panel: false })}><PanelRightClose />{t("ex_collapse")}</Button>
              </div>
              <Tabs value={tab} onValueChange={(v) => setPref({ tab: v })} className="flex min-h-0 flex-1 flex-col">
                <TabsList className="mx-4 mt-3">
                  {ai && <TabsTrigger value="ai" className="flex-1"><Bot />{t("mk_tab_ai")}</TabsTrigger>}
                  {isMath && <TabsTrigger value="calc" className="flex-1"><Calculator />{t("ex_graph")}</TabsTrigger>}
                  {isMath && <TabsTrigger value="ref" className="flex-1"><BookOpen />{t("reference")}</TabsTrigger>}
                </TabsList>
                {ai && <TabsContent value="ai" className="mt-0 flex min-h-0 flex-1 flex-col overflow-hidden">
                  <MockTutor q={q} checked={c} picked={typeof ans[q.id] === "number" ? (ans[q.id] as number) : undefined}
                    msgs={chat[q.id] ?? []} setMsgs={(qid, m) => setChat((x) => ({ ...x, [qid]: m }))} />
                </TabsContent>}
                {isMath && <TabsContent value="calc" className="mt-0 flex min-h-0 flex-1 flex-col p-4"><DesmosCalc id={"mock-" + S.id} compact className="h-[460px] lg:h-auto lg:min-h-[320px] lg:flex-1" fallback={<Grapher compact exprs={exprs} onChange={setExprs} />} /><p className="mt-2 shrink-0 text-xs text-ink-2">{t("ex_graph_note")}</p></TabsContent>}
                {isMath && <TabsContent value="ref" className="mt-0 min-h-0 flex-1 overflow-y-auto p-4"><h3 className="mb-2 font-bold">{t("ref_t")}</h3>
                  <ul className="grid gap-1.5 text-sm">{REF.map(([k, v], n) => <li key={n}>{k && <b>{k} </b>}{v}</li>)}</ul></TabsContent>}
              </Tabs>
            </Card>
          </>}
        </div>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface shadow-[0_-6px_20px_rgba(6,69,47,.06)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-5 py-2.5 max-md:px-3">
          <Button variant="outline" disabled={i === 0} onClick={() => go(i - 1)}><ArrowLeft /><span className="max-sm:sr-only">{t("prev")}</span></Button>
          <Popover open={jump} onOpenChange={setJump}>
            <PopoverTrigger asChild><Button variant="outline">{t("q_of", { n: i + 1, t: ids.length })}<ChevronUp /></Button></PopoverTrigger>
            <PopoverContent side="top" align="center" className="w-[330px]">
              <b className="mb-2 block text-sm">{t("navigator")}</b>
              <QuestionGrid ids={ids} cur={i} cols={6} answered={(x) => ans[x] != null && ans[x] !== ""} marked={(x) => !!marks[x]} onGo={go} />
              <Button variant="link" className="mt-2 px-0" onClick={() => { setJump(false); setReview(true); }}>{t("ex_review_all")}</Button>
            </PopoverContent>
          </Popover>
          <span className="text-xs text-ink-2 max-lg:hidden">{t("ex_counts", { u: ids.length - answered, m: marked })}</span>
          <span className={cn("flex items-center gap-1.5 text-xs font-bold max-md:hidden", save === "off" ? "text-err" : "text-green-ink")} aria-live="polite">
            {save === "off" ? <><CloudOff className="size-4" />{t("mk_save_off")}</> : save === "saving" ? <><Loader2 className="size-4 animate-spin" />{t("mk_saving")}</> : <><CheckCircle2 className="size-4" />{t("autosaved")}</>}
          </span>
          <Button onClick={() => (i === ids.length - 1 ? setReview(true) : go(i + 1))}>{t(i === ids.length - 1 ? "ex_to_review" : "next")}<ArrowRight /></Button>
        </div>
      </footer>

      {/* Module review before handing in */}
      <Dialog open={review} onOpenChange={(o) => !busy && setReview(o)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{t("mk_review_t", { s: secName, n: S.module ?? 1 })}</DialogTitle>
            <DialogDescription>{t("mk_review_d", { a: answered, n: ids.length, m: marked })}</DialogDescription>
          </DialogHeader>
          <QuestionGrid ids={ids} cur={i} cols={7} answered={(x) => ans[x] != null && ans[x] !== ""} marked={(x) => !!marks[x]} onGo={go} />
          {answered < ids.length && <p className="text-sm text-warn-ink">{t("mk_unanswered", { n: ids.length - answered })}</p>}
          <p className="text-xs text-ink-2">{t((S.stage ?? 1) < (S.stages ?? 1) ? "mk_submit_next" : "mk_submit_last")}</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setReview(false)} disabled={busy}>{t("mk_keep_working")}</Button>
            <Button onClick={() => void submitModule()} disabled={busy}>{busy ? <Loader2 className="animate-spin" /> : <Send />}{t("mk_submit_module")}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={exit} onOpenChange={setExit}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("ex_exit_t")}</DialogTitle><DialogDescription>{t(timed ? "mk_exit_exam" : "mk_exit_ai")}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" autoFocus onClick={() => setExit(false)}>{t("keep")}</Button><Button onClick={() => void leave()}>{t("ex_save_exit")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
