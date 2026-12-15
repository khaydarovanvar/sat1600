/* Learning Center design gallery: an isolated, admin-only preview of every Learning Center screen with sample content.
 * Nothing here reads or writes student data. */
import { lazy, Suspense, useEffect, useState, type ComponentType } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, LayoutGrid, Loader2, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { LC, LC_BY, lcPath, type LcItem } from "./registry";
import { Art, Seg, StateView } from "./kit";

type Mod = Record<string, ComponentType>;
const LOAD: Record<LcItem["batch"], () => Promise<Mod>> = {
  A: () => import("./StudentA") as Promise<unknown> as Promise<Mod>,
  B: () => import("./StudentB") as Promise<unknown> as Promise<Mod>,
  C: () => import("./StudentC") as Promise<unknown> as Promise<Mod>,
  D: () => import("./StudentD") as Promise<unknown> as Promise<Mod>,
  X: () => import("./AdminA") as Promise<unknown> as Promise<Mod>,
  Y: () => import("./AdminB") as Promise<unknown> as Promise<Mod>,
};
const cache = new Map<string, ComponentType>();
function screen(x: LcItem): ComponentType {
  let C = cache.get(x.id);
  if (!C) { C = lazy(() => LOAD[x.batch]().then((m) => ({ default: m[x.id] ?? (() => <p>Missing screen {x.id}</p>) }))); cache.set(x.id, C); }
  return C;
}

type St = "default" | "loading" | "empty" | "error";

export function LcScreen() {
  const { id = "S01" } = useParams();
  const x = LC_BY[id] ?? LC[1];
  useTitle(`${x.id} · ${x.name}`);
  const [st, setSt] = useState<St>("default");
  useEffect(() => { setSt("default"); scrollTo(0, 0); }, [x.id]);
  const list = LC.filter((y) => !!y.admin === !!x.admin), k = list.indexOf(x);
  const prev = list[k - 1], next = list[k + 1];
  const C = screen(x);
  return (
    <div className="mx-auto w-full min-w-0 max-w-[1320px]">
      <div className="mb-5 flex min-w-0 flex-wrap items-center gap-2 rounded-2xl border border-dashed border-[#2563EB]/50 bg-[#EEF3FF] px-3 py-2 text-[13px] dark:bg-[#1d2c44]">
        <span className="flex items-center gap-1.5 font-bold text-[#2563EB] dark:text-[#8fb4ff]"><Eye className="size-4" />Design preview · sample content</span>
        <span className="min-w-0 flex-1 truncate text-ink-2"><b className="text-ink">{x.id}</b> {x.name}</span>
        <Seg value={st} onChange={setSt} blue className="bg-surface" items={[["default", "Default"], ["loading", "Loading"], ["empty", "Empty"], ["error", "Error"]]} />
        <span className="flex gap-1">
          {prev ? <Link to={lcPath(prev)} className="grid size-9 place-items-center rounded-xl hover:bg-surface" aria-label={`Previous: ${prev.name}`}><ArrowLeft className="size-4" /></Link> : <span className="size-9" />}
          <Link to={x.admin ? "/admin/lc-design" : "/lc-design"} className="grid size-9 place-items-center rounded-xl hover:bg-surface" aria-label="All Learning Center screens"><LayoutGrid className="size-4" /></Link>
          {next ? <Link to={lcPath(next)} className="grid size-9 place-items-center rounded-xl hover:bg-surface" aria-label={`Next: ${next.name}`}><ArrowRight className="size-4" /></Link> : <span className="size-9" />}
        </span>
      </div>
      {st === "default"
        ? <Suspense fallback={<p className="flex items-center gap-2 text-sm text-ink-2"><Loader2 className="size-4 animate-spin" />Loading screen…</p>}><C /></Suspense>
        : <StateView kind={st} what={x.name.toLowerCase()} />}
    </div>
  );
}

export default function LcGallery() {
  useTitle("Learning Center designs");
  const groups = [...new Set(LC.map((x) => x.group))];
  return (
    <div className="mx-auto w-full min-w-0 max-w-[1320px]">
      <section className="relative mb-6 overflow-hidden rounded-[26px] bg-[linear-gradient(120deg,#06452F,#078443_70%,#0B6B43)] p-7 text-white max-sm:p-5">
        <div className="relative z-[1] md:pr-[220px]">
          <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold"><Shield className="size-3.5" />Admin-only design preview</p>
          <h1 className="font-display text-[30px] font-extrabold text-white max-sm:text-[24px]">SAT1600 Learning Center</h1>
          <p className="mt-2 max-w-2xl text-white/85">{LC.filter((x) => !x.admin).length} student screens and {LC.filter((x) => x.admin).length} admin screens. Every screen uses sample content, has loading, empty and error states, and works from 360 px to desktop. Math lessons run the real Desmos calculator.</p>
        </div>
        <Art src="r/r-study.webp" className="absolute bottom-0 right-6 h-[200px] w-auto max-md:hidden" />
      </section>
      {groups.map((g) => (
        <section key={g} className="mb-6">
          <h2 className="mb-3 font-display text-[18px] font-extrabold">{g}</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {LC.filter((x) => x.group === g).map((x) => (
              <Link key={x.id} to={lcPath(x)} className="min-w-0">
                <Card className="flex h-full min-w-0 items-start gap-3 p-4 transition hover:border-green/50 hover:shadow-md">
                  <span className={cn("grid h-9 min-w-12 shrink-0 place-items-center rounded-xl px-2 text-[12px] font-bold", x.admin ? "bg-[#EAF0FF] text-[#2563EB] dark:bg-[#1d2c44] dark:text-[#8fb4ff]" : "bg-mint text-green-ink")}>{x.id}</span>
                  <span className="min-w-0"><b className="block text-[15px]">{x.name}</b><span className="text-[13px] text-ink-2">{x.desc}</span></span>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
