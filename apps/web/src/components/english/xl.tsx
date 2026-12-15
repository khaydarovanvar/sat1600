/* English Academy building blocks: the explanation language (account choice + temporary in-lesson choice),
   its selector, CEFR and skill badges, English audio and translation display. */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { BookOpenText, Check, ChevronDown, Ear, Headphones, Languages, Mic, PenLine, RotateCcw, Settings2, SpellCheck, Volume2, Type, BookOpen } from "lucide-react";
import { CEFR_CODE, enState, explainLang, setExplainLang, supportFor, type Cefr, type ESkill, type L3, type Support, type Tr, type XL } from "@sat1600/shared";
import i18n from "@/lib/i18n";
import { useEngine } from "@/lib/store";
import { useT } from "@/lib/hooks";
import { canAudio, say, stopAudio } from "@/lib/audio";
import { cn } from "@/lib/utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export const XL_NAME: Record<XL, string> = { en: "English", ru: "Русский", uz: "O‘zbekcha" };

/** Small flags drawn in SVG (emoji flags don't show on Windows). */
export function Flag({ xl, className }: { xl: XL; className?: string }) {
  const c = cn("h-3.5 w-5 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10", className);
  if (xl === "ru") return <svg viewBox="0 0 9 6" className={c} aria-hidden><rect width="9" height="2" fill="#fff" /><rect y="2" width="9" height="2" fill="#0039A6" /><rect y="4" width="9" height="2" fill="#D52B1E" /></svg>;
  if (xl === "uz") return <svg viewBox="0 0 30 15" className={c} aria-hidden><rect width="30" height="15" fill="#fff" /><rect width="30" height="5" fill="#0099B5" /><rect y="10" width="30" height="5" fill="#1EB53A" /><rect y="4.6" width="30" height=".8" fill="#CE1126" /><rect y="9.6" width="30" height=".8" fill="#CE1126" /><circle cx="4.2" cy="2.5" r="1.6" fill="#fff" /><circle cx="4.9" cy="2.5" r="1.4" fill="#0099B5" /></svg>;
  return <svg viewBox="0 0 60 30" className={c} aria-hidden><rect width="60" height="30" fill="#012169" /><path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" /><path d="M0 0l60 30M60 0L0 30" stroke="#C8102E" strokeWidth="2.4" /><path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" /><path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" /></svg>;
}

/* A temporary explanation language inside a lesson; the account choice is untouched. */
const TempCtx = createContext<{ temp: XL | null; setTemp: (x: XL | null) => void } | null>(null);
export function XLTemp({ children }: { children: ReactNode }) {
  const [temp, setTemp] = useState<XL | null>(null);
  return <TempCtx.Provider value={{ temp, setTemp }}>{children}</TempCtx.Provider>;
}

/** The explanation language in effect, and helpers that pick text in it. English target text is never passed through these. */
export function useXL() {
  const E = useEngine();
  const { lang } = useT();
  const ctx = useContext(TempCtx);
  const acct = explainLang(E, lang);
  const xl: XL = ctx?.temp || acct;
  const xt = i18n.getFixedT(xl);
  return {
    xl, acct, temp: ctx?.temp ?? null, inLesson: !!ctx,
    /** Explanation text (rules, hints, feedback) in the explanation language. */
    x3: (o: L3) => o[xl] || o.en,
    /** Translation of English content, or "" when explanations are in English. */
    tr: (o?: Tr) => (o && xl !== "en" ? o[xl] : ""),
    /** Interface strings that explain (instructions, feedback labels) in the explanation language. */
    xt: (k: string, v?: Record<string, unknown>) => String(xt(k, v as never)),
    setAcct: (x: XL) => { setExplainLang(E, x); ctx?.setTemp(null); },
    setTemp: (x: XL | null) => ctx?.setTemp(x === acct ? null : x),
    imm: enState(E).imm || "auto",
  };
}
/** How much explanation-language support to show for a level (student setting applied). */
export function useSupport(level: Cefr): Support { const { imm } = useXL(); return supportFor(level, imm); }

/** The explanation-language selector. In a lesson it changes the language for this lesson only (with a way back);
    elsewhere it changes the account choice. */
