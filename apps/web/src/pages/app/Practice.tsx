/* W-S18 Question practice: set builder, question bank and practice session. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BarChart3, BookOpen, Bookmark, Bot, Calculator as CalcIcon, Check, PanelRightClose, CheckCircle2, Clock, Flag, HelpCircle, Layers, LogOut, Timer, X, XCircle } from "lucide-react";
import { BANK, DOMAINS, pct, questions, SKILL, type AiMsg, type AttemptSource, type Difficulty, type Question, type Subject } from "@sat1600/shared";
import { useInterval, useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { cloudOn, isSample, useCloud } from "@/lib/cloud";
import { DiffBadge, IconBox, LETTERS, Note, PageHeader, SubjectBadge, SubjectIcon } from "@/components/common";
import { Bar, CheckList, Grid } from "@/components/kit";
import { QuestionBody } from "@/components/Choices";
import { Calculator } from "@/components/Calculator";
import { DesmosCalc } from "@/components/Desmos";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TutorChat } from "@/components/TutorChat";
import { MascotReaction, streakStep } from "@/components/reaction";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type Sub = Subject | "both";
export interface PracSession {
  ids: string[]; i: number; ans: Record<string, number>; done: Record<string, boolean>; mk: Record<string, boolean>;
  timed: boolean; left: number; el: number; src: AttemptSource | "retry"; label: string; fin?: boolean; tu?: boolean;
  /** Run of correct answers right now, and the best run of the session. */
  streak?: number; best?: number;
  /** AI tutor chat and hints used, per question. */
  chat?: Record<string, AiMsg[]>; hints?: Record<string, number>;
}
/** Right-hand tools panel: open or hidden, which tab, and how much width the question keeps. Remembered between visits. */
interface PanelSt { open: boolean; tab: "ai" | "calc"; split: number }
const SPLIT_MIN = 0.35, SPLIT_MAX = 0.7;
const ANY = "_any";
/** Stable number from a question id, so one question always shows one pose. */
const seedOf = (id: string) => { let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0; return h; };
const mmss = (ms: number) => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

