import { useState } from "react";

export type SceneQuality = "high" | "low" | "off";

interface NavHints { deviceMemory?: number; connection?: { saveData?: boolean } }

let cached: SceneQuality | null = null;

/** Decide once per page load whether the 3D hero should run, and how heavily.
 *  "off": no WebGL, data saver on, or a very low-memory device, so the static image is used.
 *  "low": touch or small screens, so lower pixel ratio and no pointer parallax.
 *  The test canvas's context is released straight away. */
export function detectSceneQuality(): SceneQuality {
  if (cached) return cached;
  if (typeof window === "undefined") return "off";
  const nav = navigator as Navigator & NavHints;
  let gl: WebGLRenderingContext | WebGL2RenderingContext | null = null;
  try {
    const c = document.createElement("canvas");
    gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
  } catch { gl = null; }
  if (!gl) return (cached = "off");
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  if (nav.connection?.saveData || (nav.deviceMemory !== undefined && nav.deviceMemory < 2)) return (cached = "off");
  const coarse = window.matchMedia?.("(pointer: coarse)").matches;
  const small = window.innerWidth < 768;
  return (cached = coarse || small || (nav.deviceMemory !== undefined && nav.deviceMemory < 4) ? "low" : "high");
}

export function useWebGLSupport(): SceneQuality {
  const [q] = useState(detectSceneQuality);
  return q;
}
