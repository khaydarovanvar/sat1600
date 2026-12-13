import { useEffect, useMemo, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Bookmark, Check, CheckCircle2, ChevronUp, Clock, Pause, Timer } from "lucide-react";
import { BANK, DIAGNOSTIC, type DiagState } from "@sat1600/shared";
import { cn } from "@/lib/utils";
import { useInterval, useT, useTitle } from "@/lib/hooks";
import { engine } from "@/lib/store";
import { LanguageMenu, Logo, Mascot } from "@/components/common";
import { QuestionBody } from "@/components/Choices";
import { clock, GridLegend, QuestionGrid } from "@/components/exam";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const DUR = 50 * 60 * 1000;
type Scope = "math" | "rw" | "both";

/** W-S10 Diagnostic test: 50-minute timer, question navigator, mark for review, autosave. */
export default function DiagnosticTest() {
  const { t } = useT();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const raw = params.get("scope") || engine.setup().diagScope || "both";
  const scope: Scope = (["math", "rw", "both"] as const).includes(raw as Scope) ? (raw as Scope) : "both";
  const ids = useMemo(() => (scope === "both" ? [...DIAGNOSTIC.both.math, ...DIAGNOSTIC.both.rw] : [...DIAGNOSTIC[scope]]), [scope]);
  const N = ids.length;
  const [S, setS] = useState<DiagState>(() => {
    const s = engine.get<DiagState | null>("diag", null);
    return s && s.scope === scope && !s.submitted ? s : { scope, ans: {}, mk: {}, cur: 0, left: DUR, submitted: false, startedAt: Date.now() };
  });
  const [paused, setPaused] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState("all");
  const [done, setDone] = useState<null | "done" | "timeup">(null);
  const [jump, setJump] = useState(false);
  const last = useRef(Date.now());
  const headRef = useRef<HTMLHeadingElement>(null);
  useTitle(t(scope === "math" ? "diag_m" : scope === "rw" ? "diag_r" : "diag_b"));

  const persist = (s: DiagState) => { setSaving(true); engine.set("diag", s); setTimeout(() => setSaving(false), 350); };
  const update = (patch: Partial<DiagState>) => setS((s) => { const n = { ...s, ...patch }; persist(n); return n; });

  useEffect(() => { engine.set("diag", S); /* save on open */ }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useInterval(() => {
    const now = Date.now(), dt = now - last.current; last.current = now;
    const left = S.left - dt;
    if (left <= 0) { submit(true, { ...S, left: 0 }); return; }
    const n = { ...S, left };
    if (Math.floor(left / 1000) % 10 === 0) engine.set("diag", n);
    setS(n);
  }, paused || confirm || done ? null : 250);
  useEffect(() => { last.current = Date.now(); }, [paused, confirm]);
  useEffect(() => {
    const h = () => { if (document.hidden) engine.set("diag", S); };
    document.addEventListener("visibilitychange", h);
    return () => document.removeEventListener("visibilitychange", h);
  }, [S]);

  function submit(timeUp: boolean, s = S) {
    const n = { ...s, submitted: true, submittedAt: Date.now() };
    engine.set("diag", n); setS(n); setConfirm(false); setDone(timeUp ? "timeup" : "done");
  }
  const go = (i: number) => { update({ cur: Math.max(0, Math.min(N - 1, i)) }); setJump(false); setTimeout(() => headRef.current?.focus(), 0); };

  const a = ids.filter((id) => S.ans[id] != null).length, m = ids.filter((id) => S.mk[id]).length, u = N - a;
  const id = ids[S.cur], q = BANK[id];

  if (done) {
    return (
      <main className="grid min-h-dvh place-items-center bg-gradient-to-b from-mint to-canvas p-4">
        <Card className="w-full max-w-lg p-8 text-center">
          <Mascot name="cheer" w={361} h={424} className="mx-auto h-[170px] w-auto" />
          <h1 className="mt-3 text-[28px] font-extrabold">{t(done === "timeup" ? "timeup_t" : "done_t")}</h1>
          <p className="mt-1 text-ink-2">{t("done_d")}</p>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[[`${a} / ${N}`, "done_ans"], [String(m), "done_mk"], [clock(DUR - Math.max(0, S.left)), "done_time"]].map(([v, k]) => (
              <div key={k} className="rounded-xl bg-mint p-3"><b className="block font-display text-xl">{v}</b><span className="text-xs text-ink-2">{t(k)}</span></div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={() => { engine.kv.del("diag"); nav(0); }}>{t("restart")}</Button>
            <Button asChild><Link to="/results">{t("see_res")} →</Link></Button>
          </div>
        </Card>
      </main>
    );
  }

  const hidden = (x: string) => (filter === "ans" && S.ans[x] == null) || (filter === "un" && S.ans[x] != null) || (filter === "mk" && !S.mk[x]);
  return (
    <div className="min-h-dvh bg-canvas">
      <header className="sticky top-0 z-30 border-b border-line bg-surface">
        <div className="mx-auto flex h-[68px] max-w-[1360px] items-center gap-4 px-5 max-md:gap-2 max-md:px-3">
          <Logo compact />
          <span className="font-display font-extrabold max-md:hidden">{t(scope === "math" ? "diag_m" : scope === "rw" ? "diag_r" : "diag_b")}</span>
          <div className="flex items-center gap-2 text-sm font-semibold max-sm:hidden"><span>{S.cur + 1} / {N}</span><div className="h-2 w-28 overflow-hidden rounded-full bg-track"><div className="h-full bg-green" style={{ width: `${((S.cur + 1) / N) * 100}%` }} /></div></div>
          <span className="flex-1" />
          <div role="timer" aria-label={t("time_left")} className={cn("flex items-center gap-2 rounded-xl border px-3 py-1.5", S.left < 5 * 60000 ? "border-err-line bg-err-bg text-err" : "border-line")}>
            <Timer className="size-[18px]" /><div className="leading-tight"><b className="font-display text-lg">{clock(S.left)}</b><small className="block text-[11px] text-ink-2 max-sm:hidden">{t("timer_l")}</small></div>
          </div>
          <Button variant="outline" size="sm" onClick={() => setPaused(true)}><Pause />{<span className="max-sm:sr-only">{t("pause")}</span>}</Button>
          <span aria-live="polite" className="flex items-center gap-1.5 text-xs font-bold text-green-ink max-md:hidden"><CheckCircle2 className="size-4" />{t(saving ? "saving" : "saved")}</span>
          <ThemeToggle />
          <LanguageMenu />
        </div>
      </header>

      <main className="mx-auto grid max-w-[1360px] gap-4 p-5 pb-28 lg:grid-cols-[250px_minmax(0,1fr)] max-md:p-3">
        <aside className="h-fit rounded-2xl border border-line bg-surface p-4 shadow-card max-lg:hidden" aria-labelledby="qh">
          <h2 id="qh" className="font-bold">{t("questions")}</h2>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="my-3" aria-label={t("questions")}><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("f_all", { n: N })}</SelectItem><SelectItem value="ans">{t("f_ans", { n: a })}</SelectItem>
              <SelectItem value="un">{t("f_un", { n: u })}</SelectItem><SelectItem value="mk">{t("f_mk", { n: m })}</SelectItem>
            </SelectContent>
          </Select>
          <QuestionGrid ids={ids} cur={S.cur} answered={(x) => S.ans[x] != null} marked={(x) => !!S.mk[x]} onGo={go} hidden={hidden} />
          <GridLegend items={[
            { icon: <Check className="size-3.5 text-green-ink" />, label: t("l_ans", { n: a }) },
            { icon: <span className="size-3 rounded-sm bg-green" />, label: t("l_cur", { n: S.cur + 1 }) },
            { icon: <span className="size-3 rounded-sm border border-line-2" />, label: t("l_un", { n: u }) },
            { icon: <Bookmark className="size-3.5 fill-gold text-gold" />, label: t("l_mk", { n: m }) },
          ]} />
        </aside>

        <section className="rounded-2xl border border-line bg-surface p-6 shadow-card max-sm:p-4" aria-live="polite">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <h1 ref={headRef} tabIndex={-1} className="mr-auto text-lg font-bold outline-none">{t("q_of", { n: S.cur + 1, t: N })}</h1>
            <Badge variant={q.sub === "math" ? "default" : "purple"}>{t(q.sub === "math" ? "math" : "rw_short")}</Badge>
            <Badge variant="muted">{t("d_" + q.domain)}</Badge>
            <Button variant="outline" size="sm" aria-pressed={!!S.mk[id]} onClick={() => update({ mk: { ...S.mk, [id]: !S.mk[id] } })} className={cn(S.mk[id] && "border-gold bg-warn-bg")}>
              <Bookmark className={cn(S.mk[id] && "fill-gold text-gold")} />{t(S.mk[id] ? "marked" : "mark")}
            </Button>
          </div>
          <QuestionBody key={id} q={q} name="a" value={S.ans[id]} onChange={(i) => update({ ans: { ...S.ans, [id]: i } })} />
        </section>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-surface shadow-[0_-6px_20px_rgba(6,69,47,.06)]">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 px-5 py-2.5 max-md:px-3">
          <Button variant="outline" disabled={S.cur === 0} onClick={() => go(S.cur - 1)}><ArrowLeft /><span className="max-sm:sr-only">{t("prev")}</span></Button>
          <Popover open={jump} onOpenChange={setJump}>
            <PopoverTrigger asChild><Button variant="outline">{t("q_of", { n: S.cur + 1, t: N })}<ChevronUp /></Button></PopoverTrigger>
            <PopoverContent side="top" align="center" className="w-[300px]">
              <b className="mb-2 block text-sm">{t("jump")}</b>
              <QuestionGrid ids={ids} cur={S.cur} answered={(x) => S.ans[x] != null} marked={(x) => !!S.mk[x]} onGo={go} />
            </PopoverContent>
          </Popover>
          <Button onClick={() => (S.cur < N - 1 ? go(S.cur + 1) : setConfirm(true))}>{t(S.cur === N - 1 ? "finish" : "next")}<ArrowRight /></Button>
        </div>
      </footer>

      <Dialog open={paused} onOpenChange={(o) => !o && setPaused(false)}>
        <DialogContent hideClose>
          <DialogHeader><DialogTitle className="flex items-center gap-2"><Clock className="size-5 text-green-ink" />{t("paused_t")}</DialogTitle><DialogDescription>{t("paused_d")}</DialogDescription></DialogHeader>
          <DialogFooter><Button asChild variant="outline"><Link to="/diagnostic">{t("exit")}</Link></Button><Button autoFocus onClick={() => setPaused(false)}>{t("resume")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={confirm} onOpenChange={setConfirm}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("sub_t")}</DialogTitle><DialogDescription>{t("sub_d", { a, t: N, m })}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" onClick={() => setConfirm(false)}>{t("keep")}</Button><Button autoFocus onClick={() => submit(false)}>{t("sub_btn")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
