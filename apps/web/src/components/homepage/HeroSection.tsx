import { lazy, Suspense, useState, type MutableRefObject } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart3, BookOpen, Bot, ClipboardCheck, MonitorSmartphone } from "lucide-react";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { SceneQuality } from "@/hooks/useWebGLSupport";
import type { CardSpec } from "@/components/three/objects";
import { scrollToId } from "./ui";

export const HERO_MASCOT = "./assets/home/mascot/penguin-hero.webp";
export const loadHeroScene = () => import("@/components/three/HeroScene");
const HeroScene = lazy(loadHeroScene);

const PROGRAMS = [
  { id: "sat", t: "hp_sat_t", d: "hp_sat_d", img: "./assets/home/programs/sat.webp", target: "program-sat", pos: [-2.25, 1.9, 0.6] },
  { id: "ielts", t: "hp_ielts_t", d: "hp_ielts_d", img: "./assets/home/programs/ielts.webp", target: "program-ielts", pos: [2.3, 1.4, 0.4] },
  { id: "english", t: "hp_eng_t", d: "hp_eng_d", img: "./assets/home/programs/english.webp", target: "program-english", pos: [-2.1, -1.0, 1.1], soon: true },
] as const;

export function HeroSection({ quality, reduced, scroll, onSceneReady, heroRef }: {
  quality: SceneQuality; reduced: boolean; scroll: MutableRefObject<number>; onSceneReady: () => void; heroRef: MutableRefObject<HTMLElement | null>;
}) {
  const { t } = useT();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const show3d = quality !== "off" && !failed;
  const cards: CardSpec[] = PROGRAMS.map((p, i) => ({
    id: p.id, title: t(p.t), sub: t(p.d), img: p.img, pos: [...p.pos] as [number, number, number], phase: i * 2.1,
    badge: "soon" in p ? t("hp_soon") : undefined,
  }));
  const target = (id: CardSpec["id"]) => scrollToId(PROGRAMS.find((p) => p.id === id)!.target);
  const indicators = [
    { k: "hp_ind_lessons", I: BookOpen }, { k: "hp_ind_mocks", I: ClipboardCheck }, { k: "hp_ind_ai", I: Bot },
    { k: "hp_ind_progress", I: BarChart3 }, { k: "hp_ind_web", I: MonitorSmartphone },
  ];

  return (
    <section ref={heroRef} id="top" aria-labelledby="hero-title" className="hp-hero relative isolate overflow-hidden pt-[72px] text-white">
      <div className="hp-hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="container grid items-center gap-6 pb-10 pt-8 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:pb-16 lg:pt-4">
        <div className="relative z-10 max-w-[620px]">
          <p data-hero className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-bold tracking-[.16em] text-[#BFF0D5] backdrop-blur">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />{t("hp_hero_label")}
          </p>
          <h1 id="hero-title" data-hero className="text-balance font-display text-[clamp(40px,6.4vw,80px)] text-white font-extrabold leading-[.98] tracking-[-.03em]">
            {t("hp_tagline")}
          </h1>
          <p data-hero className="mt-5 text-pretty font-display text-[clamp(19px,2vw,24px)] font-bold leading-snug text-[#BFF0D5]">{t("hp_hero_sub")}</p>
          <p data-hero className="mt-4 max-w-xl text-pretty text-[17px] leading-relaxed text-white/80">{t("hp_hero_text")}</p>
          <div data-hero className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-[52px] bg-white px-6 text-[16px] text-deep shadow-[0_10px_30px_-10px_rgba(0,0,0,.5)] hover:-translate-y-0.5 hover:bg-mint">
              <Link to="/language">{t("hp_cta_start")}<ArrowRight /></Link>
            </Button>
            <Button size="lg" variant="outline" className="h-[52px] border-white/35 bg-white/5 px-6 text-[16px] text-white backdrop-blur hover:-translate-y-0.5 hover:bg-white/15 hover:text-white"
              onClick={() => scrollToId("programs")}>{t("hp_cta_explore")}</Button>
          </div>
          <ul data-hero className="mt-9 flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold text-white/85" aria-label={t("hp_nav_features")}>
            {indicators.map(({ k, I }) => (
              <li key={k} className="flex items-center gap-2"><I className="size-4 text-gold" aria-hidden />{t(k)}</li>
            ))}
          </ul>
        </div>

        <div className="relative h-[clamp(380px,62vw,520px)] lg:-mr-[max(1rem,calc((100vw-1240px)/2))] lg:h-[min(680px,calc(100svh-120px))]" role="img" aria-label={t("hp_scene_label")}>
          <img src="./assets/home/scenes/hero-fallback.webp" alt="" width={1400} height={788} fetchPriority="high"
            className={cn("hp-fallback absolute inset-0 m-auto h-auto max-h-full w-full object-contain transition-opacity duration-700",
              show3d && ready ? "opacity-0" : "opacity-100")} />
          {show3d && (
            <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
              <Suspense fallback={null}>
                <HeroScene quality={quality} reduced={reduced} cards={cards} mascot={HERO_MASCOT} scroll={scroll}
                  onSelect={target}
                  onReady={() => { setReady(true); onSceneReady(); }}
                  onFail={() => { setFailed(true); onSceneReady(); }} />
              </Suspense>
            </div>
          )}
        </div>
      </div>

      {/* The three programs as real links: keyboard and screen-reader friendly, and always visible on phones. */}
      <div className="container relative z-10 pb-12">
        <ul className="grid gap-3 sm:grid-cols-3">
          {PROGRAMS.map((p) => (
            <li key={p.id} data-hero>
              <button type="button" onClick={() => scrollToId(p.target)}
                className="group flex w-full items-center gap-3 rounded-2xl border border-white/15 bg-white/[.06] p-3 text-left backdrop-blur transition hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
                <img src={p.img} alt="" width={56} height={56} loading="lazy" className="size-14 shrink-0 object-contain" />
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-2 font-display text-[17px] font-extrabold">{t(p.t)}
                    {"soon" in p && <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-[#14231C]">{t("hp_soon")}</span>}</span>
                  <span className="block text-sm text-white/75">{t(p.d)}</span>
                </span>
                <ArrowRight className="ml-auto size-4 shrink-0 text-white/60 transition group-hover:translate-x-0.5 group-hover:text-white" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
