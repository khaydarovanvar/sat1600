/* Learning Center design kit: the building blocks every Learning Center design screen uses, so the 41 screens
 * share one visual language. Built on the existing UI primitives (Card, Button, Tabs, Bar) — no second system. */
import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft, ArrowRight, Check, ChevronRight, Inbox, LayoutGrid, Loader2, Lock, Play, RefreshCw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const BLUE = "#2563EB";

/** Mascot or illustration from /assets; disappears quietly if the file is missing. */
export function Art({ src, className, alt = "" }: { src: string; className?: string; alt?: string }) {
  const [bad, setBad] = useState(false);
  if (bad) return null;
  return <img src={`./assets/${src}`} alt={alt} loading="lazy" decoding="async" onError={() => setBad(true)} className={cn("pointer-events-none select-none object-contain", className)} />;
}

/** Page title block: title, subtitle, actions, optional mascot. */
export function Head({ title, sub, actions, art, crumbs, className }: {
  title: ReactNode; sub?: ReactNode; actions?: ReactNode; art?: string; crumbs?: string[]; className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 flex-wrap items-end gap-4", className)}>
      <div className="min-w-0 flex-1">
        {crumbs && <p className="mb-1.5 flex flex-wrap items-center gap-1 text-[13px] text-ink-2">{crumbs.map((c, i) => <span key={i} className="flex items-center gap-1">{i > 0 && <ChevronRight className="size-3.5" />}{c}</span>)}</p>}
        <h1 className="font-display text-[28px] font-extrabold leading-tight tracking-tight max-sm:text-[23px]">{title}</h1>
        {sub && <p className="mt-1 max-w-2xl text-[15px] text-ink-2">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      {art && <Art src={art} className="h-[110px] w-auto max-md:hidden" />}
    </div>
  );
}

/** Green hero band used at the top of landing-type pages. */
export function Hero({ title, sub, children, art, tone = "green", className }: {
  title: ReactNode; sub?: ReactNode; children?: ReactNode; art?: string; tone?: "green" | "mint" | "blue"; className?: string;
}) {
  return (
    <section className={cn("relative min-w-0 overflow-hidden rounded-[26px] p-7 max-sm:p-5",
      tone === "green" && "bg-[linear-gradient(120deg,#06452F,#078443_70%,#0B6B43)] text-white",
      tone === "mint" && "bg-[linear-gradient(120deg,#EAF7EF,#F7FCF9)] dark:bg-mint/10",
      tone === "blue" && "bg-[linear-gradient(120deg,#EEF3FF,#F8FAFF)] dark:bg-[#1d2c44]", className)}>
      <div className={cn("relative z-[1] min-w-0", art && "md:pr-[230px]")}>
        <h1 className={cn("font-display text-[30px] font-extrabold leading-tight tracking-tight max-sm:text-[24px]", tone === "green" && "text-white")}>{title}</h1>
        {sub && <p className={cn("mt-2 max-w-xl text-[15.5px]", tone === "green" ? "text-white/85" : "text-ink-2")}>{sub}</p>}
        {children && <div className="mt-5">{children}</div>}
      </div>
      {art && <Art src={art} className="absolute bottom-0 right-4 h-[92%] max-h-[230px] w-auto max-md:hidden" />}
    </section>
  );
}

export function Panel({ title, icon, action, children, className, pad = true }: {
  title?: ReactNode; icon?: ReactNode; action?: ReactNode; children: ReactNode; className?: string; pad?: boolean;
}) {
  return (
    <Card className={cn("min-w-0", pad && "p-5 max-sm:p-4", className)}>
      {title && (
        <div className={cn("mb-3.5 flex items-center gap-2", !pad && "px-5 pt-5")}>
          {icon && <span className="text-green-ink [&_svg]:size-5">{icon}</span>}
          <h2 className="flex-1 font-display text-[17px] font-extrabold">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </Card>
  );
}

export function Stat({ k, v, sub, icon, tone = "green" }: { k: ReactNode; v: ReactNode; sub?: ReactNode; icon?: ReactNode; tone?: "green" | "gold" | "blue" | "err" }) {
  return (
    <Card className="flex min-w-0 items-center gap-3 p-4">
      {icon && <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl [&_svg]:size-[22px]",
        tone === "green" && "bg-mint text-green-ink", tone === "gold" && "bg-gold-bg text-gold-ink", tone === "blue" && "bg-[#EAF0FF] text-[#2563EB] dark:bg-[#1d2c44] dark:text-[#8fb4ff]", tone === "err" && "bg-err-bg text-err")}>{icon}</span>}
      <div className="min-w-0">
        <b className="block font-display text-[24px] leading-none tabular-nums">{v}</b>
        <span className="mt-1 block text-[13px] text-ink-2">{k}</span>
        {sub && <span className="mt-0.5 block text-[12px] text-green-ink">{sub}</span>}
      </div>
    </Card>
  );
}

/** Horizontal progress; tone follows the value unless set. */
export function Meter({ v, tone, className, label }: { v: number; tone?: "green" | "gold" | "err" | "blue"; className?: string; label?: string }) {
  const c = tone ?? (v >= 75 ? "green" : v >= 50 ? "gold" : "err");
  return (
    <div className={cn("h-2 min-w-0 overflow-hidden rounded-full bg-line/70", className)} role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className={cn("h-full rounded-full", c === "green" && "bg-green", c === "gold" && "bg-gold", c === "err" && "bg-[#E5484D]", c === "blue" && "bg-[#2563EB]")} style={{ width: `${Math.max(0, Math.min(100, v))}%` }} />
    </div>
  );
}

export function Ring({ v, size = 120, label, sub, tone = "green" }: { v: number; size?: number; label?: ReactNode; sub?: ReactNode; tone?: "green" | "blue" | "gold" }) {
  const r = 42, c = 2 * Math.PI * r;
  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth="9" className="stroke-line" />
        <circle cx="50" cy="50" r={r} fill="none" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} transform="rotate(-90 50 50)"
          className={cn(tone === "green" && "stroke-green", tone === "blue" && "stroke-[#2563EB]", tone === "gold" && "stroke-gold")} />
      </svg>
      <div className="text-center"><b className="block font-display text-[26px] leading-none tabular-nums" style={{ fontSize: size / 4.4 }}>{v}%</b>{label && <span className="mt-1 block text-[12px] text-ink-2">{label}</span>}{sub}</div>
    </div>
  );
}

