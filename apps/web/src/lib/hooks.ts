import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { fmtDate, type Lang, type L3 } from "@sat1600/shared";

/** Translation helpers bound to the current language. */
export function useT() {
  const { t, i18n } = useTranslation();
  const lang = (i18n.language || "en") as Lang;
  const l3 = (o: L3 | string) => (typeof o === "string" ? o : o[lang] || o.en);
  const date = (d: Date | number | string, o?: Intl.DateTimeFormatOptions) => fmtDate(d, lang, o);
  return { t, lang, l3, date };
}

/** Sets document.title for each screen. */
export function useTitle(title: string) {
  useEffect(() => { document.title = title ? `${title} — SAT1600` : "SAT1600"; }, [title]);
}

/** setInterval that always calls the latest callback. */
export function useInterval(fn: () => void, ms: number | null) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    if (ms == null) return;
    const id = setInterval(() => ref.current(), ms);
    return () => clearInterval(id);
  }, [ms]);
}

/** Current time that refreshes every `ms` milliseconds. */
export function useNow(ms = 60000) {
  const [now, setNow] = useState(Date.now());
  useInterval(() => setNow(Date.now()), ms);
  return now;
}

export const greetingKey = (h = new Date().getHours()) => (h < 12 ? "g_morning" : h < 18 ? "g_afternoon" : "g_evening");
