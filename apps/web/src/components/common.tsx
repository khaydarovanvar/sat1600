import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Globe, ChevronDown, Info, Calculator as CalcIcon, BookOpen } from "lucide-react";
import type { Difficulty, Lang, Subject } from "@sat1600/shared";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/hooks";
import { LANGS, setLang } from "@/lib/i18n";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export function Logo({ to = "/", className, compact }: { to?: string; className?: string; compact?: boolean }) {
  return (
    <Link to={to} className={cn("flex shrink-0 items-center gap-2 font-display text-[22px] font-extrabold text-deep-ink no-underline", className)} aria-label="SAT1600">
      <img src="./assets/logo.webp" alt="" width={38} height={38} className="size-[38px]" />
      <span className={cn(compact && "max-[440px]:sr-only")}>SAT1600</span>
    </Link>
  );
}

export function LanguageMenu({ className }: { className?: string }) {
  const { t, lang } = useT();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={cn("h-10 gap-1.5 px-2.5 text-sm", className)} aria-label={t("lang")}>
          <Globe className="!size-[18px]" />
          {LANGS.find((l) => l.code === lang)?.short}
          <ChevronDown className="!size-3.5 text-ink-2" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-[10rem]">
        <DropdownMenuRadioGroup value={lang} onValueChange={(v) => setLang(v as Lang)}>
          {LANGS.map((l) => (
            <DropdownMenuRadioItem key={l.code} value={l.code} lang={l.code === "uz" ? "uz-Latn" : l.code}>{l.name}</DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Mascot cut-out. Used sparingly: at most one per screen, never during tests. */
export function Mascot({ name, className, w = 340, h = 430 }: { name: string; className?: string; w?: number; h?: number }) {
  return <img src={`./assets/m-${name}.webp`} alt="" width={w} height={h} className={cn("pointer-events-none select-none object-contain drop-shadow-[0_12px_14px_rgba(6,69,47,.14)]", className)} />;
}

export function PageHeader({ title, sub, mascot, children }: { title: ReactNode; sub?: ReactNode; mascot?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0 max-w-2xl">
        <h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{title}</h1>
        {sub && <p className="mt-1.5 text-ink-2">{sub}</p>}
      </div>
      {children}
      {mascot && <Mascot name={mascot} className="-mb-1.5 h-[150px] w-auto max-w-[170px] max-md:h-[110px] max-sm:hidden" />}
    </div>
  );
}

export function Note({ children, tone = "default", className }: { children: ReactNode; tone?: "default" | "warn"; className?: string }) {
  return (
    <p className={cn("flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm",
      tone === "warn" ? "border-warn-line bg-warn-bg text-ink" : "border-mint-2 bg-mint text-ink", className)}>
      <Info className="mt-0.5 size-4 shrink-0 text-green-ink" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

export function EmptyState({ icon, title, desc, action }: { icon: ReactNode; title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-mint text-green-ink [&_svg]:size-6">{icon}</span>
      <h3 className="mt-1 text-[17px] font-bold">{title}</h3>
      {desc && <p className="max-w-md text-sm text-ink-2">{desc}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}

export function IconBox({ children, tone = "green", size = "md", className }: { children: ReactNode; tone?: "green" | "purple" | "warn" | "err"; size?: "sm" | "md" | "lg"; className?: string }) {
  const tones = { green: "bg-mint text-green-ink", purple: "bg-purple-bg text-purple", warn: "bg-warn-bg text-gold", err: "bg-err-bg text-err" };
  const sizes = { sm: "size-8 rounded-lg [&_svg]:size-4", md: "size-10 rounded-xl [&_svg]:size-5", lg: "size-12 rounded-2xl [&_svg]:size-6" };
  return <span className={cn("grid shrink-0 place-items-center", tones[tone], sizes[size], className)} aria-hidden>{children}</span>;
}

export function SubjectBadge({ sub }: { sub: Subject | "both" }) {
  const { t } = useT();
  if (sub === "both") return <Badge variant="warn">{t("both")}</Badge>;
  return <Badge variant={sub === "math" ? "default" : "purple"}>{t(sub === "math" ? "math" : "rw_long")}</Badge>;
}
export const SubjectIcon = ({ sub }: { sub: Subject }) => (sub === "math" ? <CalcIcon /> : <BookOpen />);

export function DiffBadge({ f }: { f: Difficulty }) {
  const { t } = useT();
  return <Badge variant={f === "e" ? "default" : f === "m" ? "warn" : "err"}>{t("diff_" + f)}</Badge>;
}

export function ConfBadge({ n }: { n: number }) {
  const { t } = useT();
  const c = n < 5 ? "low" : n < 15 ? "med" : "high";
  return <span className="text-xs text-ink-2">{t("conf_" + c)}</span>;
}

/** Labelled bar with percentage, used for mastery and accuracy. */
export function MeterRow({ label, value, tone = "green", right }: { label: ReactNode; value: number | null; tone?: "green" | "purple" | "warn" | "err"; right?: ReactNode }) {
  const tones = { green: "bg-green", purple: "bg-purple", warn: "bg-gold", err: "bg-err" };
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between gap-3 text-sm"><span className="min-w-0 truncate">{label}</span><b className="shrink-0">{right ?? (value == null ? "–" : Math.round(value * 100) + "%")}</b></div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-track"><div className={cn("h-full rounded-full", tones[tone])} style={{ width: `${Math.round((value || 0) * 100)}%` }} /></div>
    </div>
  );
}

export function StatCard({ icon, label, value, sub, tone, className }: { icon: ReactNode; label: string; value: ReactNode; sub?: ReactNode; tone?: "warm" | "dark"; className?: string }) {
  return (
    <div className={cn("min-w-0 rounded-2xl border p-4 shadow-card",
      tone === "warm" ? "border-warn-line bg-warn-bg" : tone === "dark" ? "border-deep bg-deep text-white" : "border-line bg-surface", className)}>
      <div className={cn("flex items-center gap-2 text-[13px] font-semibold [&_svg]:size-[18px]", tone === "dark" ? "text-[#BDE3CB] [&_svg]:text-[#8FE0B0]" : "text-ink-2 [&_svg]:text-green-ink", tone === "warm" && "[&_svg]:text-[#E07B12] dark:[&_svg]:text-[#F59E4B]")}>{icon}{label}</div>
      <div className={cn("mt-1.5 font-display text-[28px] font-extrabold leading-tight", tone === "warm" && "text-[#C25E0B] dark:text-[#F59E4B]")}>{value}</div>
      {sub && <div className={cn("mt-0.5 text-xs", tone === "dark" ? "text-[#BDE3CB]" : "text-ink-2")}>{sub}</div>}
    </div>
  );
}

export const LETTERS = ["A", "B", "C", "D"];
export const Letter = ({ i, className }: { i: number; className?: string }) => (
  <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] border-current text-xs font-bold", className)} aria-hidden>{LETTERS[i]}</span>
);

/** In-page link. The app uses hash routing, so section anchors scroll with JavaScript. */
export function Jump({ to, children, className, onClick }: { to: string; children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <a href={`#${to}`} className={className}
      onClick={(e) => { e.preventDefault(); onClick?.(); document.getElementById(to)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
      {children}
    </a>
  );
}
