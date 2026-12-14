/* Building blocks of the homepage 3D hero. Everything here is real geometry except the mascot,
 * which comes from a PNG render and is shown honestly as a textured plane (a billboard). */
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useTexture } from "@react-three/drei";
import * as THREE from "three";

export const C = {
  deep: "#06452F", emerald: "#078443", green2: "#0B6B43", mint: "#EAF7EF", gold: "#E5A927", white: "#FFFFFF",
};

/** Shared motion inputs: whether to animate, and the hero's scroll progress (0 at top, 1 when scrolled past). */
export interface MotionRefs { animate: boolean; scroll: MutableRefObject<number> }

/** A canvas texture that is disposed when the component unmounts or the drawing changes. */
function useCanvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void, deps: unknown[]) {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d")!;
    draw(ctx);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

/* ---------- Floating island platform ---------- */
export function Platform() {
  const rim = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => { if (rim.current) rim.current.emissiveIntensity = 1.1 + Math.sin(clock.elapsedTime * 1.6) * 0.35; });
  return (
    <group position={[0, -1.55, 0]}>
      {/* top disc */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[2.05, 2.15, 0.28, 64]} />
        <meshStandardMaterial color={C.green2} roughness={0.45} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.145, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.02, 64]} />
        <meshStandardMaterial color="#0E7D4E" roughness={0.35} metalness={0.1} />
      </mesh>
      {/* glowing rim */}
      <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.05, 0.035, 12, 96]} />
        <meshStandardMaterial ref={rim} color="#3BD38A" emissive="#2BC47A" emissiveIntensity={1.2} toneMapped={false} />
      </mesh>
      {/* inner ring detail */}
      <mesh position={[0, 0.152, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.45, 1.5, 64]} />
        <meshBasicMaterial color={C.gold} transparent opacity={0.55} toneMapped={false} />
      </mesh>
      {/* island underside */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[2.1, 0.9, 0.95, 48, 1]} />
        <meshStandardMaterial color="#0A5C3B" emissive="#06452F" emissiveIntensity={0.55} roughness={0.75} metalness={0.05} />
      </mesh>
      <mesh position={[0, -1.25, 0]}>
        <coneGeometry args={[0.9, 0.45, 32]} />
        <meshStandardMaterial color="#084C32" emissive="#06452F" emissiveIntensity={0.45} roughness={0.9} />
      </mesh>
    </group>
  );
}

