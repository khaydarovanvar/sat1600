/* Learning Center (real): shared helpers — progress hook, labels, rich text, lesson blocks. */
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, BookOpenText, Check, CheckCircle2, Eye, Lightbulb, ListChecks, Sparkles, Table2, XCircle } from "lucide-react";
import {
  LC_DOM, LC_SKILL, LC_SLOT, lcMastery, lcState, lcTry, loadLcLesson,
  type L3, type LcBlock, type LcExpr, type LcLesson, type LcLevel, type LcState, type LcTable,
} from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT } from "@/lib/hooks";
import { MathText } from "@/components/MathText";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { DesmosExpr } from "@/lib/desmos";
import { cn } from "@/lib/utils";
import { DesmosWorkspace, DC, SliderExplorer, SplitSolution, type Bounds } from "../lc/math";
import { Tag } from "../lc/kit";

/** Engine + Learning Center state; re-renders when progress changes. */
export function useLc() {
  const E = useEngine();
  const s: LcState = lcState(E);
  /** Prior accuracy per skill (0–1) from the diagnostic, practice and mocks, for the Smart Path. */
  const prior = useMemo(() => {
    const m = E.skillMastery(), out: Record<string, number | undefined> = {};
    for (const k in m) if (m[k].n >= 3 && m[k].acc != null) out[k] = m[k].acc!;
    return out;
  }, [E]);
  return { E, s, prior };
}

export const LEVEL_TONE: Record<LcLevel, "gray" | "err" | "gold" | "blue" | "mint"> = { none: "gray", focus: "err", developing: "gold", proficient: "blue", mastered: "mint" };
export function LevelTag({ level, className }: { level: LcLevel; className?: string }) {
  const { t } = useT();
  return <Tag tone={LEVEL_TONE[level]} className={className}>{t("lcl_" + level)}</Tag>;
}
export const meterTone = (m: number) => (m >= 80 ? "green" : m >= 60 ? "blue" : m >= 40 ? "gold" : "err") as "green" | "blue" | "gold" | "err";

export const skillPath = (k: string) => `/learn/s/${k}`;
export const lessonPath = (id: string) => `/learn/l/${id}`;
export const domPath = (d: string) => `/learn/d/${d}`;