export function ExplainLangSelect({ className, compact, forceAccount }: { className?: string; compact?: boolean; forceAccount?: boolean }) {
  const { t } = useT();
  const { xl, acct, temp, inLesson, setAcct, setTemp } = useXL();
  const lessonMode = inLesson && !forceAccount;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button type="button" aria-label={`${t("eng_xl")}: ${XL_NAME[xl]}`}
          className={cn("inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-line-2 bg-surface px-3 text-sm font-bold text-ink hover:border-green", className)}>
          <Languages className="size-4 text-green-ink" aria-hidden />
          {!compact && <span className="text-ink-2 max-sm:hidden">{t("eng_xl_short")}</span>}
          <Flag xl={xl} /><span className={cn(compact && "max-md:hidden")}>{XL_NAME[xl]}</span>
          {temp && <span className="rounded-full bg-gold-bg px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-gold-ink">{t("eng_xl_temp_tag")}</span>}
          <ChevronDown className="size-4 text-ink-2" aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>{lessonMode ? t("eng_xl_lesson") : t("eng_xl")}<small className="block font-normal text-ink-2">{t("eng_xl_note")}</small></DropdownMenuLabel>
        <DropdownMenuSeparator />
        {(["en", "ru", "uz"] as XL[]).map((x) => (
          <DropdownMenuItem key={x} onSelect={() => (lessonMode ? setTemp(x) : setAcct(x))} aria-checked={xl === x} role="menuitemradio">
            <Flag xl={x} /><span className="flex-1">{XL_NAME[x]}</span>{xl === x && <Check className="text-green-ink" />}
          </DropdownMenuItem>
        ))}
        {lessonMode && temp && <>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setTemp(null)}><RotateCcw />{t("eng_xl_restore", { l: XL_NAME[acct] })}</DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setAcct(temp)}><Check />{t("eng_xl_keep", { l: XL_NAME[temp] })}</DropdownMenuItem>
        </>}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild><Link to="/english/preferences"><Settings2 />{t("eng_xl_settings")}</Link></DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Three large cards to choose the explanation language (onboarding, preferences). */
export function ExplainLangCards({ value, onChange }: { value: XL; onChange: (x: XL) => void }) {
  const { t } = useT();
  const blurb: Record<XL, string> = { en: "English explanations and examples.", ru: "Объяснения на русском языке.", uz: "O‘zbek tilida tushuntirishlar." };
  return (
    <div role="radiogroup" aria-label={t("eng_xl")} className="grid gap-3 md:grid-cols-3">
      {(["en", "ru", "uz"] as XL[]).map((x) => (
        <button key={x} type="button" role="radio" aria-checked={value === x} onClick={() => onChange(x)}
          className={cn("flex flex-col items-start gap-2 rounded-2xl border-2 bg-surface p-4 text-left transition hover:border-green", value === x ? "border-green bg-mint shadow-card" : "border-line")}>
          <span className="flex w-full items-center gap-2"><Flag xl={x} className="h-5 w-7" /><b className="flex-1 text-lg">{XL_NAME[x]}</b>{value === x && <Check className="size-5 text-green-ink" />}</span>
          <span lang={x} className="text-sm text-ink-2">{blurb[x]}</span>
        </button>
      ))}
    </div>
  );
}

export const CEFR_TONE: Record<Cefr, string> = {
  prea1: "bg-[#EAF7EF] text-[#06452F] ring-[#BDE3CB]", a1: "bg-[#E3F4E9] text-[#065F3A] ring-[#A9D9BA]", a2: "bg-[#E6F2FB] text-[#0B4F7A] ring-[#B5D7EE]",
  b1: "bg-[#FFF3DC] text-[#7A4D00] ring-[#F2D49A]", b2: "bg-[#FDEBDD] text-[#8A3B0B] ring-[#F1C3A1]", c1: "bg-[#F0E9FB] text-[#4B2A85] ring-[#D3C2F0]", c2: "bg-[#FBE7F0] text-[#7A1E4B] ring-[#F0BBD3]",
};
export function CefrBadge({ level, className, big }: { level: Cefr; className?: string; big?: boolean }) {
  return <span className={cn("inline-flex items-center justify-center rounded-lg font-extrabold ring-1 dark:brightness-95", big ? "min-w-14 px-3 py-1.5 text-xl" : "px-2 py-0.5 text-xs", CEFR_TONE[level], className)}>{CEFR_CODE[level]}</span>;
}
export const SKILL_ICON: Record<ESkill, JSX.Element> = {
  listening: <Headphones />, reading: <BookOpen />, writing: <PenLine />, speaking: <Mic />, grammar: <SpellCheck />, vocabulary: <Type />, pronunciation: <Ear />,
};
export function SkillBadge({ skill }: { skill: ESkill }) {
  const { t } = useT();
  return <span className="inline-flex items-center gap-1 rounded-full bg-mint px-2 py-0.5 text-xs font-bold text-green-ink [&_svg]:size-3.5">{SKILL_ICON[skill]}{t("eng_sk_" + skill)}</span>;
}

