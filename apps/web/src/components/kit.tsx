/* Small shared building blocks for the app pages. */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/** Two-column (or more) responsive grid used across the app pages. */
export function Grid({ cols = 2, className, children }: { cols?: 2 | 3 | 4; className?: string; children: ReactNode }) {
  const c = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 xl:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" }[cols];
  return <div className={cn("grid min-w-0 gap-4", c, className)}>{children}</div>;
}

/** Thin progress bar. */
export function Bar({ value, tone = "green", className }: { value: number | null | undefined; tone?: "green" | "purple" | "warn" | "err"; className?: string }) {
  const tones = { green: "bg-green", purple: "bg-purple", warn: "bg-gold", err: "bg-err" };
  const w = Math.round(Math.max(0, Math.min(1, value || 0)) * 100);
  return <div className={cn("h-2 overflow-hidden rounded-full bg-track", className)} role="presentation"><div className={cn("h-full rounded-full", tones[tone])} style={{ width: `${w}%` }} /></div>;
}

/** Bulleted list with an icon per row. */
export function CheckList({ items, className }: { items: { icon: ReactNode; body: ReactNode; key?: string }[]; className?: string }) {
  return (
    <ul className={cn("grid gap-2.5", className)}>
      {items.map((it, i) => (
        <li key={it.key ?? i} className="flex items-start gap-2.5 text-sm [&>svg]:mt-0.5 [&>svg]:size-[18px] [&>svg]:shrink-0">{it.icon}<span className="min-w-0">{it.body}</span></li>
      ))}
    </ul>
  );
}

/** Link styled as text link. */
export const TLink = ({ to, children, className }: { to: string; children: ReactNode; className?: string }) => (
  <Link to={to} className={cn("font-semibold text-green-ink underline-offset-2 hover:underline", className)}>{children}</Link>
);

/** Horizontally scrollable wrapper for tables. */
export const ScrollX = ({ children }: { children: ReactNode }) => <div className="overflow-x-auto">{children}</div>;

export function Table({ head, rows, className }: { head: ReactNode[]; rows: ReactNode[][]; className?: string }) {
  return (
    <ScrollX>
      <table className={cn("w-full min-w-[560px] border-collapse text-sm", className)}>
        <thead><tr>{head.map((h, i) => <th key={i} className="border-b border-line px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-2">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-b border-line last:border-0">{r.map((c, j) => <td key={j} className="px-4 py-3 align-middle">{c}</td>)}</tr>)}</tbody>
      </table>
    </ScrollX>
  );
}

import { BarChart3, FileText, Grid3x3, Layers, PenLine, Sigma, Triangle, Type, Check } from "lucide-react";
const DICONS: Record<string, typeof Grid3x3> = { grid: Grid3x3, fx: Sigma, bars: BarChart3, tri: Triangle, doc: FileText, layers: Layers, pen: PenLine, aa: Type };
/** Icon for a curriculum domain. */
export const DomainIcon = ({ name }: { name: string }) => { const I = DICONS[name] || Layers; return <I />; };

/** Breadcrumbs. The last item is the current page. */
export function Crumbs({ items }: { items: { to?: string; label: ReactNode }[] }) {
  return (
    <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-2">
      {items.map((it, i) => (
        <li key={i} className="flex items-center gap-1.5">
          {i > 0 && <span aria-hidden>/</span>}
          {it.to ? <Link to={it.to} className="hover:text-green-ink hover:underline">{it.label}</Link> : <span aria-current="page" className="font-semibold text-ink">{it.label}</span>}
        </li>
      ))}
    </ol></nav>
  );
}

/** Clickable list row: icon, title and small meta line. */
export function LinkRow({ to, icon, title, meta, onClick }: { to?: string; icon: ReactNode; title: ReactNode; meta?: ReactNode; onClick?: () => void }) {
  const cls = "flex min-w-0 items-center gap-3 rounded-xl border border-line bg-surface px-3.5 py-3 text-left text-sm transition hover:border-green hover:bg-mint/40 [&>svg]:size-[18px] [&>svg]:shrink-0 [&>svg]:text-green-ink";
  const body = <>{icon}<span className="min-w-0 flex-1"><span className="block truncate font-semibold">{title}</span>{meta && <small className="block truncate text-xs text-ink-2">{meta}</small>}</span></>;
  return to ? <Link to={to} className={cls}>{body}</Link> : <button type="button" onClick={onClick} className={cn(cls, "w-full")}>{body}</button>;
}

/** Status dot for a skill: mastered, in progress or not started. */
export const SkillDot = ({ mastered, started }: { mastered?: boolean; started?: boolean }) => (
  <span aria-hidden className={cn("grid size-[18px] shrink-0 place-items-center rounded-full border-2", mastered ? "border-green bg-green text-white" : started ? "border-gold" : "border-line-2")}>{mastered && <Check className="size-3" strokeWidth={3} />}</span>
);
