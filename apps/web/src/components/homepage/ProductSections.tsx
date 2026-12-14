import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, Bot, Brain, CalendarDays, Check, ClipboardCheck, Globe2, Languages, Layers, LineChart, MessageSquareText, Mic, PenLine, Sparkles, Target, UserRound } from "lucide-react";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { BrowserFrame, list, Pill, SectionHeading } from "./ui";

/* ---------- How it works ---------- */
export function HowItWorks() {
  const { t } = useT();
  const steps = [
    { n: "01", k: "hp_how_1", icon: "assess" }, { n: "02", k: "hp_how_2", icon: "learn" },
    { n: "03", k: "hp_how_3", icon: "practice" }, { n: "04", k: "hp_how_4", icon: "improve" },
  ];
  return (
    <section id="how" aria-labelledby="how-h" className="relative scroll-mt-20 overflow-hidden bg-surface py-20 md:py-28">
      <div className="container">
        <SectionHeading id="how-h" kicker={t("hp_nav_how")} title={t("hp_how_h")} />
        <div className="relative mt-16">
          <svg className="pointer-events-none absolute inset-x-0 top-[54px] hidden h-24 w-full lg:block" viewBox="0 0 1200 96" preserveAspectRatio="none" aria-hidden>
            <path d="M150 48 C 300 -10, 350 106, 450 48 S 650 -10, 750 48 S 950 106, 1050 48" fill="none" stroke="rgb(var(--c-line))" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
            <path data-draw d="M150 48 C 300 -10, 350 106, 450 48 S 650 -10, 750 48 S 950 106, 1050 48" fill="none" stroke="url(#hp-how-g)" strokeWidth="4" strokeLinecap="round" />
            <defs><linearGradient id="hp-how-g" x1="0" x2="1"><stop offset="0" stopColor="#078443" /><stop offset="1" stopColor="#E5A927" /></linearGradient></defs>
          </svg>
          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} data-reveal className="group relative text-center">
                <div className="mx-auto grid size-[118px] place-items-center rounded-[32px] border border-line bg-canvas shadow-card transition duration-500 group-hover:-translate-y-1.5 group-hover:rotate-[-3deg] group-hover:shadow-lift">
                  <img src={`./assets/home/icons/${s.icon}.webp`} alt="" width={96} height={96} loading="lazy" className="size-[92px] object-contain" />
                </div>
                <p className="mt-5 font-display text-sm font-extrabold tracking-[.2em] text-gold-ink">{s.n}</p>
                <h3 className="mt-1 font-display text-xl font-extrabold uppercase tracking-wide">{t(`${s.k}_t`)}</h3>
                <p className="mx-auto mt-2 max-w-[240px] text-pretty text-ink-2">{t(`${s.k}_d`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- Everything you need ---------- */
function ChatPreview() {
  const { t } = useT();
  return (
    <div className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-canvas p-4 text-sm" aria-label={t("hp_chat_label")} role="group">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-bold"><span className="grid size-7 place-items-center rounded-full bg-green text-white"><Bot className="size-4" aria-hidden /></span>{t("hp_f_ai_t")}</span>
        <Pill className="bg-mint text-green-ink">{t("hp_chat_label")}</Pill>
      </div>
      <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-green px-3 py-2 text-white">{t("hp_chat_q")}</p>
      <p className="max-w-[85%] rounded-2xl rounded-bl-md border border-line bg-surface px-3 py-2">{t("hp_chat_a")}</p>
      <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-green px-3 py-2 font-mono text-white">{t("hp_chat_q2")}</p>
      <p className="max-w-[85%] rounded-2xl rounded-bl-md border border-line bg-surface px-3 py-2">{t("hp_chat_a2")}</p>
    </div>
  );
}

function LangPreview() {
  const rows = [["EN", "Your next level starts here."], ["RU", "Ваш новый уровень начинается здесь."], ["UZ", "Yangi darajangiz shu yerdan boshlanadi."]];
  return (
    <ul className="grid h-full content-center gap-2.5 rounded-2xl border border-line bg-canvas p-4 lg:grid-cols-3">
      {rows.map(([c, s], i) => (
        <li key={c} lang={c.toLowerCase()} className={cn("flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-semibold", i === 0 ? "border-green bg-mint" : "border-line bg-surface")}>
          <span className={cn("grid h-7 w-9 shrink-0 place-items-center rounded-md text-xs font-extrabold", i === 0 ? "bg-green text-white" : "bg-track")}>{c}</span>{s}
        </li>
      ))}
    </ul>
  );
}

export function ProductFeatures() {
  const { t } = useT();
  const items: { k: string; I: typeof Layers; span?: string; media: JSX.Element }[] = [
    { k: "bank", I: Layers, span: "lg:col-span-2", media: <BrowserFrame src="./assets/home/screens/practice.webp" alt="SAT1600 practice question with topic, difficulty, answer choices and the AI tutor panel" /> },
    { k: "mock", I: ClipboardCheck, media: <BrowserFrame src="./assets/home/screens/exam.webp" alt="SAT1600 timed mock exam with timer, question navigator and calculator" className="flex h-full flex-col" imgClassName="min-h-0 flex-1 object-cover object-left-top lg:h-[300px] lg:flex-none" /> },
    { k: "ai", I: Bot, media: <ChatPreview /> },
    { k: "an", I: LineChart, media: <BrowserFrame src="./assets/home/screens/analytics.webp" alt="SAT1600 analytics with score trend, accuracy by section and domain mastery" /> },
    { k: "plan", I: CalendarDays, media: <BrowserFrame src="./assets/home/screens/planner.webp" alt="SAT1600 weekly study planner" /> },
    { k: "lang", I: Languages, span: "md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-[1fr_2fr] lg:items-center", media: <LangPreview /> },
  ];
  return (
    <section id="features" aria-labelledby="features-h" className="scroll-mt-20 bg-canvas py-20 md:py-28">
      <div className="container">
        <SectionHeading id="features-h" kicker={t("hp_nav_features")} title={t("hp_feat_h")} sub={t("hp_feat_sub")} />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ k, I, span, media }) => (
            <article key={k} data-reveal className={cn("flex flex-col gap-5 rounded-[26px] border border-line bg-surface p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift md:p-6", span)}>
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint text-green-ink"><I className="size-5" aria-hidden /></span>
                <div>
                  <h3 className="font-display text-xl font-extrabold">{t(`hp_f_${k}_t`)}</h3>
                  <p className="mt-1 text-pretty text-sm text-ink-2">{t(`hp_f_${k}_d`)}</p>
                </div>
              </div>
              <div className="mt-auto">{media}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- AI companion ---------- */
export function AITutorSection() {
  const { t } = useT();
  const feats = [
    { n: 1, I: Brain }, { n: 2, I: PenLine }, { n: 3, I: Mic }, { n: 4, I: Target }, { n: 5, I: CalendarDays },
  ];
  return (
    <section id="ai" aria-labelledby="ai-h" className="relative scroll-mt-20 overflow-hidden bg-deep py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_30%,rgba(59,211,138,.25),transparent_70%)]" aria-hidden />
      <div className="container relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <div data-reveal="scale" className="relative">
          <div className="relative overflow-hidden rounded-[32px] border border-white/15 shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]">
            <img src="./assets/home/scenes/ai-companion.webp" alt="The SAT1600 penguin giving a thumbs-up while working on a laptop" width={580} height={440} loading="lazy" className="block h-auto w-full" />
          </div>
          <div data-parallax="24" className="absolute -right-3 bottom-8 w-[62%] max-w-[300px] rounded-2xl border border-white/20 bg-white/10 p-3.5 text-sm backdrop-blur-md md:-right-8">
            <p className="flex items-center gap-2 font-bold"><Sparkles className="size-4 text-gold" aria-hidden />{t("hp_f_ai_t")}</p>
            <p className="mt-2 rounded-xl bg-white/10 px-3 py-2 text-white/90">{t("hp_chat_a2")}</p>
            <div className="mt-2 flex gap-1" aria-hidden>{[0, 1, 2].map((i) => <span key={i} className="size-1.5 animate-pulse rounded-full bg-[#8FE3B8]" style={{ animationDelay: `${i * 150}ms` }} />)}</div>
          </div>
        </div>
        <div>
          <SectionHeading id="ai-h" center={false} dark kicker={t("hp_f_ai_t")} title={t("hp_ai_h")} sub={t("hp_ai_sub")} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {feats.map(({ n, I }) => (
              <li key={n} data-reveal className={cn("rounded-2xl border border-white/12 bg-white/[.06] p-4 transition hover:bg-white/10", n === 5 && "sm:col-span-2")}>
                <p className="flex items-center gap-2.5 font-display text-[17px] font-extrabold text-white"><I className="size-5 text-gold" aria-hidden />{t(`hp_ai_${n}_t`)}</p>
                <p className="mt-1.5 text-sm text-white/75">{t(`hp_ai_${n}_d`)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4" data-reveal>
            <Button asChild size="lg" className="bg-white text-deep hover:bg-mint"><Link to="/ai-practice">{t("hp_ai_cta")}<ArrowRight /></Link></Button>
          </div>
          <p className="mt-4 flex items-start gap-2 text-xs text-white/70" data-reveal><MessageSquareText className="mt-px size-3.5 shrink-0" aria-hidden />{t("hp_ai_note")}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Devices showcase ---------- */
export function ProductShowcase() {
  const { t } = useT();
  return (
    <section id="showcase" aria-labelledby="show-h" className="scroll-mt-20 overflow-hidden bg-gradient-to-b from-surface to-mint/60 py-20 md:py-28">
      <div className="container">
        <SectionHeading id="show-h" title={t("hp_show_h")} sub={t("hp_show_sub")} />
        <div className="relative mx-auto mt-14 max-w-[1100px] pb-14 md:pb-36">
          {/* desktop monitor */}
          <figure data-reveal="scale" className="relative mx-auto w-[88%] md:w-[78%]">
            <div className="rounded-[22px] border-[10px] border-[#14231C] bg-[#14231C] shadow-[0_40px_80px_-30px_rgba(6,69,47,.55)]">
              <img src="./assets/home/screens/dashboard.webp" alt="SAT1600 student dashboard with target score, latest estimate, streak and next steps" width={1200} height={750} loading="lazy" className="block h-auto w-full rounded-[12px]" />
            </div>
            <div className="mx-auto h-8 w-24 bg-gradient-to-b from-[#2a3a32] to-[#14231C]" aria-hidden />
            <div className="mx-auto h-2.5 w-44 rounded-full bg-[#14231C]" aria-hidden />
            <figcaption className="sr-only">{t("hp_dev_desktop")}</figcaption>
          </figure>
          {/* laptop */}
          <figure data-parallax="36" className="absolute -left-2 bottom-0 hidden w-[42%] md:block">
            <div className="rounded-t-[14px] border-[7px] border-[#1f2d26] bg-[#1f2d26] shadow-xl">
              <img src="./assets/home/screens/exam.webp" alt="SAT1600 mock exam on a laptop" width={1200} height={750} loading="lazy" className="block h-auto w-full rounded-[6px]" />
            </div>
            <div className="h-3 rounded-b-[14px] bg-gradient-to-b from-[#c8d2cc] to-[#9aa7a0] [margin-inline:-6%]" aria-hidden />
            <figcaption className="mt-2 text-center text-xs font-semibold text-ink-2">{t("hp_dev_laptop")}</figcaption>
          </figure>
          {/* tablet */}
          <figure data-parallax="52" className="absolute -right-2 bottom-6 hidden w-[30%] md:block">
            <div className="rounded-[18px] border-[8px] border-[#14231C] bg-[#14231C] shadow-xl">
              <img src="./assets/home/screens/practice.webp" alt="SAT1600 practice question on a tablet" width={1200} height={750} loading="lazy" className="block h-auto w-full rounded-[8px]" />
            </div>
            <figcaption className="mt-2 text-center text-xs font-semibold text-ink-2">{t("hp_dev_tablet")}</figcaption>
          </figure>
          {/* phone */}
          <figure data-parallax="70" className="absolute bottom-[-10px] right-[24%] w-[26%] max-w-[170px] md:right-[27%] md:w-[15%]">
            <div className="rounded-[26px] border-[6px] border-[#14231C] bg-[#14231C] shadow-2xl">
              <img src="./assets/home/screens/mobile.webp" alt="SAT1600 dashboard in a phone browser" width={390} height={844} loading="lazy" className="block h-auto w-full rounded-[20px]" />
            </div>
            <figcaption className="mt-2 text-center text-xs font-semibold text-ink-2">{t("hp_dev_phone")}</figcaption>
          </figure>
        </div>
        <ul className="mx-auto mt-4 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {list(t("hp_show_p")).map((p) => (
            <li key={p} data-reveal className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-3 text-sm font-semibold shadow-card">
              <Check className="size-4 shrink-0 text-green-ink" aria-hidden />{p}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-4 max-w-2xl text-center text-xs text-ink-2" data-reveal>{t("hp_feat_sub")} {t("hp_show_note")}</p>
      </div>
    </section>
  );
}

/* ---------- Why SAT1600 ---------- */
export function WhySection() {
  const { t } = useT();
  const icons = [Sparkles, ClipboardCheck, Bot, UserRound, BarChart3, Globe2];
  return (
    <section id="why" aria-labelledby="why-h" className="scroll-mt-20 bg-surface py-20 md:py-28">
      <div className="container">
        <SectionHeading id="why-h" title={t("hp_why_h")} />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {icons.map((I, i) => (
            <li key={i} data-reveal className="group bg-surface p-7 transition hover:bg-mint/50">
              <I className="size-7 text-green-ink transition group-hover:scale-110" aria-hidden />
              <h3 className="mt-4 font-display text-xl font-extrabold">{t(`hp_why_${i + 1}_t`)}</h3>
              <p className="mt-1.5 text-ink-2">{t(`hp_why_${i + 1}_d`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