/** Lesson text to MathText markup: HTML outside math is escaped except bare <b> <i> <u> <br>; **bold** and line breaks kept; math stays raw for KaTeX. */
export const fmt = (x: string) => x.split(/(\\\(.+?\\\))/s).map((part, i) => (i % 2 ? part
  : part.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/&lt;(\/?)(b|i|u|br)&gt;/g, "<$1$2>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/_{3,}/g, (m) => "\u0001".repeat(m.length)).replace(/__(.+?)__/g, "<u>$1</u>").replace(/\u0001/g, "_").replace(/\n/g, "<br>"))).join("");

/** Paragraphs separated by blank lines, **bold**, and \( \) math. Only our own lesson content. */
export function Rich({ text, className }: { text: string; className?: string }) {
  const paras = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <div className={cn("grid gap-3 leading-relaxed", className)}>
      {paras.map((p, i) => <MathText key={i} as="p" text={fmt(p)} />)}
    </div>
  );
}

const COLOR: Record<NonNullable<LcExpr["c"]>, string> = { g: DC.GREEN, b: DC.BLUE, p: DC.PURPLE, o: DC.GOLD };
export const toExprs = (xs: LcExpr[], pre: string): DesmosExpr[] => xs.map((x, i) => ({ id: `${pre}${i}`, latex: x.latex, color: COLOR[x.c || "g"], hidden: x.hidden }));
const toBounds = (b?: [number, number, number, number]): Bounds => (b ? { left: b[0], right: b[1], bottom: b[2], top: b[3] } : { left: -10, right: 10, bottom: -10, top: 10 });

/** Loads a lesson's content (lazy). */
export function useLessonContent(id: string) {
  const [st, setSt] = useState<{ id: string; les?: LcLesson; err?: boolean }>({ id });
  useEffect(() => {
    let live = true; setSt({ id });
    loadLcLesson(id).then((les) => live && setSt({ id, les, err: !les }), () => live && setSt({ id, err: true }));
    return () => { live = false; };
  }, [id]);
  return st.id === id ? st : { id };
}

/** One block of a lesson. */
export function Block({ b, lessonId, k }: { b: LcBlock; lessonId: string; k: string }) {
  const { t, l3 } = useT();
  switch (b.t) {
    case "text": return <div className="min-w-0">{b.h && <h3 className="mb-2 font-display text-[18px] font-extrabold">{l3(b.h)}</h3>}<Rich text={l3(b.body)} className="text-[16px]" /></div>;
    case "math": return (
      <div className="min-w-0 rounded-2xl border border-line bg-canvas px-4 py-4 text-center">
        <MathText as="div" text={`\\(\\displaystyle ${b.tex}\\)`} className="overflow-x-auto text-[19px]" />
        {b.note && <Rich text={l3(b.note)} className="mt-2 text-left text-[14px] text-ink-2" />}
      </div>
    );
    case "rules": return (
      <Card className="min-w-0 border-green/30 bg-mint/40 p-4">
        <p className="mb-2 flex items-center gap-2 font-bold"><ListChecks className="size-5 text-green-ink" />{b.h ? l3(b.h) : t("lcb_rules")}</p>
        <ul className="grid gap-2">{b.items.map((it, i) => <li key={i} className="flex gap-2 text-[15px]"><Check className="mt-1 size-4 shrink-0 text-green-ink" /><Rich text={l3(it)} /></li>)}</ul>
      </Card>
    );
    case "desmos": return (
      <div className="grid min-w-0 gap-2">
        <DesmosWorkspace id={`lc-${k}`} exprs={toExprs(b.exprs, k)} bounds={toBounds(b.bounds)} height={360} showList
          note={b.insight ? <span className="flex items-start gap-2"><Lightbulb className="mt-0.5 size-4 shrink-0 text-gold" /><MathText text={fmt(l3(b.insight))} /></span> : undefined} />
        {b.approx && <p className="flex items-start gap-2 rounded-xl bg-warn-bg px-3 py-2 text-[13px]"><AlertTriangle className="mt-0.5 size-4 shrink-0" />{t("lcm_approx")}</p>}
      </div>
    );
    case "worked": return (
      <div className="grid min-w-0 gap-3">
        <p className="rounded-2xl bg-canvas px-4 py-3 text-[15.5px]"><b className="mr-1">{t("lcb_example")}</b><MathText text={fmt(l3(b.prob))} /></p>
        {b.steps.some((s) => s.graph?.length)
          ? <SplitSolution id={`lc-${k}`} bounds={toBounds(b.bounds)} steps={b.steps.map((s, i) => ({ tex: s.tex, say: fmt(l3(s.say)), graph: toExprs(s.graph || [], `${k}s${i}_`) }))}
              verify={b.verify ? <span className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" /><MathText text={fmt(l3(b.verify))} /></span> : undefined} />
          : <ol className="grid gap-2">{b.steps.map((s, i) => (
              <li key={i} className="flex min-w-0 items-start gap-3 rounded-2xl border border-line bg-surface px-3.5 py-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-green text-[13px] font-bold text-white">{i + 1}</span>
                <span className="min-w-0 flex-1"><MathText text={`\\(${s.tex}\\)`} className="block overflow-x-auto text-[17px]" /><MathText text={fmt(l3(s.say))} className="mt-1 block text-[13.5px] text-ink-2" /></span>
              </li>))}
              {b.verify && <li className="flex items-start gap-2 rounded-2xl border border-green/40 bg-mint/50 px-4 py-3 text-[14px]"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" /><MathText text={fmt(l3(b.verify))} /></li>}
            </ol>}
      </div>
    );
    case "slider": return <SliderExplorer id={`lc-${k}`} />;
    case "tip": return (
      <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-gold/40 bg-gold-bg px-4 py-3">
        <Sparkles className="mt-0.5 size-5 shrink-0 text-gold-ink" />
        <div className="min-w-0"><b className="text-gold-ink">{t("lcb_tip")}</b><Rich text={l3(b.body)} className="mt-1 text-[15px]" /></div>
      </div>
    );
    case "traps": return (
      <div className="grid min-w-0 gap-2">
        <p className="flex items-center gap-2 font-bold"><AlertTriangle className="size-5 text-err" />{t("lcb_traps")}</p>
        {b.items.map((it, i) => (
          <div key={i} className="grid min-w-0 gap-2 sm:grid-cols-2">
            <div className="flex items-start gap-2 rounded-xl border border-err-line bg-err-bg px-3 py-2.5 text-[14.5px]"><XCircle className="mt-0.5 size-4 shrink-0 text-err" /><MathText text={fmt(l3(it.wrong))} /></div>
            <div className="flex items-start gap-2 rounded-xl border border-green/40 bg-mint/50 px-3 py-2.5 text-[14.5px]"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" /><MathText text={fmt(l3(it.right))} /></div>
          </div>
        ))}
      </div>
    );
    case "try": return <TryIt b={b} lessonId={lessonId} />;
    case "passage": return <Passage text={b.text} src={b.src} label={b.label ? l3(b.label) : undefined} />;
    case "table": return <DataTable tb={b} />;
    case "walk": return <Walk b={b} />;
  }
}

const norm = (v: string) => v.replace(/\s+/g, "").replace(/\u2212/g, "-").replace(/,/g, ".").replace(/^\+/, "").toLowerCase();
function sameNum(a: string, b: string) {
  const x = norm(a), y = norm(b); if (x === y) return true;
  const f = (s: string) => { const m = /^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(s); return m ? Number(m[1]) / Number(m[2]) : Number(s); };
  const p = f(x), q = f(y);
  return Number.isFinite(p) && Number.isFinite(q) && Math.abs(p - q) < 1e-6;
}

/** "Check your understanding" question inside a lesson. Only the first attempt counts toward mastery. */
function TryIt({ b, lessonId }: { b: Extract<LcBlock, { t: "try" }>; lessonId: string }) {
  const { t, l3 } = useT();
  const { E, s } = useLc();
  const prev = s.les[lessonId]?.tries?.[b.id];
  const [pick, setPick] = useState<number | null>(null), [typed, setTyped] = useState("");
  const [res, setRes] = useState<boolean | null>(null), [hint, setHint] = useState(false);
  const check = () => {
    const ok = b.choices ? pick === b.answer : sameNum(typed, String(b.answer));
    setRes(ok); lcTry(E, lessonId, b.id, ok);
  };
  const reset = () => { setRes(null); setPick(null); setTyped(""); };
  return (
    <Card className="min-w-0 border-[#2563EB]/30 p-4 max-sm:p-3.5">
      <p className="mb-2 flex flex-wrap items-center gap-2 text-[13px] font-bold uppercase tracking-wide text-[#2563EB] dark:text-[#8fb4ff]">{t("lcb_try")}
        {prev != null && res == null && <Tag tone={prev ? "mint" : "gray"}>{t(prev ? "lcb_done_before" : "lcb_tried_before")}</Tag>}</p>
      {b.table && <div className="mb-3"><DataTable tb={b.table} /></div>}
      {b.passage && <div className="mb-3"><Passage text={b.passage} /></div>}
      <MathText as="div" text={fmt(l3(b.q))} className={cn("text-[16px] leading-relaxed", b.passage && "font-semibold")} />
      {b.choices ? (
        <div role="radiogroup" className="mt-3 grid gap-2">
          {b.choices.map((c, i) => {
            const on = pick === i, right = res != null && i === b.answer, wrong = res === false && on;
            return (
              <button key={i} role="radio" aria-checked={on} disabled={res != null} onClick={() => setPick(i)}
                className={cn("flex min-w-0 items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-[15px] transition",
                  right ? "border-green bg-mint" : wrong ? "border-err-line bg-err-bg" : on ? "border-[#2563EB] bg-[#EAF0FF] dark:bg-[#1d2c44]" : "border-line hover:border-ink-2/40")}>
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border text-[13px] font-bold", on || right ? "border-transparent bg-ink text-surface" : "border-line")}>{String.fromCharCode(65 + i)}</span>
                <MathText text={fmt(l3(c))} className="min-w-0" />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-3 flex max-w-xs items-center gap-2">
          <Input value={typed} disabled={res != null} onChange={(e) => setTyped(e.target.value)} onKeyDown={(e) => e.key === "Enter" && typed.trim() && check()} placeholder={t("lcb_type")} aria-label={t("lcb_type")} inputMode="decimal" />
        </div>
      )}
      {hint && b.hint && res == null && <p className="mt-3 flex items-start gap-2 rounded-xl bg-gold-bg px-3 py-2 text-[14px]"><Lightbulb className="mt-0.5 size-4 shrink-0 text-gold-ink" /><MathText text={fmt(l3(b.hint))} /></p>}
      {res == null ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <Button size="sm" className="rounded-full" disabled={b.choices ? pick == null : !typed.trim()} onClick={check}><Check />{t("mk_check")}</Button>
          {b.hint && !hint && <Button size="sm" variant="ghost" className="rounded-full" onClick={() => setHint(true)}><Lightbulb />{t("lcb_hint")}</Button>}
        </div>
      ) : (
        <div role="status" className={cn("mt-3 rounded-xl border px-3 py-2.5", res ? "border-green/40 bg-mint" : "border-err-line bg-err-bg")}>
          <p className="flex items-center gap-2 font-bold">{res ? <CheckCircle2 className="size-5 text-green-ink" /> : <XCircle className="size-5 text-err" />}{t(res ? "mk_right" : "mk_wrong")}
            {!res && !b.choices && <span className="font-normal text-ink-2">· {t("lcb_answer_is")} <b>{String(b.answer)}</b></span>}</p>
          <MathText as="div" text={fmt(l3(b.why))} className="mt-1 text-[14.5px]" />
          {!res && <Button size="sm" variant="outline" className="mt-2 rounded-full" onClick={reset}>{t("qb_try_again")}</Button>}
        </div>
      )}
    </Card>
  );
}

/** Skill card used on the home, domain and path screens. */
export function SkillCard({ k, s }: { k: string; s: LcState }) {
  const { t, l3 } = useT();
  const sk = LC_SKILL[k], ms = lcMastery(s, k);
  const ready = sk.lessons.filter((l) => l.ready), done = ready.filter((l) => s.les[l.id]?.done).length;
  return (
    <Link to={skillPath(k)} className="group flex min-w-0 flex-col gap-2.5 rounded-2xl border border-line bg-surface p-4 transition hover:border-green/50 hover:shadow-sm">
      <div className="flex items-start gap-2">
        <b className="min-w-0 flex-1 text-[15.5px] leading-snug">{l3(sk.name)}</b>
        <LevelTag level={ms.level} />
      </div>
      <div className="flex items-center gap-2">
        <div className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-line/70"><div className={cn("h-full rounded-full", { green: "bg-green", blue: "bg-[#2563EB]", gold: "bg-gold", err: "bg-[#E5484D]" }[meterTone(ms.m)])} style={{ width: `${ms.m}%` }} /></div>
        <span className="w-10 text-right text-[13px] font-bold tabular-nums">{ms.m}%</span>
      </div>
      <span className="flex items-center gap-1 text-[13px] text-ink-2">
        {ready.length ? t("lcs_lessons_done", { d: done, n: ready.length }) : t("lcs_practice_only")}
        <ArrowRight className="ml-auto size-4 text-green-ink opacity-0 transition group-hover:opacity-100" />
      </span>
    </Link>
  );
}

export const domOf = (k: string) => LC_DOM[LC_SKILL[k].dom];
export const slotTitle = (id: string, l3: (o: L3) => string) => (LC_SLOT[id] ? l3(LC_SLOT[id].title) : id);
export function Crumb({ items }: { items: { to?: string; label: ReactNode }[] }) {
  return (
    <nav aria-label="breadcrumb" className="mb-3 flex min-w-0 flex-wrap items-center gap-1 text-[13px] text-ink-2">
      {items.map((it, i) => <span key={i} className="flex min-w-0 items-center gap-1">{i > 0 && <span aria-hidden>/</span>}{it.to ? <Link to={it.to} className="hover:text-green-ink hover:underline">{it.label}</Link> : <span className="truncate text-ink">{it.label}</span>}</span>)}
    </nav>
  );
}

/* ───────── Reading & Writing blocks ───────── */
/** An SAT-style text in a Bluebook-like card. English, like the test. */
export function Passage({ text, src, label }: { text: string; src?: string; label?: string }) {
  const { t } = useT();
  const paras = text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return (
    <figure className="min-w-0 rounded-2xl border border-line bg-surface px-5 py-4 max-sm:px-4">
      <figcaption className="mb-2 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-ink-2"><BookOpenText className="size-4" />{label || t("lcb_passage")}</figcaption>
      <div className="grid gap-3 font-serif text-[16.5px] leading-[1.7] text-ink [font-family:Georgia,'Times_New_Roman',serif]">
        {paras.map((p, i) => <MathText key={i} as="p" text={fmt(p)} />)}
      </div>
      {src && <p className="mt-2 text-[12.5px] italic text-ink-2">{src}</p>}
    </figure>
  );
}

export function DataTable({ tb }: { tb: LcTable }) {
  const { l3 } = useT();
  return (
    <figure className="min-w-0">
      <figcaption className="mb-2 flex items-center gap-1.5 text-[14px] font-bold"><Table2 className="size-4 text-green-ink" />{tb.title}</figcaption>
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full border-collapse text-[14.5px]">
          <thead><tr className="bg-canvas">{tb.cols.map((c, i) => <th key={i} scope="col" className="border-b border-line px-3 py-2 text-left font-semibold">{c}</th>)}</tr></thead>
          <tbody>{tb.rows.map((r, i) => <tr key={i} className="odd:bg-surface even:bg-canvas/40">{r.map((c, j) => j === 0
            ? <th key={j} scope="row" className="border-b border-line/60 px-3 py-2 text-left font-medium">{c}</th>
            : <td key={j} className="border-b border-line/60 px-3 py-2 tabular-nums">{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {tb.note && <Rich text={l3(tb.note)} className="mt-2 text-[13.5px] text-ink-2" />}
    </figure>
  );
}

/** Reading walkthrough: try the question first (optional), then the steps and why each wrong choice fails. */
function Walk({ b }: { b: Extract<LcBlock, { t: "walk" }> }) {
  const { t, l3 } = useT();
  const [pick, setPick] = useState<number | null>(null), [open, setOpen] = useState(false);
  return (
    <div className="grid min-w-0 gap-3">
      <p className="text-[13px] font-bold uppercase tracking-wide text-green-ink">{t("lcb_walk")}</p>
      {b.table && <DataTable tb={b.table} />}
      <Passage text={b.passage} src={b.src} />
      <MathText as="p" text={fmt(b.q)} className="text-[16px] font-semibold leading-relaxed" />
      <div role="radiogroup" aria-label={t("mk_choices")} className="grid gap-2">
        {b.choices.map((c, i) => {
          const on = pick === i, right = open && i === b.answer, wrong = open && on && i !== b.answer;
          return (
            <button key={i} role="radio" aria-checked={on} disabled={open} onClick={() => setPick(i)}
              className={cn("flex min-w-0 items-start gap-3 rounded-xl border px-3 py-2.5 text-left text-[15px] transition",
                right ? "border-green bg-mint" : wrong ? "border-err-line bg-err-bg" : on ? "border-[#2563EB] bg-[#EAF0FF] dark:bg-[#1d2c44]" : "border-line hover:border-ink-2/40", open && "cursor-default")}>
              <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border text-[13px] font-bold", on || right ? "border-transparent bg-ink text-surface" : "border-line")}>{String.fromCharCode(65 + i)}</span>
              <MathText text={fmt(c)} className="min-w-0 pt-0.5" />
            </button>
          );
        })}
      </div>
      {!open ? (
        <div className="flex flex-wrap gap-2">
          <Button size="sm" className="rounded-full" disabled={pick == null} onClick={() => setOpen(true)}><Check />{t("mk_check")}</Button>
          <Button size="sm" variant="outline" className="rounded-full" onClick={() => setOpen(true)}><Eye />{t("lcb_walk_show")}</Button>
        </div>
      ) : (
        <div className="grid gap-3">
          {pick != null && (
            <p role="status" className={cn("flex items-center gap-2 rounded-xl px-3.5 py-2.5 font-bold", pick === b.answer ? "bg-mint text-green-ink" : "bg-err-bg text-err")}>
              {pick === b.answer ? <CheckCircle2 className="size-5" /> : <XCircle className="size-5" />}{t(pick === b.answer ? "mk_right" : "mk_wrong")}
              <span className="font-normal">· {t("lcx_answer_is")} {String.fromCharCode(65 + b.answer)}</span>
            </p>
          )}
          <ol className="grid gap-2">{b.steps.map((st, i) => (
            <li key={i} className="flex min-w-0 items-start gap-3 rounded-2xl border border-line bg-surface px-3.5 py-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-green text-[13px] font-bold text-white">{i + 1}</span>
              <Rich text={l3(st)} className="min-w-0 flex-1 text-[15px]" />
            </li>))}
          </ol>
          <div className="grid gap-2 rounded-2xl bg-canvas p-3.5">
            <p className="flex items-center gap-2 text-[14px] font-bold"><AlertTriangle className="size-4 text-err" />{t("lcb_walk_wrong")}</p>
            {b.wrong.map((w, i) => w && (
              <div key={i} className="flex min-w-0 items-start gap-2.5 text-[14.5px]">
                <span className="grid size-6 shrink-0 place-items-center rounded-full border border-err-line bg-err-bg text-[12px] font-bold text-err">{String.fromCharCode(65 + i)}</span>
                <Rich text={l3(w)} className="min-w-0 flex-1" />
              </div>))}
          </div>
          <div><Button size="sm" variant="ghost" className="rounded-full" onClick={() => { setOpen(false); setPick(null); }}>{t("qb_try_again")}</Button></div>
        </div>
      )}
    </div>
  );
}
