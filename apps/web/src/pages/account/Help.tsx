/* W-S45 Help & Support */
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, ArrowRight, BookOpen, ChevronRight, ClipboardList, Crown, FileText, Headphones, LifeBuoy, MessageSquare, Search, Settings2, ThumbsDown, ThumbsUp } from "lucide-react";
import { HELP, tickets, type HelpArticle } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { kv, useEngine } from "@/lib/store";
import { EmptyState, PageHeader } from "@/components/common";
import { TicketDialog } from "@/components/TicketDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const CATS: { id: HelpArticle["cat"]; icon: JSX.Element; tone: string }[] = [
  { id: "account", icon: <Crown />, tone: "bg-warn-bg text-gold" },
  { id: "learning", icon: <BookOpen />, tone: "bg-purple-bg text-purple" },
  { id: "practice", icon: <ClipboardList />, tone: "bg-mint text-green-ink" },
  { id: "tech", icon: <Settings2 />, tone: "bg-[#EAF1FB] text-[#3B82C4] dark:bg-[#17263A] dark:text-[#7FB2EA]" },
];

export default function Help() {
  const { t, l3, date } = useT();
  useTitle(t("hp_t"));
  const E = useEngine();
  const [q, setQ] = useState(""), [cat, setCat] = useState<string | null>(null), [art, setArt] = useState<HelpArticle | null>(null);
  const [form, setForm] = useState<null | "contact" | "report">(null);
  const fb = kv.get<Record<string, boolean>>("helpfb", {});
  const s = q.trim().toLowerCase();
  const list = useMemo(() => HELP.filter((a) => (!cat || a.cat === cat) && (!s || (l3(a.title) + " " + l3(a.body)).toLowerCase().includes(s))), [cat, s, l3]);
  const tk = tickets(E);

  return (
    <>
      <PageHeader title={t("hp_t")} sub={t("hp_s")} mascot="wave" />
      <div role="search" className="relative max-w-xl">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-ink-2" aria-hidden />
        <Input type="search" aria-label={t("hp_search")} placeholder={t("hp_search")} value={q} onChange={(e) => setQ(e.target.value)} className="h-12 pl-11 text-[15px]" />
      </div>
      <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {CATS.map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(cat === c.id ? null : c.id)}
            className={cn("flex flex-col items-center gap-2 rounded-2xl border bg-surface p-4 text-center shadow-card transition hover:border-green", cat === c.id ? "border-green ring-2 ring-green/20" : "border-line")}>
            <span className={cn("grid size-11 place-items-center rounded-xl [&_svg]:size-5", c.tone)} aria-hidden>{c.icon}</span>
            <b>{t("hp_c_" + c.id)}</b><small className="text-xs text-ink-2">{t("hp_c_" + c.id + "_d")}</small>
          </button>
        ))}
      </div>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
            <CardTitle><FileText />{t(cat || s ? "hp_results" : "hp_popular")}</CardTitle>
            {(cat || s) && <button type="button" className="text-sm font-semibold text-green-ink hover:underline" onClick={() => { setCat(null); setQ(""); }}>{t("hp_all")}</button>}
          </CardHeader>
          <CardContent>
            {list.length ? (
              <ul className="grid gap-1">
                {list.map((a) => (
                  <li key={a.id}>
                    <button type="button" onClick={() => setArt(a)} className="flex w-full items-start gap-3 rounded-xl px-2 py-2.5 text-left hover:bg-mint/50">
                      <FileText className="mt-0.5 size-5 shrink-0 text-green-ink" aria-hidden />
                      <span className="min-w-0 flex-1"><b className="block">{l3(a.title)}</b><small className="line-clamp-2 text-ink-2">{l3(a.body)}</small></span>
                      <ChevronRight className="mt-1 size-4 shrink-0 text-ink-2" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            ) : <EmptyState icon={<Search />} title={t("hp_none")} desc={t("hp_none_d")} action={<Button onClick={() => setForm("contact")}><MessageSquare />{t("hp_contact")}</Button>} />}
          </CardContent>
        </Card>
        <div className="grid min-w-0 gap-4">
          <Card className="min-w-0 p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold"><LifeBuoy className="size-5 text-green-ink" />{t("hp_still")}</h2>
            <p className="mt-1 text-sm text-ink-2">{t("hp_still_d")}</p>
            <div className="mt-3 grid gap-2">
              <Button onClick={() => setForm("contact")}><Headphones />{t("hp_contact")}</Button>
              <Button variant="outline" onClick={() => setForm("report")}><AlertTriangle />{t("hp_report")}</Button>
            </div>
          </Card>
          <Card className="min-w-0 p-5">
            <h2 className="font-display text-lg font-bold">{t("hp_tickets")}</h2>
            {tk.length ? (
              <ul className="mt-2 grid min-w-0 grid-cols-1 gap-1">
                {tk.slice(0, 4).map((x) => (
                  <li key={x.id}><Link to={`/support/${x.id}`} className="flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-mint/50">
                    <span className="min-w-0 flex-1"><b className="block truncate text-sm">{x.subject}</b><small className="text-xs text-ink-2">{x.id} · {date(x.created)}</small></span>
                    <Badge variant={x.status === "open" ? "default" : "muted"}>{t("sc_st_" + x.status)}</Badge>
                  </Link></li>
                ))}
              </ul>
            ) : <p className="mt-1 text-sm text-ink-2">{t("hp_no_tickets")}</p>}
          </Card>
        </div>
      </div>
      <p className="flex items-start gap-2 rounded-xl border border-warn-line bg-warn-bg px-4 py-3 text-sm"><Headphones className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />{t("hp_desk_note")}</p>

      <Dialog open={!!art} onOpenChange={(o) => !o && setArt(null)}>
        <DialogContent>
          {art && <>
            <DialogHeader><DialogTitle>{l3(art.title)}</DialogTitle><DialogDescription>{t("hp_c_" + art.cat)}</DialogDescription></DialogHeader>
            <p className="leading-relaxed">{l3(art.body)}</p>
            <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3 text-sm">
              <span className="flex-1 text-ink-2">{fb[art.id] == null ? t("hp_helpful") : t("hp_thanks")}</span>
              <Button size="sm" variant={fb[art.id] === true ? "default" : "outline"} aria-pressed={fb[art.id] === true} onClick={() => kv.set("helpfb", { ...fb, [art.id]: true })}><ThumbsUp />{t("hp_yes")}</Button>
              <Button size="sm" variant={fb[art.id] === false ? "default" : "outline"} aria-pressed={fb[art.id] === false} onClick={() => kv.set("helpfb", { ...fb, [art.id]: false })}><ThumbsDown />{t("hp_no")}</Button>
            </div>
            {fb[art.id] === false && <Button variant="link" className="justify-start px-0" onClick={() => { setArt(null); setForm("contact"); }}>{t("hp_contact")}<ArrowRight /></Button>}
          </>}
        </DialogContent>
      </Dialog>
      <TicketDialog open={!!form} onOpenChange={(o) => !o && setForm(null)} report={form === "report"} cat={form === "report" ? "tech" : "account"} />
    </>
  );
}
