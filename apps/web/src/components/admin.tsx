/* Small pieces shared by the admin tables. */
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, XCircle } from "lucide-react";
import { useT } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** "Showing 1–10 of 56" with previous/next page buttons. */
export function Pager({ n, pg, per, setPage }: { n: number; pg: number; per: number; setPage: (p: number) => void }) {
  const { t } = useT();
  const pages = Math.max(1, Math.ceil(n / per));
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2.5 text-xs text-ink-2">
      <span>{t("as_showing", { a: n ? pg * per + 1 : 0, b: Math.min(n, pg * per + per), n })}</span>
      <span className="flex items-center gap-1">
        <Button variant="outline" size="icon-sm" aria-label={t("as_prev")} disabled={pg === 0} onClick={() => setPage(pg - 1)}><ChevronLeft /></Button>
        <span className="px-1">{t("as_page", { a: pg + 1, b: pages })}</span>
        <Button variant="outline" size="icon-sm" aria-label={t("as_next")} disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}><ChevronRight /></Button>
      </span>
    </div>
  );
}

/** Downloads text as a file in the browser. */
export function download(name: string, text: string, type = "text/csv") {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a"); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export const csv = (rows: (string | number)[][]) => rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");

/** A list of validation results: pass, warning or blocking problem. */
export function Checks({ items, label }: { items: { k: string; lv: "ok" | "warn" | "fail"; p?: Record<string, string | number> }[]; label?: string }) {
  const { t } = useT();
  return (
    <ul className="grid gap-1.5 text-sm" aria-label={label}>
      {items.map((c, i) => (
        <li key={c.k + i} className="flex items-start gap-2">
          {c.lv === "ok" ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" aria-label={t("chk_ok")} /> : c.lv === "warn" ? <AlertTriangle className="mt-0.5 size-4 shrink-0 text-gold" aria-label={t("chk_warn")} /> : <XCircle className="mt-0.5 size-4 shrink-0 text-err" aria-label={t("chk_fail")} />}
          <span className={cn(c.lv === "fail" && "text-err")}>{t(c.k, c.p)}</span>
        </li>
      ))}
    </ul>
  );
}