/* ---------- Soft contact shadow under the mascot ---------- */
export function ContactShadow({ y, mascot }: { y: number; mascot: MutableRefObject<THREE.Group | null> }) {
  const tex = useCanvasTexture(128, 128, (ctx) => {
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    g.addColorStop(0, "rgba(0,20,12,0.75)"); g.addColorStop(1, "rgba(0,20,12,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  }, []);
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current || !mascot.current) return;
    const lift = mascot.current.position.y; // 0..~0.12
    const s = 1 - lift * 1.2;
    ref.current.scale.set(s, s, 1);
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.65 - lift * 1.5;
  });
  return (
    <mesh ref={ref} position={[0, y, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[2.2, 1.1]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} opacity={0.65} />
    </mesh>
  );
}

/* ---------- Mascot billboard ---------- */
export function Mascot({ src, motion, groupRef }: { src: string; motion: MotionRefs; groupRef: MutableRefObject<THREE.Group | null> }) {
  const tex = useTexture(src);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const h = 3.1, w = h * (tex.image ? (tex.image as HTMLImageElement).width / (tex.image as HTMLImageElement).height : 0.78);
  const [hover, setHover] = useState(false);
  useFrame(({ clock }, dt) => {
    const g = groupRef.current; if (!g) return;
    if (!motion.animate) { g.position.y = 0; return; }
    const t = clock.elapsedTime;
    g.position.y = 0.06 + Math.sin(t * 1.3) * 0.06;
    const targetS = hover ? 1.035 : 1;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, targetS, 6, dt));
    g.rotation.z = Math.sin(t * 0.9) * 0.015;
  });
  return (
    <group ref={groupRef}>
      <mesh position={[0, -1.4 + h / 2, 0.25]} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={tex} transparent alphaTest={0.4} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/* ---------- Orbit rings with travelling lights ---------- */
function Orbit({ r, tilt, color, speed, phase, dots }: { r: number; tilt: [number, number, number]; color: string; speed: number; phase: number; dots: number }) {
  const group = useRef<THREE.Group>(null);
  const dotRefs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + phase;
    dotRefs.current.forEach((m, i) => {
      if (!m) return;
      const a = t + (i / dots) * Math.PI * 2;
      m.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
    });
  });
  return (
    <group ref={group} rotation={tilt}>
      <mesh>
        <torusGeometry args={[r, 0.012, 8, 160]} />
        <meshBasicMaterial color={color} transparent opacity={0.55} toneMapped={false} />
      </mesh>
      {Array.from({ length: dots }, (_, i) => (
        <mesh key={i} ref={(m) => { dotRefs.current[i] = m; }}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

export function OrbitRings() {
  return (
    <group position={[0, -0.2, -0.4]}>
      <Orbit r={3.05} tilt={[1.32, 0.18, 0]} color="#3BD38A" speed={0.25} phase={0} dots={3} />
      <Orbit r={3.5} tilt={[1.42, -0.22, 0.12]} color={C.gold} speed={-0.18} phase={1.4} dots={2} />
    </group>
  );
}

/* ---------- Gold stars ---------- */
const starShape = (() => {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? 0.42 : 1;
    const x = Math.cos(a) * rr, y = Math.sin(a) * rr;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  s.closePath();
  return s;
})();

export function Stars({ items, motion }: { items: [number, number, number, number][]; motion: MotionRefs }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const geo = useMemo(() => new THREE.ExtrudeGeometry(starShape, { depth: 0.25, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 2 }), []);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame(({ clock }) => {
    if (!motion.animate) return;
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => { if (m) { m.rotation.y = t * 0.6 + i; m.position.y = items[i][1] + Math.sin(t * 1.4 + i * 1.7) * 0.08; } });
  });
  return (
    <>
      {items.map(([x, y, z, s], i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m; }} geometry={geo} position={[x, y, z]} scale={s}>
          <meshStandardMaterial color={C.gold} emissive="#8a5a00" emissiveIntensity={0.35} metalness={0.6} roughness={0.25} />
        </mesh>
      ))}
    </>
  );
}

/* ---------- Floating program card ---------- */
export interface CardSpec { id: "sat" | "ielts" | "english"; title: string; sub: string; img: string; pos: [number, number, number]; phase: number; badge?: string }

export function ProgramCard({ spec, motion, interactive, onSelect }: { spec: CardSpec; motion: MotionRefs; interactive: boolean; onSelect: (id: CardSpec["id"]) => void }) {
  const art = useTexture(spec.img);
  art.colorSpace = THREE.SRGBColorSpace;
  const label = useCanvasTexture(512, 200, (ctx) => {
    ctx.clearRect(0, 0, 512, 200);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 54px Manrope, Inter, system-ui, sans-serif";
    ctx.textBaseline = "top";
    ctx.fillText(spec.title, 20, 18, 480);
    ctx.fillStyle = "rgba(234,247,239,.82)";
    ctx.font = "500 30px Inter, system-ui, sans-serif";
    wrap(ctx, spec.sub, 20, 88, 480, 36, 2);
    if (spec.badge) {
      ctx.font = "700 20px Inter, system-ui, sans-serif";
      const w = ctx.measureText(spec.badge).width + 24;
      ctx.fillStyle = "rgba(229,169,39,.95)"; roundRect(ctx, 20, 162, w, 32, 16); ctx.fill();
      ctx.fillStyle = "#14231C"; ctx.fillText(spec.badge, 32, 168);
    }
  }, [spec.title, spec.sub, spec.badge]);
  const ref = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  useFrame(({ clock }, dt) => {
    const g = ref.current; if (!g) return;
    const t = clock.elapsedTime + spec.phase;
    const [x, y, z] = spec.pos;
    if (motion.animate) {
      g.position.set(x + Math.sin(t * 0.5) * 0.05, y + Math.sin(t * 0.9) * 0.12, z);
      g.rotation.y = -x * 0.07 + Math.sin(t * 0.6) * 0.06;
      g.rotation.x = Math.sin(t * 0.7) * 0.04;
    } else { g.position.set(x, y, z); g.rotation.set(0, -x * 0.07, 0); }
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, hover ? 1.07 : 1, 8, dt));
  });
  return (
    <group ref={ref} position={spec.pos}
      onPointerOver={interactive ? (e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; } : undefined}
      onPointerOut={interactive ? () => { setHover(false); document.body.style.cursor = ""; } : undefined}
      onClick={interactive ? (e) => { e.stopPropagation(); onSelect(spec.id); } : undefined}>
      <RoundedBox args={[2.2, 1.3, 0.08]} radius={0.12} smoothness={4}>
        <meshStandardMaterial color={hover ? "#0E7D4E" : C.green2} transparent opacity={0.9} roughness={0.25} metalness={0.2} />
      </RoundedBox>
      {/* edge glow */}
      <RoundedBox args={[2.26, 1.36, 0.04]} radius={0.14} smoothness={4} position={[0, 0, -0.03]}>
        <meshBasicMaterial color={hover ? C.gold : "#3BD38A"} transparent opacity={hover ? 0.9 : 0.45} toneMapped={false} />
      </RoundedBox>
      <mesh position={[-0.66, 0.02, 0.05]}>
        <planeGeometry args={[0.78, 0.82 * ((art.image as HTMLImageElement)?.height ?? 1) / ((art.image as HTMLImageElement)?.width ?? 1)]} />
        <meshBasicMaterial map={art} transparent alphaTest={0.3} toneMapped={false} />
      </mesh>
      <mesh position={[0.4, 0, 0.05]}>
        <planeGeometry args={[1.32, 0.515]} />
        <meshBasicMaterial map={label} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ---------- SAT objects: calculator, books, graph card ---------- */
export function SatObjects({ position, motion }: { position: [number, number, number]; motion: MotionRefs }) {
  const calc = useRef<THREE.Group>(null), book = useRef<THREE.Group>(null), graph = useRef<THREE.Mesh>(null);
  const graphTex = useCanvasTexture(256, 200, (ctx) => {
    ctx.fillStyle = "#F5F8F6"; roundRect(ctx, 0, 0, 256, 200, 22); ctx.fill();
    ctx.strokeStyle = "#DCEAE1"; ctx.lineWidth = 2;
    for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(i * 32, 16); ctx.lineTo(i * 32, 184); ctx.stroke(); }
    for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(16, i * 32); ctx.lineTo(240, i * 32); ctx.stroke(); }
    ctx.strokeStyle = "#078443"; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath();
    ctx.moveTo(26, 170); ctx.bezierCurveTo(90, 160, 130, 110, 228, 34); ctx.stroke();
    ctx.fillStyle = "#E5A927"; ctx.beginPath(); ctx.arc(228, 34, 10, 0, Math.PI * 2); ctx.fill();
  }, []);
  useFrame(({ clock }) => {
    if (!motion.animate) return;
    const t = clock.elapsedTime;
    if (calc.current) { calc.current.rotation.y = 0.5 + Math.sin(t * 0.6) * 0.35; calc.current.position.y = Math.sin(t * 1.1) * 0.08; }
    if (book.current) book.current.rotation.z = -0.12 + Math.sin(t * 0.8) * 0.06;
    if (graph.current) graph.current.position.y = 0.95 + Math.sin(t * 1.2 + 1) * 0.07;
  });
  const keys = useMemo(() => Array.from({ length: 12 }, (_, i) => [((i % 3) - 1) * 0.13, -0.08 - Math.floor(i / 3) * 0.12] as const), []);
  return (
    <group position={position}>
      <group ref={calc} rotation={[0.15, 0.5, 0.08]}>
        <RoundedBox args={[0.5, 0.72, 0.09]} radius={0.05} smoothness={3}><meshStandardMaterial color={C.green2} roughness={0.4} /></RoundedBox>
        <mesh position={[0, 0.2, 0.05]}><planeGeometry args={[0.38, 0.15]} /><meshStandardMaterial color="#CFEBDC" emissive="#9fd9bb" emissiveIntensity={0.25} /></mesh>
        {keys.map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.055]}><boxGeometry args={[0.1, 0.08, 0.025]} /><meshStandardMaterial color={i === 11 ? C.gold : "#F5F8F6"} roughness={0.5} /></mesh>
        ))}
      </group>
      <group ref={book} position={[0.55, -0.42, 0.1]}>
        <mesh><boxGeometry args={[0.62, 0.12, 0.44]} /><meshStandardMaterial color={C.emerald} roughness={0.5} /></mesh>
        <mesh position={[0.02, 0.005, 0]}><boxGeometry args={[0.58, 0.09, 0.42]} /><meshStandardMaterial color="#FDFBF3" roughness={0.9} /></mesh>
        <mesh position={[0.04, 0.13, 0.02]} rotation={[0, 0.25, 0]}><boxGeometry args={[0.56, 0.11, 0.4]} /><meshStandardMaterial color={C.deep} roughness={0.5} /></mesh>
      </group>
      <mesh ref={graph} position={[0.62, 0.95, -0.1]} rotation={[0, -0.3, 0.05]}>
        <planeGeometry args={[0.62, 0.48]} />
        <meshBasicMaterial map={graphTex} transparent toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/* ---------- IELTS objects: headphones, microphone, band medal ---------- */
