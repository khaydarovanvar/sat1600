/* Shared pieces for the Leaderboard, Competitions and Battle Arena pages. */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Award, CalendarCheck, Crown, Flame, Gift, Map, Sparkles, Swords, Target, Trophy, Users } from "lucide-react";
import { LOCALE, league as leagueOf } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function useNum() {
  const { lang } = useT();
  return (n: number) => n.toLocaleString(LOCALE[lang] || "en-US");
}

/** Mascot cut-outs from the gamification sheet. */
export function GMascot({ name, className, w = 400, h = 400 }: { name: string; className?: string; w?: number; h?: number }) {
  return <img src={`./assets/g/g-${name}.webp`} alt="" width={w} height={h} className={cn("pointer-events-none select-none object-contain", className)} />;
}

export function SampleTag({ className, dark }: { className?: string; dark?: boolean }) {
  const { t } = useT();
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-bold", dark ? "bg-white/15 text-[#D7F2E2]" : "bg-chip text-ink-2", className)}>{t("gm_sample")}</span>;
}

export function HeroStat({ icon, label, value, sub, gold }: { icon: ReactNode; label: string; value: ReactNode; sub?: ReactNode; gold?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/60 bg-surface/95 p-4 text-ink dark:border-line shadow-[0_8px_24px_rgba(3,40,26,.18)]">
      <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl [&_svg]:size-[22px]", gold ? "bg-gold-bg text-gold-ink" : "bg-mint text-green-ink")}>{icon}</span>
      <div className="min-w-0">
        <div className="truncate text-[13px] font-semibold text-ink-2">{label}</div>
        <div className="font-display text-[24px] font-extrabold leading-tight tabular-nums">{value}</div>
        {sub && <div className="text-xs font-semibold text-green-ink">{sub}</div>}
      </div>
    </div>
  );
}

/** Dark-green hero banner with the page mascot on the right and three stat tiles. */
export function GameHero({ title, sub, desc, mascot, stats, badge }: { title: string; sub: string; desc: string; mascot: string; stats: ReactNode; badge?: ReactNode }) {
  return (
    <section className="relative overflow-hidden rounded-[26px] bg-[linear-gradient(120deg,#06452F_0%,#0B6B43_58%,#078443_100%)] p-6 text-white shadow-[0_18px_40px_rgba(6,69,47,.22)] sm:p-8">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(229,169,39,.32),transparent_65%)]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/3 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(59,197,123,.25),transparent_65%)]" />
      <div className="relative grid items-end gap-4 md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 pb-1">
          {badge}
          <h1 className="font-display text-[clamp(30px,3.4vw,44px)] font-extrabold leading-[1.08] text-white">{title}</h1>
          <p className="mt-2 text-lg font-bold text-[#BFEBD0]">{sub}</p>
          <p className="mt-2 max-w-xl text-[15px] text-white/85">{desc}</p>
        </div>
        <GMascot name={mascot} className="mx-auto -mb-2 h-[210px] w-auto max-md:h-[170px] md:absolute md:bottom-0 md:right-2 md:h-[220px] lg:h-[240px]" />
      </div>
      <div className="relative mt-6 grid gap-3 sm:grid-cols-3 md:mr-[250px] lg:mr-[300px]">{stats}</div>
    </section>
  );
}

export function SectionHead({ title, sub, right, id }: { title: string; sub?: ReactNode; right?: ReactNode; id?: string }) {
  return (
    <div id={id} className="flex scroll-mt-24 flex-wrap items-end justify-between gap-3">
      <div className="min-w-0"><h2 className="font-display text-[22px] font-extrabold leading-tight">{title}</h2>{sub && <p className="mt-1 text-sm text-ink-2">{sub}</p>}</div>
      {right}
    </div>
  );
}

/** Single-choice pill row (a radio group). */
export function Pills<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { v: T; l: string; icon?: ReactNode }[]; onChange: (v: T) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 w-full text-xs font-bold uppercase tracking-wide text-ink-2 sm:w-24">{label}</span>
      {options.map((o) => (
        <button key={o.v} type="button" role="radio" aria-checked={value === o.v} onClick={() => onChange(o.v)}
          className={cn("inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-[13px] font-semibold transition-colors [&_svg]:size-4",
            value === o.v ? "border-green bg-green text-white shadow-sm" : "border-line bg-chip text-ink hover:border-green/50 hover:bg-mint")}>
          {o.icon}{o.l}
        </button>
      ))}
    </div>
  );
}

