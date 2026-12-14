/* GSAP for the homepage, loaded on demand so other pages never download it. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/** Scroll reveals and scroll-linked effects for everything inside `root`. Returns a cleanup function.
 *  Elements opt in with data attributes:
 *   data-reveal            fade and rise in once, staggered with siblings that enter together
 *   data-reveal="scale"    scale in instead
 *   data-parallax="N"      move N px against the scroll while in view (scrubbed)
 *   data-draw              SVG path that draws itself as its section scrolls into view
 *   data-count="N"         count up from 0 to N once visible
 *   data-journey           sets --p (0..1) as the element scrolls through the viewport */
export function setupHomeMotion(root: HTMLElement): () => void {
  const ctx = gsap.context(() => {
    ScrollTrigger.batch(root.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal=scale])"), {
      start: "top 88%", once: true,
      onEnter: (els) => gsap.fromTo(els, { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "power3.out", stagger: 0.08, overwrite: true }),
    });
    ScrollTrigger.batch(root.querySelectorAll<HTMLElement>("[data-reveal=scale]"), {
      start: "top 88%", once: true,
      onEnter: (els) => gsap.fromTo(els, { scale: 0.92, y: 24, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.9, ease: "back.out(1.4)", stagger: 0.1, overwrite: true }),
    });
    // Hide revealable elements that are still below the fold, so they can animate in. Elements already on screen stay visible.
    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.88) gsap.set(el, { opacity: 0 });
    });

    root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
      const d = Number(el.dataset.parallax) || 40;
      gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
    });

    root.querySelectorAll<SVGPathElement>("[data-draw]").forEach((p) => {
      const len = p.getTotalLength();
      gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: p.closest("section") ?? p, start: "top 70%", end: "center 45%", scrub: 0.8 } });
    });

    root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
      const to = Number(el.dataset.count) || 0, obj = { v: 0 };
      el.textContent = "0";
      ScrollTrigger.create({ trigger: el, start: "top 90%", once: true,
        onEnter: () => gsap.to(obj, { v: to, duration: 1.1, ease: "power2.out", onUpdate: () => { el.textContent = String(Math.round(obj.v)); } }) });
    });

    root.querySelectorAll<HTMLElement>("[data-journey]").forEach((el) => {
      ScrollTrigger.create({ trigger: el, start: "top 75%", end: "bottom 45%", scrub: 0.5,
        onUpdate: (s) => el.style.setProperty("--p", s.progress.toFixed(3)) });
    });
  }, root);
  // Images and fonts change the layout after load; keep trigger positions right.
  // "safe" waits for a scroll in progress to end, so a nav-link smooth scroll isn't cut short.
  const refresh = () => ScrollTrigger.refresh(true);
  window.addEventListener("load", refresh);
  const t = window.setTimeout(refresh, 1200);
  return () => { window.removeEventListener("load", refresh); window.clearTimeout(t); ctx.revert(); };
}

/** Hero entrance after the intro: label, headline lines, text, buttons and feature chips. */
export function heroEntrance(root: HTMLElement) {
  const items = root.querySelectorAll<HTMLElement>("[data-hero]");
  return gsap.fromTo(items, { y: 26, opacity: 0, filter: "blur(6px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power3.out", stagger: 0.07, clearProps: "filter" });
}

/** Scroll progress of the hero (0 at top, 1 when it has scrolled out), written into a ref for the 3D scene. */
export function heroScroll(hero: HTMLElement, onProgress: (p: number) => void) {
  const st = ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top", onUpdate: (s) => onProgress(s.progress) });
  return () => st.kill();
}