export function IeltsObjects({ position, motion }: { position: [number, number, number]; motion: MotionRefs }) {
  const phones = useRef<THREE.Group>(null), mic = useRef<THREE.Group>(null), medal = useRef<THREE.Group>(null);
  const glow = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }) => {
    if (!motion.animate) return;
    const t = clock.elapsedTime;
    if (phones.current) { phones.current.position.y = 0.2 + Math.sin(t * 1.1) * 0.1; phones.current.rotation.y = Math.sin(t * 0.5) * 0.3; }
    if (mic.current) mic.current.rotation.y = Math.sin(t * 0.7) * 0.25;
    if (medal.current) medal.current.rotation.y = t * 0.8;
    if (glow.current) glow.current.emissiveIntensity = 0.35 + (Math.sin(t * 2) + 1) * 0.2;
  });
  return (
    <group position={position}>
      <group ref={phones} position={[0, 0.2, 0]} rotation={[0.1, 0, 0]}>
        <mesh><torusGeometry args={[0.36, 0.045, 12, 40, Math.PI]} /><meshStandardMaterial color={C.green2} roughness={0.35} metalness={0.2} /></mesh>
        {[-1, 1].map((s) => (
          <group key={s} position={[0.36 * s, -0.04, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.15, 0.15, 0.13, 24]} /><meshStandardMaterial color={C.deep} roughness={0.4} /></mesh>
            <mesh position={[-0.07 * s, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.12, 0.12, 0.03, 24]} /><meshStandardMaterial color={C.gold} metalness={0.6} roughness={0.3} /></mesh>
          </group>
        ))}
      </group>
      <group ref={mic} position={[-0.75, -0.45, 0.15]}>
        <mesh position={[0, 0.22, 0]}><capsuleGeometry args={[0.11, 0.16, 6, 16]} /><meshStandardMaterial color="#C9D3CE" metalness={0.7} roughness={0.35} /></mesh>
        <mesh position={[0, -0.05, 0]}><cylinderGeometry args={[0.025, 0.025, 0.3, 10]} /><meshStandardMaterial color={C.green2} /></mesh>
        <mesh position={[0, -0.21, 0]}><cylinderGeometry args={[0.14, 0.16, 0.04, 24]} /><meshStandardMaterial color={C.green2} /></mesh>
      </group>
      <group ref={medal} position={[0.72, -0.5, 0.2]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.19, 0.19, 0.05, 32]} /><meshStandardMaterial ref={glow} color={C.gold} emissive="#a8740a" emissiveIntensity={0.4} metalness={0.7} roughness={0.25} /></mesh>
        <mesh position={[0, 0, 0.03]}><torusGeometry args={[0.15, 0.015, 8, 32]} /><meshStandardMaterial color="#FFF3C9" metalness={0.5} roughness={0.3} /></mesh>
      </group>
    </group>
  );
}

