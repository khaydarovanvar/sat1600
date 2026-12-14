/* CN-03 Friend Requests: received and sent, with accept, decline, block and report. */
import { useCallback, useEffect, useState } from "react";
import { Check, Clock, Loader2, UserPlus, X } from "lucide-react";
import { toast } from "sonner";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { cCancel, cFriends, cRespond, type CFriends } from "@/lib/connect";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common";
import { CAvatar, cnErr, InterestChips, MeProvider, SignInGate, StudentMenu, useMe } from "@/components/connect/ui";
import { Link } from "react-router-dom";

function Row({ c, right }: { c: CFriends["incoming"][number]; right: React.ReactNode }) {
  const { date } = useT();
  return (
    <Card className="flex min-w-0 flex-wrap items-center gap-3 p-4">
      <Link to={`/connect/u/${c.id}`} className="shrink-0 no-underline"><CAvatar card={c} size={46} /></Link>
      <div className="min-w-0 flex-1">
        <Link to={`/connect/u/${c.id}`} className="block truncate font-bold text-ink no-underline hover:underline">{c.name || c.username}</Link>
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-2">
          {c.username && <span className="font-semibold">@{c.username}</span>}
          {c.at && <span>{date(new Date(c.at))}</span>}
        </div>
        <InterestChips tags={c.interests} className="mt-1" />
      </div>
      <div className="flex items-center gap-1.5">{right}</div>
    </Card>
  );
}

function Requests() {
  const { t } = useT();
  const { refresh: refreshMe } = useMe();
  const [data, setData] = useState<CFriends | null>(null);
  const [tab, setTab] = useState<"in" | "out">("in");
  const [busy, setBusy] = useState<string | null>(null);
  const load = useCallback(() => { cFriends().then(setData).catch(() => setData({ friends: [], incoming: [], outgoing: [] })); }, []);
  useEffect(load, [load]);
  const act = async (id: string, fn: () => Promise<unknown>, ok?: string) => {
    setBusy(id);
    try { await fn(); if (ok) toast.success(t(ok)); load(); refreshMe(); } catch (e) { cnErr(t, e); }
    setBusy(null);
  };
  const rows = tab === "in" ? data?.incoming : data?.outgoing;
  return (
    <div className="grid gap-5">
      <header>
        <h1 className="font-display text-2xl font-extrabold">{t("cn_req_t")}</h1>
        <p className="text-sm text-ink-2">{t("cn_req_d")}</p>
      </header>
      <div className="flex gap-1.5" role="tablist" aria-label={t("cn_req_t")}>
        {(["in", "out"] as const).map((x) => (
          <button key={x} type="button" role="tab" aria-selected={tab === x} onClick={() => setTab(x)}
            className={cn("rounded-full border px-4 py-1.5 text-sm font-bold", tab === x ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2")}>
            {t(x === "in" ? "cn_req_in" : "cn_req_out")}{data ? ` (${(x === "in" ? data.incoming : data.outgoing).length})` : ""}
          </button>
        ))}
      </div>
      {data === null ? (
        <div className="grid place-items-center py-14"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
      ) : !rows?.length ? (
        <EmptyState icon={tab === "in" ? <UserPlus /> : <Clock />} title={t(tab === "in" ? "cn_req_in0" : "cn_req_out0")} desc={t("cn_req_empty_d")}
          action={<Button asChild variant="outline"><Link to="/connect/discover">{t("cn_qa_find")}</Link></Button>} />
      ) : (
        <div className="grid gap-3">
          {rows.map((c) => (
            <Row key={c.id} c={c} right={tab === "in" ? (
              <>
                <Button size="sm" disabled={busy === c.id} className="gap-1" onClick={() => act(c.id, () => cRespond(c.id, true), "cn_now_friends")}><Check className="size-4" aria-hidden />{t("cn_accept")}</Button>
                <Button size="sm" variant="outline" disabled={busy === c.id} onClick={() => act(c.id, () => cRespond(c.id, false))} aria-label={t("cn_decline")}><X className="size-4" aria-hidden /></Button>
                <StudentMenu card={c} onChanged={load} />
              </>
            ) : (
              <>
                <Button size="sm" variant="outline" disabled={busy === c.id} onClick={() => act(c.id, () => cCancel(c.id))}>{t("cn_cancel_req")}</Button>
                <StudentMenu card={c} onChanged={load} />
              </>
            )} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ConnectRequests() {
  const { t } = useT();
  useTitle(t("cn_req_t"));
  return <MeProvider><SignInGate><Requests /></SignInGate></MeProvider>;
}
