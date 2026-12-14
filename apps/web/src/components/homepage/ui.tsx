/* Small shared pieces for the homepage sections. */
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const list = (s: string) => s.split("|").map((x) => x.trim()).filter(Boolean);

/** Scroll to a section on this page without touching the URL hash (the app uses hash routing). */
let scrollSeq = 0;
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const go = () => el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  go();
  const focusable = el.querySelector<HTMLElement>("h2, h1");
  if (focusable) { focusable.setAttribute("tabindex", "-1"); focusable.focus({ preventScroll: true }); }
  // A layout refresh right after the page loads (ScrollTrigger, lazy images) can cancel a smooth scroll
  // halfway. When scrolling stops, check where we are and finish the scroll — unless the visitor
  // scrolled by themselves or clicked another link in the meantime.
  const seq = ++scrollSeq;
  let user = false, tries = 0, timer = 0;
  const USER = ["wheel", "touchstart", "keydown"];
  const mark = () => { user = true; };
  const stop = () => { window.clearTimeout(timer); window.removeEventListener("scrollend", check); USER.forEach((ev) => window.removeEventListener(ev, mark)); };
  function check() {
    window.clearTimeout(timer);
    if (seq !== scrollSeq || user) return stop();
    const want = parseFloat(getComputedStyle(el!).scrollMarginTop) || 0;
    const off = Math.abs(el!.getBoundingClientRect().top - want);
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (off > 8 && !atEnd && tries++ < 3) { go(); timer = window.setTimeout(check, 700); return; }
    stop();
  }
  USER.forEach((ev) => window.addEventListener(ev, mark, { passive: true }));
  window.addEventListener("scrollend", check);
  timer = window.setTimeout(check, 700);
}

export function SectionHeading({ kicker, title, sub, center = true, dark, id }: { kicker?: string; title: string; sub?: string; center?: boolean; dark?: boolean; id?: string }) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")} data-reveal>
      {kicker && <p className={cn("mb-3 text-xs font-bold uppercase tracking-[.16em]", dark ? "text-[#8FE3B8]" : "text-green-ink")}>{kicker}</p>}
      <h2 id={id} className={cn("text-balance font-display text-[clamp(30px,4.2vw,52px)] font-extrabold leading-[1.05] tracking-tight outline-none", dark && "text-white")}>{title}</h2>
      {sub && <p className={cn("mt-4 text-pretty text-lg", dark ? "text-[#CFEBDC]" : "text-ink-2")}>{sub}</p>}
    </div>
  );
}

/** A browser-window frame around a real product screenshot. */
export function BrowserFrame({ src, alt, className, imgClassName, w = 1200, h = 750, lazy = true }: { src: string; alt: string; className?: string; imgClassName?: string; w?: number; h?: number; lazy?: boolean }) {
  return (
    <figure className={cn("hp-device overflow-hidden rounded-2xl bg-surface", className)}>
      <div className="flex h-7 items-center gap-1.5 border-b border-line bg-canvas px-3" aria-hidden>
        <span className="size-2.5 rounded-full bg-[#E8776B]" /><span className="size-2.5 rounded-full bg-gold" /><span className="size-2.5 rounded-full bg-green" />
      </div>
      <img src={src} alt={alt} width={w} height={h} loading={lazy ? "lazy" : "eager"} decoding="async" className={cn("block h-auto w-full", imgClassName)} />
    </figure>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold", className)}>{children}</span>;
}
