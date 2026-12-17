/* Practice Session workspace for Question Bank sets, laid out like Bluebook.
 *  - Top bar: back on the left; the timer with Pause and Hide in the middle; Details, Reference, Calculator,
 *    AI tutor, Annotate, Report and More on the right.
 *  - The question (and, for Reading and Writing, the passage beside it); one side panel that shows either
 *    the AI tutor or the Desmos calculator.
 *  - Bottom bar: "Question i of n" opens the question grid (answered, marked for review, difficulty colour,
 *    right or wrong); Back and Next.
 * Answers are checked on the server (bank_answer); the page never sees an answer before the student checks.
 * Marks for review and saved questions are the student's own lists on the server (0014–0016). */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowLeft, Bookmark, Bot, Calculator, Check, CheckCircle2, ChevronRight, ChevronUp, Clock, Eraser, Eye, EyeOff, Flag,
  Highlighter, Info, Loader2, LogIn, MapPin, MoreVertical, Pause, Play, RotateCcw, Shapes, X, XCircle,
} from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { bankAnswer, bankErr, bankFlag, bankQuestion, bankReveal, bankSave, bankSetStatus, domainLabel, loadSet, saveSet, type BankSet, type PracticeQ } from "@/lib/bank";
import type { Ans, Checked, Diff } from "@/lib/mocks";
import { BankFigure, BankQuestion, BankText } from "@/components/BankText";
import { MockTutor, type ChatMsg } from "@/components/MockTutor";
import { DesmosCalc } from "@/components/Desmos";
import { Grapher } from "@/components/Grapher";
import { ReferenceSheet } from "@/components/ReferenceSheet";
import { ReportQuestion } from "@/components/ReportQuestion";
import { Note } from "@/components/common";
import { MascotReaction, bumpStreak } from "@/components/reaction";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/** Bluebook's blue. */
const BB = "#324DC7";
/** m:ss (or h:mm:ss). */
const fmt = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return (h ? `${h}:${String(m).padStart(2, "0")}` : String(m).padStart(2, "0")) + ":" + String(s % 60).padStart(2, "0");
};
const DIFF_BG: Record<Diff, string> = { easy: "bg-[#2FA35B]", medium: "bg-[#F2B233]", hard: "bg-[#E5484D]" };
const diffKey = (d: Diff) => (d === "hard" ? "diff_h" : d === "medium" ? "diff_m" : "diff_e");
type Panel = "ai" | "calc" | null;
type Info = { marked: boolean; saved: boolean; difficulty?: Diff | null };
const ls = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};

export default function BankPractice() {
  const { t } = useT();
  const { session, ready } = useCloud();
  if (!cloudOn || (ready && (!session || isSample()))) {
    return (
      <Card className="mx-auto max-w-md p-8 text-center">
        <h1 className="font-display text-xl font-extrabold">{t("nav_bank")}</h1>
        <p className="mt-1 text-sm text-ink-2">{t("qb_signin")}</p>
        {cloudOn && <Button asChild className="mt-4"><Link to="/login"><LogIn />{t("signin")}</Link></Button>}
      </Card>
    );
  }
  return <Workspace ready={ready && !!session} />;
}

