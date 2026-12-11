/* Shared pieces for the account screens and the app header. */
import type { AppNotice } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const TEST_NAME: Record<string, string> = { full: "full_sat", math: "math_only", rw: "rw_only" };

export function Avatar({ name, src, size = 96, className }: { name: string; src?: string; size?: number; className?: string }) {
  return src ? <img src={src} alt="" width={size} height={size} className={cn("shrink-0 rounded-full object-cover", className)} style={{ width: size, height: size }} />
    : <span className={cn("grid shrink-0 place-items-center rounded-full bg-green font-display font-extrabold text-white", className)} style={{ width: size, height: size, fontSize: size * 0.4 }} aria-hidden>{(name.trim()[0] || "S").toUpperCase()}</span>;
}

/** Today 7:00 PM, Yesterday 9:26 PM, or a date. */
export function useWhen() {
  const { t, date } = useT();
  return (at: number) => {
    const d = new Date(at), n = new Date(), y = new Date(); y.setDate(n.getDate() - 1);
    const time = date(at, { hour: "numeric", minute: "2-digit" });
    if (d.toDateString() === n.toDateString()) return `${t("today")}, ${time}`;
    if (d.toDateString() === y.toDateString()) return `${t("nt_yesterday")}, ${time}`;
    return date(at, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  };
}
export function useNoticeText() {
  const { t, lang } = useT();
  return (n: AppNotice) => {
    if (n.text) return { title: n.text.title[lang]?.trim() || n.text.title.en, desc: n.text.body[lang]?.trim() || n.text.body.en };
    const v = { ...n.vars, ...(n.vars?.t ? { t: t(TEST_NAME[n.vars.t as string] || "full_sat") } : {}) };
    return { title: t(n.key, v), desc: t(n.key + "_d", v) };
  };
}
