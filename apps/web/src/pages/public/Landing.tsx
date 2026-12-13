import { ThemeToggle } from "@/components/ThemeToggle";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, BookOpen, Calculator, ChevronDown, ChevronRight, ClipboardList, Crown, HelpCircle, Info, Layers, Menu, Play, Sparkles, Target, X } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { cloudOn } from "@/lib/cloud";
import { IconBox, Jump, LanguageMenu, Logo, Mascot } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

/** W-S01 Welcome / Landing */
export default function Landing() {
  const { t, lang } = useT();
  useTitle("");
  const [menu, setMenu] = useState(false);
  const [pricing, setPricing] = useState(false);
  const nav = [
    { href: "path", k: "nav_learn" }, { href: "path", k: "nav_practice" }, { href: "features", k: "nav_mock" },
    { href: "features", k: "nav_bank" }, { href: "plans", k: "nav_pricing" },
  ];
  return (
    <div className="min-h-dvh bg-surface">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
        <div className="container flex h-[72px] items-center gap-3">
          <Logo />
          <nav id="topnav" aria-label="Main" className={cn("ml-8 flex items-center gap-1 max-lg:hidden",
            menu && "max-lg:absolute max-lg:inset-x-0 max-lg:top-[72px] max-lg:flex max-lg:flex-col max-lg:items-stretch max-lg:gap-0 max-lg:border-b max-lg:border-line max-lg:bg-surface max-lg:p-3 max-lg:shadow-lift")}>
            {nav.map((n) => (
              <Jump key={n.k} to={n.href} onClick={() => setMenu(false)} className="rounded-lg px-3 py-2 text-[15px] font-semibold text-ink no-underline hover:bg-mint">{t(n.k)}</Jump>
            ))}
            <div className="hidden gap-2 pt-2 max-lg:flex">
              <Button asChild variant="outline" className="flex-1"><Link to="/login">{t("signin")}</Link></Button>
              <Button asChild className="flex-1"><Link to="/language">{t("start")}</Link></Button>
            </div>
          </nav>
          <span className="flex-1" />
          <ThemeToggle />
          <LanguageMenu />
          <Button asChild variant="outline" className="max-sm:hidden"><Link to="/login">{t("signin")}</Link></Button>
          <Button asChild className="max-md:hidden"><Link to="/language">{t("start")}</Link></Button>
          <Button variant="outline" size="icon" className="lg:hidden" aria-controls="topnav" aria-expanded={menu} aria-label={t("menu")} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</Button>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-b from-mint to-surface">
          <div className="container grid items-center gap-8 py-14 md:grid-cols-[1.1fr_1fr] md:py-20">
            <div>
              <h1 className="text-[clamp(36px,5.2vw,60px)] font-extrabold leading-[1.05] tracking-tight">
                <span className="[&_em]:not-italic [&_em]:text-green-ink" dangerouslySetInnerHTML={{ __html: t("h1_1") }} /><br />
                <span>{t("h1_2")}</span><br /><span className="text-green-ink">{t("h1_3")}</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-ink-2">{t("hero_sub")}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="lg"><Link to="/language">{t("start")}<ArrowRight /></Link></Button>
                <Button asChild size="lg" variant="outline"><Jump to="path">{t("explore")}</Jump></Button>
              </div>
            </div>
            <div className="relative mx-auto h-[380px] w-full max-w-[460px] max-sm:h-[300px]" aria-hidden>
              <div className="absolute inset-x-6 bottom-4 top-10 rounded-[48%] bg-mint-2" />
              <div className="absolute bottom-16 left-4 flex items-end gap-2">
                {[34, 56, 80, 110].map((h) => <i key={h} className="block w-6 rounded-t-md bg-green/80" style={{ height: h }} />)}
              </div>
              <Mascot name="gradcap" w={328} h={445} className="absolute bottom-0 left-1/2 h-[92%] w-auto -translate-x-1/2" />
              <div className="absolute bottom-6 right-2 flex flex-col gap-1.5 text-xs font-extrabold text-white">
                {["SAT", "Math", "R&W"].map((b, i) => <span key={b} className={cn("rounded-md px-3 py-1.5 shadow-card", ["bg-deep", "bg-green", "bg-purple"][i])}>{b}</span>)}
              </div>
            </div>
          </div>
        </section>

        <div className="container flex flex-col gap-16 pb-16">
          <div className="-mt-6 grid gap-4 md:grid-cols-2">
            {([["math", "math_sub", <Calculator key="c" />, "green"], ["rw", "rw_sub", <BookOpen key="b" />, "purple"]] as const).map(([k, d, ic, tone]) => (
              <Link key={k} to="/language" className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 text-ink no-underline shadow-card hover:border-green/50">
                <IconBox tone={tone} size="lg">{ic}</IconBox>
                <span className="min-w-0 flex-1"><h3 className="text-lg font-bold">{t(k)}</h3><p className="text-sm text-ink-2">{t(d)}</p></span>
                <ChevronRight className="size-5 text-ink-2 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>

          <section id="path" className="scroll-mt-24">
            <h2 className="text-center text-[clamp(24px,3vw,32px)] font-extrabold">{t("path_t")}</h2>
            <div className="mt-8 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {([["learn", "learn_d", <Play key="p" />], ["practice", "practice_d", <Target key="t" />], ["improve", "improve_d", <BarChart3 key="b" />]] as const).map(([k, d, ic], i) => (
                <div key={k} className="contents">
                  <Card className="flex items-start gap-4 p-5"><IconBox>{ic}</IconBox><div><h3 className="font-bold">{t(k)}</h3><p className="text-sm text-ink-2">{t(d)}</p></div></Card>
                  {i < 2 && <ArrowRight className="mx-auto size-5 text-green-ink max-md:rotate-90" aria-hidden />}
                </div>
              ))}
            </div>
          </section>

          <section id="features" className="scroll-mt-24">
            <h2 className="text-center text-[clamp(24px,3vw,32px)] font-extrabold">{t("feat_t")}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {([["f_mock", "f_mock_d", <ClipboardList key="c" />, "green"], ["f_bank", "f_bank_d", <Layers key="l" />, "green"], ["f_ai", "f_ai_d", <Sparkles key="s" />, "purple"]] as const).map(([k, d, ic, tone]) => (
                <Card key={k} className="flex items-start gap-4 p-5"><IconBox tone={tone}>{ic}</IconBox><div><h3 className="font-bold">{t(k)}</h3><p className="text-sm text-ink-2">{t(d)}</p></div></Card>
              ))}
            </div>
            <div id="plans" className="mt-6 grid scroll-mt-24 gap-4 md:grid-cols-2">
              <Card className="p-6">
                <h3 className="flex items-center gap-2 text-lg font-bold"><Crown className="size-5 text-gold" />{t("plan_t")}</h3>
                <p className="mt-2 text-ink-2">{t("plan_d")}</p>
                <Button className="mt-4" aria-expanded={pricing} aria-controls="pricingNote" onClick={() => setPricing(!pricing)}>{t("view_pricing")}<ArrowRight /></Button>
                {pricing && <p id="pricingNote" className="mt-4 flex gap-2 rounded-xl bg-mint p-3 text-sm"><Info className="mt-0.5 size-4 shrink-0 text-green-ink" />{t("pricing_soon")}</p>}
              </Card>
              <Card id="faq" className="p-6">
                <h3 className="text-lg font-bold">{t("faq_t")}</h3>
                <div className="mt-3 divide-y divide-line">
                  {[1, 2, 3].map((i) => (
                    <details key={i} className="group py-3">
                      <summary className="flex cursor-pointer list-none items-center gap-2.5 font-semibold [&::-webkit-details-marker]:hidden">
                        <HelpCircle className="size-[18px] shrink-0 text-green-ink" /><span className="flex-1">{t("q" + i)}</span>
                        <ChevronDown className="size-4 text-ink-2 transition-transform group-open:rotate-180" />
                      </summary>
                      <p className="mt-2 pl-7 text-sm text-ink-2">{t("a" + i)}</p>
                    </details>
                  ))}
                </div>
              </Card>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-line bg-canvas">
        <div className="container flex flex-wrap items-center justify-between gap-3 py-6 text-sm text-ink-2">
          <span>© SAT1600 · {t("tm")}</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-4"><Jump to="faq">{t("faq_t")}</Jump><a href={`privacy.html#${lang}`}>{t("legal_privacy")}</a><a href={`terms.html#${lang}`}>{t("legal_terms")}</a>{!cloudOn && <Link to="/screens">Screens</Link>}</nav>
        </div>
      </footer>
    </div>
  );
}