function Workspace({ ready }: { ready: boolean }) {
  const { id = "" } = useParams();
  const { t } = useT();
  const nav = useNavigate();

  // the set this question belongs to; a question opened on its own is a set of one
  const [set, setSetS] = useState<BankSet>(() => {
    const s = loadSet();
    const base = s && s.ids.includes(id) ? s : { ids: [id], label: "", back: "/question-bank" };
    return base.at ? base : { ...base, at: Date.now() };
  });
  const setSet = useCallback((f: (s: BankSet) => BankSet) => setSetS((o) => { const n = f(o); saveSet(n); return n; }), []);
  useEffect(() => { saveSet(set); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const at = Math.max(0, set.ids.indexOf(id)), total = set.ids.length;

  const [q, setQ] = useState<PracticeQ | null>(null), [err, setErr] = useState("");
  const [ans, setAns] = useState<Ans | undefined>(undefined);
  const [res, setRes] = useState<Checked | null>(null), [busy, setBusy] = useState(false);
  const [run, setRun] = useState(0);
  const [chat, setChat] = useState<Record<string, ChatMsg[]>>({});
  const [view, setView] = useState<"passage" | "question">("passage");
  const [panel, setPanelS] = useState<Panel>(() => {
    const v = ls.get("sat1600.ps.panel");
    if (v === "none") return null;
    if (v === "ai" || v === "calc") return v;
    return typeof window !== "undefined" && window.innerWidth >= 1024 ? "ai" : null;
  });
  const setPanel = (p: Panel) => { setPanelS(p); ls.set("sat1600.ps.panel", p ?? "none"); };
  // side panel width on large screens, dragged with the divider, remembered per panel
  const [panelW, setPanelW] = useState<Record<"ai" | "calc", number>>(() => ({
    ai: Number(ls.get("sat1600.ps.w.ai")) || 380, calc: Number(ls.get("sat1600.ps.w.calc")) || 460 }));
  const clampW = (w: number) => Math.round(Math.min(Math.max(w, 320), Math.max(360, window.innerWidth * 0.7)));
  const sizePanel = (w: number) => {
    if (!panel) return;
    const v = clampW(w);
    setPanelW((x) => ({ ...x, [panel]: v }));
    ls.set("sat1600.ps.w." + panel, String(v));
  };
  const dragPanel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!panel) return;
    e.preventDefault();
    const handle = e.currentTarget;
    handle.setPointerCapture(e.pointerId);
    document.body.style.cursor = "col-resize"; document.body.style.userSelect = "none";
    const move = (ev: PointerEvent) => sizePanel(window.innerWidth - ev.clientX);
    const up = () => {
      handle.removeEventListener("pointermove", move); handle.removeEventListener("pointerup", up); handle.removeEventListener("pointercancel", up);
      document.body.style.cursor = ""; document.body.style.userSelect = "";
    };
    handle.addEventListener("pointermove", move); handle.addEventListener("pointerup", up); handle.addEventListener("pointercancel", up);
  };
  const [annot, setAnnot] = useState(false), [hlKey, setHlKey] = useState(0);
  const [exprs, setExprs] = useState<string[]>([""]);
  const [info, setInfo] = useState<Record<string, Info>>({});
  const [flagging, setFlagging] = useState(false);
  const [refOpen, setRefOpen] = useState(false), [reportOpen, setReportOpen] = useState(false), [gridOpen, setGridOpen] = useState(false);
  useTitle(t("ps_title"));

  // marks, saved flags and difficulty for the whole set, once (servers before 0016 take 100 at a time)
  useEffect(() => {
    if (!ready) return;
    const put = (m: Awaited<ReturnType<typeof bankSetStatus>>) =>
      setInfo((o) => ({ ...o, ...Object.fromEntries(Object.entries(m).map(([k, v]) => [k, { marked: v.marked, saved: v.saved, difficulty: v.difficulty ?? o[k]?.difficulty }])) }));
    bankSetStatus(set.ids.slice(0, 2000)).then(put, () => bankSetStatus(set.ids.slice(0, 100)).then(put, () => null));
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!ready) return;
    setQ(null); setErr(""); setRes(null); setAns(undefined); setAnnot(false); setView("passage");
    let live = true;
    bankQuestion(id).then(async (x) => {
      if (!live) return;
      setQ(x);
      setInfo((m) => ({ ...m, [x.id]: { marked: !!x.marked, saved: !!x.saved, difficulty: x.difficulty } }));
      if (x.mine) {
        setAns(x.mine.answer);
        try {
          const r = await bankReveal(id);
          if (live) { setRes({ correct: x.mine.correct, ...r }); setSet((s) => ({ ...s, res: { ...s.res, [x.id]: x.mine!.correct } })); }
        } catch { /* shows the question unanswered */ }
      }
    }, (e) => live && setErr(bankErr(e)));
    return () => { live = false; };
  }, [id, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- timer: a countdown for timed sets, a stopwatch otherwise; practice, so time never blocks answering ----
  const timed = !!(set.timed && set.mins);
  const paused = timed ? set.pausedLeft != null : set.pausedEl != null;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (paused) return;
    const h = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(h);
  }, [paused]);
  const start = set.at ?? now;
  const clockMs = timed
    ? (paused ? set.pausedLeft! : start + set.mins! * 60_000 - now)
    : (paused ? set.pausedEl! : now - start);
  const over = timed && !paused && clockMs <= 0;
  const togglePause = () => setSet((s) => {
    const t0 = s.at ?? Date.now(), n = Date.now();
    if (s.timed && s.mins) {
      if (s.pausedLeft != null) return { ...s, at: n - (s.mins * 60_000 - s.pausedLeft), pausedLeft: undefined };
      return { ...s, pausedLeft: Math.max(0, t0 + s.mins * 60_000 - n) };
    }
    if (s.pausedEl != null) return { ...s, at: n - s.pausedEl, pausedEl: undefined };
    return { ...s, pausedEl: Math.max(0, n - t0) };
  });
  const [hideClock, setHideClockS] = useState(() => ls.get("sat1600.ps.hideclock") === "1");
  const setHideClock = (v: boolean) => { setHideClockS(v); ls.set("sat1600.ps.hideclock", v ? "1" : "0"); };

  const resMap = set.res ?? {};
  const go = (n: number) => { if (set.ids[n]) { setGridOpen(false); nav(`/question-bank/q/${encodeURIComponent(set.ids[n])}`); } };
  const check = async () => {
    if (!q || ans == null || ans === "" || busy) return;
    setBusy(true);
    try {
      const r = await bankAnswer(q.id, ans);
      setRes(r); setRun(bumpStreak(r.correct));
      setSet((s) => ({ ...s, res: { ...s.res, [q.id]: r.correct } }));
    } catch (e) { toast.error(t("qb_err_" + bankErr(e), { defaultValue: t("mk_err_error") })); } finally { setBusy(false); }
  };
  const retry = () => { setRes(null); setAns(undefined); };
  const flip = async (kind: "marked" | "saved") => {
    if (!q || flagging) return;
    const on = !info[q.id]?.[kind];
    setFlagging(true);
    try {
      const v = kind === "marked" ? (await bankFlag(q.id, on)).marked : (await bankSave(q.id, on)).saved;
      setInfo((m) => ({ ...m, [q.id]: { marked: m[q.id]?.marked ?? false, saved: m[q.id]?.saved ?? false, difficulty: m[q.id]?.difficulty ?? q.difficulty, [kind]: v } }));
    } catch (e) { toast.error(t("qb_err_" + bankErr(e), { defaultValue: t("mk_err_error") })); } finally { setFlagging(false); }
  };

  // ---- annotate: highlight a selection inside the passage ----
  const passRef = useRef<HTMLDivElement>(null);
  const highlight = () => {
    if (!annot) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount || !passRef.current) return;
    const r = sel.getRangeAt(0);
    if (!passRef.current.contains(r.commonAncestorContainer)) return;
    const mark = document.createElement("mark");
    mark.className = "rounded-sm bg-[#FFE58A] px-0.5 text-inherit dark:bg-[#7a6514]";
    try { r.surroundContents(mark); } catch { /* a selection across formatting: leave it */ }
    sel.removeAllRanges();
  };

  const section = q?.section ?? set.section;
  const secName = section ? t(section === "math" ? "math" : "rw_long") : "";
  const topic = q && set.section && set.section !== q.section ? domainLabel(t, q.domain) : set.topic || (q ? domainLabel(t, q.domain) : "");
  const isMath = section === "math";
  /** Reading and Writing passages sit beside the question; a Math figure or table stays above it. */
  const hasPassage = !!q && q.section !== "math" && !!(q.stimulus || q.figure);
  const marked = !!(q && info[q.id]?.marked), saved = !!(q && info[q.id]?.saved);
  const blank = ans == null || ans === "";
  // with a side panel open the passage/question split needs a wider screen
  const split = panel ? "xl" : "lg";

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-0 overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_8px_28px_rgba(20,35,28,.06)]">
      {/* ---------- top bar ---------- */}
      <header className="relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 bg-surface px-4 py-2.5 max-md:grid-cols-[minmax(0,1fr)_auto] max-md:px-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link to={set.back} aria-label={t("qb_back")} className="grid size-10 shrink-0 place-items-center rounded-full text-ink hover:bg-canvas"><ArrowLeft className="size-6" /></Link>
          <div className="min-w-0">
            <h1 className="truncate font-display text-[18px] font-extrabold leading-tight max-sm:text-[16px]">{t("ps_title")}</h1>
            <p className="truncate text-[13px] text-ink-2">{[secName, topic].filter(Boolean).join(" · ")}</p>
          </div>
        </div>

        <div role="timer" aria-live="off" aria-label={t(timed ? "ps_time_left" : "ps_time_spent")} className="flex flex-col items-center">
          {hideClock ? <Clock className="my-1 size-6 text-ink-2" aria-hidden="true" />
            : <b className={cn("font-display text-[22px] leading-none tabular-nums tracking-wide max-sm:text-[19px]", over && "text-[#C5221F]")}>{over ? t("qb_over") : fmt(clockMs)}</b>}
          <div className="mt-1.5 flex gap-1.5">
            <button type="button" onClick={togglePause} aria-pressed={paused}
              className="flex h-7 items-center gap-1 rounded-full border border-ink/60 px-2.5 text-[12px] font-semibold hover:bg-canvas [&_svg]:size-3">
              {paused ? <Play className="fill-current" /> : <Pause className="fill-current" />}{t(paused ? "ps_resume_s" : "ps_pause_s")}</button>
            <button type="button" onClick={() => setHideClock(!hideClock)} aria-pressed={hideClock}
              className="flex h-7 items-center gap-1 rounded-full border border-ink/60 px-2.5 text-[12px] font-semibold hover:bg-canvas [&_svg]:size-3.5">
              {hideClock ? <Eye /> : <EyeOff />}{t(hideClock ? "ps_show" : "ps_hide")}</button>
          </div>
        </div>

        <nav aria-label={t("tools")} className="flex min-w-0 items-center justify-end gap-0.5 max-md:col-span-2 max-md:justify-between max-md:border-t max-md:border-line max-md:pt-1.5">
          <Popover>
            <PopoverTrigger asChild><ToolBtn icon={<Info />} label={t("ps_details")} disabled={!q} /></PopoverTrigger>
            <PopoverContent align="end" className="w-[300px]">
              {q && <Details q={q} i={at + 1} n={total} secName={secName} />}
            </PopoverContent>
          </Popover>
          {isMath && <ToolBtn icon={<Shapes />} label={t("reference")} onClick={() => setRefOpen(true)} />}
          {isMath && <ToolBtn icon={<Calculator />} label={t("ps_calc")} on={panel === "calc"} onClick={() => setPanel(panel === "calc" ? null : "calc")} />}
          <ToolBtn icon={<Bot />} label={t("ps_ai")} on={panel === "ai"} onClick={() => setPanel(panel === "ai" ? null : "ai")} />
          {hasPassage && <ToolBtn icon={<Highlighter />} label={t("ps_annot")} on={annot} onClick={() => setAnnot(!annot)} />}
          <ToolBtn icon={<Flag />} label={t("ps_report")} onClick={() => setReportOpen(true)} disabled={!q} />
          <DropdownMenu>
            <DropdownMenuTrigger asChild><ToolBtn icon={<MoreVertical />} label={t("ps_more")} /></DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem disabled={!q || flagging} onSelect={() => void flip("saved")}><Bookmark className={cn(saved && "fill-gold text-gold")} />{t(saved ? "qb_unsave" : "qb_save")}</DropdownMenuItem>
              {hasPassage && <DropdownMenuItem onSelect={() => setHlKey((k) => k + 1)}><Eraser />{t("ps_clear_hl")}</DropdownMenuItem>}
              <DropdownMenuItem onSelect={() => nav(set.back)}><ArrowLeft />{t("qb_back")}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
        {/* Bluebook's dashed rule under the top bar */}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-[repeating-linear-gradient(90deg,#2E3B8F_0_18px,transparent_18px_22px,#F2B233_22px_34px,transparent_34px_38px,#2FA35B_38px_52px,transparent_52px_56px)] opacity-80" />
      </header>
      {paused && <p className="bg-[#FFF6E2] px-4 py-2 text-center text-[13px] font-medium text-[#7A5600] dark:bg-gold-bg dark:text-gold">{t("ps_paused")}</p>}
      {over && <p className="bg-[#FDECEC] px-4 py-2 text-center text-[13px] font-medium text-[#9B1C1C] dark:bg-err-bg dark:text-err">{t("qb_time_up")}</p>}

      {/* ---------- question + side panel ---------- */}
      <div className="flex min-h-[calc(100dvh-250px)] min-w-0">
        <main className="min-w-0 flex-1 px-6 pb-8 pt-5 max-sm:px-3.5">
          {err ? (
            <div className="py-14 text-center">
              <h2 className="font-display text-xl font-extrabold">{t("qb_err_t")}</h2>
              <p className="mt-1 text-sm text-ink-2">{t("qb_err_" + err, { defaultValue: t("mk_err_error") })}</p>
            </div>
          ) : !q ? (
            <div className="grid place-items-center py-24"><Loader2 className="size-7 animate-spin text-ink-2" aria-label={t("loading")} /></div>
          ) : (
            <>
              {hasPassage && (
                <div role="tablist" aria-label={t("ps_view")} className={cn("mb-4 flex rounded-full bg-canvas p-1", split === "xl" ? "xl:hidden" : "lg:hidden")}>
                  {(["passage", "question"] as const).map((v) => (
                    <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)}
                      className={cn("h-10 flex-1 rounded-full text-[15px] font-semibold transition", view === v ? "bg-[#324DC7] text-white shadow" : "text-ink hover:bg-surface")}>{t(v === "passage" ? "ps_passage" : "ps_question")}</button>
                  ))}
                </div>
              )}
              <div className={cn("grid min-w-0 gap-6", hasPassage && (split === "xl" ? "xl:grid-cols-2 xl:gap-0" : "lg:grid-cols-2 lg:gap-0"))}>
                {hasPassage && (
                  <section aria-label={t("ps_passage")} className={cn("min-w-0", split === "xl" ? "xl:border-r-[3px] xl:border-[#D9D9D9] xl:pr-7" : "lg:border-r-[3px] lg:border-[#D9D9D9] lg:pr-7",
                    view === "question" && (split === "xl" ? "max-xl:hidden" : "max-lg:hidden"))}>
                    {annot && <p className="mb-2 flex items-center gap-1.5 text-[13px] text-ink-2"><Highlighter className="size-4 text-[#B88A00]" />{t("ps_annot_help")}</p>}
                    <div key={hlKey} ref={passRef} onMouseUp={highlight} onTouchEnd={highlight}
                      className={cn("text-[16.5px] leading-[1.8] max-sm:text-[15.5px]", annot && "cursor-text selection:bg-[#FFE58A]")}>
                      <BankFigure src={q.figure} alt={q.figure_alt} />
                      <BankText text={q.stimulus} />
                    </div>
                    <Button variant="outline" className={cn("mt-5 w-full rounded-full", split === "xl" ? "xl:hidden" : "lg:hidden")} onClick={() => setView("question")}>{t("ps_to_question")}<ChevronRight /></Button>
                  </section>
                )}
                <section aria-label={t("ps_question")} className={cn("mx-auto w-full min-w-0", !hasPassage && "max-w-[820px]",
                  hasPassage && (split === "xl" ? "xl:pl-7" : "lg:pl-7"),
                  hasPassage && view === "passage" && (split === "xl" ? "max-xl:hidden" : "max-lg:hidden"))}>
                  {/* Bluebook's question strip: number, Mark for Review, difficulty */}
                  <div className="mb-4 flex min-h-11 items-center gap-3 border-b-2 border-dashed border-[#B8B8B8] bg-[#F0F0F0] pr-3 dark:border-line dark:bg-white/5">
                    <span className="grid h-11 min-w-11 place-items-center bg-[#1E1E1E] px-2 font-display text-[18px] font-bold text-white dark:bg-black">{at + 1}</span>
                    <button type="button" onClick={() => void flip("marked")} disabled={flagging} aria-pressed={marked}
                      className="flex items-center gap-1.5 rounded-md px-1 py-1 text-[15px] font-medium hover:underline disabled:opacity-60">
                      <Bookmark className={cn("size-5", marked ? "fill-[#C5221F] text-[#C5221F]" : "text-ink")} />{t(marked ? "ps_marked_on" : "ps_mark")}</button>
                    <span className="flex-1" />
                    {q.difficulty && <span className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-2"><span className={cn("size-2.5 rounded-full", DIFF_BG[q.difficulty])} />{t(diffKey(q.difficulty))}</span>}
                  </div>
                  {q.mine && res && <Note className="mb-4">{t("qb_seen", { n: q.mine.tries })}</Note>}
                  <BankQuestion key={q.id + (res ? "r" : "")} q={q} noPassage={hasPassage} blue value={ans} onChange={res ? undefined : setAns}
                    result={res ? { correct: res.correct, answer: res.answer, answerDisp: res.answerDisp, accept: res.accept } : undefined} />
                  <div className="mt-5">
                    {!res ? (
                      <div className="flex flex-wrap items-center gap-3">
                        <Button onClick={() => void check()} disabled={blank || busy} className="rounded-full bg-[#324DC7] px-6 hover:bg-[#2a41a8]">
                          {busy ? <Loader2 className="animate-spin" /> : <Check />}{t("mk_check")}</Button>
                        <span className="text-xs text-ink-2">{t("qb_check_note")}</span>
                      </div>
                    ) : (
                      <>
                        <MascotReaction state={res.correct ? "correct" : "incorrect"} seed={q.id.length * 31 + (q.skill?.length ?? 0)} streak={run} className="mb-3" />
                        <div className={cn("rounded-2xl border px-4 py-3", res.correct ? "border-green/40 bg-mint" : "border-err-line bg-err-bg")} role="status">
                          <p className="flex items-center gap-2 font-bold">{res.correct ? <CheckCircle2 className="size-5 text-green-ink" /> : <XCircle className="size-5 text-err" />}{t(res.correct ? "mk_right" : "mk_wrong")}</p>
                          {res.rationale ? <BankText text={res.rationale} className="mt-2 text-sm" /> : <p className="mt-1 text-sm text-ink-2">{t("mk_no_expl")}</p>}
                          <Button variant="outline" size="sm" className="mt-2 rounded-full" onClick={retry}><RotateCcw />{t("qb_try_again")}</Button>
                        </div>
                      </>
                    )}
                  </div>
                </section>
              </div>
            </>
          )}
        </main>

        {/* ---------- side panel: AI tutor or calculator ---------- */}
        {panel && (
          <aside aria-label={t(panel === "ai" ? "ps_ai" : "ps_calc")}
            style={{ ["--pw" as string]: `${panelW[panel]}px` }}
            className={cn("relative flex min-w-0 shrink-0 flex-col border-l border-line bg-surface lg:w-[var(--pw)]",
              "lg:sticky lg:top-[68px] lg:h-[calc(100dvh-68px-76px)] lg:self-start",
              "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-50 max-lg:h-[78dvh] max-lg:rounded-t-3xl max-lg:border-t max-lg:shadow-[0_-12px_40px_rgba(0,0,0,.22)]")}>
            <div role="separator" aria-orientation="vertical" aria-label={t("ex_divider")} tabIndex={0}
              aria-valuenow={panelW[panel]} aria-valuemin={320} aria-valuemax={Math.round(window.innerWidth * 0.7)}
              onPointerDown={dragPanel} onDoubleClick={() => sizePanel(panel === "calc" ? 460 : 380)}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") { e.preventDefault(); sizePanel(panelW[panel] + 40); }
                else if (e.key === "ArrowRight") { e.preventDefault(); sizePanel(panelW[panel] - 40); }
              }}
              className="group absolute inset-y-0 -left-2 z-10 hidden w-4 cursor-col-resize touch-none items-center justify-center outline-none lg:flex">
              <span className="h-full w-[3px] rounded-full bg-transparent transition group-hover:bg-[#324DC7]/40 group-focus-visible:bg-[#324DC7]/60" />
              <span className="absolute grid h-14 w-3.5 place-items-center rounded-full border border-line bg-surface shadow-sm transition group-hover:border-[#324DC7] group-focus-visible:border-[#324DC7]">
                <span className="flex gap-[3px]"><span className="h-6 w-[2px] rounded-full bg-ink-2/60" /><span className="h-6 w-[2px] rounded-full bg-ink-2/60" /></span>
              </span>
            </div>
            <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
              <span className="flex items-center gap-2 font-bold [&_svg]:size-5">{panel === "ai" ? <Bot /> : <Calculator />}{t(panel === "ai" ? "ps_ai" : "ps_calc")}</span>
              <span className="flex-1" />
              {isMath && (
                <Button variant="ghost" size="sm" onClick={() => setPanel(panel === "ai" ? "calc" : "ai")}>
                  {panel === "ai" ? <Calculator /> : <Bot />}{t(panel === "ai" ? "ps_calc" : "ps_ai")}</Button>
              )}
              <Button variant="ghost" size="icon" onClick={() => setPanel(null)} aria-label={t("close")}><X /></Button>
            </div>
            <div className={cn("min-h-0 flex-1", panel === "ai" ? "overflow-y-auto p-4" : "flex flex-col p-3")}>
              {panel === "ai" ? (
                q ? <MockTutor list q={q} checked={res ?? undefined} picked={typeof ans === "number" ? ans : undefined}
                  msgs={chat[q.id] ?? []} setMsgs={(qid, m) => setChat((x) => ({ ...x, [qid]: m }))} />
                  : <div className="grid place-items-center py-10"><Loader2 className="size-5 animate-spin text-ink-2" /></div>
              ) : (
                <DesmosCalc id={"bank-" + set.ids[0]} compact className="min-h-[320px] flex-1" fallback={<Grapher compact exprs={exprs} onChange={setExprs} />} />
              )}
            </div>
          </aside>
        )}
      </div>

      {/* ---------- bottom bar ---------- */}
      <footer className="sticky bottom-0 z-20 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur [padding-bottom:calc(0.75rem+env(safe-area-inset-bottom))] max-sm:px-2.5">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-[repeating-linear-gradient(90deg,#2E3B8F_0_18px,transparent_18px_22px,#F2B233_22px_34px,transparent_34px_38px,#2FA35B_38px_52px,transparent_52px_56px)] opacity-80" />
        <span className="truncate text-[14px] font-semibold text-ink-2 max-md:hidden">{set.label || secName}</span>
        <Popover open={gridOpen} onOpenChange={setGridOpen}>
          <PopoverTrigger asChild>
            <button type="button" className="flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E1E1E] px-5 text-[15px] font-bold tabular-nums text-white hover:bg-black max-md:col-start-1 max-sm:px-3.5 max-sm:text-[14px] dark:bg-[#2b2b2b]">
              {t("ps_q_of", { i: at + 1, n: total })}<ChevronUp className={cn("size-5 transition", gridOpen && "rotate-180")} /></button>
          </PopoverTrigger>
          <PopoverContent side="top" align="center" sideOffset={14} className="w-[min(620px,calc(100vw-20px))] p-0">
            <QuestionGrid ids={set.ids} cur={at} res={resMap} info={info} title={secName} onGo={go} onClose={() => setGridOpen(false)} back={set.back} />
          </PopoverContent>
        </Popover>
        <div className="flex justify-end gap-2">
          <Button disabled={at === 0} onClick={() => go(at - 1)} className="h-11 rounded-full bg-[#324DC7] px-6 text-[15px] hover:bg-[#2a41a8] max-sm:px-4">
            <span className="max-sm:sr-only">{t("prev")}</span><ChevronRight className="rotate-180 sm:hidden" /></Button>
          {at < total - 1 ? (
            <Button onClick={() => go(at + 1)} className="h-11 rounded-full bg-[#324DC7] px-7 text-[15px] hover:bg-[#2a41a8] max-sm:px-4">
              <span className="max-sm:sr-only">{t("ps_next")}</span><ChevronRight className="sm:hidden" /></Button>
          ) : (
            <Button asChild className="h-11 rounded-full bg-[#324DC7] px-6 text-[15px] hover:bg-[#2a41a8]"><Link to={set.back}>{t("ps_finish")}</Link></Button>
          )}
        </div>
      </footer>

      <Dialog open={refOpen} onOpenChange={setRefOpen}>
        <DialogContent className="max-h-[92dvh] overflow-y-auto sm:max-w-[960px]">
          <DialogHeader>
            <DialogTitle><span className="inline-block bg-[#1E1E1E] px-2.5 py-1 text-[15px] font-bold uppercase tracking-wide text-white">{t("reference")}</span></DialogTitle>
            <DialogDescription className="sr-only">{t("ref_t")}</DialogDescription>
          </DialogHeader>
          <ReferenceSheet />
        </DialogContent>
      </Dialog>
      {q && <ReportQuestion open={reportOpen} onOpenChange={setReportOpen} qid={q.id} num={at + 1} />}
    </div>
  );
}

