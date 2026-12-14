/* The homepage 3D hero (lazy-loaded). One Canvas for the life of the page: it pauses when it is off screen
 * or the tab is hidden, renders on demand with reduced motion, and lowers its pixel ratio on weak devices. */
import { Component, Suspense, useEffect, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import type { SceneQuality } from "@/hooks/useWebGLSupport";
import { C, ContactShadow, EnglishObjects, IeltsObjects, Mascot, OrbitRings, Platform, ProgramCard, SatObjects, Stars, type CardSpec, type MotionRefs } from "./objects";

export interface HeroSceneProps {
  quality: Exclude<SceneQuality, "off">;
  reduced: boolean;
  cards: CardSpec[];
  mascot: string;
  scroll: MutableRefObject<number>;
  onSelect: (id: CardSpec["id"]) => void;
  onReady: () => void;
  onFail: () => void;
}

/** Tilts the whole scene a little toward the pointer (desktop only) and lets it settle as the visitor scrolls. */
function Rig({ children, motion, parallax, compact }: { children: ReactNode; motion: MotionRefs; parallax: boolean; compact: boolean }) {
  const g = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  useFrame((_, dt) => {
    const r = g.current; if (!r) return;
    const s = motion.scroll.current;
    const px = parallax && motion.animate ? pointer.x : 0, py = parallax && motion.animate ? pointer.y : 0;
    r.rotation.y = THREE.MathUtils.damp(r.rotation.y, px * 0.16, 3, dt);
    r.rotation.x = THREE.MathUtils.damp(r.rotation.x, -py * 0.07 + s * 0.18, 3, dt);
    r.position.y = THREE.MathUtils.damp(r.position.y, -s * 0.9, 4, dt);
    const base = compact ? 0.78 : 1;
    r.scale.setScalar(THREE.MathUtils.damp(r.scale.x, base * (1 - s * 0.08), 4, dt));
  });
  return <group ref={g}>{children}</group>;
}

/** Calls onReady after the first frame that includes the loaded textures. */
function ReadySignal({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => { if (!done.current) { done.current = true; requestAnimationFrame(() => onReady()); } });
  return null;
}

/** With reduced motion the scene renders on demand; this requests one frame when the layout changes. */
function DemandOnResize() {
  const { invalidate, size } = useThree();
  useEffect(() => { invalidate(); }, [size, invalidate]);
  return null;
}

class GLBoundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function HeroScene({ quality, reduced, cards, mascot, scroll, onSelect, onReady, onFail }: HeroSceneProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(() => document.visibilityState !== "hidden");
  const [dpr, setDpr] = useState<number>(quality === "high" ? Math.min(window.devicePixelRatio || 1, 1.75) : Math.min(window.devicePixelRatio || 1, 1.25));
  const [compact, setCompact] = useState(() => window.innerWidth < 1024);
  const mascotGroup = useRef<THREE.Group | null>(null);
  const motion = useRef<MotionRefs>({ animate: !reduced, scroll }).current;
  motion.animate = !reduced;

  useEffect(() => {
    const el = wrap.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "80px" });
    io.observe(el);
    const vis = () => setPageVisible(document.visibilityState !== "hidden");
    const rs = () => setCompact(window.innerWidth < 1024);
    document.addEventListener("visibilitychange", vis);
    window.addEventListener("resize", rs);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", vis); window.removeEventListener("resize", rs); };
  }, []);

  const frameloop = !visible || !pageVisible ? "never" : reduced ? "demand" : "always";
  const parallax = quality === "high" && !reduced;
  const interactive = quality === "high";
  const layout: CardSpec[] = cards.map((c) => ({
    ...c,
    pos: compact
      ? ({ sat: [-2.15, 2.0, 0.6], ielts: [2.2, 1.35, 0.5], english: [-1.95, -1.15, 1.1] } as const)[c.id].slice() as [number, number, number]
      : c.pos,
  }));

  return (
    <div ref={wrap} className="absolute inset-0">
      <GLBoundary onFail={onFail}>
        <Canvas
          frameloop={frameloop}
          dpr={dpr}
          camera={{ position: [0, 0.35, 12], fov: 34, near: 0.1, far: 60 }}
          gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            gl.setClearColor(0x000000, 0);
            gl.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); onFail(); }, { once: true });
          }}
          aria-hidden
          tabIndex={-1}
        >
          <PerformanceMonitor onDecline={() => setDpr(1)} />
          {reduced && <DemandOnResize />}
          <hemisphereLight args={["#DFF7EA", C.deep, 0.9]} />
          <ambientLight intensity={0.35} />
          <directionalLight position={[4, 6, 6]} intensity={1.7} color="#FFF6E0" />
          <pointLight position={[0, -1.2, 2.5]} intensity={8} distance={7} color="#2BC47A" />
          <pointLight position={[-4, 3, 2]} intensity={6} distance={9} color={C.gold} />
          <Suspense fallback={null}>
            <Rig motion={motion} parallax={parallax} compact={compact}>
              <OrbitRings />
              <Platform />
              <ContactShadow y={-1.395} mascot={mascotGroup} />
              <Mascot src={mascot} motion={motion} groupRef={mascotGroup} />
              {layout.map((c) => <ProgramCard key={c.id} spec={c} motion={motion} interactive={interactive} onSelect={onSelect} />)}
              <SatObjects position={compact ? [-2.9, 0.35, -0.9] : [-2.95, 0.3, -0.9]} motion={motion} />
              <IeltsObjects position={compact ? [2.75, -0.35, -0.6] : [2.7, -0.35, -0.5]} motion={motion} />
              <EnglishObjects position={compact ? [1.8, -1.75, 0.9] : [2.05, -1.95, 0.8]} motion={motion} />
              <Stars motion={motion} items={[[-2.2, 2.6, -1, 0.13], [2.9, 2.5, -0.8, 0.1], [1.6, 2.95, -1.4, 0.08], [-3.4, -1.7, 0.2, 0.09], [0.9, -2.5, 1.2, 0.07]]} />
              {quality === "high" && !reduced && <Sparkles count={36} scale={[9, 5, 3]} size={2.2} speed={0.25} color="#BFF0D5" opacity={0.6} />}
            </Rig>
            <ReadySignal onReady={onReady} />
          </Suspense>
        </Canvas>
      </GLBoundary>
    </div>
  );
}
