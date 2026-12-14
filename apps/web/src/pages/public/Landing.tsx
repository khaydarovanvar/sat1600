/* W-S01 Public homepage: intro preloader, 3D hero and the marketing sections.
 * The logged-in app keeps its own shells; nothing here is shared with them except common UI. */
import { useEffect, useMemo, useRef, useState } from "react";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import SAT1600Preloader, { introAlreadySeen, type PreloadTask } from "@/components/preloader/SAT1600Preloader";
import { HomeNavbar } from "@/components/homepage/HomeNavbar";
import { HERO_MASCOT, HeroSection, loadHeroScene } from "@/components/homepage/HeroSection";
import { EnglishJourney, IELTSSection, ProgramCards, SATSection } from "@/components/homepage/ProgramSections";
import { AITutorSection, HowItWorks, ProductFeatures, ProductShowcase, WhySection } from "@/components/homepage/ProductSections";
import { FAQSection, FinalCTA, PricingSection, TestimonialsAndFacts } from "@/components/homepage/TrustSections";
import { HomeFooter } from "@/components/homepage/HomeFooter";
import "@/components/homepage/homepage.css";

const loadMotion = () => import("@/components/homepage/motion");

function decode(src: string) {
  const img = new Image();
  img.src = src;
  return img.decode ? img.decode() : new Promise((r) => { img.onload = img.onerror = r; });
}

export default function Landing() {
  const { t, lang } = useT();
  const reduced = useReducedMotion();
  const quality = useWebGLSupport();
  const [intro, setIntro] = useState(() => !introAlreadySeen());
  const [pending, setPending] = useState(intro); // hero content hidden until its entrance runs
  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement | null>(null);
  const scroll = useRef(0);

  // The 3D scene tells us when its first frame (with textures) is on screen.
  const sceneReady = useRef<() => void>(() => undefined);
  const scenePromise = useMemo(() => new Promise<void>((r) => { sceneReady.current = r; }), []);

  useEffect(() => { document.title = t("hp_title"); }, [t, lang]);

  // Essential tasks only: fonts, the hero mascot, the motion library, and the 3D scene (or its static fallback).
  const tasks = useMemo<PreloadTask[]>(() => {
    const list: PreloadTask[] = [
      { id: "fonts", promise: document.fonts ? document.fonts.ready : Promise.resolve() },
      { id: "mascot", promise: decode(HERO_MASCOT) },
    ];
    if (!reduced) list.push({ id: "motion", promise: loadMotion() });
    list.push(quality === "off"
      ? { id: "fallback", promise: decode("./assets/home/scenes/hero-fallback.webp") }
      : { id: "scene", promise: loadHeroScene().then(() => scenePromise) });
    return list;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Scroll reveals, parallax and the hero scroll link. Skipped entirely with reduced motion.
  useEffect(() => {
    if (reduced || !root.current) return;
    let cleanup = () => undefined as void;
    let alive = true;
    loadMotion().then((m) => {
      if (!alive || !root.current) return;
      const a = m.setupHomeMotion(root.current);
      const b = hero.current ? m.heroScroll(hero.current, (p) => { scroll.current = p; }) : () => undefined;
      cleanup = () => { a(); b(); };
    }).catch(() => undefined);
    return () => { alive = false; cleanup(); };
  }, [reduced]);

  const startHero = () => {
    if (reduced || !hero.current) { setPending(false); return; }
    loadMotion().then((m) => { if (hero.current) m.heroEntrance(hero.current); }).catch(() => undefined).finally(() => setPending(false));
  };

  return (
    <div ref={root} className={cn("min-h-dvh bg-surface", pending && "hp-pre", reduced && "hp-anim-off")}>
      <a href="#main" className="sr-only z-[60] rounded-lg bg-surface px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        onClick={(e) => { e.preventDefault(); const m = document.getElementById("main"); m?.focus(); m?.scrollIntoView(); }}>{t("hp_skip_main")}</a>
      {intro && (
        <SAT1600Preloader tasks={tasks} reduced={reduced} onLeave={startHero} onDone={() => setIntro(false)} />
      )}
      <HomeNavbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection quality={quality} reduced={reduced} scroll={scroll} heroRef={hero} onSceneReady={() => sceneReady.current()} />
        <ProgramCards />
        <HowItWorks />
        <ProductFeatures />
        <AITutorSection />
        <EnglishJourney />
        <IELTSSection />
        <SATSection />
        <ProductShowcase />
        <WhySection />
        <TestimonialsAndFacts />
        <PricingSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <HomeFooter />
    </div>
  );
}
