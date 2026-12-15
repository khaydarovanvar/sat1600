/* Practice Session workspace for Question Bank sets (the "Practice Session" design): progress and a
 * question navigator on the left, passage and question in the middle, the AI tutor and question info
 * on the right, Previous / Next at the bottom. Answers are checked on the server (bank_answer);
 * the page never sees an answer before the student checks. Marks for review and saved questions are
 * the student's own lists on the server (0014, 0015). */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowLeft, BarChart3, Bookmark, BookOpen, Calculator, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Eraser,
  Highlighter, Info, Layers, ListOrdered, Loader2, LogIn, MoreVertical, Pause, Play, RotateCcw, X, XCircle,
} from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { bankAnswer, bankErr, bankFlag, bankQuestion, bankReveal, bankSave, bankSetStatus, domainLabel, loadSet, saveSet, type BankSet, type PracticeQ } from "@/lib/bank";
import type { Ans, Checked } from "@/lib/mocks";
import { BankFigure, BankQuestion, BankText } from "@/components/BankText";
import { MockTutor, type ChatMsg } from "@/components/MockTutor";
import { DesmosCalc } from "@/components/Desmos";
import { Grapher } from "@/components/Grapher";
import { Note } from "@/components/common";
import { MascotReaction, bumpStreak } from "@/components/reaction";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/** m:ss (or h:mm:ss) for the practice countdown. */
const fmt = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return (h ? `${h}:${String(m).padStart(2, "0")}` : String(m).padStart(2, "0")) + ":" + String(s % 60).padStart(2, "0");
};
type NavFilter = "all" | "right" | "wrong" | "open" | "marked";
const DOT: Record<string, string> = { easy: "bg-[#2FA35B]", medium: "bg-[#F2B233]", hard: "bg-[#E5484D]" };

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
    return s && s.ids.includes(id) ? s : { ids: [id], label: "", back: "/question-bank" };
  });
  const setSet = useCallback((f: (s: BankSet) => BankSet) => setSetS((o) => { const n = f(o); saveSet(n); return n; }), []);
  const at = Math.max(0, set.ids.indexOf(id)), total = set.ids.length;

  const [q, setQ] = useState<PracticeQ | null>(null), [err, setErr] = useState("");
  const [ans, setAns] = useState<Ans | undefined>(undefined);
  const [res, setRes] = useState<Checked | null>(null), [busy, setBusy] = useState(false);
  const [run, setRun] = useState(0);
  const [chat, setChat] = useState<Record<string, ChatMsg[]>>({});
  const [view, setView] = useState<"passage" | "question">("passage");
  const [calc, setCalc] = useState(false);
  const [annot, setAnnot] = useState(false), [hlKey, setHlKey] = useState(0);
  const [exprs, setExprs] = useState<string[]>([""]);
  const [marks, setMarks] = useState<Record<string, { marked: boolean; saved: boolean }>>({});
  const [flagging, setFlagging] = useState(false);
  useTitle(t("ps_title"));

  // marks and saved flags for the whole set, once
  useEffect(() => {
    if (!ready) return;
    bankSetStatus(set.ids.slice(0, 100)).then((m) => setMarks(Object.fromEntries(Object.entries(m).map(([k, v]) => [k, { marked: v.marked, saved: v.saved }]))), () => null);
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!ready) return;
    setQ(null); setErr(""); setRes(null); setAns(undefined); setAnnot(false); setView("passage");
    let live = true;
    bankQuestion(id).then(async (x) => {
      if (!live) return;
      setQ(x);
      setMarks((m) => ({ ...m, [x.id]: { marked: !!x.marked, saved: !!x.saved } }));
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

  // ---- timer (practice: running out never blocks answering) ----
  const timed = !!(set.timed && set.at && set.mins);
  const ends = timed ? set.at! + set.mins! * 60_000 : 0;
  const paused = set.pausedLeft != null;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!timed || paused) return;
    const h = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(h);
  }, [timed, paused]);
  const left = paused ? set.pausedLeft! : ends - now;
  const togglePause = () => setSet((s) => {
    if (s.pausedLeft != null) return { ...s, at: Date.now() - (s.mins! * 60_000 - s.pausedLeft), pausedLeft: undefined };
    return { ...s, pausedLeft: Math.max(0, s.at! + s.mins! * 60_000 - Date.now()) };
  });

  // ---- session numbers ----
  const resMap = set.res ?? {};
  const nRight = set.ids.filter((x) => resMap[x] === true).length, nWrong = set.ids.filter((x) => resMap[x] === false).length;
  const nMarked = set.ids.filter((x) => marks[x]?.marked).length;
  const answered = nRight + nWrong;
  const pct = total ? Math.round((100 * answered) / total) : 0;

  const go = (n: number) => { if (set.ids[n]) nav(`/question-bank/q/${encodeURIComponent(set.ids[n])}`); };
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
    const on = !marks[q.id]?.[kind];
    setFlagging(true);
    try {
      const v = kind === "marked" ? (await bankFlag(q.id, on)).marked : (await bankSave(q.id, on)).saved;
      setMarks((m) => ({ ...m, [q.id]: { marked: m[q.id]?.marked ?? false, saved: m[q.id]?.saved ?? false, [kind]: v } }));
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

  const secName = q ? t(q.section === "math" ? "math" : "rw_long") : set.section ? t(set.section === "math" ? "math" : "rw_long") : "";
  const topic = q && set.section && set.section !== q.section ? domainLabel(t, q.domain) : set.topic || (q ? domainLabel(t, q.domain) : "");
  const isMath = q?.section === "math";
  /** Reading and Writing passages sit beside the question; a Math figure or table stays above it. */
  const hasPassage = !!q && !isMath && !!(q.stimulus || q.figure);
  const marked = !!(q && marks[q.id]?.marked), saved = !!(q && marks[q.id]?.saved);
  const blank = ans == null || ans === "";

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
      {/* ---------- top bar ---------- */}
      <div className="flex min-h-[60px] min-w-0 flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl bg-[linear-gradient(90deg,#0B3C8C,#1747A6_60%,#0F3A86)] px-4 py-2.5 text-white shadow-[0_10px_26px_rgba(15,58,134,.25)]">
        <Link to={set.back} aria-label={t("qb_back")} className="grid size-9 shrink-0 place-items-center rounded-lg text-white hover:bg-white/10"><ArrowLeft className="size-6" /></Link>
        <h1 className="font-display text-[22px] font-extrabold text-white max-sm:text-lg">{t("ps_title")}</h1>
        <span className="h-8 w-px bg-white/25 max-md:hidden" />
        {secName && <span className="flex items-center gap-2 text-[16px] font-semibold max-md:hidden"><BookOpen className="size-5" />{secName}</span>}
        {topic && <span className="flex min-w-0 items-center gap-2 text-[16px] font-semibold max-lg:hidden"><Layers className="size-5 shrink-0" /><span className="truncate">{topic}</span></span>}
        <span className="h-8 w-px bg-white/25 max-md:hidden" />
        <span className="text-[16px] font-semibold tabular-nums">{t("ps_q_of", { i: at + 1, n: total })}</span>
        {timed && (
          <span role="timer" aria-live="off" className={cn("ml-auto flex items-center gap-3 rounded-xl bg-white py-1.5 pl-2 pr-4 text-[#0F2A5C]", left <= 0 && !paused && "bg-err-bg text-err")}>
            <button type="button" onClick={togglePause} aria-label={t(paused ? "ps_resume" : "ps_pause")} aria-pressed={paused}
              className="grid size-8 place-items-center rounded-lg bg-[#E6EEFF] text-[#1747A6] hover:bg-[#d7e3ff]">{paused ? <Play className="size-4 fill-current" /> : <Pause className="size-4 fill-current" />}</button>
            <b className="font-display text-[24px] tabular-nums tracking-wide max-sm:text-xl">{left <= 0 && !paused ? t("qb_over") : fmt(left)}</b>
          </span>
        )}
      </div>
      {paused && <Note>{t("ps_paused")}</Note>}
      {timed && !paused && left <= 0 && <Note tone="warn">{t("qb_time_up")}</Note>}

      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_330px] min-[1360px]:grid-cols-[270px_minmax(0,1fr)_350px]">
        {/* ---------- session progress + navigator ---------- */}
        <Card className="min-w-0 p-5 max-[1359px]:order-3 lg:max-[1359px]:col-span-2">
          <div className="grid gap-5 sm:max-[1359px]:grid-cols-2">
            <section aria-labelledby="ps-prog">
              <h2 id="ps-prog" className="font-display text-[18px] font-extrabold">{t("ps_progress")}</h2>
              <div className="mt-3 flex items-center gap-4">
                <Ring pct={pct} />
                <p className="text-center"><b className="block font-display text-[24px] tabular-nums">{answered} / {total}</b><span className="text-[14px] text-ink-2">{t("ps_questions")}</span></p>
              </div>
              <ul className="mt-3 divide-y divide-line text-[14.5px]">
                <Stat icon={<CheckCircle2 className="size-5 fill-green text-white" />} k={t("ps_correct")} v={nRight} />
                <Stat icon={<XCircle className="size-5 fill-[#E5484D] text-white" />} k={t("ps_incorrect")} v={nWrong} />
                <Stat icon={<span className="size-5 rounded-full border-2 border-[#B9C6BF]" />} k={t("ps_unanswered")} v={total - answered} />
                <Stat icon={<Bookmark className="size-5 fill-gold text-gold" />} k={t("ps_marked")} v={nMarked} />
              </ul>
            </section>
            <Navigator ids={set.ids} cur={at} res={resMap} marks={marks} onGo={go} />
          </div>
        </Card>

        {/* ---------- passage + question ---------- */}
        <Card className="min-w-0 p-5 max-sm:p-3.5 min-[1360px]:order-none">
          <div className="flex flex-wrap items-center gap-2 border-b border-line pb-3.5 max-sm:gap-1.5">
            {hasPassage && (
              <div role="tablist" aria-label={t("ps_view")} className="flex rounded-xl bg-canvas p-1">
                {(["passage", "question"] as const).map((v) => (
                  <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)}
                    className={cn("h-10 rounded-lg px-6 text-[15px] font-semibold transition max-sm:px-3", view === v ? "bg-[#1D5BD6] text-white shadow" : "text-ink hover:bg-surface")}>{t(v === "passage" ? "ps_passage" : "ps_question")}</button>
                ))}
              </div>
            )}
            <span className="flex-1" />
            {isMath && <Tool on={calc} onClick={() => setCalc(!calc)} icon={<Calculator />} label={t("ps_calc")} />}
            {hasPassage && <Tool on={annot} onClick={() => setAnnot(!annot)} icon={<Highlighter />} label={t("ps_annot")} />}
            <Tool on={marked} onClick={() => void flip("marked")} icon={<Bookmark className={cn(marked && "fill-current")} />} label={t(marked ? "ps_marked_on" : "ps_mark")} disabled={!q || flagging} />
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" aria-label={t("ps_more")}><MoreVertical /></Button></DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem disabled={!q || flagging} onSelect={() => void flip("saved")}><Bookmark className={cn(saved && "fill-gold text-gold")} />{t(saved ? "qb_unsave" : "qb_save")}</DropdownMenuItem>
                {hasPassage && <DropdownMenuItem onSelect={() => setHlKey((k) => k + 1)}><Eraser />{t("ps_clear_hl")}</DropdownMenuItem>}
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => nav(set.back)}><ArrowLeft />{t("qb_back")}</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {annot && <p className="mt-2 flex items-center gap-1.5 text-[13px] text-ink-2"><Highlighter className="size-4 text-[#B88A00]" />{t("ps_annot_help")}</p>}

          {err ? (
            <div className="py-14 text-center">
              <h2 className="font-display text-xl font-extrabold">{t("qb_err_t")}</h2>
              <p className="mt-1 text-sm text-ink-2">{t("qb_err_" + err, { defaultValue: t("mk_err_error") })}</p>
            </div>
          ) : !q ? (
            <div className="grid place-items-center py-24"><Loader2 className="size-7 animate-spin text-ink-2" aria-label={t("loading")} /></div>
          ) : (
            <div className={cn("mt-4 grid min-w-0 gap-6", ((hasPassage && view === "passage") || calc) && "lg:grid-cols-2")}>
              {calc && isMath ? (
                <div className="min-w-0">
                  <div className="mb-2 flex items-center justify-between text-sm font-semibold"><span className="flex items-center gap-1.5"><Calculator className="size-4" />{t("ex_graph")}</span>
                    <Button variant="ghost" size="sm" onClick={() => setCalc(false)}><X />{t("ex_collapse")}</Button></div>
                  <DesmosCalc id={"bank-" + q.id} compact className="h-[min(520px,62vh)]" fallback={<Grapher compact exprs={exprs} onChange={setExprs} />} />
                </div>
              ) : hasPassage && (
                <div className={cn("min-w-0", view === "question" && "hidden")}>
                  <div key={hlKey} ref={passRef} onMouseUp={highlight} onTouchEnd={highlight}
                    className={cn("rounded-2xl bg-[#EEF7F1] p-5 text-[16px] leading-[1.75] dark:bg-mint/10 max-sm:p-4 max-sm:text-[15.5px]", annot && "cursor-text selection:bg-[#FFE58A]")}>
                    <BankFigure src={q.figure} alt={q.figure_alt} />
                    <BankText text={q.stimulus} />
                  </div>
                </div>
              )}
              <div className={cn("min-w-0", hasPassage && view === "passage" && !calc && "lg:border-l lg:border-line lg:pl-6", hasPassage && view === "passage" && "max-lg:hidden lg:block")}>
                {q.mine && res && <Note className="mb-4">{t("qb_seen", { n: q.mine.tries })}</Note>}
                <BankQuestion key={q.id + (res ? "r" : "")} q={q} noPassage={hasPassage} blue value={ans} onChange={res ? undefined : setAns}
                  result={res ? { correct: res.correct, answer: res.answer, answerDisp: res.answerDisp, accept: res.accept } : undefined} />
                <div className="mt-5">
                  {!res ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <Button onClick={() => void check()} disabled={blank || busy} className="bg-[#1D5BD6] hover:bg-[#174cb5]">
                        {busy ? <Loader2 className="animate-spin" /> : <Check />}{t("mk_check")}</Button>
                      <span className="text-xs text-ink-2">{t("qb_check_note")}</span>
                    </div>
                  ) : (
                    <>
                      <MascotReaction state={res.correct ? "correct" : "incorrect"} seed={q.id.length * 31 + (q.skill?.length ?? 0)} streak={run} className="mb-3" />
                      <div className={cn("rounded-2xl border px-4 py-3", res.correct ? "border-green/40 bg-mint" : "border-err-line bg-err-bg")} role="status">
                        <p className="flex items-center gap-2 font-bold">{res.correct ? <CheckCircle2 className="size-5 text-green-ink" /> : <XCircle className="size-5 text-err" />}{t(res.correct ? "mk_right" : "mk_wrong")}</p>
                        {res.rationale ? <BankText text={res.rationale} className="mt-2 text-sm" /> : <p className="mt-1 text-sm text-ink-2">{t("mk_no_expl")}</p>}
                        <Button variant="outline" size="sm" className="mt-2" onClick={retry}><RotateCcw />{t("qb_try_again")}</Button>
                      </div>
                    </>
                  )}
                </div>
              </div>
              {/* phones: in Passage view the question sits under a button rather than off-screen */}
              {hasPassage && view === "passage" && !calc && (
                <Button variant="outline" className="lg:hidden" onClick={() => setView("question")}>{t("ps_to_question")}<ChevronRight /></Button>
              )}
            </div>
          )}
        </Card>

        {/* ---------- AI tutor + question info ---------- */}
        <div className="grid min-w-0 gap-4 max-lg:order-2">
          <Card className="p-4">
            {q ? <MockTutor list q={q} checked={res ?? undefined} picked={typeof ans === "number" ? ans : undefined}
              msgs={chat[q.id] ?? []} setMsgs={(qid, m) => setChat((x) => ({ ...x, [qid]: m }))} />
              : <div className="grid place-items-center py-10"><Loader2 className="size-5 animate-spin text-ink-2" /></div>}
          </Card>
          <Card className="p-4">
            <h2 className="flex items-center gap-2.5 font-display text-[18px] font-extrabold"><Info className="size-5" />{t("ps_info")}</h2>
            <dl className="mt-2 divide-y divide-line text-[14px]">
              <InfoRow icon={<Layers />} k={t("qb_row_domain")} v={secName} />
              <InfoRow icon={<ListOrdered />} k={t("topic")} v={q ? domainLabel(t, q.domain) : ""} />
              {q?.skill && <InfoRow icon={<BookOpen />} k={t("qb_skill")} v={q.skill} />}
              <InfoRow icon={<BarChart3 />} k={t("difficulty")} v={q?.difficulty ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF6E2] px-2.5 py-0.5 dark:bg-gold-bg"><span className={cn("size-2 rounded-full", DOT[q.difficulty])} />{t(q.difficulty === "hard" ? "diff_h" : q.difficulty === "medium" ? "diff_m" : "diff_e")}</span>) : "—"} />
            </dl>
          </Card>
        </div>
      </div>

      {/* ---------- bottom bar ---------- */}
      <div className="sticky bottom-0 z-20 flex items-center gap-3 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-[0_-6px_22px_rgba(6,69,47,.08)] backdrop-blur [padding-bottom:calc(0.75rem+env(safe-area-inset-bottom))]">
        <Button variant="outline" size="lg" disabled={at === 0} onClick={() => go(at - 1)} className="rounded-xl"><ChevronLeft /><span className="max-sm:sr-only">{t("ps_prev")}</span></Button>
        <div className="relative mx-auto">
          <label htmlFor="ps-jump" className="sr-only">{t("ps_jump")}</label>
          <select id="ps-jump" value={at} onChange={(e) => go(+e.target.value)}
            className="h-12 appearance-none rounded-xl border border-line bg-surface pl-6 pr-11 text-[16px] font-semibold tabular-nums focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1D5BD6] max-sm:pl-3 max-sm:pr-8 max-sm:text-sm">
            {set.ids.map((_, i) => <option key={i} value={i}>{t("ps_q_of", { i: i + 1, n: total })}</option>)}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-5 -translate-y-1/2" />
        </div>
        {at < total - 1 ? (
          <Button size="lg" onClick={() => go(at + 1)} className="rounded-xl bg-[#1D5BD6] px-8 text-[16px] hover:bg-[#174cb5] max-sm:px-4">
            <span className="max-sm:sr-only">{t("ps_next")}</span><ChevronRight /></Button>
        ) : (
          <Button size="lg" asChild className="rounded-xl px-6"><Link to={set.back}>{t("ps_finish")}<Check /></Link></Button>
        )}
      </div>
    </div>
  );
}