export function Tag({ children, tone = "mint", className }: { children: ReactNode; tone?: "mint" | "gold" | "blue" | "err" | "gray" | "purple"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-semibold [&_svg]:size-3.5",
      tone === "mint" && "bg-mint text-green-ink", tone === "gold" && "bg-gold-bg text-gold-ink", tone === "blue" && "bg-[#EAF0FF] text-[#2563EB] dark:bg-[#1d2c44] dark:text-[#8fb4ff]",
      tone === "err" && "bg-err-bg text-err", tone === "gray" && "bg-canvas text-ink-2", tone === "purple" && "bg-purple-bg text-purple", className)}>{children}</span>
  );
}

/** Segmented pill tabs (controlled). */
export function Seg<T extends string>({ value, onChange, items, className, blue }: { value: T; onChange: (v: T) => void; items: [T, ReactNode][]; className?: string; blue?: boolean }) {
  return (
    <div role="tablist" className={cn("inline-flex max-w-full flex-wrap gap-1 rounded-2xl bg-canvas p-1", className)}>
      {items.map(([k, l]) => (
        <button key={k} role="tab" aria-selected={value === k} onClick={() => onChange(k)}
          className={cn("flex h-10 items-center gap-2 rounded-xl px-4 text-[14px] font-semibold transition [&_svg]:size-4 max-sm:px-3",
            value === k ? (blue ? "bg-[#2563EB] text-white shadow" : "bg-green text-white shadow") : "text-ink hover:bg-surface")}>{l}</button>
      ))}
    </div>
  );
}

/** One row of a list: icon, title, meta, trailing content. */
export function Row({ icon, title, meta, end, to, tone = "mint", done }: { icon?: ReactNode; title: ReactNode; meta?: ReactNode; end?: ReactNode; to?: string; tone?: "mint" | "blue" | "gold" | "gray"; done?: boolean }) {
  const body = (
    <>
      {icon && <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl [&_svg]:size-5",
        tone === "mint" && "bg-mint text-green-ink", tone === "blue" && "bg-[#EAF0FF] text-[#2563EB] dark:bg-[#1d2c44] dark:text-[#8fb4ff]", tone === "gold" && "bg-gold-bg text-gold-ink", tone === "gray" && "bg-canvas text-ink-2")}>{done ? <Check /> : icon}</span>}
      <span className="min-w-0 flex-1"><b className="block truncate text-[15px]">{title}</b>{meta && <span className="block truncate text-[13px] text-ink-2">{meta}</span>}</span>
      {end}
    </>
  );
  const cls = "flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-surface px-3.5 py-3";
  return to ? <Link to={to} className={cn(cls, "transition hover:border-green/50 hover:shadow-sm")}>{body}</Link> : <div className={cls}>{body}</div>;
}

