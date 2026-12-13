/* Pieces shared by the exam lobby (AI-01), instructions & check (AI-02) and the exam screens. */
import { AlertTriangle, BookOpen, Calculator, CheckCircle2, Coffee, Globe, Monitor, Navigation, Save, Wifi, XCircle } from "lucide-react";
import { MOCK, MODULE, type MockType } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { useChecks } from "@/lib/exam";
import { cn } from "@/lib/utils";

const CK_ICON: Record<string, JSX.Element> = { screen: <Monitor />, net: <Wifi />, browser: <Globe />, save: <Save />, calc: <Calculator /> };

export function DeviceChecks({ t: T }: { t: MockType }) {
  const { t } = useT();
  const cs = useChecks(MOCK[T].sections.includes("math"));
  return (
    <ul className="grid gap-2.5">
      {cs.map((c) => (
        <li key={c.key} className="flex items-center gap-3 text-sm">
          <span className="text-ink-2 [&_svg]:size-[18px]" aria-hidden>{CK_ICON[c.key]}</span>
          <span className="flex-1">{t("ck_" + c.key)}</span>
          <span className={cn("flex items-center gap-1.5 font-semibold", c.st === "ok" ? "text-green-ink" : c.st === "warn" ? "text-warn-ink" : "text-err")}>
            {c.st === "ok" ? <CheckCircle2 className="size-4" /> : c.st === "warn" ? <AlertTriangle className="size-4" /> : <XCircle className="size-4" />}{t(c.v)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function RulesList() {
  const { t } = useT();
  const rows: [JSX.Element, string, string][] = [[<Navigation />, "ru_nav", "ru_nav_d"], [<Save />, "ru_save", "ru_save_d"], [<Coffee />, "ru_break", "ru_break_d"], [<BookOpen />, "ru_fair", "ru_fair_d"]];
  return (
    <ul className="grid gap-4">
      {rows.map(([ic, h, d]) => (
        <li key={h} className="flex gap-3"><span className="mt-0.5 text-green-ink [&_svg]:size-5" aria-hidden>{ic}</span><div><b className="block text-sm">{t(h)}</b><p className="text-sm text-ink-2">{t(d)}</p></div></li>
      ))}
    </ul>
  );
}

/** The official module order: Reading & Writing first, then Math. */
export function moduleList(T: MockType) {
  return MOCK[T].sections.flatMap((s) => [1, 2].map((n) => ({ sub: s, n, min: MODULE[s].min, q: MODULE[s].q })));
}