/* ---------- English objects: ABC blocks, globe, book ---------- */
function Letter({ ch, color }: { ch: string; color: string }) {
  const tex = useCanvasTexture(128, 128, (ctx) => {
    ctx.fillStyle = color; ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "#FFFFFF"; roundRect(ctx, 10, 10, 108, 108, 16); ctx.fill();
    ctx.fillStyle = color; ctx.font = "800 78px Manrope, Inter, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(ch, 64, 70);
  }, [ch, color]);
  return <meshStandardMaterial map={tex} roughness={0.5} />;
}

export function EnglishObjects({ position, motion }: { position: [number, number, number]; motion: MotionRefs }) {
  const blocks = useRef<(THREE.Mesh | null)[]>([]), globe = useRef<THREE.Group>(null);
  const letters: [string, string, [number, number, number]][] = [["A", C.emerald, [-0.34, 0, 0]], ["B", C.gold, [0.02, 0, 0.05]], ["C", C.green2, [-0.15, 0.36, 0.02]]];
  useFrame(({ clock }) => {
    if (!motion.animate) return;
    const t = clock.elapsedTime;
    blocks.current.forEach((m, i) => { if (m) { m.position.y = letters[i][2][1] + Math.sin(t * 1.3 + i * 1.1) * 0.06; m.rotation.y = 0.3 + Math.sin(t * 0.7 + i) * 0.25; } });
    if (globe.current) globe.current.rotation.y = t * 0.35;
  });
  return (
    <group position={position}>
      {letters.map(([ch, col, p], i) => (
        <mesh key={ch} ref={(m) => { blocks.current[i] = m; }} position={p}>
          <boxGeometry args={[0.32, 0.32, 0.32]} />
          <Letter ch={ch} color={col} />
        </mesh>
      ))}
      <group ref={globe} position={[0.62, 0.15, -0.1]} rotation={[0.35, 0, 0.2]}>
        <mesh><sphereGeometry args={[0.3, 32, 24]} /><meshStandardMaterial color={C.emerald} roughness={0.45} /></mesh>
        <mesh><sphereGeometry args={[0.305, 16, 12]} /><meshBasicMaterial color="#A7E8C6" wireframe transparent opacity={0.35} /></mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.42, 0.018, 8, 48]} /><meshStandardMaterial color={C.gold} metalness={0.6} roughness={0.3} /></mesh>
      </group>
      <group position={[0.25, -0.38, 0.15]} rotation={[0.35, -0.2, 0]}>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.17 * s, 0, 0]} rotation={[0, 0, -0.12 * s]}><boxGeometry args={[0.34, 0.03, 0.42]} /><meshStandardMaterial color="#FDFBF3" roughness={0.9} /></mesh>
        ))}
        <mesh position={[0, -0.03, 0]}><boxGeometry args={[0.72, 0.03, 0.46]} /><meshStandardMaterial color={C.green2} /></mesh>
      </group>
    </group>
  );
}

/* ---------- helpers ---------- */
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number, maxLines: number) {
  const words = text.split(" "); let line = "", n = 0;
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxW && line) {
      if (++n === maxLines) { ctx.fillText(line + "…", x, y); return; }
      ctx.fillText(line, x, y); y += lh; line = w;
    } else line = test;
  }
  ctx.fillText(line, x, y);
}