/** Bluebook-style tool: icon above a small label. */
function ToolBtn({ icon, label, on, onClick, disabled, ...rest }: { icon: React.ReactNode; label: string; on?: boolean; onClick?: () => void; disabled?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} disabled={disabled} {...rest}
      className={cn("relative flex min-w-[54px] flex-col items-center gap-0.5 rounded-lg px-1.5 py-1.5 text-[12px] font-semibold transition hover:bg-canvas disabled:opacity-45 [&_svg]:size-[21px] max-sm:min-w-0 max-sm:px-1",
        on ? "text-[#324DC7] after:absolute after:inset-x-2 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-[#324DC7] dark:text-[#9AABF5] dark:after:bg-[#9AABF5]" : "text-ink")}>
      {icon}<span className="max-sm:sr-only">{label}</span>
    </button>
  );
}

function Details({ q, i, n, secName }: { q: PracticeQ; i: number; n: number; secName: string }) {
  const { t } = useT();
  const rows: [string, React.ReactNode][] = [
    [t("ps_question"), t("ps_q_of", { i, n })],
    [t("qb_row_domain"), secName],
    [t("topic"), domainLabel(t, q.domain)],
    ...(q.skill ? [[t("qb_skill"), q.skill] as [string, React.ReactNode]] : []),
    [t("difficulty"), q.difficulty ? <span className="inline-flex items-center gap-1.5"><span className={cn("size-2.5 rounded-full", DIFF_BG[q.difficulty])} />{t(diffKey(q.difficulty))}</span> : "—"],
    [t("ps_type"), t(q.qtype === "spr" ? "ps_type_spr" : "ps_type_mc")],
    ...(q.source ? [[t("qb_source"), q.source] as [string, React.ReactNode]] : []),
  ];
  return (
    <div>
      <h2 className="mb-2 flex items-center gap-2 font-display text-[16px] font-extrabold"><Info className="size-5" />{t("ps_info")}</h2>
      <dl className="divide-y divide-line text-[14px]">
        {rows.map(([k, v]) => <div key={k} className="flex items-start justify-between gap-3 py-2"><dt className="shrink-0 text-ink-2">{k}</dt><dd className="min-w-0 text-right font-medium">{v}</dd></div>)}
      </dl>
      <p className="mt-2 break-all text-[11px] text-ink-2">ID: {q.id}</p>
    </div>
  );
}