export default function Practice() {
  const { t } = useT();
  useTitle(t("pq_t"));
  const [sp, setSp] = useSearchParams();
  const [S, setS] = useState<PracSession | null>(() => {
    const rt = sp.get("retry");
    if (rt && BANK[rt]) return null;
    const old = kv.get<PracSession | null>("prac", null);
    return old && !old.fin && old.ids?.length ? old : null;
  });
  const start = (ids: string[], timed: boolean, src: PracSession["src"], label: string) => {
    const s: PracSession = { ids, i: 0, ans: {}, done: {}, mk: {}, timed, left: timed ? Math.round(ids.length * 1.2) * 60000 : 0, el: 0, src, label };
    kv.set("prac", s); setS(s); window.scrollTo(0, 0);
  };
  useEffect(() => {
    const rt = sp.get("retry");
    if (rt && BANK[rt]) { start([rt], false, "retry", SKILL[BANK[rt].skill].name); sp.delete("retry"); setSp(sp, { replace: true }); }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const exit = () => { kv.del("prac"); setS(null); };
  return S ? <Session S={S} setS={setS} onExit={exit} onRestart={(s) => start(s.ids.slice(), s.timed, s.src, s.label)} /> : <Setup onStart={start} />;
}

function Setup({ onStart }: { onStart: (ids: string[], timed: boolean, src: PracSession["src"], label: string) => void }) {
  const { t } = useT();
  const E = useEngine();
  const { session } = useCloud();
  const [sp] = useSearchParams();
  const pre = sp.get("skill");
  const [sub, setSubS] = useState<Sub>(() => (pre && SKILL[pre] ? SKILL[pre].sub : kv.get<Sub>("psub", "math")));
  const [tp, setTp] = useState(pre && SKILL[pre] ? "s:" + pre : ANY);
  const [df, setDf] = useState(ANY), [md, setMd] = useState("u"), [ct, setCt] = useState("10");
  const bankRef = useRef<HTMLElement>(null);
  useEffect(() => { if (sp.get("view") === "bank") setTimeout(() => bankRef.current?.scrollIntoView({ block: "start" }), 60); }, [sp]);
  const subs: Subject[] = sub === "both" ? ["math", "rw"] : [sub];
  const setSub = (s: Sub) => { setSubS(s); kv.set("psub", s); if (tp !== ANY) { const id = tp.slice(2), o = tp[0] === "d" ? DOMAINS.math.concat(DOMAINS.rw).find((d) => d.id === id) : SKILL[id];
    const os = tp[0] === "d" ? (DOMAINS.math.some((d) => d.id === id) ? "math" : "rw") : (o as { sub: Subject }).sub; if (s !== "both" && os !== s) setTp(ANY); } };
  const pool = useMemo(() => questions((q) => subs.includes(q.sub) && (df === ANY || q.difficulty === df) &&
    (tp === ANY || (tp[0] === "d" ? q.domain === tp.slice(2) : q.skill === tp.slice(2)))), [sub, df, tp]); // eslint-disable-line react-hooks/exhaustive-deps
  const n = Math.min(+ct, pool.length), mins = Math.max(1, Math.round(n * 1.2));
  const tl = tp === ANY ? t("all_topics") : tp[0] === "d" ? t("d_" + tp.slice(2)) : SKILL[tp.slice(2)].name;
  const last: Record<string, { ok: boolean }> = {}; E.allAttempts().forEach((a) => { last[a.qid] = a; });
  const go = () => onStart(pool.slice().sort(() => Math.random() - 0.5).slice(0, +ct).map((q) => q.id), md === "t", "practice", tl);
  const field = (id: string, label: string, el: JSX.Element) => <div className="grid gap-1.5"><Label htmlFor={id} className="text-xs">{label}</Label>{el}</div>;

  return (
    <>
      <PageHeader title={t("pq_t")} sub={t("pq_s")} mascot="thumbs" />
      {cloudOn && session && !isSample() && (
        <Note className="items-center">
          <Layers className="size-4 shrink-0 text-green-ink" /><span className="flex-1">{t("qb_from_prac")}</span>
          <Button asChild size="sm"><Link to="/question-bank">{t("nav_bank")}<ArrowRight /></Link></Button>
        </Note>
      )}
      <Tabs value={sub} onValueChange={(v) => setSub(v as Sub)}>
        <TabsList><TabsTrigger value="math"><CalcIcon />{t("math")}</TabsTrigger><TabsTrigger value="rw"><BookOpen />{t("rw_long")}</TabsTrigger><TabsTrigger value="both"><Layers />{t("both")}</TabsTrigger></TabsList>
      </Tabs>
      <Grid cols={4}>
        {field("tp", t("topic"), <Select value={tp} onValueChange={setTp}><SelectTrigger id="tp"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value={ANY}>{t("all_topics")}</SelectItem>
            {subs.flatMap((s) => DOMAINS[s].map((d) => (
              <SelectGroup key={d.id}>
                <SelectItem value={"d:" + d.id} className="font-semibold">{t("d_" + d.id)} ({questions((q) => q.domain === d.id).length})</SelectItem>
                {d.skills.filter((k) => questions((q) => q.skill === k.id).length).map((k) => <SelectItem key={k.id} value={"s:" + k.id} className="pl-8">{k.name} ({questions((q) => q.skill === k.id).length})</SelectItem>)}
              </SelectGroup>)))}
          </SelectContent></Select>)}
        {field("df", t("difficulty"), <Select value={df} onValueChange={setDf}><SelectTrigger id="df"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value={ANY}>{t("any")}</SelectItem>{["e", "m", "h"].map((d) => <SelectItem key={d} value={d}>{t("diff_" + d)}</SelectItem>)}</SelectContent></Select>)}
        {field("md", t("mode"), <Select value={md} onValueChange={setMd}><SelectTrigger id="md"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="u">{t("untimed")}</SelectItem><SelectItem value="t">{t("timed_m", { m: mins })}</SelectItem></SelectContent></Select>)}
        {field("ct", t("count"), <Select value={ct} onValueChange={setCt}><SelectTrigger id="ct"><SelectValue /></SelectTrigger>
          <SelectContent>{["5", "10", "20"].map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select>)}
      </Grid>
      <Card className="p-6">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <div>
            <h2 className="font-display text-lg font-bold">{t("pset")}</h2>
            <CheckList className="mt-3" items={[
              { icon: <HelpCircle className="text-green-ink" />, body: t("q_n", { n }) },
              { icon: <Clock className="text-green-ink" />, body: md === "t" ? t("min_short", { n: mins }) : t("untimed") },
              { icon: <BarChart3 className="text-green-ink" />, body: df !== ANY ? t("diff_" + df) : t("any") },
              { icon: <Layers className="text-green-ink" />, body: tl },
            ]} />
            {pool.length < +ct && <Note tone="warn" className="mt-3">{pool.length ? t("only_n", { n: pool.length }) : t("none_match")}</Note>}
          </div>
          <CheckList items={["b_real", "b_fb", "b_ex", "b_tr"].map((k) => ({ key: k, icon: <CheckCircle2 className="text-green-ink" />, body: t(k) }))} />
        </div>
        <Button size="lg" className="mt-5 w-full" disabled={!pool.length} onClick={go}>{t("start_prac")}<ArrowRight /></Button>
      </Card>
      <Card ref={bankRef as React.Ref<HTMLDivElement>} id="bank" className="scroll-mt-24">
        <CardHeader><CardTitle><Layers />{t("bank_t")}</CardTitle><p className="text-sm text-ink-2">{t("bank_s", { n: pool.length })}</p></CardHeader>
        <div className="divide-y divide-line border-t border-line">
          {pool.length ? pool.map((q) => { const l = last[q.id], bm = E.isBookmarked("q", q.id); return (
            <div key={q.id} className="flex flex-wrap items-center gap-4 px-5 py-3.5">
              <IconBox size="sm" tone={q.sub === "math" ? "green" : "purple"}><SubjectIcon sub={q.sub} /></IconBox>
              <div className="min-w-0 flex-1 basis-48">
                <b className="text-sm">{SKILL[q.skill].name}</b><small className="block text-ink-2">{t("d_" + q.domain)} · {q.id.toUpperCase()}</small>
                <div className="mt-1.5 flex flex-wrap gap-1.5"><DiffBadge f={q.difficulty} />{l ? <Badge variant={l.ok ? "default" : "err"}>{t(l.ok ? "st_ok" : "st_bad")}</Badge> : <Badge variant="muted">{t("st_new")}</Badge>}</div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon-sm" aria-label={t("bookmark")} aria-pressed={bm} onClick={() => E.toggleBookmark("q", q.id)}><Bookmark className={cn(bm && "fill-green text-green-ink")} /></Button>
                <Button variant="outline" size="sm" onClick={() => onStart([q.id], false, "practice", SKILL[q.skill].name)}>{t("practice_this")}</Button>
              </div>
            </div>); }) : <p className="p-5 text-sm text-ink-2">{t("none_match")}</p>}
        </div>
      </Card>
    </>
  );
}

function Session({ S, setS, onExit, onRestart }: { S: PracSession; setS: (s: PracSession) => void; onExit: () => void; onRestart: (s: PracSession) => void }) {
  const { t } = useT();
  const E = useEngine();
  const [leave, setLeave] = useState(false);
  const qT0 = useRef(Date.now());
  const headRef = useRef<HTMLHeadingElement>(null);
  const upd = (p: Partial<PracSession>) => { const n = { ...S, ...p }; kv.set("prac", n); setS(n); };
  // Replies can arrive after other changes, so chat updates read the latest saved session.
  const updLatest = (f: (cur: PracSession) => Partial<PracSession>) => { const cur = kv.get<PracSession>("prac", S); const n = { ...cur, ...f(cur) }; kv.set("prac", n); setS(n); };
  const [P, setP] = useState<PanelSt>(() => ({ open: false, tab: "ai", split: 0.5, ...kv.get<Partial<PanelSt>>("pq_panel", {}) }));
  const savP = (p: Partial<PanelSt>) => setP((o) => { const n = { ...o, ...p }; kv.set("pq_panel", n); return n; });
  const [view, setView] = useState<"q" | "tools">("q");
  const paneRef = useRef<HTMLDivElement>(null);
  const drag = (e: React.PointerEvent) => {
    const box = paneRef.current?.getBoundingClientRect(); if (!box) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const move = (ev: PointerEvent) => savP({ split: Math.min(SPLIT_MAX, Math.max(SPLIT_MIN, (ev.clientX - box.left) / box.width)) });
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
  };
  useInterval(() => {
    if (S.fin) return;
    const el = S.el + 1000;
    if (S.timed) { const left = S.left - 1000; if (left <= 0) { upd({ el, left: 0, fin: true, tu: true }); return; } const n = { ...S, el, left }; setS(n); if (el % 10000 === 0) kv.set("prac", n); }
    else { const n = { ...S, el }; setS(n); if (el % 10000 === 0) kv.set("prac", n); }
  }, S.fin ? null : 1000);
  const go = (i: number) => { qT0.current = Date.now(); upd({ i: Math.max(0, Math.min(S.ids.length - 1, i)) }); setTimeout(() => headRef.current?.focus(), 0); };

  if (S.fin) {
    const a = Object.keys(S.done).length, c = S.ids.filter((id) => S.done[id] && S.ans[id] === BANK[id].answer).length;
    return (
      <Card className="mx-auto mt-5 w-full max-w-xl p-8 text-center">
        <h1 className="text-[28px] font-extrabold">{t("sum_t")}</h1>
        {S.tu && <Note tone="warn" className="mt-3 text-left">{t("time_up_p")}</Note>}
        <p className="mt-2.5 text-ink-2">{t("sum_d", { a, n: S.ids.length, c, p: a ? pct(c / a) : "–" })}</p>
        <MascotReaction state="done" seed={c * 7 + a} className="mt-5 text-left" size={96} note={t("sum_d", { a, n: S.ids.length, c, p: a ? pct(c / a) : "–" })} />
        <div className="my-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-mint p-4"><b className="block font-display text-2xl">{c} / {a}</b><span className="text-sm text-ink-2">{t("st_ok")}</span></div>
          <div className="rounded-xl bg-mint p-4"><b className="block font-display text-2xl">{mmss(S.el)}</b><span className="text-sm text-ink-2">{t("time_used")}</span></div>
          <div className="rounded-xl bg-gold-bg p-4"><b className="block font-display text-2xl text-gold-ink">{S.best ?? 0}</b><span className="text-sm text-ink-2">{t("rx_best")}</span></div>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="outline" asChild><Link to="/mistakes">{t("rev_mist")}</Link></Button>
          <Button variant="outline" onClick={() => onRestart(S)}>{t("again")}</Button>
          <Button onClick={onExit}>{t("new_set")}</Button>
        </div>
      </Card>
    );
  }
  const id = S.ids[S.i], q = BANK[id], sub = S.done[id], ch = S.ans[id], n = S.ids.length;
  const okN = S.ids.filter((x) => S.done[x] && S.ans[x] === BANK[x].answer).length, badN = Object.keys(S.done).length - okN;
  const bm = E.isBookmarked("q", id);
  const tab = q.sub === "math" ? P.tab : "ai";
  const open = (tb: "ai" | "calc") => { savP({ open: true, tab: tb }); setView("tools"); };
  const toggle = (tb: "ai" | "calc") => (P.open && tab === tb ? savP({ open: false }) : open(tb));
  const hide = () => { savP({ open: false }); setView("q"); };
  const submit = () => {
    if (ch == null || S.done[id]) return; // a second click must not score the question twice
    E.addAttempt({ qid: id, ch, ms: Date.now() - qT0.current, src: S.src === "retry" ? "practice" : S.src });
    const run = ch === q.answer ? (S.streak ?? 0) + 1 : 0;
    upd({ done: { ...S.done, [id]: true }, streak: run, best: Math.max(S.best ?? 0, run) });
    setTimeout(() => headRef.current?.focus(), 0);
  };

  return (
    <>
      <Card className="flex flex-wrap items-center gap-3 px-4 py-3">
        <Badge className="max-w-full whitespace-normal">{t("practice_lbl")} · {S.label}</Badge>
        <span className="flex items-center gap-2 text-sm"><b>{S.i + 1} / {n}</b><Bar className="w-[140px]" value={(S.i + 1) / n} /></span>
        <span className="flex-1" />
        <span className="flex items-center gap-1.5 font-bold tabular-nums" aria-live="off"><Timer className="size-[18px] text-green-ink" />{mmss(S.timed ? S.left : S.el)}</span>
        <Button variant={P.open && tab === "ai" ? "default" : "outline"} size="sm" aria-pressed={P.open && tab === "ai"} onClick={() => toggle("ai")}><Bot />{t("pq_ai")}</Button>
        {q.sub === "math" && <Button variant={P.open && tab === "calc" ? "default" : "outline"} size="sm" aria-pressed={P.open && tab === "calc"} onClick={() => toggle("calc")}><CalcIcon />{t("calc")}</Button>}
        <Button variant="outline" size="sm" onClick={() => setLeave(true)}><LogOut />{t("leave")}</Button>
      </Card>
      {P.open && <div className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-surface p-1 lg:hidden" role="tablist">
        {(["q", "tools"] as const).map((v) => <button key={v} role="tab" aria-selected={view === v} type="button" onClick={() => setView(v)} className={cn("rounded-lg py-2 text-sm font-semibold", view === v ? "bg-green text-white" : "text-ink-2")}>{v === "q" ? t("ai_tab_q") : tab === "ai" ? t("pq_ai") : t("calc")}</button>)}
      </div>}
      {!P.open ? (
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
        <Card className={cn("p-4", P.open ? "" : "max-lg:order-2")}>
          <h2 className="mb-3 font-display font-bold">{t("q_list")}</h2>
          <div className={cn("grid gap-1.5", P.open ? "grid-cols-[repeat(auto-fill,minmax(40px,1fr))]" : "grid-cols-5")}>
            {S.ids.map((x, i) => { const dn = S.done[x], ok = dn && S.ans[x] === BANK[x].answer; return (
              <button key={x} type="button" onClick={() => go(i)} aria-current={i === S.i ? "true" : undefined} aria-label={t("q_of", { n: i + 1, t: n })}
                className={cn("relative h-10 rounded-lg border-[1.5px] text-sm font-bold", i === S.i ? "border-green bg-green text-white" : dn ? (ok ? "border-green/50 bg-mint text-deep-ink" : "border-err-line bg-err-bg text-err") : "border-line bg-surface hover:border-green/50")}>
                {i + 1}{S.mk[x] && <Flag className="absolute -right-1 -top-1 size-3.5 fill-gold text-gold" />}</button>); })}
          </div>
          <ul className="mt-4 grid gap-1.5 text-xs text-ink-2">
            <li className="flex items-center gap-2"><Check className="size-3.5 text-green-ink" />{t("l_ok", { n: okN })}</li>
            <li className="flex items-center gap-2"><X className="size-3.5 text-err" />{t("l_bad", { n: badN })}</li>
            <li className="flex items-center gap-2"><span className="size-3 rounded-full bg-green" />{t("l_cur", { n: S.i + 1 })}</li>
          </ul>
        </Card>
        <Card className="min-w-0">
          <div className="p-6 max-sm:p-4">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <h1 ref={headRef} tabIndex={-1} className="mr-1 font-display text-lg font-bold outline-none">{t("q_of", { n: S.i + 1, t: n })}</h1>
              <SubjectBadge sub={q.sub} /><DiffBadge f={q.difficulty} /><Badge variant="outline">{SKILL[q.skill].name}</Badge>
              <span className="flex-1" />
              <Button variant="outline" size="sm" aria-pressed={!!S.mk[id]} onClick={() => upd({ mk: { ...S.mk, [id]: !S.mk[id] } })}><Flag className={cn(S.mk[id] && "fill-gold text-gold")} />{t(S.mk[id] ? "marked" : "mark")}</Button>
              <Button variant="ghost" size="icon-sm" aria-label={t("bookmark")} aria-pressed={bm} onClick={() => E.toggleBookmark("q", id)}><Bookmark className={cn(bm && "fill-green text-green-ink")} /></Button>
            </div>
            <QuestionBody q={q} name={"p" + id} value={ch} reveal={sub} onChange={(i) => upd({ ans: { ...S.ans, [id]: i } })} />
            {sub ? <Feedback q={q} ch={ch} streak={S.streak ?? 0} onTutor={() => open("ai")} /> : <Button className="mt-5" disabled={ch == null} onClick={submit}>{t("submit_a")}</Button>}
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-line px-6 py-4 max-sm:px-4">
            <Button variant="outline" disabled={S.i === 0} onClick={() => go(S.i - 1)}><ArrowLeft /><span className="max-sm:sr-only">{t("prev")}</span></Button>
            <span className="text-sm text-ink-2">{t("q_of", { n: S.i + 1, t: n })}</span>
            <Button onClick={() => (S.i === n - 1 ? upd({ fin: true }) : go(S.i + 1))}>{S.i === n - 1 ? t("finish_set") : t("next")}<ArrowRight /></Button>
          </div>
        </Card>
      </div>
      ) : (
      <div ref={paneRef} className="min-w-0 lg:flex lg:items-start">
        <div className={cn("grid min-w-0 gap-4", view === "tools" && "max-lg:hidden")} style={{ flexBasis: `${P.split * 100}%`, flexShrink: 0 }}>
          <Card className="min-w-0">
            <div className="p-6 max-sm:p-4">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <h1 ref={headRef} tabIndex={-1} className="mr-1 font-display text-lg font-bold outline-none">{t("q_of", { n: S.i + 1, t: n })}</h1>
                <SubjectBadge sub={q.sub} /><DiffBadge f={q.difficulty} /><Badge variant="outline">{SKILL[q.skill].name}</Badge>
                <span className="flex-1" />
                <Button variant="outline" size="sm" aria-pressed={!!S.mk[id]} onClick={() => upd({ mk: { ...S.mk, [id]: !S.mk[id] } })}><Flag className={cn(S.mk[id] && "fill-gold text-gold")} />{t(S.mk[id] ? "marked" : "mark")}</Button>
                <Button variant="ghost" size="icon-sm" aria-label={t("bookmark")} aria-pressed={bm} onClick={() => E.toggleBookmark("q", id)}><Bookmark className={cn(bm && "fill-green text-green-ink")} /></Button>
              </div>
              <QuestionBody q={q} name={"p" + id} value={ch} reveal={sub} onChange={(i) => upd({ ans: { ...S.ans, [id]: i } })} />
              {sub ? <Feedback q={q} ch={ch} streak={S.streak ?? 0} onTutor={() => open("ai")} /> : <Button className="mt-5" disabled={ch == null} onClick={submit}>{t("submit_a")}</Button>}
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-line px-6 py-4 max-sm:px-4">
              <Button variant="outline" disabled={S.i === 0} onClick={() => go(S.i - 1)}><ArrowLeft /><span className="max-sm:sr-only">{t("prev")}</span></Button>
              <span className="text-sm text-ink-2">{t("q_of", { n: S.i + 1, t: n })}</span>
              <Button onClick={() => (S.i === n - 1 ? upd({ fin: true }) : go(S.i + 1))}>{S.i === n - 1 ? t("finish_set") : t("next")}<ArrowRight /></Button>
            </div>
          </Card>
          <Card className={cn("p-4", P.open ? "" : "max-lg:order-2")}>
            <h2 className="mb-3 font-display font-bold">{t("q_list")}</h2>
            <div className={cn("grid gap-1.5", P.open ? "grid-cols-[repeat(auto-fill,minmax(40px,1fr))]" : "grid-cols-5")}>
              {S.ids.map((x, i) => { const dn = S.done[x], ok = dn && S.ans[x] === BANK[x].answer; return (
                <button key={x} type="button" onClick={() => go(i)} aria-current={i === S.i ? "true" : undefined} aria-label={t("q_of", { n: i + 1, t: n })}
                  className={cn("relative h-10 rounded-lg border-[1.5px] text-sm font-bold", i === S.i ? "border-green bg-green text-white" : dn ? (ok ? "border-green/50 bg-mint text-deep-ink" : "border-err-line bg-err-bg text-err") : "border-line bg-surface hover:border-green/50")}>
                  {i + 1}{S.mk[x] && <Flag className="absolute -right-1 -top-1 size-3.5 fill-gold text-gold" />}</button>); })}
            </div>
            <ul className="mt-4 grid gap-1.5 text-xs text-ink-2">
              <li className="flex items-center gap-2"><Check className="size-3.5 text-green-ink" />{t("l_ok", { n: okN })}</li>
              <li className="flex items-center gap-2"><X className="size-3.5 text-err" />{t("l_bad", { n: badN })}</li>
              <li className="flex items-center gap-2"><span className="size-3 rounded-full bg-green" />{t("l_cur", { n: S.i + 1 })}</li>
            </ul>
          </Card>
        </div>
        <div role="separator" aria-orientation="vertical" aria-label={t("ex_divider")} aria-valuemin={SPLIT_MIN * 100} aria-valuemax={SPLIT_MAX * 100} aria-valuenow={Math.round(P.split * 100)} tabIndex={0}
          onPointerDown={drag} onKeyDown={(e) => { if (e.key === "ArrowLeft") savP({ split: Math.max(SPLIT_MIN, P.split - 0.04) }); if (e.key === "ArrowRight") savP({ split: Math.min(SPLIT_MAX, P.split + 0.04) }); }}
          className="group hidden w-4 shrink-0 cursor-col-resize touch-none items-center justify-center self-stretch lg:flex focus-visible:outline-none">
          <span className="h-16 w-1.5 rounded-full bg-line group-hover:bg-green group-focus-visible:bg-green" />
        </div>
        <Card className={cn("flex min-w-0 flex-col overflow-hidden lg:sticky lg:top-[88px] lg:h-[calc(100dvh-200px)] lg:min-h-[500px] lg:flex-1", view === "q" && "max-lg:hidden")} aria-label={t("pq_tools")}>
          <div className="flex items-center gap-1 border-b border-line p-2">
            <div className="flex flex-1 gap-1" role="tablist">
              <button type="button" role="tab" aria-selected={tab === "ai"} onClick={() => savP({ tab: "ai" })} className={cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold [&_svg]:size-4", tab === "ai" ? "bg-mint text-deep-ink" : "text-ink-2 hover:bg-canvas")}><Bot />{t("pq_ai")}</button>
              {q.sub === "math" && <button type="button" role="tab" aria-selected={tab === "calc"} onClick={() => savP({ tab: "calc" })} className={cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold [&_svg]:size-4", tab === "calc" ? "bg-mint text-deep-ink" : "text-ink-2 hover:bg-canvas")}><CalcIcon />{t("calc")}</button>}
            </div>
            <Button variant="ghost" size="sm" onClick={hide}><PanelRightClose />{t("pq_hide")}</Button>
          </div>
          {tab === "ai"
            ? <TutorChat key={id} q={q} picked={ch} done={!!sub} msgs={S.chat?.[id] ?? []} hints={S.hints?.[id] ?? 0}
                append={(qid, m) => updLatest((c) => ({ chat: { ...c.chat, [qid]: [...(c.chat?.[qid] ?? []), ...m] } }))}
                setHints={(qid, k) => updLatest((c) => ({ hints: { ...c.hints, [qid]: k } }))} />
            : <div className="min-h-[420px] flex-1 p-2"><DesmosCalc id="practice" compact className="h-full min-h-[400px]" fallback={<Calculator />} /></div>}
        </Card>
      </div>
      )}
      <Dialog open={leave} onOpenChange={setLeave}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("leave")}</DialogTitle><DialogDescription>{t("leave_q")}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" onClick={() => setLeave(false)}>{t("keep")}</Button><Button onClick={() => { setLeave(false); onExit(); }}>{t("leave")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

/** Correct/incorrect feedback with the worked steps. */
export function Feedback({ q, ch, streak = 0, onTutor }: { q: Question; ch: number | undefined; streak?: number; onTutor?: () => void }) {
  const { t } = useT();
  const ok = ch === q.answer;
  return (
    <div className="mt-5 grid gap-3">
      <MascotReaction state={ok ? "correct" : "incorrect"} seed={seedOf(q.id)} streak={streak} />
    <div role="status" className={cn("rounded-xl border p-4", ok ? "border-mint-2 bg-mint" : "border-err-line bg-err-bg")}>
      <b className={cn("flex items-center gap-2", ok ? "text-green-ink" : "text-err")}>{ok ? <CheckCircle2 className="size-5" /> : <XCircle className="size-5" />}{t(ok ? "correct_t" : "wrong_t")}{ok && streak > 1 && <Badge variant="gold" className="ml-auto">{t("rx_streak")} {streak}</Badge>}</b>
      {!ok && <p className="mt-1 text-sm">{t("correct_is", { l: LETTERS[q.answer] })}</p>}
      <h3 className="mt-3 font-bold">{t("explanation")}</h3>
      <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-sm">{q.steps.map((s, i) => <li key={i}><MathText text={s} /></li>)}</ol>
      {onTutor
        ? <button type="button" onClick={onTutor} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-green-ink hover:underline"><Bot className="size-4" />{t("pq_ask_ai")} →</button>
        : <Link to={`/solution?q=${q.id}`} className="mt-3 inline-block text-sm font-semibold text-green-ink hover:underline">{t("tutor_link")} →</Link>}
    </div>
    </div>
  );
}
export type { Difficulty };
