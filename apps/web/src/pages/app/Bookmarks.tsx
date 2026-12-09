/* W-S21 Bookmarks */
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Bookmark, BookOpen, Calculator, Play, Search, Trash2, Type } from "lucide-react";
import { BANK, LES, SKILL, VW, type Bookmark as BM, type BookmarkType, type Difficulty, type Subject } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { DiffBadge, EmptyState, IconBox, PageHeader, SubjectBadge } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { plainText } from "@/components/MathText";

const strip = plainText;
const ALL = "_all";

export default function Bookmarks() {
  const { t, l3, date } = useT();
  useTitle(t("bm_t"));
  const E = useEngine();
  const [k, setK] = useState<BookmarkType>("q"), [sb, setSb] = useState("all"), [q, setQ] = useState("");
  const [so, setSo] = useState("new"), [dt, setDt] = useState(ALL), [sel, setSel] = useState<Set<string>>(new Set());
  const info = (b: BM): { title: string; sub: Subject; desc: string; icon: JSX.Element; to: string; f?: Difficulty } | null => {
    if (b.type === "q") { const x = BANK[b.id]; return x && { title: SKILL[x.skill].name, desc: `${x.id.toUpperCase()} · ${strip(x.passage || x.stem).slice(0, 70)}…`, sub: x.sub, icon: x.sub === "math" ? <Calculator /> : <BookOpen />, to: `/solution?q=${x.id}`, f: x.difficulty }; }
    if (b.type === "lesson") { const l = LES[b.id]; return l && { title: l3(l.title), desc: SKILL[l.skill].name, sub: SKILL[l.skill].sub, icon: <Play />, to: `/lesson/${l.id}` }; }
    const v = VW[b.id]; return v && { title: v.w, desc: `${v.pos} · ${v.def}`, sub: v.topic === "math" ? "math" : "rw", icon: <Type />, to: `/vocabulary?q=${encodeURIComponent(v.w)}` };
  };
  const all = E.bookmarks(), qs = q.trim().toLowerCase();
  const l = all.filter((b) => b.type === k).map((b) => ({ ...b, i: info(b)! })).filter((b) => b.i && (sb === "all" || b.i.sub === sb) &&
    (!qs || `${b.i.title} ${b.i.desc}`.toLowerCase().includes(qs)) && (dt === ALL || Date.now() - b.at <= +dt * 864e5))
    .sort((a, b) => (so === "az" ? a.i.title.localeCompare(b.i.title) : so === "old" ? a.at - b.at : b.at - a.at));
  const cur = new Set([...sel].filter((id) => l.some((b) => b.id === id)));
  const toggle = (id: string, on: boolean) => { const s = new Set(cur); if (on) s.add(id); else s.delete(id); setSel(s); };

  return (
    <>
      <PageHeader title={t("bm_t")} sub={t("bm_s")} />
      <Tabs value={k} onValueChange={(v) => { setK(v as BookmarkType); setSel(new Set()); }}>
        <TabsList className="max-w-full overflow-x-auto">
          {(["q", "lesson", "word"] as BookmarkType[]).map((x) => <TabsTrigger key={x} value={x}>{t(x === "q" ? "bm_q" : x === "lesson" ? "bm_l" : "bm_w", { n: all.filter((b) => b.type === x).length })}</TabsTrigger>)}
        </TabsList>
      </Tabs>
      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-0 flex-1 basis-60"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
          <Input type="search" aria-label={t("search")} placeholder={t("bm_search")} value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" /></div>
        <Tabs value={sb} onValueChange={setSb}><TabsList><TabsTrigger value="all">{t("all")}</TabsTrigger><TabsTrigger value="math">{t("math")}</TabsTrigger><TabsTrigger value="rw">{t("rw_short")}</TabsTrigger></TabsList></Tabs>
        <Select value={so} onValueChange={setSo}><SelectTrigger aria-label={t("sort")} className="w-full sm:w-44"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="new">{t("recent_saved")}</SelectItem><SelectItem value="old">{t("oldest")}</SelectItem><SelectItem value="az">{t("az")}</SelectItem></SelectContent></Select>
        <Select value={dt} onValueChange={setDt}><SelectTrigger aria-label={t("date")} className="w-full sm:w-40"><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value={ALL}>{t("all_time")}</SelectItem><SelectItem value="7">{t("last7")}</SelectItem><SelectItem value="30">{t("last30")}</SelectItem></SelectContent></Select>
      </div>
      <Card>
        {!l.length ? <EmptyState icon={<Bookmark />} title={t("bm_none_t")} desc={t("bm_none_d")} /> : <>
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
            <label className="flex items-center gap-2.5 text-sm font-semibold"><Checkbox checked={cur.size === l.length} onCheckedChange={(v) => setSel(v ? new Set(l.map((b) => b.id)) : new Set())} />{t("sel_all")}</label>
            <Button size="sm" variant="outline" disabled={!cur.size} onClick={() => { E.removeBookmarks([...cur].map((id) => ({ type: k, id }))); setSel(new Set()); toast(t("removed")); }}><Trash2 />{t("rm_sel", { n: cur.size })}</Button>
          </div>
          <div className="divide-y divide-line border-t border-line">
            {l.map((b) => (
              <div key={b.id} className="flex flex-wrap items-center gap-4 px-5 py-3.5">
                <Checkbox aria-label={b.i.title} checked={cur.has(b.id)} onCheckedChange={(v) => toggle(b.id, !!v)} />
                <IconBox size="sm" tone={b.i.sub === "math" ? "green" : "purple"}>{b.i.icon}</IconBox>
                <div className="min-w-0 flex-1 basis-48"><b className="text-sm">{b.i.title}</b><small className="block truncate text-ink-2">{b.i.desc}</small>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-ink-2"><SubjectBadge sub={b.i.sub} />{b.i.f && <DiffBadge f={b.i.f} />}<span>{date(b.at)}</span></div></div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" asChild><Link to={b.i.to}><Play />{t("open")}</Link></Button>
                  <Button size="icon-sm" variant="ghost" aria-label={t("remove")} onClick={() => { E.toggleBookmark(k, b.id); toast(t("removed")); }}><Trash2 /></Button>
                </div>
              </div>))}
          </div></>}
      </Card>
      <p className="text-xs text-ink-2">{t("bm_sync")}</p>
    </>
  );
}
