import { useState } from "react";
import { useT } from "@/lib/hooks";

const KEYS = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "(", ")", "C", "⌫", "+", "="];

/** Basic calculator. The full product embeds the official Desmos calculator instead. */
export function Calculator() {
  const { t } = useT();
  const [x, setX] = useState("");
  const evaluate = () => {
    const s = x.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
    if (!/^[0-9+\-*/().\s]*$/.test(s) || !s.trim()) { setX("Error"); return; }
    try {
      // Only digits, operators, dots and brackets reach this point.
      const v = Function(`"use strict";return (${s})`)() as number;
      setX(Number.isFinite(v) ? String(+v.toFixed(10)) : "Error");
    } catch { setX("Error"); }
  };
  const press = (k: string) => {
    if (k === "C") setX("");
    else if (k === "⌫") setX((v) => (v === "Error" ? "" : v.slice(0, -1)));
    else if (k === "=") evaluate();
    else setX((v) => (v === "Error" ? "" : v) + k);
  };
  return (
    <div>
      <input aria-label={t("calc")} value={x} inputMode="decimal" autoComplete="off"
        onChange={(e) => setX(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") evaluate(); }}
        className="mb-2 h-11 w-full rounded-xl border-[1.5px] border-line-2 px-3 text-right text-lg font-bold" />
      <div className="grid grid-cols-4 gap-1.5">
        {KEYS.map((k) => (
          <button key={k} type="button" onClick={() => press(k)} className="h-10 rounded-lg border border-line bg-canvas text-[15px] font-bold hover:bg-mint">{k}</button>
        ))}
      </div>
      <p className="mt-2.5 text-xs text-ink-2">{t("desmos_note")}</p>
    </div>
  );
}
