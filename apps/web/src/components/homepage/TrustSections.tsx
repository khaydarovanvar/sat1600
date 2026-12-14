import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Crown, Quote } from "lucide-react";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { list, Pill, scrollToId, SectionHeading } from "./ui";

/* ---------- Testimonials (placeholders until real, approved reviews exist) + verified product facts ---------- */
export function TestimonialsAndFacts() {
  const { t } = useT();
  const facts = [{ n: 2, k: "hp_fact_1" }, { n: 4, k: "hp_fact_2" }, { n: 7, k: "hp_fact_3" }, { n: 3, k: "hp_fact_4" }];
  return (
    <section id="stories" aria-labelledby="stories-h" className="scroll-mt-20 bg-canvas py-20 md:py-28">
      <div className="container">
        <SectionHeading id="stories-h" title={t("hp_rev_h")} sub={t("hp_rev_sub")} />
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <li key={i} data-reveal className="flex min-h-[180px] flex-col rounded-[24px] border-2 border-dashed border-line-2 bg-surface/60 p-6">
              <Quote className="size-7 text-line-2" aria-hidden />
              <p className="mt-4 text-ink-2">{t("hp_rev_ph")}</p>
              <div className="mt-auto flex items-center gap-3 pt-6" aria-hidden>
                <span className="size-10 rounded-full bg-track" /><span className="h-3 w-28 rounded-full bg-track" />
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-[28px] bg-deep p-8 text-white md:p-10" data-reveal>
          <h3 className="font-display text-2xl font-extrabold text-white">{t("hp_facts_h")}</h3>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.k} className="border-l-2 border-gold/70 pl-4">
                <dt className="sr-only">{f.n}</dt>
                <dd><span className="font-display text-5xl font-extrabold text-gold" data-count={f.n}>{f.n}</span>
                  <span className="mt-1 block text-sm text-white/80">{t(f.k)}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------- Pricing: real plans, no invented prices ---------- */
export function PricingSection() {
  const { t } = useT();
  const plans = [
    { id: "free", f: "hp_price_free_f", tag: t("hp_price_now"), hi: false },
    { id: "plus", f: "hp_price_plus_f", tag: t("hp_price_later"), hi: true },
    { id: "pro", f: "hp_price_pro_f", tag: t("hp_price_later"), hi: false },
  ];
  return (
    <section id="pricing" aria-labelledby="pricing-h" className="scroll-mt-20 bg-surface py-20 md:py-28">
      <div className="container">
        <SectionHeading id="pricing-h" kicker={t("hp_nav_pricing")} title={t("hp_price_h")} sub={t("hp_price_sub")} />
        <ul className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {plans.map((p) => (
            <li key={p.id} data-reveal className={cn("relative flex flex-col rounded-[26px] border p-7 shadow-card transition hover:-translate-y-1 hover:shadow-lift",
              p.hi ? "border-green bg-gradient-to-b from-mint to-surface" : "border-line bg-surface")}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 font-display text-2xl font-extrabold">{p.id === "pro" && <Crown className="size-5 text-gold" aria-hidden />}{t(`sb_p_${p.id}`)}</h3>
                <Pill className={p.id === "free" ? "bg-green text-white" : "bg-track text-ink-2"}>{p.tag}</Pill>
              </div>
              <ul className="mt-6 grid gap-2.5 text-[15px]">
                {list(t(p.f)).map((x) => <li key={x} className="flex items-start gap-2"><Check className="mt-0.5 size-4 shrink-0 text-green-ink" aria-hidden />{x}</li>)}
              </ul>
              <div className="mt-auto pt-8">
                {p.id === "free"
                  ? <Button asChild className="w-full"><Link to="/language">{t("hp_get_started")}</Link></Button>
                  : <Button asChild variant="outline" className="w-full"><Link to="/subscription">{t("hp_price_cta")}</Link></Button>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function FAQSection() {
  const { t } = useT();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-h" className="scroll-mt-20 bg-canvas py-20 md:py-28">
      <div className="container max-w-3xl">
        <SectionHeading id="faq-h" title={t("hp_faq_h")} />
        <div className="mt-12 divide-y divide-line overflow-hidden rounded-[24px] border border-line bg-surface shadow-card" data-reveal>
          {Array.from({ length: 9 }, (_, i) => {
            const on = open === i, id = `faq-${i}`;
            return (
              <div key={i}>
                <h3>
                  <button type="button" id={`${id}-q`} aria-expanded={on} aria-controls={`${id}-a`} onClick={() => setOpen(on ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-[17px] font-bold transition hover:bg-mint/60 focus-visible:bg-mint/60 focus-visible:outline-none">
                    {t(`hp_q${i + 1}`)}
                    <ChevronDown className={cn("size-5 shrink-0 text-green-ink transition-transform duration-300", on && "rotate-180")} aria-hidden />
                  </button>
                </h3>
                <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} hidden={!on} className="px-6 pb-6 text-pretty text-ink-2">{t(`hp_a${i + 1}`)}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */
export function FinalCTA() {
  const { t } = useT();
  return (
    <section aria-labelledby="final-h" className="hp-hero relative isolate overflow-hidden py-20 text-white md:py-28">
      <div className="hp-hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(229,169,39,.22),transparent_65%)]" aria-hidden />
      <div className="container grid items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 id="final-h" data-reveal className="text-balance font-display text-[clamp(34px,5vw,64px)] text-white font-extrabold leading-[1.02] tracking-tight">{t("hp_final_h")}</h2>
          <p data-reveal className="mt-5 max-w-xl text-lg text-white/80">{t("hp_final_sub")}</p>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-[52px] bg-white px-6 text-[16px] text-deep hover:bg-mint"><Link to="/language">{t("hp_get_started")}<ArrowRight /></Link></Button>
            <Button size="lg" variant="outline" className="h-[52px] border-white/35 bg-white/5 px-6 text-[16px] text-white hover:bg-white/15 hover:text-white" onClick={() => scrollToId("programs")}>{t("hp_cta_explore")}</Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[360px]" data-reveal="scale">
          <div className="absolute inset-x-[8%] bottom-1 h-10 rounded-[50%] bg-[radial-gradient(ellipse,rgba(59,211,138,.55),transparent_70%)] blur-md" aria-hidden />
          <div className="absolute inset-x-[14%] bottom-4 h-6 rounded-[50%] border-2 border-[#3BD38A]/70 bg-[#0B6B43] shadow-[0_0_26px_rgba(59,211,138,.5)]" aria-hidden />
          <img src="./assets/g/g-cert.webp" alt="The SAT1600 penguin holding a certificate" width={283} height={297} loading="lazy"
            className="relative mx-auto h-auto w-[78%] drop-shadow-[0_24px_30px_rgba(0,0,0,.35)]" />
          {[["left-[4%] top-[8%]", "text-2xl"], ["right-[6%] top-[2%]", "text-lg"], ["right-[2%] top-[46%]", "text-xl"]].map(([pos, s], i) => (
            <span key={i} className={cn("absolute animate-pulse text-gold drop-shadow-[0_0_10px_rgba(229,169,39,.8)]", pos, s)} style={{ animationDelay: `${i * 400}ms` }} aria-hidden>★</span>
          ))}
        </div>
      </div>
    </section>
  );
}
