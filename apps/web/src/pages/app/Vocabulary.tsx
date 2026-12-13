/* W-S26 Vocabulary */
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Bookmark, Calendar, ChevronLeft, ChevronRight, Search, Volume2 } from "lucide-react";
import { VOCAB, type VocabStatus } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { EmptyState, PageHeader } from "@/components/common";
import { ScrollX } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export const say = (w: string) => { try { const u = new SpeechSynthesisUtterance(w); u.lang = "en-US"; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { /* speech not available */ } };
const ALL = "_all", PS = 8;
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default function Vocabulary() {
  const { t, lang } = useT();
  useTitle(t("vc_t"));
  const E = useEngine();
  const [sp] = useSearchParams();
  const q0 = sp.get("q") || "";
  const [q, setQ] = useState(q0), [sub, setSub] = useState(q0 ? "both" : "rw"), [tp, setTp] = useState(ALL), [st, setSt] = useState(ALL);
  const [so, setSo] = useState("az"), [tl, setTl] = useState<"ru" | "uz">(lang === "ru" ? "ru" : "uz"), [page, setPage] = useState(0);
  const reset = <T,>(f: (v: T) => void) => (v: T) => { f(v); setPage(0); };
  const qs = q.trim().toLowerCase();
  const l = VOCAB.filter((v) => (sub === "both" || (sub === "math" ? v.topic === "math" : v.topic !== "math")) && (tp === ALL || v.topic === tp) &&
    (st === ALL || E.vocabState(v.w).st === st) && (!qs || v.w.includes(qs) || v.def.toLowerCase().includes(qs) || v.ru.toLowerCase().includes(qs) || v.uz.toLowerCase().includes(qs)))
    .sort((a, b) => (so === "za" ? b.w.localeCompare(a.w) : a.w.localeCompare(b.w)));
  const pages = Math.max(1, Math.ceil(l.length / PS)), pg = Math.min(page, pages - 1), sl = l.slice(pg * PS, pg * PS + PS);
  const cnt: Record<VocabStatus, number> = { new: 0, learning: 0, known: 0 }; VOCAB.forEach((v) => cnt[E.vocabState(v.w).st]++);
  const cycle = (w: string) => { const o: VocabStatus[] = ["new", "learning", "known"], s = E.vocabState(w).st; E.vocabSetStatus(w, o[(o.indexOf(s) + 1) % 3]); };
  const sel = (v: string, set: (v: string) => void, label: string, opts: [string, string][], all?: string) => (
    <Select value={v} onValueChange={set}><SelectTrigger aria-label={label} className="w-full sm:w-40"><SelectValue /></SelectTrigger>
      <SelectContent>{all && <SelectItem value={ALL}>{all}</SelectItem>}{opts.map(([k, x]) => <SelectItem key={k} value={k}>{x}</SelectItem>)}</SelectContent></Select>
  );

  return (
    <>
      <PageHeader title={t("vc_t")} sub={t("vc_s")} />
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid min-w-0 gap-3.5">
          <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
            <Input type="search" aria-label={t("search")} placeholder={t("vc_search")} value={q} onChange={(e) => reset(setQ)(e.target.value)} className="pl-9" /></div>
          <div className="flex flex-wrap gap-2.5">
            <Tabs value={sub} onValueChange={reset(setSub)}><TabsList><TabsTrigger value="math">{t("math")}</TabsTrigger><TabsTrigger value="rw">{t("rw_short")}</TabsTrigger><TabsTrigger value="both">{t("both")}</TabsTrigger></TabsList></Tabs>
            {sel(tp, reset(setTp), t("tp_all"), ["aca", "sci", "arg", "his", "math"].map((k) => [k, t("tp_" + k)]), t("tp_all"))}
            {sel(st, reset(setSt), t("status"), ["new", "learning", "known"].map((k) => [k, t("vs_" + k)]), t("status"))}
            {sel(so, setSo, t("sort"), [["az", t("az")], ["za", t("za")]])}
            {sel(tl, (v) => setTl(v as "ru" | "uz"), t("tr_lang"), [["uz", "Oʻzbekcha"], ["ru", "Русский"]])}
          </div>
          <Card>
            {sl.length ? (
              <ScrollX>
                <table className="w-full min-w-[860px] border-collapse text-sm">
                  <thead><tr>{["word", "meaning", "example", "synonyms", "translation", "status", ""].map((k, i) => <th key={i} className="border-b border-line px-3.5 py-3 text-left text-xs font-semibold uppercase tracking-wide text-ink-2">{k && t(k)}</th>)}</tr></thead>
                  <tbody>{sl.map((v) => { const s = E.vocabState(v.w).st, bm = E.isBookmarked("word", v.w); return (
                    <tr key={v.w} className="border-b border-line align-top last:border-0">
                      <td className="px-3.5 py-3"><div className="flex items-center gap-1.5"><b>{v.w}</b><Button variant="ghost" size="icon-sm" className="size-7" aria-label={`${t("listen")}: ${v.w}`} onClick={() => say(v.w)}><Volume2 /></Button></div><small className="text-ink-2">{v.pos}</small></td>
                      <td className="px-3.5 py-3">{v.def}</td>
                      <td className="px-3.5 py-3 text-ink-2" dangerouslySetInnerHTML={{ __html: v.ex.replace(/[<>&]/g, "").replace(new RegExp("(" + esc(v.w.slice(0, 5)) + "\\w*)", "i"), "<b>$1</b>") }} />
                      <td className="px-3.5 py-3 text-xs">{v.syn}</td>
                      <td className="px-3.5 py-3 text-xs">{v[tl]}</td>
                      <td className="px-3.5 py-3"><button type="button" onClick={() => cycle(v.w)} aria-label={`${t("cycle_st")}: ${t("vs_" + s)}`}
                        className={cn("whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold", s === "known" ? "bg-mint text-deep-ink" : s === "learning" ? "bg-warn-bg text-warn-ink" : "bg-muted text-ink-2")}>{t("vs_" + s)}</button></td>
                      <td className="px-3.5 py-3"><Button variant="ghost" size="icon-sm" aria-label={t("bookmark")} aria-pressed={bm} onClick={() => E.toggleBookmark("word", v.w)}><Bookmark className={cn(bm && "fill-green text-green-ink")} /></Button></td>
                    </tr>); })}</tbody>
                </table>
              </ScrollX>
            ) : <EmptyState icon={<Search />} title={t("no_results")} />}
          </Card>
          {l.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="text-ink-2">{t("showing", { a: pg * PS + 1, b: pg * PS + sl.length, n: l.length })}</span>
              <div className="flex gap-1.5">
                <Button variant="outline" size="icon-sm" disabled={pg === 0} aria-label={t("prev_p")} onClick={() => setPage(pg - 1)}><ChevronLeft /></Button>
                {Array.from({ length: pages }, (_, i) => <Button key={i} size="icon-sm" variant={i === pg ? "default" : "outline"} aria-current={i === pg ? "page" : undefined} onClick={() => setPage(i)}>{i + 1}</Button>)}
                <Button variant="outline" size="icon-sm" disabled={pg >= pages - 1} aria-label={t("next_p")} onClick={() => setPage(pg + 1)}><ChevronRight /></Button>
              </div>
            </div>
          )}
        </div>
        <div className="grid min-w-0 gap-4">
          <Card><CardHeader><CardTitle><Calendar />{t("review_today")}</CardTitle></CardHeader>
            <CardContent><p className="font-display text-[30px] font-extrabold text-green-ink">{t("words_n", { n: E.vocabDue().length })}</p>
              <Button className="mt-2.5 w-full" asChild><Link to="/flashcards">{t("start_review")}<ArrowRight /></Link></Button></CardContent></Card>
          <Card className="p-5"><ul className="grid gap-2 text-sm">
            {([["new", "bg-line-2"], ["learning", "bg-gold"], ["known", "bg-green"]] as const).map(([k, c]) => <li key={k} className="flex items-center gap-2"><span className={cn("size-2.5 rounded-full", c)} /><span className="flex-1">{t("vs_" + k)}</span><b>{cnt[k]}</b></li>)}
          </ul></Card>
          <p className="text-xs text-ink-2">{t("vc_count", { n: VOCAB.length })}</p>
        </div>
      </div>
    </>
  );
}
