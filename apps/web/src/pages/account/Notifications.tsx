/* W-S41 Notification centre. Notices come from real activity; read state is saved separately. */
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BellOff, Megaphone, BarChart3, BookOpen, CalendarClock, CheckCheck, ClipboardList, CreditCard, Mail, MessageSquare, Settings2, Type } from "lucide-react";
import { markRead, notices, readMap } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { EmptyState, PageHeader } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useNoticeText, useWhen } from "@/components/account";
import { cnNoticeId, useCnNotices } from "@/components/connect/notice";
import { Users } from "lucide-react";

const ICON: Record<string, JSX.Element> = {
  nt_diag: <BarChart3 />, nt_mock: <ClipboardList />, nt_exam: <ClipboardList />, nt_study: <CalendarClock />, nt_vocab: <Type />,
  nt_examday: <BookOpen />, nt_admin: <Megaphone />, nt_ticket: <MessageSquare />, nt_email: <Mail />,
};


export default function Notifications() {
  const { t } = useT();
  useTitle(t("notif"));
  const E = useEngine();
  const nav = useNavigate();
  const when = useWhen(), text = useNoticeText();
  const [cat, setCat] = useState("all"), [rf, setRf] = useState("all"), [sort, setSort] = useState("new");
  const [sel, setSel] = useState<Record<string, boolean>>({});
  const { list: social, unreadSet, markCnRead } = useCnNotices();
  const all = useMemo(() => [...notices(E), ...social].sort((a, b) => b.at - a.at), [E, social]);
  const read = readMap(E);
  const isRead = (n: { id: string; cat: string }) => (n.cat === "connect" ? !unreadSet.has(n.id) : !!read[n.id]);
  const markAny = (ids: string[], v = true) => {
    const cn = ids.filter((x) => cnNoticeId(x) != null), rest = ids.filter((x) => cnNoticeId(x) == null);
    if (cn.length && v) markCnRead(cn);
    if (rest.length) markRead(E, rest, v);
  };
  const count = (c: string) => all.filter((n) => c === "all" || n.cat === c).length;
  const list = useMemo(() => {
    const l = all.filter((n) => (cat === "all" || n.cat === cat) && (rf === "all" || (rf === "unread" ? !isRead(n) : isRead(n))));
    return sort === "old" ? l.slice().reverse() : l;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, cat, rf, sort, read, unreadSet]);
  const picked = list.filter((n) => sel[n.id]).map((n) => n.id);
  const unread = all.filter((n) => !isRead(n)).length;

  return (
    <>
      <PageHeader title={t("notif")} sub={t("nt_s")} />
      <Tabs value={cat} onValueChange={(v) => { setCat(v); setSel({}); }}>
        <TabsList>
          {(["all", "connect", "learning", "mock", "account", "billing"] as const).map((c) => (
            <TabsTrigger key={c} value={c}>{t("nt_c_" + c)} ({count(c)})</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <div className="flex flex-wrap items-center gap-2">
        <Select value={rf} onValueChange={setRf}><SelectTrigger className="w-36" aria-label={t("nt_show")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="all">{t("all")}</SelectItem><SelectItem value="unread">{t("nt_unread")}</SelectItem><SelectItem value="read">{t("nt_read")}</SelectItem></SelectContent></Select>
        <Select value={sort} onValueChange={setSort}><SelectTrigger className="w-40" aria-label={t("sort")}><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="new">{t("nt_newest")}</SelectItem><SelectItem value="old">{t("nt_oldest")}</SelectItem></SelectContent></Select>
        <span className="flex-1" />
        {picked.length > 0 ? (
          <>
            <span className="text-sm text-ink-2" aria-live="polite">{t("nt_sel", { n: picked.length })}</span>
            <Button variant="outline" size="sm" onClick={() => { markAny(picked); setSel({}); }}><CheckCheck />{t("nt_mark_sel")}</Button>
            <Button variant="ghost" size="sm" onClick={() => { markAny(picked, false); setSel({}); }}>{t("nt_mark_unsel")}</Button>
          </>
        ) : (
          <Button variant="outline" size="sm" disabled={!unread} onClick={() => markAny(all.map((n) => n.id))}><CheckCheck />{t("nt_mark_all")}</Button>
        )}
        <Button variant="outline" size="sm" asChild><Link to="/settings?s=not"><Settings2 />{t("nt_prefs")}</Link></Button>
      </div>

      <Card>
        {list.length ? (
          <ul>
            {list.map((n) => {
              const r = isRead(n), tx = text(n);
              return (
                <li key={n.id} className={cn("flex items-start gap-3 border-b border-line px-4 py-4 last:border-0 max-sm:flex-wrap", !r && "bg-mint/30")}>
                  <Checkbox checked={!!sel[n.id]} onCheckedChange={(v) => setSel({ ...sel, [n.id]: !!v })} aria-label={t("nt_select", { x: tx.title })} className="mt-2.5" />
                  <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl [&_svg]:size-5",
                    n.cat === "mock" ? "bg-purple-bg text-purple" : n.cat === "account" ? "bg-warn-bg text-gold" : n.cat === "billing" ? "bg-err-bg text-err" : "bg-mint text-green-ink")} aria-hidden>
                    {n.cat === "billing" ? <CreditCard /> : n.cat === "connect" ? <Users /> : ICON[n.key]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 font-bold">{tx.title}{!r && <span className="size-2 rounded-full bg-green" aria-label={t("nt_unread")} />}</p>
                    <p className="text-sm text-ink-2">{tx.desc}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2 max-sm:w-full max-sm:flex-row max-sm:items-center max-sm:justify-between max-sm:pl-[88px]">
                    <time className="text-xs text-ink-2" dateTime={new Date(n.at).toISOString()}>{when(n.at)}</time>
                    <Button size="sm" variant="outline" onClick={() => { markAny([n.id]); nav(n.to); }}>{t("open")}</Button>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <EmptyState icon={<BellOff />} title={t(all.length ? "nt_none_f" : "nt_none")} desc={t(all.length ? "nt_none_fd" : "nt_none_d")} />
        )}
      </Card>
      <p className="text-xs text-ink-2">{t("nt_note")}</p>
    </>
  );
}
