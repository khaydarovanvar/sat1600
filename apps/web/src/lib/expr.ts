/* Small, safe expression parser for the graphing tool. No eval: input is tokenised and compiled to closures.
   Supports numbers, x, + − × ÷ ^, brackets, implicit multiplication (2x, (x-2)(x+4)), pi, e and
   sqrt, abs, sin, cos, tan, ln, log. Accepts "y = …" or a bare expression. */
type Fn = (x: number) => number;
type Tok = { t: "n"; v: number } | { t: "x" } | { t: "op"; v: string } | { t: "f"; v: string } | { t: "(" } | { t: ")" };

const FUNCS: Record<string, (v: number) => number> = {
  sqrt: Math.sqrt, abs: Math.abs, sin: Math.sin, cos: Math.cos, tan: Math.tan, ln: Math.log, log: Math.log10,
};

function tokenize(src: string): Tok[] {
  const s = src.replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/²/g, "^2").replace(/³/g, "^3").replace(/π/g, "pi").toLowerCase();
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const v = Number(s.slice(i, j)); if (!Number.isFinite(v)) throw new Error("number"); out.push({ t: "n", v }); i = j; continue;
    }
    if (/[a-z]/.test(c)) {
      let j = i; while (j < s.length && /[a-z]/.test(s[j])) j++;
      let w = s.slice(i, j); i = j;
      while (w) {
        const f = Object.keys(FUNCS).find((k) => w.startsWith(k));
        if (f) { out.push({ t: "f", v: f }); w = w.slice(f.length); continue; }
        if (w.startsWith("pi")) { out.push({ t: "n", v: Math.PI }); w = w.slice(2); continue; }
        if (w[0] === "x") { out.push({ t: "x" }); w = w.slice(1); continue; }
        if (w[0] === "e") { out.push({ t: "n", v: Math.E }); w = w.slice(1); continue; }
        throw new Error("name");
      }
      continue;
    }
    if ("+-*/^".includes(c)) { out.push({ t: "op", v: c }); i++; continue; }
    if (c === "(" || c === "[") { out.push({ t: "(" }); i++; continue; }
    if (c === ")" || c === "]") { out.push({ t: ")" }); i++; continue; }
    throw new Error("char");
  }
  // Implicit multiplication: 2x, 2(, )(, x(, )x, )2, x2 is not allowed.
  const res: Tok[] = [];
  for (const tk of out) {
    const p = res[res.length - 1];
    const endsVal = p && (p.t === "n" || p.t === "x" || p.t === ")");
    const startsVal = tk.t === "n" || tk.t === "x" || tk.t === "(" || tk.t === "f";
    if (endsVal && startsVal && !(p.t === "x" && tk.t === "n")) res.push({ t: "op", v: "*" });
    res.push(tk);
  }
  return res;
}

function parse(toks: Tok[]): Fn {
  let i = 0;
  const peek = () => toks[i];
  const isOp = (v: string) => { const p = peek(); return p?.t === "op" && p.v === v; };
  function expr(): Fn {
    let a = term();
    while (isOp("+") || isOp("-")) { const o = (toks[i++] as { v: string }).v, l = a, r = term(); a = o === "+" ? (x) => l(x) + r(x) : (x) => l(x) - r(x); }
    return a;
  }
  function term(): Fn {
    let a = unary();
    while (isOp("*") || isOp("/")) { const o = (toks[i++] as { v: string }).v, l = a, r = unary(); a = o === "*" ? (x) => l(x) * r(x) : (x) => l(x) / r(x); }
    return a;
  }
  function unary(): Fn {
    if (isOp("-")) { i++; const a = unary(); return (x) => -a(x); }
    if (isOp("+")) { i++; return unary(); }
    return power();
  }
  function power(): Fn {
    const b = atom();
    if (isOp("^")) { i++; const e = unary(); return (x) => Math.pow(b(x), e(x)); }
    return b;
  }
  function atom(): Fn {
    const tk = toks[i++];
    if (!tk) throw new Error("end");
    if (tk.t === "n") { const v = tk.v; return () => v; }
    if (tk.t === "x") return (x) => x;
    if (tk.t === "f") {
      const f = FUNCS[tk.v], a = atom();
      return (x) => f(a(x));
    }
    if (tk.t === "(") { const a = expr(); if (toks[i++]?.t !== ")") throw new Error("bracket"); return a; }
    throw new Error("token");
  }
  const f = expr();
  if (i !== toks.length) throw new Error("trailing");
  return f;
}

export type Compiled = { ok: true; f: Fn; usesX: boolean } | { ok: false };

/** Compiles "y = …", "f(x) = …" or a bare expression. */
export function compile(src: string): Compiled {
  let s = src.trim();
  if (!s) return { ok: false };
  const m = s.match(/^(?:y|f\(x\)|g\(x\))\s*=\s*(.+)$/i);
  if (m) s = m[1];
  else if (s.includes("=")) return { ok: false };
  try {
    const toks = tokenize(s);
    if (!toks.length) return { ok: false };
    return { ok: true, f: parse(toks), usesX: toks.some((t) => t.t === "x") };
  } catch {
    return { ok: false };
  }
}

/** Roots of f in [a, b] by sampling and bisection. */
export function roots(f: Fn, a: number, b: number, n = 800): number[] {
  const out: number[] = [];
  let px = a, py = f(a);
  for (let k = 1; k <= n; k++) {
    const x = a + ((b - a) * k) / n, y = f(x);
    if (Number.isFinite(py) && Number.isFinite(y)) {
      if (py === 0) out.push(px);
      else if (py * y < 0 && Math.abs(py - y) < 1e6) {
        let lo = px, hi = x, flo = py;
        for (let it = 0; it < 60; it++) { const mid = (lo + hi) / 2, fm = f(mid); if (flo * fm <= 0) hi = mid; else { lo = mid; flo = fm; } }
        out.push((lo + hi) / 2);
      }
    }
    px = x; py = y;
  }
  return out.map((r) => (Math.abs(r - Math.round(r)) < 1e-7 ? Math.round(r) : r)).filter((r, i, arr) => i === 0 || Math.abs(r - arr[i - 1]) > 1e-6);
}

/** Lowest or highest turning points (local minima/maxima) in [a, b]. */
export function extrema(f: Fn, a: number, b: number, n = 800): { x: number; y: number; kind: "min" | "max" }[] {
  const out: { x: number; y: number; kind: "min" | "max" }[] = [];
  const h = (b - a) / n;
  for (let k = 1; k < n; k++) {
    const x0 = a + (k - 1) * h, x1 = a + k * h, x2 = a + (k + 1) * h, y0 = f(x0), y1 = f(x1), y2 = f(x2);
    if (![y0, y1, y2].every(Number.isFinite)) continue;
    if ((y1 < y0 && y1 <= y2) || (y1 > y0 && y1 >= y2)) {
      const kind = y1 < y0 ? "min" : "max";
      let lo = x0, hi = x2;
      for (let it = 0; it < 80; it++) {
        const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
        if (kind === "min" ? f(m1) < f(m2) : f(m1) > f(m2)) hi = m2; else lo = m1;
      }
      const x = (lo + hi) / 2;
      out.push({ x: Math.abs(x - Math.round(x)) < 1e-6 ? Math.round(x) : x, y: f(x), kind });
    }
  }
  return out;
}

export const fmtNum = (v: number) => {
  if (!Number.isFinite(v)) return "—";
  const r = Math.round(v * 1000) / 1000;
  return (Object.is(r, -0) ? 0 : r).toString().replace("-", "−");
};
