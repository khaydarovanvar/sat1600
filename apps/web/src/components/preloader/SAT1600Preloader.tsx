/* Full-screen intro shown once per browser session on the homepage.
 * It waits only for what the first screen needs (fonts, the hero mascot, the animation library and the 3D scene),
 * shows real progress for those tasks, never waits longer than TIMEOUT, and can be skipped. */
import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/hooks";

export const INTRO_KEY = "sat1600_intro_seen";
const MIN_MS = 450;
const TIMEOUT_MS = 4000;

export function introAlreadySeen(): boolean {
  try { return sessionStorage.getItem(INTRO_KEY) === "1"; } catch { return false; }
}

export interface PreloadTask { id: string; promise: Promise<unknown> }

export default function SAT1600Preloader({ tasks, reduced, onLeave, onDone }: { tasks: PreloadTask[]; reduced: boolean; onLeave: () => void; onDone: () => void }) {
  const { t } = useT();
  const [done, setDone] = useState(0);
  const [phase, setPhase] = useState<"loading" | "ready" | "leaving">("loading");
  const finished = useRef(false);
  const total = tasks.length;

  const finish = (instant = false) => {
    if (finished.current) return;
    finished.current = true;
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch { /* private mode */ }
    setPhase("ready");
    window.setTimeout(() => { setPhase("leaving"); onLeave(); window.setTimeout(onDone, reduced || instant ? 150 : 520); }, reduced || instant ? 0 : 380);
  };

  // Real progress: each essential task ticks the bar when it settles (failures count too, so nothing blocks).
  useEffect(() => {
    const start = performance.now();
    let n = 0;
    tasks.forEach((tk) => tk.promise.catch(() => undefined).then(() => { n++; setDone(n); }));
    const all = Promise.allSettled(tasks.map((tk) => tk.promise));
    const timeout = new Promise((r) => window.setTimeout(r, TIMEOUT_MS));
    Promise.race([all, timeout]).then(() => {
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      window.setTimeout(() => finish(), wait);
    });
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") finish(true); };
    window.addEventListener("keydown", esc);
    return () => { html.style.overflow = prev; window.removeEventListener("keydown", esc); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // The entrance choreography is CSS-driven (homepage.css) so it starts before any library loads.
  const pct = total ? Math.round((done / total) * 100) : 100;

  return (
    <div className={"pl-root" + (reduced ? " pl-reduced" : "") + (phase === "leaving" ? " pl-leave" : "")} aria-busy={phase === "loading"}>
      <div className="pl-glow" aria-hidden />
      <div className="pl-stage" aria-hidden>
        <div className="pl-ring pl-ring-1" />
        <div className="pl-ring pl-ring-2" />
        <span className="pl-chip pl-chip-sat">SAT</span>
        <span className="pl-chip pl-chip-ielts">IELTS</span>
        <span className="pl-chip pl-chip-en">ENGLISH</span>
        <span className="pl-star pl-star-1">★</span>
        <span className="pl-star pl-star-2">★</span>
        <span className="pl-star pl-star-3">★</span>
        <div className="pl-card pl-card-1" />
        <div className="pl-card pl-card-2" />
        <img className="pl-mascot" src="./assets/home/mascot/penguin-hero.webp" alt="" width={532} height={680} decoding="async" />
        <div className="pl-platform" />
      </div>

      <div className="pl-brand">
        <svg className="pl-trace" viewBox="0 0 220 64" aria-hidden>
          <rect x="2" y="2" width="216" height="60" rx="30" pathLength={100} />
        </svg>
        <img src="./assets/logo.webp" alt="" width={38} height={38} />
        <span>SAT1600</span>
      </div>

      <div className="pl-bottom">
        <p className="pl-text" aria-hidden>{phase === "loading" ? t("hp_pl_preparing") : t("hp_tagline")}</p>
        <div className="pl-bar" role="progressbar" aria-label={t("hp_pl_loading")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
          <span style={{ transform: `scaleX(${Math.max(0.04, pct / 100)})` }} />
        </div>
        <button type="button" className="pl-skip" onClick={() => finish(true)}>{t("hp_pl_skip")}</button>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{phase === "loading" ? t("hp_pl_loading") : t("hp_pl_ready")}</p>
    </div>
  );
}