function Ring({ pct }: { pct: number }) {
  const r = 42, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" className="size-[104px] shrink-0" role="img" aria-label={`${pct}%`}>
      <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="9" className="text-line" />
      <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" className="text-green"
        strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform="rotate(-90 50 50)" />
      <text x="50" y="57" textAnchor="middle" className="fill-ink font-display text-[22px] font-extrabold">{pct}%</text>
    </svg>
  );
}

function Stat({ icon, k, v }: { icon: React.ReactNode; k: string; v: number }) {
  return <li className="flex items-center gap-3 py-2">{icon}<span className="flex-1">{k}</span><b className="tabular-nums">{v}</b></li>;
}

function Tool({ on, onClick, icon, label, disabled }: { on: boolean; onClick: () => void; icon: React.ReactNode; label: string; disabled?: boolean }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} disabled={disabled}
      className={cn("flex h-10 items-center gap-2 rounded-xl border px-3.5 text-[14px] font-semibold shadow-[0_2px_6px_rgba(6,69,47,.05)] transition disabled:opacity-50 [&_svg]:size-[18px] max-sm:px-2.5",
        on ? "border-[#1D5BD6] bg-[#EEF4FF] text-[#1D5BD6] dark:bg-[#1d2c44] dark:text-[#8fb4ff]" : "border-line bg-surface hover:border-[#1D5BD6]/50")}>
      {icon}<span className="max-sm:sr-only">{label}</span>
    </button>
  );
}

