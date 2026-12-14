/* CN-06 Messages inbox: every conversation, with unread counts and a new-message picker. */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BellOff, Loader2, MessageCircle, Plus, Search } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { cFriends, type CCard } from "@/lib/connect";
import { cnPoke, cvList, cvOpenDm, useLive, type InboxRow } from "@/lib/chat";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { EmptyState } from "@/components/common";
import { useWhen } from "@/components/account";
import { CAvatar, CIcon, cnErr, MeProvider, SignInGate } from "@/components/connect/ui";

export function GroupBadge({ emoji, size = 46, className }: { emoji: string; size?: number; className?: string }) {
  return (
    <span aria-hidden className={cn("grid shrink-0 select-none place-items-center rounded-full bg-mint", className)}
      style={{ width: size, height: size, fontSize: size * 0.48 }}>{emoji}</span>
  );
}

function NewMessage({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useT();
  const nav = useNavigate();
  const [friends, setFriends] = useState<CCard[] | null>(null);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  useEffect(() => { if (open) { setQ(""); cFriends().then((f) => setFriends(f.friends)).catch(() => setFriends([])); } }, [open]);
  const list = (friends || []).filter((f) => !q || (f.name || "").toLowerCase().includes(q.toLowerCase()) || (f.username || "").includes(q.toLowerCase()));
  const start = async (id: string) => {
    setBusy(id);
    try { const conv = await cvOpenDm(id); onClose(); nav(`/connect/chat/${conv}`); } catch (e) { cnErr(t, e); }
    setBusy(null);
  };
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md">
        <DialogTitle>{t("cn_new_msg")}</DialogTitle>
        <DialogDescription>{t("cn_new_msg_d")}</DialogDescription>
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("cn_fr_search")} aria-label={t("cn_fr_search")} />
        <div className="grid max-h-72 gap-1 overflow-y-auto">
          {friends === null ? <Loader2 className="mx-auto my-6 size-5 animate-spin text-ink-2" aria-label={t("loading")} /> :
            !list.length ? <p className="py-4 text-center text-sm text-ink-2">{t("cn_new_msg0")}</p> :
            list.map((f) => (
              <button key={f.id} type="button" disabled={busy === f.id} onClick={() => start(f.id)}
                className="flex items-center gap-3 rounded-xl px-2 py-2 text-left hover:bg-mint">
                <CAvatar card={f} size={38} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{f.name || f.username}</span>
                  {f.username && <span className="block truncate text-xs text-ink-2">@{f.username}</span>}
                </span>
                {busy === f.id ? <Loader2 className="size-4 animate-spin text-ink-2" aria-hidden /> : <MessageCircle className="size-4 text-green-ink" aria-hidden />}
              </button>
            ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Inbox() {
  const { t } = useT();
  const when = useWhen();
  const [rows, setRows] = useState<InboxRow[] | null>(null);
  const [tab, setTab] = useState<"all" | "unread" | "friends" | "groups">("all");
  const [q, setQ] = useState("");
  const [compose, setCompose] = useState(false);
  const load = useCallback(() => { cvList().then((r) => { setRows(r); cnPoke(); }).catch(() => setRows([])); }, []);
  useEffect(load, [load]);
  useLive({ table: "messages", poll: 20000, enabled: true, onChange: load });
  const name = (r: InboxRow) => r.kind === "dm" ? (r.peer?.name || r.peer?.username || "…") : (r.group?.name || "…");
  const list = useMemo(() => (rows || []).filter((r) =>
    (tab === "all" || (tab === "unread" ? r.unread > 0 : tab === "friends" ? r.kind === "dm" : r.kind === "group")) &&
    (!q || name(r).toLowerCase().includes(q.toLowerCase()))), [rows, tab, q]);
  const counts = {
    all: rows?.length || 0, unread: (rows || []).filter((r) => r.unread > 0).length,
    friends: (rows || []).filter((r) => r.kind === "dm").length, groups: (rows || []).filter((r) => r.kind === "group").length,
  };
  return (
    <div className="grid grid-cols-1 gap-5">
      <header className="flex flex-wrap items-center gap-3">
        <CIcon name="messages" size={44} />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-2xl font-extrabold">{t("cn_msg_t")}</h1>
          <p className="text-sm text-ink-2">{t("cn_msg_d")}</p>
        </div>
        <Button className="gap-1" onClick={() => setCompose(true)}><Plus className="size-4" aria-hidden />{t("cn_new_msg")}</Button>
      </header>
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={t("cn_msg_t")}>
        {(["all", "unread", "friends", "groups"] as const).map((x) => (
          <button key={x} type="button" role="tab" aria-selected={tab === x} onClick={() => setTab(x)}
            className={cn("rounded-full border px-4 py-1.5 text-sm font-bold", tab === x ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2")}>
            {t("cn_msg_" + x)} ({counts[x]})
          </button>
        ))}
      </div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("cn_msg_search")} aria-label={t("cn_msg_search")} className="pl-9" />
      </div>
      {rows === null ? (
        <div className="grid place-items-center py-14"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
      ) : !list.length ? (
        <EmptyState icon={<MessageCircle />} title={t("cn_msg0")} desc={t("cn_msg0_d")}
          action={<Button variant="outline" onClick={() => setCompose(true)}>{t("cn_new_msg")}</Button>} />
      ) : (
        <div className="grid grid-cols-1 gap-2.5">
          {list.map((r) => (
            <Link key={r.id} to={`/connect/chat/${r.id}`} className="min-w-0 no-underline">
              <Card className={cn("flex items-center gap-3 p-3.5 transition hover:-translate-y-0.5 hover:border-green", r.unread > 0 && !r.muted && "border-green/50 bg-mint/30")}>
                {r.kind === "dm" && r.peer ? <CAvatar card={r.peer} size={46} /> : <GroupBadge emoji={r.group?.emoji || "👥"} />}
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <b className="truncate text-[15px]">{name(r)}</b>
                    {r.kind === "group" && <small className="shrink-0 rounded-full bg-chip px-2 py-0.5 text-[10px] font-bold text-ink-2">{t("cn_grp_one")}</small>}
                    {r.muted && <BellOff className="size-3.5 shrink-0 text-ink-2" aria-label={t("cn_muted")} />}
                  </span>
                  <span className="block truncate text-sm text-ink-2">
                    {r.last ? (r.last.deleted ? t("cn_msg_deleted") : `${r.last.mine ? t("cn_you") : (r.kind === "group" && r.last.sender ? r.last.sender : "")}${r.last.mine || (r.kind === "group" && r.last.sender) ? ": " : ""}${r.last.body}`) : t("cn_msg_none")}
                  </span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  {r.last && <small className="text-xs text-ink-2">{when(Date.parse(r.last.at))}</small>}
                  {r.unread > 0 && <span className={cn("grid min-w-[22px] place-items-center rounded-full px-1.5 text-[11px] font-bold leading-[22px] text-white", r.muted ? "bg-ink-2/60" : "bg-green")}>{r.unread > 99 ? "99+" : r.unread}</span>}
                </span>
              </Card>
            </Link>
          ))}
        </div>
      )}
      <NewMessage open={compose} onClose={() => setCompose(false)} />
    </div>
  );
}

export default function ConnectMessages() {
  const { t } = useT();
  useTitle(t("cn_msg_t"));
  return <MeProvider><SignInGate><Inbox /></SignInGate></MeProvider>;
}
