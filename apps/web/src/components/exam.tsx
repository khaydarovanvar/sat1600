import type { ReactNode } from "react";
import { Bookmark, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/hooks";

export const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

/** Numbered question navigator. Answered questions show a tick; marked ones a bookmark. */
export function QuestionGrid({ ids, cur, answered, marked, onGo, cols = 5, hidden }: {
  ids: string[]; cur: number; answered: (id: string) => boolean; marked: (id: string) => boolean; onGo: (i: number) => void; cols?: number; hidden?: (id: string) => boolean;
}) {
  const { t } = useT();
  return (
    <div role="list" className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {ids.map((id, i) => hidden?.(id) ? null : (
        <button key={id} type="button" role="listitem" onClick={() => onGo(i)} aria-current={i === cur ? "true" : undefined}
          aria-label={`${t("q_of", { n: i + 1, t: ids.length })}${answered(id) ? ", ✓" : ""}${marked(id) ? `, ${t("marked")}` : ""}`}
          className={cn("relative flex h-10 items-center justify-center gap-0.5 rounded-lg border-[1.5px] text-sm font-bold",
            i === cur ? "border-green bg-green text-white" : answered(id) ? "border-green/50 bg-mint text-deep-ink" : "border-line bg-surface hover:border-green/50")}>
          {i + 1}{answered(id) && i !== cur && <Check className="size-3 text-green-ink" />}
          {marked(id) && <Bookmark className="absolute -right-1 -top-1 size-3.5 fill-gold text-gold" />}
        </button>
      ))}
    </div>
  );
}

export function GridLegend({ items }: { items: { icon: ReactNode; label: string }[] }) {
  return <ul className="mt-4 grid gap-1.5 text-xs text-ink-2">{items.map((x, i) => <li key={i} className="flex items-center gap-2">{x.icon}{x.label}</li>)}</ul>;
}

/** Math reference sheet (formulas the SAT provides). */
export const REF: [string, string][] = [["Circle", "A = πr², C = 2πr"], ["Rectangle", "A = ℓw"], ["Triangle", "A = ½bh"], ["Pythagorean theorem", "c² = a² + b²"],
  ["Special right triangles", "30°-60°-90°: x, x√3, 2x · 45°-45°-90°: s, s, s√2"], ["Rectangular prism", "V = ℓwh"], ["Cylinder", "V = πr²h"],
  ["Sphere", "V = 4/3 πr³"], ["Cone", "V = 1/3 πr²h"], ["Pyramid", "V = 1/3 ℓwh"], ["", "A circle has 360° (2π radians). The angles in a triangle add up to 180°."]];
