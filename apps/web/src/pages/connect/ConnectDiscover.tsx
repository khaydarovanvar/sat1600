/* CN-02 Discover Students: search real SAT1600 accounts by username, name or friend code. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2, Search } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { cSearch, INTEREST_TAGS, type CCard } from "@/lib/connect";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/common";
import { SectionHead } from "@/components/game";
import { CIcon, MeProvider, SignInGate, StudentCard, useMe } from "@/components/connect/ui";

function Discover() {
  const { t } = useT();
  const { me } = useMe();
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const [rows, setRows] = useState<CCard[] | null>(null);
  const [busy, setBusy] = useState(false);
  const seq = useRef(0);
  useEffect(() => {
    const id = ++seq.current;
    setBusy(true);
    const h = setTimeout(() => {
      cSearch(q).then((r) => { if (seq.current === id) { setRows(r); setBusy(false); } })
        .catch(() => { if (seq.current === id) { setRows([]); setBusy(false); } });
    }, q ? 350 : 0);
    return () => clearTimeout(h);
  }, [q]);
  const list = useMemo(() => (rows || []).filter((c) => !tag || c.interests?.includes(tag)), [rows, tag]);
  return (
    <div className="grid gap-5">
      <header className="flex flex-wrap items-center gap-3">
        <CIcon name="friends" size={46} />
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-extrabold">{t("cn_disc_t")}</h1>
          <p className="text-sm text-ink-2">{t("cn_disc_d")}</p>
        </div>
      </header>
      <div className="relative max-w-xl">
        <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("cn_disc_ph")} className="pl-9" aria-label={t("cn_disc_t")} />
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("cn_disc_filters")}>
        {INTEREST_TAGS.map((x) => (
          <button key={x} type="button" aria-pressed={tag === x} onClick={() => setTag(tag === x ? null : x)}
            className={cn("rounded-full border px-3 py-1 text-xs font-bold", tag === x ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2 hover:border-green/50")}>
            {t("cn_tag_" + x.replace(/-/g, "_"))}
          </button>
        ))}
      </div>
      <section aria-live="polite">
        <SectionHead title={q.trim() ? t("cn_disc_results") : t("cn_disc_new")} sub={busy ? t("loading") : t("cn_disc_n", { n: list.length })} />
        {rows === null ? (
          <div className="grid place-items-center py-14"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
        ) : list.length === 0 ? (
          <EmptyState icon={<Search />} title={t("cn_disc_empty")} desc={t("cn_disc_empty_d")} />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{list.map((c) => <StudentCard key={c.id} card={c} />)}</div>
        )}
      </section>
      <Card className="flex flex-wrap items-center gap-3 p-4">
        <CIcon name="invite" size={36} />
        <p className="min-w-0 flex-1 text-sm text-ink-2">{me?.friend_code ? t("cn_disc_code", { code: me.friend_code }) : t("cn_disc_code0")}</p>
      </Card>
    </div>
  );
}

export default function ConnectDiscover() {
  const { t } = useT();
  useTitle(t("cn_disc_t"));
  return <MeProvider><SignInGate><Discover /></SignInGate></MeProvider>;
}
