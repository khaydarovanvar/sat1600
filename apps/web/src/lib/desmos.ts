/* Loads the official Desmos calculator API (the calculator used on the Digital SAT).
   The API key is a public client key: Desmos expects it in page source and limits it by domain. */
export const DESMOS_KEY = "9258606a48d5420c912bbee7ac5e69bf";
const SRC = `https://www.desmos.com/api/v1.12/calculator.js?apiKey=${DESMOS_KEY}&lang=ru`;

export type DesmosExpr = { id?: string; type?: string; latex?: string; color?: string; hidden?: boolean };
export type DesmosCalculator = {
  getState(): unknown;
  setState(s: unknown, o?: { allowUndo?: boolean }): void;
  setBlank(): void;
  setExpression(e: DesmosExpr): void;
  setExpressions(e: DesmosExpr[]): void;
  getExpressions(): DesmosExpr[];
  updateSettings(s: Record<string, unknown>): void;
  setMathBounds(b: { left: number; right: number; bottom: number; top: number }): void;
  observeEvent(name: string, cb: () => void): void;
  unobserveEvent(name: string): void;
  resize(): void;
  destroy(): void;
  graphpaperBounds?: { mathCoordinates: { left: number; right: number; top: number; bottom: number } };
};
type DesmosApi = {
  GraphingCalculator(el: HTMLElement, o?: Record<string, unknown>): DesmosCalculator;
  ScientificCalculator(el: HTMLElement, o?: Record<string, unknown>): DesmosCalculator;
  supportedLanguages?: string[];
};
declare global { interface Window { Desmos?: DesmosApi } }

let loading: Promise<DesmosApi> | null = null;

/** Adds the Desmos script once. Rejects when offline, blocked or slower than 20 s, so callers can fall back. */
export function loadDesmos(): Promise<DesmosApi> {
  if (window.Desmos) return Promise.resolve(window.Desmos);
  if (loading) return loading;
  loading = new Promise<DesmosApi>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SRC; s.async = true;
    const timer = window.setTimeout(() => fail(new Error("timeout")), 20000);
    function fail(e: Error) { window.clearTimeout(timer); s.remove(); loading = null; reject(e); }
    s.onload = () => { window.clearTimeout(timer); if (window.Desmos) resolve(window.Desmos); else fail(new Error("no Desmos")); };
    s.onerror = () => fail(new Error("load failed"));
    document.head.appendChild(s);
  });
  return loading;
}

/** Desmos has Russian; Uzbek is not offered by Desmos, so it uses English. */
export const desmosLang = (lang: string) => (lang === "ru" ? "ru" : "en");

/** Turns the LaTeX Desmos stores into the plain text our expression parser reads. */
export function latexToPlain(l: string) {
  let s = l.replace(/\\left|\\right/g, "").replace(/\\cdot|\\times/g, "*").replace(/\\pi/g, "pi").replace(/\\ /g, " ")
    .replace(/\\operatorname\{([a-z]+)\}/g, "$1").replace(/\\(sin|cos|tan|ln|log)/g, "$1");
  for (let k = 0; k < 6; k++) {
    s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "(($1)/($2))").replace(/\\sqrt\{([^{}]*)\}/g, "sqrt($1)")
      .replace(/\^\{([^{}]*)\}/g, "^($1)").replace(/\|([^|]*)\|/g, "abs($1)");
  }
  return s.replace(/[{}]/g, (c) => (c === "{" ? "(" : ")")).replace(/\\/g, "");
}
