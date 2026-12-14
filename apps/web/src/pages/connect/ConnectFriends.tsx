/* CN-04 My Friends: your accepted friends, with favorites kept on your device. */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, MessageCircle, Search, Star, Swords, Users } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { useEngine } from "@/lib/store";
import { cFriends, type CCard } from "@/lib/connect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/common";
import { CAvatar, InterestChips, MeProvider, SignInGate, StudentMenu } from "@/components/connect/ui";

type CnLocal = { favs?: string[] };

function Friends() {
  const { t, date } = useT();
  const E = useEngine();
  const favs = (E.get<CnLocal>("connect", {}).favs || []);
  const [rows, setRows] = useState<CCard[] | null>(null);
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"all" | "fav" | "new">("all");
  const load = useCallback(() => { cFriends().then((d) => setRows(d.friends)).catch(() => setRows([])); }, []);
  useEffect(load, [load]);
  const toggleFav = (id: string) => {
    const cur = E.get<CnLocal>("connect", {});
    const f = new Set(cur.favs || []);
    f.has(id) ? f.delete(id) : f.add(id);
    E.set("connect", { ...cur, favs: [...f] });
  };
  const list = useMemo(() => {
    let r = rows || [];
    const s = q.trim().toLowerCase();
    if (s) r = r.filter((c) => (c.name || "").toLowerCase().includes(s) || (c.username || "").includes(s));
    if (tab === "fav") r = r.filter((c) => favs.includes(c.id));
    if (tab === "new") r = [...r].sort((a, b) => (b.at || "").localeCompare(a.at || "")).slice(0, 12);
    return r;
  }, [rows, q, tab, favs]);
  return (
    <div className="grid gap-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold">{t("cn_fr_t")}</h1>
          <p className="text-sm text-ink-2">{t("cn_fr_d", { n: rows?.length ?? 0 })}</p>
        </div>
        <Button asChild><Link to="/connect/discover">{t("cn_fr_more")}</Link></Button>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-0 flex-1 basis-60">
          <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("cn_fr_ph")} className="pl-9" aria-label={t("cn_fr_ph")} />
        </div>
        <div className="flex gap-1.5" role="tablist" aria-label={t("cn_fr_t")}>
          {(["all", "fav", "new"] as const).map((x) => (
            <button key={x} type="button" role="tab" aria-selected={tab === x} onClick={() => setTab(x)}
              className={cn("rounded-full border px-3.5 py-1.5 text-sm font-bold", tab === x ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2")}>
              {t("cn_fr_" + x)}
            </button>
          ))}
        </div>
      </div>
      {rows === null ? (
        <div className="grid place-items-center py-14"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
      ) : list.length === 0 ? (
        <EmptyState icon={<Users />} title={t(rows.length ? "cn_fr_none_f" : "cn_fr_none")} desc={t("cn_fr_none_d")}
          action={<Button asChild variant="outline"><Link to="/connect/discover">{t("cn_qa_find")}</Link></Button>} />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((c) => (
            <Card key={c.id} className="flex min-w-0 flex-col gap-2.5 p-4">
              <div className="flex min-w-0 items-start gap-3">
                <Link to={`/connect/u/${c.id}`} className="shrink-0 no-underline"><CAvatar card={c} size={46} /></Link>
                <div className="min-w-0 flex-1">
                  <Link to={`/connect/u/${c.id}`} className="block truncate font-bold text-ink no-underline hover:underline">{c.name || c.username}</Link>
                  <div className="truncate text-xs font-semibold text-ink-2">{c.username ? `@${c.username}` : ""}{c.at ? ` · ${t("cn_fr_since", { d: date(new Date(c.at)) })}` : ""}</div>
                </div>
                <button type="button" onClick={() => toggleFav(c.id)} aria-pressed={favs.includes(c.id)} aria-label={t("cn_fr_fav")}
                  className={cn("rounded-full p-1.5", favs.includes(c.id) ? "text-gold" : "text-ink-2 hover:text-gold")}>
                  <Star className="size-5" fill={favs.includes(c.id) ? "currentColor" : "none"} aria-hidden />
                </button>
              </div>
              <InterestChips tags={c.interests} />
              <div className="mt-auto flex items-center gap-1.5 pt-1">
                <Button size="sm" variant="outline" disabled className="gap-1 opacity-70" title={t("soon")}><MessageCircle className="size-4" aria-hidden />{t("cn_msg")}</Button>
                <Button size="sm" variant="outline" asChild className="gap-1"><Link to="/battle"><Swords className="size-4" aria-hidden />{t("cn_challenge")}</Link></Button>
                <span className="ml-auto"><StudentMenu card={{ ...c, rel: "friends" }} rel="friends" onChanged={load} /></span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ConnectFriends() {
  const { t } = useT();
  useTitle(t("cn_fr_t"));
  return <MeProvider><SignInGate><Friends /></SignInGate></MeProvider>;
}