function InfoRow({ icon, k, v }: { icon: React.ReactNode; k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <dt className="flex shrink-0 items-center gap-2.5 [&_svg]:size-[18px] [&_svg]:text-ink-2">{icon}{k}</dt>
      <dd className="min-w-0 flex-1 truncate text-right">{v}</dd>
    </div>
  );
}

/** Numbered tiles with a tick, cross or bookmark badge; the current one is blue. Shows 15 at first. */
function Navigator({ ids, cur, res, marks, onGo }: {
  ids: string[]; cur: number; res: Record<string, boolean>; marks: Record<string, { marked: boolean }>; onGo: (i: number) => void;
}) {
  const { t } = useT();
  const [f, setF] = useState<NavFilter>("all");
  const [all, setAll] = useState(false);
  const counts = useMemo(() => ({
    all: ids.length, right: ids.filter((x) => res[x] === true).length, wrong: ids.filter((x) => res[x] === false).length,
    open: ids.filter((x) => res[x] == null).length, marked: ids.filter((x) => marks[x]?.marked).length,
  }), [ids, res, marks]);
  const items = ids.map((x, i) => ({ x, i })).filter(({ x }) =>
    f === "all" || (f === "right" && res[x] === true) || (f === "wrong" && res[x] === false) || (f === "open" && res[x] == null) || (f === "marked" && marks[x]?.marked));
  // 15 tiles: the block that holds the current question
  const start = Math.max(0, Math.min(Math.floor(cur / 15) * 15, Math.max(0, items.length - 15)));
  const shown = all || f !== "all" || items.length <= 15 ? items : items.slice(start, start + 15);
  return (
    <section aria-labelledby="ps-nav" className="min-w-0 min-[1360px]:border-t min-[1360px]:border-line min-[1360px]:pt-4">
      <h2 id="ps-nav" className="font-display text-[18px] font-extrabold">{t("ps_nav")}</h2>
      <ol className="mt-3 grid grid-cols-5 gap-2">
        {shown.map(({ x, i }) => {
          const r = res[x], m = marks[x]?.marked, here = i === cur;
          return (
            <li key={x} className="relative">
              <button type="button" onClick={() => onGo(i)} aria-current={here ? "step" : undefined}
                aria-label={`${t("ps_q_of", { i: i + 1, n: ids.length })}${r === true ? ", " + t("ps_correct") : r === false ? ", " + t("ps_incorrect") : ""}${m ? ", " + t("ps_marked") : ""}`}
                className={cn("grid h-11 w-full place-items-center rounded-xl border text-[15px] font-semibold tabular-nums transition",
                  here ? "border-[#1D5BD6] bg-[#1D5BD6] text-white" : r === true ? "border-green/40 bg-mint" : r === false ? "border-err-line bg-err-bg" : m ? "border-[#CBBEF5] bg-[#F1EDFF] dark:bg-purple-bg" : "border-line bg-surface hover:border-[#1D5BD6]/50")}>
                {i + 1}
              </button>
              {(r != null || m) && (
                <span className={cn("absolute -right-1 -top-1.5 grid size-[18px] place-items-center rounded-full text-white ring-2 ring-surface",
                  r === true ? "bg-green" : r === false ? "bg-[#E5484D]" : "bg-purple")} aria-hidden="true">
                  {r === true ? <Check className="size-3" strokeWidth={3} /> : r === false ? <X className="size-3" strokeWidth={3} /> : <Bookmark className="size-2.5 fill-current" />}
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {!shown.length && <p className="mt-2 text-sm text-ink-2">{t("ps_none")}</p>}
      {f === "all" && items.length > 15 && (
        <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className="mx-auto mt-2 block rounded-lg px-3 py-1 text-[18px] font-bold leading-none text-ink-2 hover:bg-canvas" aria-label={t(all ? "ps_show_less" : "ps_show_all")}>{all ? "−" : "•••"}</button>
      )}
      <div className="relative mt-3">
        <label htmlFor="ps-filter" className="sr-only">{t("ps_filter")}</label>
        <ListOrdered className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ink-2" />
        <select id="ps-filter" value={f} onChange={(e) => setF(e.target.value as NavFilter)}
          className="h-12 w-full appearance-none rounded-xl border border-line bg-surface pl-11 pr-9 text-[15px] font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1D5BD6]">
          <option value="all">{t("ps_f_all", { n: counts.all })}</option>
          <option value="right">{t("ps_f_right", { n: counts.right })}</option>
          <option value="wrong">{t("ps_f_wrong", { n: counts.wrong })}</option>
          <option value="open">{t("ps_f_open", { n: counts.open })}</option>
          <option value="marked">{t("ps_f_marked", { n: counts.marked })}</option>
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2" />
      </div>
    </section>
  );
}
