/* The official Desmos graphing calculator, as on the Digital SAT.
   Each calculator keeps its graph while the student switches tabs or questions (state kept per id for this visit).
   If Desmos can't load (offline or blocked), the fallback shows SAT1600's own tool with a note. */
import { isDark, useTheme } from "@/lib/theme";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Info, Loader2, WifiOff } from "lucide-react";
import { desmosAllowed } from "@sat1600/shared";
import { desmosLang, loadDesmos, type DesmosCalculator } from "@/lib/desmos";
import { useT } from "@/lib/hooks";
import { kv } from "@/lib/store";
import { cn } from "@/lib/utils";

const saved = new Map<string, unknown>();

export function DesmosCalc({ id, className, fallback, onChange, onReady, compact, force }: {
  id: string; className?: string; fallback?: ReactNode; compact?: boolean; /** Admin test launch: ignores the access switches. */ force?: boolean;
  onChange?: (c: DesmosCalculator) => void; onReady?: (c: DesmosCalculator) => void;
}) {
  const { t, lang } = useT();
  const { dark } = useTheme();
  const el = useRef<HTMLDivElement>(null), calc = useRef<DesmosCalculator | null>(null);
  const cb = useRef({ onChange, onReady }); cb.current = { onChange, onReady };
  const [st, setSt] = useState<"load" | "ok" | "err">("load");
  const langRef = useRef(lang); langRef.current = lang;
  /* Admins can turn Desmos off for practice or for exams (W-A21). Exams and mock tests follow the exam switch. */
  const allowed = force || desmosAllowed(kv, /^(exam|mock)/.test(id) ? "exam" : "practice");

  useEffect(() => {
    if (!allowed) return;
    let alive = true;
    loadDesmos().then((D) => {
      if (!alive || !el.current) return;
      const c = D.GraphingCalculator(el.current, {
        keypad: true, expressions: true, settingsMenu: !compact, zoomButtons: true, border: false,
        expressionsTopbar: true, language: desmosLang(langRef.current), autosize: true, invertedColors: isDark(),
      });
      const s = saved.get(id); if (s) c.setState(s);
      c.observeEvent("change", () => { saved.set(id, c.getState()); cb.current.onChange?.(c); });
      calc.current = c; setSt("ok"); cb.current.onReady?.(c); cb.current.onChange?.(c);
    }).catch(() => { if (alive) setSt("err"); });
    return () => {
      alive = false;
      const c = calc.current;
      if (c) { saved.set(id, c.getState()); c.destroy(); calc.current = null; }
    };
  }, [id, compact, allowed]);

  useEffect(() => { calc.current?.updateSettings({ language: desmosLang(lang) }); }, [lang, st]);
  // keep the graph filling its box when a panel is dragged wider or narrower
  useEffect(() => {
    const box = el.current;
    if (!box || st !== "ok" || typeof ResizeObserver === "undefined") return;
    let raf = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => calc.current?.resize()); });
    ro.observe(box);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [st]);
  useEffect(() => { calc.current?.updateSettings({ invertedColors: dark }); }, [dark, st]);

  if (!allowed) return (
    <div className="min-w-0">
      <p role="status" className="mb-2 flex items-start gap-2 rounded-lg bg-warn-bg px-3 py-2 text-xs"><Info className="mt-0.5 size-3.5 shrink-0" />{t("dsm_off")}</p>
      {fallback}
    </div>
  );
  if (st === "err") return (
    <div className="min-w-0">
      <p role="status" className="mb-2 flex items-start gap-2 rounded-lg bg-warn-bg px-3 py-2 text-xs"><WifiOff className="mt-0.5 size-3.5 shrink-0" />{t("dsm_fail")}</p>
      {fallback}
    </div>
  );
  return (
    <div className={cn("relative min-w-0 overflow-hidden rounded-xl border border-line bg-surface", className || "h-[420px]")}>
      <div ref={el} className="absolute inset-0" data-desmos={id} aria-label={t("dsm_aria")} />
      {st === "load" && <div role="status" className="absolute inset-0 grid place-items-center bg-surface text-sm text-ink-2"><span className="flex items-center gap-2"><Loader2 className="size-4 animate-spin" />{t("dsm_loading")}</span></div>}
    </div>
  );
}
