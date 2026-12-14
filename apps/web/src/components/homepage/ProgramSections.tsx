import { Link } from "react-router-dom";
import { ArrowRight, Check, Headphones, Info, Mic, PenLine, BookOpenText } from "lucide-react";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { BrowserFrame, list, Pill, scrollToId, SectionHeading } from "./ui";

/* ---------- Choose Your Learning Path ---------- */
export function ProgramCards() {
  const { t } = useT();
  const cards = [
    { id: "program-sat", title: "hp_sat_t", d: "hp_prog_sat_d", f: "hp_prog_sat_f", img: "./assets/home/programs/sat.webp", cta: "hp_explore_sat", to: "/learn",
      accent: "from-[#E6F6EC] to-surface dark:from-[#0f2a1e]", ring: "hover:border-green", chip: "bg-mint text-green-ink" },
    { id: "program-ielts", title: "hp_ielts_t", d: "hp_prog_ielts_d", f: "hp_prog_ielts_f", img: "./assets/home/programs/ielts.webp", cta: "hp_explore_ielts", to: "/ielts",
      accent: "from-[#FFF6E0] to-surface dark:from-[#2a2410]", ring: "hover:border-gold", chip: "bg-gold-bg text-gold-ink" },
    { id: "program-english", title: "hp_eng_t", d: "hp_prog_eng_d", f: "hp_prog_eng_f", img: "./assets/home/programs/english.webp", cta: "hp_explore_eng", to: "/english", note: "hp_eng_now",
      accent: "from-[#EAF1FB] to-surface dark:from-[#14202c]", ring: "hover:border-[#5B8DD6]", chip: "bg-[#EAF1FB] text-[#2F5FA6] dark:bg-[#1b2a3c] dark:text-[#9CC0F0]" },
  ];
  return (
    <section id="programs" aria-labelledby="programs-h" className="scroll-mt-20 bg-canvas py-20 md:py-28">
      <div className="container">
        <SectionHeading id="programs-h" kicker={t("hp_nav_programs")} title={t("hp_prog_h")} sub={t("hp_prog_sub")} />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {cards.map((c) => (
            <article key={c.id} id={c.id} data-reveal className={cn("group relative flex scroll-mt-24 flex-col overflow-hidden rounded-[28px] border border-line bg-gradient-to-b p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift", c.accent, c.ring)}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl font-extrabold">{t(c.title)}</h3>
                <Pill className={c.chip}>{t("hp_live")}</Pill>
              </div>
              <img src={c.img} alt="" width={300} height={280} loading="lazy" className="mx-auto my-5 h-44 w-auto object-contain transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.03]" />
              <p className="text-pretty text-ink-2">{t(c.d)}</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
                {list(t(c.f)).map((f) => (
                  <li key={f} className="flex items-start gap-1.5"><Check className="mt-0.5 size-4 shrink-0 text-green-ink" aria-hidden />{f}</li>
                ))}
              </ul>
              {"note" in c && c.note && <p className="mt-4 flex items-start gap-1.5 text-xs text-ink-2"><Info className="mt-px size-3.5 shrink-0" aria-hidden />{t(c.note)}</p>}
              <div className="mt-auto pt-7">
                {c.to.startsWith("#")
                  ? <Button variant="outline" className="w-full" onClick={() => scrollToId(c.to.slice(1))}>{t(c.cta)}<ArrowRight /></Button>
                  : <Button asChild className="w-full"><Link to={c.to}>{t(c.cta)}<ArrowRight /></Link></Button>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- English journey ---------- */
const LEVELS = ["Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"];

export function EnglishJourney() {
  const { t } = useT();
  return (
    <section id="english" aria-labelledby="english-h" className="scroll-mt-20 overflow-hidden bg-surface py-20 md:py-28">
      <div className="container">
        <SectionHeading id="english-h" kicker={t("hp_eng_t")} title={t("hp_en_h")} sub={t("hp_en_sub")} />
        <p className="mx-auto mt-5 flex max-w-xl items-start justify-center gap-2 text-center text-sm text-ink-2" data-reveal>
          <Pill className="shrink-0 bg-mint text-green-ink">{t("hp_live")}</Pill>{t("hp_en_now2")}
        </p>

        <div data-journey className="hp-journey relative mt-14">
          {/* track */}
          <div className="absolute left-[32px] right-[32px] top-[86px] h-1.5 rounded-full bg-track max-md:bottom-8 max-md:left-[35px] max-md:right-auto max-md:top-8 max-md:h-auto max-md:w-1.5" aria-hidden>
            <div className="hp-journey-fill h-full rounded-full bg-gradient-to-r from-green to-gold max-md:bg-gradient-to-b" />
          </div>
          <img src="./assets/m-thumbs.webp" alt="" width={315} height={462} loading="lazy" aria-hidden
            className="hp-journey-walker pointer-events-none absolute top-0 z-10 h-[78px] w-[64px] object-contain drop-shadow-lg transition-[left,top] duration-200 ease-out max-md:left-1" />
          <ol className="relative grid gap-4 pt-[110px] md:grid-cols-7 max-md:pl-20 max-md:pt-0">
            {LEVELS.map((lv, i) => (
              <li key={lv} data-reveal className="relative">
                <span className="absolute -top-[34px] left-1/2 size-4 -translate-x-1/2 rounded-full border-4 border-surface bg-green shadow max-md:-left-[52px] max-md:top-3 max-md:translate-x-0" aria-hidden />
                <div className={cn("rounded-2xl border border-line p-4 text-center shadow-card max-md:text-left", i >= 5 ? "bg-gold-bg" : "bg-canvas")}>
                  <p className="font-display text-2xl font-extrabold text-green-ink">{lv}</p>
                  <p className="mt-1 text-sm font-semibold">{t(`hp_lv_${i}`)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <ExplanationLanguages />
        <div className="mt-12 text-center" data-reveal>
          <ul className="mx-auto mb-8 flex max-w-3xl flex-wrap justify-center gap-2">
            {list(t("hp_en_feat")).map((f) => (
              <li key={f} className="flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1.5 text-sm"><Check className="size-4 shrink-0 text-green-ink" aria-hidden />{f}</li>
            ))}
          </ul>
          <Button asChild size="lg"><Link to="/english">{t("hp_en_cta2")}<ArrowRight /></Link></Button>
        </div>
      </div>
    </section>
  );
}

/* The same Present Simple explanation in the three explanation languages; the English target stays English.
 * Each card is written in its own language on purpose, so it does not follow the interface language. */
const EXPLAIN = [
  { code: "en", flag: "🇬🇧", name: "English", lbl: "Explanation", ex: "English example", tr: "", text: "The Present Simple describes regular habits and routines. With he, she and it, add -s or -es to the verb." },
  { code: "ru", flag: "🇷🇺", name: "Русский", lbl: "Объяснение", ex: "Пример на английском", tr: "Она ходит в школу каждый день.", text: "Present Simple используется для описания привычек и регулярных действий. С he, she и it к глаголу добавляется -s или -es." },
  { code: "uz", flag: "🇺🇿", name: "O‘zbekcha", lbl: "Tushuntirish", ex: "Inglizcha misol", tr: "U har kuni maktabga boradi.", text: "Present Simple odatiy va muntazam bajariladigan harakatlarni ifodalaydi. He, she va it bilan fe’lga -s yoki -es qo‘shiladi." },
];

function ExplanationLanguages() {
  const { t } = useT();
  return (
    <div className="mt-20">
      <div className="mx-auto max-w-2xl text-center" data-reveal>
        <h3 className="font-display text-[clamp(24px,3vw,34px)] font-extrabold">{t("hp_en_lang_h")}</h3>
        <p className="mt-3 text-pretty text-ink-2">{t("hp_en_lang_d")}</p>
        <p className="mt-6 text-xs font-bold uppercase tracking-[.16em] text-green-ink">{t("hp_en_same")}</p>
      </div>
      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        {EXPLAIN.map((e) => (
          <li key={e.code} data-reveal className="flex flex-col rounded-[24px] border border-line bg-canvas p-5 shadow-card">
            <p className="flex items-center gap-2 font-display text-lg font-extrabold"><span aria-hidden>{e.flag}</span><span lang={e.code}>{e.name}</span>
              <span className="ml-auto rounded-full bg-mint px-2 py-0.5 text-[11px] font-bold text-green-ink">Present Simple</span></p>
            <div className="mt-4 rounded-2xl border border-green/40 bg-surface p-3.5" lang="en">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-2" lang={e.code}>{e.ex}</p>
              <p className="mt-1 font-display text-lg font-bold">She <mark className="rounded bg-gold-bg px-1 text-gold-ink">goes</mark> to school every day.</p>
              {e.tr && <p className="mt-1 text-sm italic text-ink-2" lang={e.code}>{e.tr}</p>}
            </div>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-ink-2" lang={e.code}>{e.lbl}</p>
            <p className="mt-1 text-pretty text-[15px]" lang={e.code}>{e.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-center text-sm font-semibold text-green-ink" data-reveal>{t("hp_en_target_note")}</p>
    </div>
  );
}

/* ---------- IELTS ---------- */
export function IELTSSection() {
  const { t } = useT();
  const skills = [
    { k: "Listening", d: "hp_ie_l_d", I: Headphones, c: "bg-[#E6F6EC] text-green-ink dark:bg-[#123224]" },
    { k: "Reading", d: "hp_ie_r_d", I: BookOpenText, c: "bg-[#EAF1FB] text-[#2F5FA6] dark:bg-[#1b2a3c] dark:text-[#9CC0F0]" },
    { k: "Writing", d: "hp_ie_w_d", I: PenLine, c: "bg-gold-bg text-gold-ink" },
    { k: "Speaking", d: "hp_ie_s_d", I: Mic, c: "bg-purple-bg text-purple-ink" },
  ];
  return (
    <section id="ielts" aria-labelledby="ielts-h" className="scroll-mt-20 bg-canvas py-20 md:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading id="ielts-h" center={false} kicker="IELTS" title={t("hp_ie_h")} sub={t("hp_ie_sub")} />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {skills.map(({ k, d, I, c }) => (
              <li key={k} data-reveal className="rounded-2xl border border-line bg-surface p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
                <span className={cn("grid size-11 place-items-center rounded-xl", c)}><I className="size-5" aria-hidden /></span>
                <h3 className="mt-3 font-display text-lg font-extrabold uppercase tracking-wide">{k}</h3>
                <p className="mt-1 text-sm text-ink-2">{t(d)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4" data-reveal>
            <Button asChild size="lg"><Link to="/ielts">{t("hp_ie_cta")}<ArrowRight /></Link></Button>
          </div>
          <p className="mt-4 text-xs text-ink-2" data-reveal>{t("hp_ie_note")}</p>
        </div>
        <div data-reveal="scale" className="relative">
          <BrowserFrame src="./assets/home/screens/ielts.webp" alt="SAT1600 IELTS dashboard with target band, skill progress, weekly plan and mock test card" />
          <p className="mt-3 text-center text-xs text-ink-2">{t("hp_feat_sub")}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- SAT ---------- */
export function SATSection() {
  const { t } = useT();
  return (
    <section id="sat" aria-labelledby="sat-h" className="scroll-mt-20 bg-surface py-20 md:py-28">
      <div className="container grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div className="relative order-2 lg:order-1">
          <div data-reveal="scale"><BrowserFrame src="./assets/home/screens/exam.webp" alt="SAT1600 timed Math module with question, answer choices, timer and the Desmos graphing calculator" /></div>
          <div data-parallax="30" className="absolute -bottom-10 -right-4 hidden w-[46%] md:block">
            <BrowserFrame src="./assets/home/screens/practice.webp" alt="SAT1600 practice question with the AI tutor panel open" className="rounded-xl" />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading id="sat-h" center={false} kicker="Digital SAT" title={t("hp_s_h")} sub={t("hp_s_sub")} />
          <ul className="mt-8 grid gap-3">
            {list(t("hp_s_list")).map((x) => (
              <li key={x} data-reveal className="flex items-center gap-3 rounded-xl border border-line bg-canvas px-4 py-3 font-semibold">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mint text-green-ink"><Check className="size-4" aria-hidden /></span>{x}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4" data-reveal>
            <Button asChild size="lg"><Link to="/learn">{t("hp_s_cta")}<ArrowRight /></Link></Button>
            <span className="flex items-center gap-1.5 text-sm text-ink-2"><Info className="size-4" aria-hidden />{t("hp_feat_sub")}</span>
          </div>
          <p className="mt-4 text-xs text-ink-2" data-reveal>{t("tm")}</p>
        </div>
      </div>
    </section>
  );
}
