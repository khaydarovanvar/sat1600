import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { LanguageMenu } from "@/components/common";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { scrollToId } from "./ui";

const NAV: { k: string; to: string; route?: boolean }[] = [
  { k: "hp_nav_home", to: "top" }, { k: "hp_nav_programs", to: "programs" }, { k: "hp_nav_features", to: "features" },
  { k: "hp_nav_how", to: "how" }, { k: "hp_nav_pricing", to: "pricing" }, { k: "hp_nav_resources", to: "/help", route: true },
];

export function HomeNavbar() {
  const { t } = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  const solid = scrolled || open;
  const link = cn("rounded-lg px-3 py-2 text-[15px] font-semibold no-underline transition-colors",
    solid ? "text-ink hover:bg-mint" : "text-white/90 hover:bg-white/10 hover:text-white");
  const go = (n: (typeof NAV)[number]) => { setOpen(false); if (n.to === "top") window.scrollTo({ top: 0, behavior: "smooth" }); else scrollToId(n.to); };

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
      solid ? "border-b border-line bg-surface/90 shadow-card backdrop-blur-md" : "border-b border-transparent bg-transparent")}>
      <div className="container flex h-[72px] items-center gap-2">
        <Link to="/" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className={cn("flex shrink-0 items-center gap-2 font-display text-[22px] font-extrabold no-underline", solid ? "text-deep-ink" : "text-white")} aria-label="SAT1600 — home">
          <img src="./assets/logo.webp" alt="" width={38} height={38} className="size-[38px]" />
          <span className="max-[400px]:sr-only">SAT1600</span>
        </Link>
        <nav aria-label="Main" className="ml-6 flex items-center gap-0.5 max-xl:hidden">
          {NAV.map((n) => n.route
            ? <Link key={n.k} to={n.to} className={link}>{t(n.k)}</Link>
            : <a key={n.k} href={`#${n.to}`} className={link} onClick={(e) => { e.preventDefault(); go(n); }}>{t(n.k)}</a>)}
        </nav>
        <span className="flex-1" />
        <ThemeToggle onDark={!solid} />
        <LanguageMenu className={cn(!solid && "text-white hover:bg-white/10 hover:text-white [&_svg]:text-white")} />
        <Button asChild variant="outline" className={cn("max-sm:hidden", !solid && "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white")}><Link to="/login">{t("hp_login")}</Link></Button>
        <Button asChild className={cn("max-md:hidden", !solid && "bg-white text-deep hover:bg-mint")}><Link to="/language">{t("hp_get_started")}</Link></Button>
        <Button ref={btn} variant="outline" size="icon" className={cn("xl:hidden", !solid && "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white")}
          aria-controls="hp-mobile-nav" aria-expanded={open} aria-label={t("menu")} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
      <nav id="hp-mobile-nav" aria-label="Main" hidden={!open} className="border-t border-line bg-surface xl:hidden">
        <div className="container grid gap-1 py-3">
          {NAV.map((n) => n.route
            ? <Link key={n.k} to={n.to} className="rounded-lg px-3 py-3 text-base font-semibold text-ink no-underline hover:bg-mint">{t(n.k)}</Link>
            : <a key={n.k} href={`#${n.to}`} className="rounded-lg px-3 py-3 text-base font-semibold text-ink no-underline hover:bg-mint" onClick={(e) => { e.preventDefault(); go(n); }}>{t(n.k)}</a>)}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button asChild variant="outline" size="lg"><Link to="/login">{t("hp_login")}</Link></Button>
            <Button asChild size="lg"><Link to="/language">{t("hp_get_started")}</Link></Button>
          </div>
        </div>
      </nav>
    </header>
  );
}
