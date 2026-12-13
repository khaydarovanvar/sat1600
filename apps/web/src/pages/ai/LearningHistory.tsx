/* AI-16 AI learning history: every saved tutor interaction, searchable, with retention, export and delete controls. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { AlertTriangle, ChevronRight, Download, History, Layers, Lightbulb, MessageSquare, Search, ShieldCheck, Sparkles, Trash2, Zap } from "lucide-react";
import { aiHistory, BANK, RETENTION, SKILL, type AiHist, type AiHistKind } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { EmptyState, Mascot, SubjectBadge } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const ICON: Record<AiHistKind, JSX.Element> = {
  explain: <MessageSquare />, hint: <Lightbulb />, chat: <Sparkles />, similar: <Layers />, issue: <AlertTriangle />, session: <Zap />,
};
const TONE: Record<AiHistKind, string> = {
  explain: "bg-mint text-green-ink", hint: "bg-warn-bg text-gold", chat: "bg-purple-bg text-purple-ink", similar: "bg-mint text-deep-ink", issue: "bg-err-bg text-err", session: "bg-mint text-green-ink",
};
const TABS: ("all" | AiHistKind)[] = ["all", "explain", "hint", "chat", "similar", "issue", "session"];

export default function LearningHistory() {
  const { t, date } = useT();
  useTitle(t("lh_t"));
  const E = useEngine();
  const [f, setF] = useState<string>("all"), [q, setQ] = useState(""), [clr, setClr] = useState(false), [priv, setPriv] = useState(false);
  const all = aiHistory(E), keep = E.get<number>("airet", 365), off = E.get("aihist_off", false);
  const s = q.trim().toLowerCase();
  const list = all.filter((h) => (f === "all" || h.kind === f) && (!s || [t("lh_k_" + h.kind), h.text, h.qid && BANK[h.qid] ? SKILL[BANK[h.qid].skill]?.name + " " + BANK[h.qid].stem : ""].join(" ").toLowerCase().includes(s)));
  const link = (h: AiHist) => h.kind === "session" ? "/ai-practice" : h.kind === "similar" && h.qid ? `/similar?q=${h.qid}` : h.qid && BANK[h.qid] ? `/solution?q=${h.qid}` : h.kind === "chat" && !h.qid ? "/graph-coach" : null;
  const desc = (h: AiHist) => {
    const qq = h.qid ? BANK[h.qid] : null;
    if (h.kind === "session") return t("lh_d_session", { n: h.n ?? 0 });
    if (h.kind === "similar") return t("lh_d_similar", { n: h.n ?? 0, s: qq ? SKILL[qq.skill]?.name : "" });
    if (h.text) return h.text;
    return qq ? SKILL[qq.skill]?.name || "" : t("lh_gone");
  };
  const del = (id: string) => { E.set("aihist", all.filter((h) => h.id !== id)); toast.success(t("lh_deleted")); };
  const exportIt = () => {
    const blob = new Blob([JSON.stringify({ exported: new Date().toISOString(), items: all }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "sat1600-ai-history.json"; a.click(); URL.revokeObjectURL(a.href);
  };

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl"><h1 className="text-[clamp(26px,2.6vw,34px)] font-extrabold leading-tight">{t("lh_t")}</h1><p className="mt-1.5 text-ink-2">{t("lh_s")}</p></div>
        <div className="relative w-72 max-sm:w-full">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
          <Label htmlFor="lhq" className="sr-only">{t("lh_search")}</Label>
          <Input id="lhq" type="search" className="pl-9" placeholder={t("lh_search")} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>
      <Tabs value={f} onValueChange={setF} className="min-w-0 max-w-full"><TabsList>{TABS.map((k) => <TabsTrigger key={k} value={k}>{k === "all" ? t("all") : t("lh_k_" + k)}</TabsTrigger>)}</TabsList></Tabs>

      <Card className="min-w-0">
        <CardContent className="pt-5">
          {list.length ? <ul className="grid grid-cols-[minmax(0,1fr)] gap-2.5">{list.map((h) => { const to = link(h); return (
            <li key={h.id} className="flex items-center gap-3 rounded-xl border border-line p-3.5">
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl [&_svg]:size-5", TONE[h.kind])}>{ICON[h.kind]}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{t("lh_k_" + h.kind)}{(h.n ?? 1) > 1 && h.kind !== "session" && h.kind !== "similar" && <span className="font-normal text-ink-2"> ×{h.n}</span>}</p>
                <p className="truncate text-sm text-ink-2">{desc(h)}</p>
                {h.qid && !BANK[h.qid] && <small className="text-xs text-err">{t("lh_gone")}</small>}
              </div>
              {h.sub && <span className="max-sm:hidden"><SubjectBadge sub={h.sub} /></span>}
              <time className="w-28 shrink-0 text-right text-xs text-ink-2 max-sm:w-20" dateTime={new Date(h.at).toISOString()}>{date(h.at)}<br />{date(h.at, { hour: "2-digit", minute: "2-digit" })}</time>
              <Button size="icon-sm" variant="ghost" onClick={() => del(h.id)} aria-label={t("lh_delete_one")}><Trash2 /></Button>
              {to ? <Link to={to} className="grid size-8 place-items-center rounded-lg text-ink-2 hover:bg-mint" aria-label={t("lh_open")}><ChevronRight className="size-5" /></Link> : <span className="size-8" />}
            </li>); })}</ul>
            : all.length ? <p className="py-8 text-center text-ink-2">{t("lh_filtered_none")}</p>
              : <EmptyState icon={<History />} title={t("lh_none_t")} desc={t("lh_none_d")} action={<Button asChild><Link to="/ai-practice">{t("ap_t")}</Link></Button>} />}
        </CardContent>
      </Card>

      <div className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Card className="flex items-center gap-4 border-green/30 bg-mint/60 p-5">
          <Mascot name="reading" className="h-[96px] w-auto max-sm:hidden" />
          <p className="flex flex-1 items-start gap-2 font-semibold text-deep-ink"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-green-ink" />{t("lh_helps")}</p>
        </Card>
        <Card className="min-w-0">
          <CardHeader><CardTitle>{t("lh_privacy")}</CardTitle><p className="text-sm text-ink-2">{t("lh_privacy_d")}</p></CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Label htmlFor="lhret" className="flex-1">{t("lh_keep")}</Label>
              <Select value={String(keep)} onValueChange={(v) => { E.set("airet", Number(v)); toast.success(t("lh_keep_saved")); }}>
                <SelectTrigger id="lhret" className="w-48"><SelectValue /></SelectTrigger>
                <SelectContent>{RETENTION.map((d) => <SelectItem key={d} value={String(d)}>{d ? t("lh_days", { n: d }) : t("lh_forever")}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-3"><Label htmlFor="lhoff" className="flex-1">{t("lh_pause")}<small className="block font-normal text-ink-2">{t("lh_pause_d")}</small></Label><Switch id="lhoff" checked={!off} onCheckedChange={(v) => E.set("aihist_off", !v)} /></div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={exportIt} disabled={!all.length}><Download />{t("lh_export")}</Button>
              <Button variant="outline" onClick={() => setClr(true)} disabled={!all.length}><Trash2 />{t("lh_clear")}</Button>
              <Button variant="ghost" onClick={() => setPriv(true)}><ShieldCheck />{t("lh_where")}</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={clr} onOpenChange={setClr}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("lh_clear_t")}</DialogTitle><DialogDescription>{t("lh_clear_d", { n: all.length })}</DialogDescription></DialogHeader>
          <DialogFooter><Button variant="outline" onClick={() => setClr(false)}>{t("cancel")}</Button><Button variant="destructive" onClick={() => { E.set("aihist", []); setClr(false); toast.success(t("lh_cleared")); }}>{t("lh_clear")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={priv} onOpenChange={setPriv}>
        <DialogContent>
          <DialogHeader><DialogTitle>{t("lh_where")}</DialogTitle></DialogHeader>
          <ul className="grid list-disc gap-2 pl-5 text-sm"><li>{t("lh_w1")}</li><li>{t("lh_w2")}</li><li>{t("lh_w3")}</li></ul>
          <DialogFooter><Button onClick={() => setPriv(false)}>{t("close")}</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