/** Plays English target text with the device voice (labelled as such). */
export function Say({ text, className, label, rate }: { text: string; className?: string; label?: string; rate?: number }) {
  const { t } = useT();
  const [on, setOn] = useState(false);
  const ok = canAudio();
  useEffect(() => () => { if (on) stopAudio(); }, [on]);
  return (
    <button type="button" disabled={!ok} title={ok ? t("eng_say_t") : t("eng_say_none")} aria-label={label || `${t("eng_listen")}: ${text}`}
      onClick={() => { setOn(true); say(text, { slow: rate != null && rate < 0.8, onEnd: () => setOn(false) }); }}
      className={cn("inline-grid size-8 shrink-0 place-items-center rounded-full bg-mint text-green-ink hover:bg-green hover:text-white disabled:opacity-40 [&_svg]:size-4", on && "bg-green text-white", className)}>
      <Volume2 aria-hidden />
    </button>
  );
}

/** A translation of English content in the explanation language. Hidden behind "Show translation" when support is low. */
export function TrLine({ tr, support, className }: { tr?: Tr; support: Support; className?: string }) {
  const { t } = useT();
  const x = useXL();
  const [open, setOpen] = useState(false);
  const txt = x.tr(tr);
  useEffect(() => setOpen(false), [x.xl]);
  if (!txt) return null;
  if (support === 0 || open) return <p lang={x.xl} className={cn("text-sm text-ink-2", className)}>{txt}</p>;
  return <button type="button" onClick={() => setOpen(true)} className={cn("text-xs font-bold text-green-ink underline-offset-2 hover:underline", className)}>{t("eng_show_tr")}</button>;
}

/** Explanation text. At high levels English comes first, with "Explain in Russian/Uzbek" on tap. */
export function Explain({ o, support, className }: { o: L3; support: Support; className?: string }) {
  const { t } = useT();
  const x = useXL();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [x.xl]);
  if (x.xl === "en" || support <= 1) return <p lang={x.xl} className={className}>{x.x3(o)}</p>;
  return (
    <div className={className}>
      <p lang="en">{o.en}</p>
      {open ? <p lang={x.xl} className="mt-2 rounded-xl bg-mint px-3 py-2 text-sm">{x.x3(o)}</p>
        : <button type="button" onClick={() => setOpen(true)} className="mt-1 text-xs font-bold text-green-ink hover:underline">{t(x.xl === "ru" ? "eng_explain_ru" : "eng_explain_uz")}</button>}
    </div>
  );
}

/** Hero banner for English pages (deep green, mascot right). */
export function EnHero({ title, sub, kicker, mascot = "gradcap", children }: { title: ReactNode; sub?: ReactNode; kicker?: ReactNode; mascot?: string; children?: ReactNode }) {
  return (
    <section className="relative flex min-h-[200px] items-center overflow-hidden rounded-3xl bg-gradient-to-br from-deep via-[#075a3a] to-green px-6 py-6 text-white shadow-card max-md:min-h-0 max-sm:px-4">
      <svg aria-hidden className="pointer-events-none absolute -right-10 -top-16 h-[320px] w-[320px] opacity-[.12]" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="none" stroke="#fff" strokeWidth=".6" /><circle cx="50" cy="50" r="34" fill="none" stroke="#E5A927" strokeWidth=".6" /><circle cx="50" cy="50" r="20" fill="none" stroke="#fff" strokeWidth=".6" /></svg>
      <div className="relative z-10 max-w-[62%] max-md:max-w-full">
        {kicker && <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">{kicker}</span>}
        <h1 className="text-[clamp(26px,3vw,38px)] font-extrabold leading-tight text-white">{title}</h1>
        {sub && <p className="mt-2 text-white/85">{sub}</p>}
        {children && <div className="mt-4 flex flex-wrap gap-2">{children}</div>}
      </div>
      <img src={`./assets/m-${mascot}.webp`} alt="" className="pointer-events-none absolute -bottom-2 right-6 h-[190px] w-auto select-none drop-shadow-[0_12px_14px_rgba(0,0,0,.25)] max-md:h-[120px] max-sm:hidden" />
    </section>
  );
}

export const LessonIcon = BookOpenText;