type GridFilter = "all" | "marked" | "open" | "wrong";
/** Bluebook's question grid: dashed = not answered, blue = answered, red bookmark = marked for review, pin =
 * current. Under each box, a bar in the question's difficulty colour; a small tick or cross once checked. */
function QuestionGrid({ ids, cur, res, info, title, onGo, onClose, back }: {
  ids: string[]; cur: number; res: Record<string, boolean>; info: Record<string, Info>; title: string; onGo: (i: number) => void; onClose: () => void; back: string;
}) {
  const { t } = useT();
  const [f, setF] = useState<GridFilter>("all");
  const counts = useMemo(() => ({
    all: ids.length, marked: ids.filter((x) => info[x]?.marked).length,
    open: ids.filter((x) => res[x] == null).length, wrong: ids.filter((x) => res[x] === false).length,
  }), [ids, res, info]);
  const items = ids.map((x, i) => ({ x, i })).filter(({ x }) =>
    f === "all" || (f === "marked" && info[x]?.marked) || (f === "open" && res[x] == null) || (f === "wrong" && res[x] === false));
  const curRef = useRef<HTMLLIElement>(null);
  useEffect(() => { curRef.current?.scrollIntoView({ block: "nearest" }); }, []);
  return (
    <div>
      <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
        <h2 className="flex-1 font-display text-[17px] font-extrabold">{t("ps_grid_t", { s: title || t("ps_title") })}</h2>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label={t("close")}><X /></Button>
      </div>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-line px-5 py-2.5 text-[12.5px] text-ink-2">
        <li className="flex items-center gap-1.5"><MapPin className="size-4 fill-[#1E1E1E] text-[#1E1E1E] dark:fill-white dark:text-white" />{t("ps_lg_current")}</li>
        <li className="flex items-center gap-1.5"><span className="size-4 rounded-[3px] border-[1.5px] border-dashed border-ink-2" />{t("ps_unanswered")}</li>
        <li className="flex items-center gap-1.5"><span className="size-4 rounded-[3px] bg-[#324DC7]" />{t("ps_lg_answered")}</li>
        <li className="flex items-center gap-1.5"><Bookmark className="size-4 fill-[#C5221F] text-[#C5221F]" />{t("ps_lg_review")}</li>
        <li className="flex items-center gap-1.5"><span className="h-1 w-4 rounded-full bg-[#2FA35B]" />{t("diff_e")}</li>
        <li className="flex items-center gap-1.5"><span className="h-1 w-4 rounded-full bg-[#F2B233]" />{t("diff_m")}</li>
        <li className="flex items-center gap-1.5"><span className="h-1 w-4 rounded-full bg-[#E5484D]" />{t("diff_h")}</li>
      </ul>
      <div role="group" aria-label={t("ps_filter")} className="flex flex-wrap gap-1.5 px-5 pt-3">
        {(["all", "marked", "open", "wrong"] as GridFilter[]).map((k) => (
          <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}
            className={cn("h-8 rounded-full border px-3 text-[13px] font-semibold tabular-nums transition", f === k ? "border-[#324DC7] bg-[#EDF0FC] text-[#324DC7] dark:bg-[#1d2544] dark:text-[#9AABF5]" : "border-line hover:border-[#324DC7]/50")}>
            {t("ps_gf_" + k, { n: counts[k] })}</button>
        ))}
      </div>
      <ol className="grid max-h-[min(52vh,440px)] grid-cols-[repeat(auto-fill,minmax(44px,1fr))] gap-x-3 gap-y-6 overflow-y-auto px-5 pb-5 pt-6">
        {items.map(({ x, i }) => {
          const r = res[x], m = info[x]?.marked, d = info[x]?.difficulty, here = i === cur;
          return (
            <li key={x} ref={here ? curRef : undefined} className="relative flex justify-center">
              {here && <MapPin aria-hidden="true" className="absolute -top-5 left-1/2 size-4 -translate-x-1/2 fill-[#1E1E1E] text-[#1E1E1E] dark:fill-white dark:text-white" />}
              <button type="button" onClick={() => onGo(i)} aria-current={here ? "step" : undefined}
                aria-label={[t("ps_q_of", { i: i + 1, n: ids.length }), r != null ? t("ps_lg_answered") : t("ps_unanswered"),
                  r === true ? t("ps_correct") : r === false ? t("ps_incorrect") : "", m ? t("ps_lg_review") : "", d ? t(diffKey(d)) : ""].filter(Boolean).join(", ")}
                className={cn("relative grid size-11 place-items-center rounded-[4px] text-[15px] font-bold tabular-nums transition",
                  r != null ? "bg-[#324DC7] text-white hover:bg-[#2a41a8]" : "border-[1.5px] border-dashed border-[#6B6B6B] text-[#324DC7] hover:bg-[#EDF0FC] dark:border-ink-2 dark:text-[#9AABF5] dark:hover:bg-white/5",
                  here && "ring-2 ring-[#1E1E1E] ring-offset-2 ring-offset-surface dark:ring-white")}>
                {i + 1}
                {m && <Bookmark aria-hidden="true" className="absolute -right-1.5 -top-2 size-4 fill-[#C5221F] text-[#C5221F]" />}
                {r != null && (
                  <span aria-hidden="true" className={cn("absolute -bottom-1.5 -right-1.5 grid size-4 place-items-center rounded-full text-white ring-2 ring-surface", r ? "bg-[#2FA35B]" : "bg-[#E5484D]")}>
                    {r ? <Check className="size-2.5" strokeWidth={3.5} /> : <X className="size-2.5" strokeWidth={3.5} />}</span>
                )}
              </button>
              {d && <span aria-hidden="true" className={cn("absolute -bottom-2.5 left-1/2 h-1 w-7 -translate-x-1/2 rounded-full", DIFF_BG[d])} />}
            </li>
          );
        })}
      </ol>
      {!items.length && <p className="px-5 pb-5 text-sm text-ink-2">{t("ps_none")}</p>}
      <div className="flex justify-center border-t border-line px-5 py-3">
        <Button asChild variant="outline" className="rounded-full border-[#324DC7] px-6 text-[#324DC7] hover:bg-[#EDF0FC] dark:text-[#9AABF5]"><Link to={back}>{t("ps_finish")}</Link></Button>
      </div>
    </div>
  );
}