/** "Why this was recommended" card. */
export function Rec({ title, why, meta, icon, action = "Start", tone = "green", priority }: { title: ReactNode; why: ReactNode; meta?: ReactNode; icon: ReactNode; action?: string; tone?: "green" | "blue"; priority?: "High" | "Medium" | "Low" }) {
  return (
    <Card className="flex min-w-0 flex-col gap-3 p-4">
      <div className="flex items-start gap-3">
        <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl [&_svg]:size-[22px]", tone === "green" ? "bg-mint text-green-ink" : "bg-[#EAF0FF] text-[#2563EB] dark:bg-[#1d2c44] dark:text-[#8fb4ff]")}>{icon}</span>
        <div className="min-w-0 flex-1"><b className="block text-[15px]">{title}</b>{meta && <span className="text-[13px] text-ink-2">{meta}</span>}</div>
        {priority && <Tag tone={priority === "High" ? "err" : priority === "Medium" ? "gold" : "gray"}>{priority}</Tag>}
      </div>
      <p className="flex items-start gap-2 rounded-xl bg-canvas px-3 py-2 text-[13px] text-ink-2"><Sparkles className="mt-0.5 size-4 shrink-0 text-gold" /><span><b className="text-ink">Why: </b>{why}</span></p>
      <Button size="sm" className="self-start rounded-full">{action}<ArrowRight /></Button>
    </Card>
  );
}

/** Content-type chips for a Math skill: which learning methods its lessons include. */
export function Methods({ m, className }: { m: ("alg" | "graph" | "desmos" | "worked" | "strategy" | "video")[]; className?: string }) {
  const L: Record<string, [string, string]> = { alg: ["Algebraic", "mint"], graph: ["Graphical", "blue"], desmos: ["Desmos", "blue"], worked: ["Worked examples", "mint"], strategy: ["SAT strategy", "gold"], video: ["Video", "gray"] };
  return <div className={cn("flex flex-wrap gap-1.5", className)}>{m.map((k) => <Tag key={k} tone={L[k][1] as "mint"}>{L[k][0]}</Tag>)}</div>;
}

export function Locked({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1 text-[12px] text-ink-2", className)}><Lock className="size-3.5" />{children}</span>;
}

/** Standard loading / empty / error panels the gallery can switch any page into. */
export function StateView({ kind, what }: { kind: "loading" | "empty" | "error"; what: string }) {
  if (kind === "loading") return (
    <div className="grid gap-4" aria-busy="true">
      <div className="h-32 animate-pulse rounded-[26px] bg-line/60" />
      <div className="grid gap-4 sm:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-line/50" />)}</div>
      <div className="h-64 animate-pulse rounded-2xl bg-line/40" />
      <p role="status" className="flex items-center justify-center gap-2 text-sm text-ink-2"><Loader2 className="size-4 animate-spin" />Loading {what}…</p>
    </div>
  );
  if (kind === "empty") return (
    <Card className="grid place-items-center gap-3 px-6 py-14 text-center">
      <Art src="r/r-books.webp" className="h-32 w-auto" />
      <Inbox className="size-6 text-ink-2" />
      <h2 className="font-display text-xl font-extrabold">Nothing here yet</h2>
      <p className="max-w-md text-sm text-ink-2">When you start learning, your {what} will appear here. Take the diagnostic or open the curriculum to begin.</p>
      <div className="flex flex-wrap justify-center gap-2"><Button className="rounded-full">Explore curriculum<ArrowRight /></Button><Button variant="outline" className="rounded-full">Take the diagnostic</Button></div>
    </Card>
  );
  return (
    <Card className="grid place-items-center gap-3 border-err-line px-6 py-14 text-center">
      <AlertTriangle className="size-8 text-err" />
      <h2 className="font-display text-xl font-extrabold">We couldn't load {what}</h2>
      <p className="max-w-md text-sm text-ink-2">Check your connection and try again. Your progress is saved and nothing was lost.</p>
      <Button variant="outline" className="rounded-full"><RefreshCw />Try again</Button>
    </Card>
  );
}

/** Pager used by step-based screens. */
export function StepNav({ back = "Previous", next = "Next", mid }: { back?: string; next?: string; mid?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-3 border-t border-line pt-4">
      <Button variant="outline" className="rounded-full"><ArrowLeft />{back}</Button>
      <span className="flex flex-1 justify-center max-sm:order-last max-sm:basis-full">{mid}</span>
      <Button className="rounded-full">{next}<ArrowRight /></Button>
    </div>
  );
}

export function PlayBadge() { return <span className="grid size-14 place-items-center rounded-full bg-white/90 text-green-ink shadow-lg"><Play className="size-6 fill-current" /></span>; }
export function GridIcon() { return <LayoutGrid />; }