export function PeerAvatar({ name, hue, size = 40, you, className }: { name: string; hue: number; size?: number; you?: boolean; className?: string }) {
  const ini = name.split(/\s+/).map((x) => x[0]).join("").slice(0, 2).toUpperCase();
  return (
    <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-full font-display font-extrabold text-white ring-2 ring-white", className)}
      style={{ width: size, height: size, fontSize: size * 0.36, background: you ? "linear-gradient(135deg,#078443,#06452F)" : `linear-gradient(135deg,hsl(${hue} 42% 52%),hsl(${(hue + 30) % 360} 45% 36%))` }}>{ini || "?"}</span>
  );
}

const LEAGUE_COL: Record<string, [string, string]> = {
  bronze: ["#C98B5A", "#8A5530"], silver: ["#C7D0D6", "#7E8A92"], gold: ["#F4CE62", "#C58B12"],
  platinum: ["#9BE3D6", "#2F8F86"], diamond: ["#A9C8FF", "#4A6FD1"], master: ["#D7B3FF", "#7C4DDB"],
};
export const ROMAN = ["", "I", "II", "III"];
export function useLeague() {
  const { t } = useT();
  return (r: number) => { const L = leagueOf(r); return { ...L, name: t("arn_lg_" + L.id) + (L.div ? " " + ROMAN[L.div] : "") }; };
}
export function LeagueShield({ id, div, size = 120, className }: { id: string; div: number; size?: number; className?: string }) {
  const [a, b] = LEAGUE_COL[id] || LEAGUE_COL.bronze, gid = "lg-" + id;
  return (
    <svg viewBox="0 0 120 136" width={size} height={size * 1.13} className={className} aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
        <linearGradient id={gid + "g"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F8DA86" /><stop offset="1" stopColor="#C58B12" /></linearGradient>
      </defs>
      <path d="M60 4 112 22v42c0 34-22 56-52 68C30 120 8 98 8 64V22Z" fill={`url(#${gid}g)`} />
      <path d="M60 13 103 28v36c0 28-18 47-43 58C35 111 17 92 17 64V28Z" fill={`url(#${gid})`} />
      <path d="M60 13 103 28v36c0 6-1 11-3 16C80 60 50 50 17 52V28Z" fill="#fff" opacity=".18" />
      <text x="60" y="80" textAnchor="middle" fontFamily="Manrope, Inter, sans-serif" fontWeight="800" fontSize="34" fill="#fff" stroke="rgba(0,0,0,.18)" strokeWidth="1">{ROMAN[div] || "★"}</text>
    </svg>
  );
}

/** The compact "More ways to learn" strip shared at the bottom of the pages. */
export function MoreWays() {
  const { t } = useT();
  const items: [string, ReactNode, string, boolean?][] = [
    ["/dashboard", <CalendarCheck />, "missions"], ["/planner", <Flame />, "streaks"], ["/leaderboard", <Crown />, "xp"],
    ["/leaderboard#achievements", <Award />, "achv"], ["/battle#teams", <Users />, "teams"], ["/analytics", <Map />, "skills"],
    ["/ai-practice", <Sparkles />, "coach"], ["", <Gift />, "store", true],
  ];
  return (
    <section className="rounded-2xl border border-line bg-surface p-5">
      <h2 className="font-display text-lg font-extrabold">{t("gm_more_t")}</h2>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([to, icon, k, soon]) => {
          const body = (
            <>
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-mint text-green-ink [&_svg]:size-[18px]">{icon}</span>
              <span className="min-w-0"><b className="block text-sm">{t("gm_mw_" + k)}{soon && <small className="ml-1.5 rounded-full bg-chip px-1.5 py-0.5 text-[10px] font-bold text-ink-2">{t("soon")}</small>}</b><span className="text-xs text-ink-2">{t("gm_mw_" + k + "_d")}</span></span>
            </>
          );
          return soon ? <div key={k} className="flex items-start gap-3 rounded-xl border border-line/70 p-3 opacity-80">{body}</div>
            : <Link key={k} to={to} className="flex items-start gap-3 rounded-xl border border-line/70 p-3 text-ink no-underline hover:border-green/50 hover:bg-mint/50">{body}</Link>;
        })}
      </div>
    </section>
  );
}

export const AchvIcon = ({ name }: { name: string }) => {
  const I = { sigma: Target, target: Trophy, calendar: CalendarCheck, book: Award }[name] || Award;
  return <I />;
};
export const BattleIcon = Swords;
