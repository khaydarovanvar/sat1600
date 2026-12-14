/* CN-07/08 Chat: one screen for private (friend) and group conversations.
   Messages arrive over Supabase Realtime, with polling as the fallback. */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Bell, BellOff, Check, CheckCheck, Loader2, MoreHorizontal, Pin, SendHorizonal, ShieldBan, Smile, Flag, Trash2, Users } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { cBlock, type CCard } from "@/lib/connect";
import { cnPoke, cvDelete, cvList, cvMessages, cvMute, cvReact, cvRead, cvSend, grpGet, REACTIONS, useLive, type ChatMsg, type ChatPage, type InboxRow } from "@/lib/chat";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useWhen } from "@/components/account";
import { CAvatar, cnErr, MeProvider, ReportDialog, SignInGate } from "@/components/connect/ui";
import { GroupBadge } from "./ConnectMessages";

function DayLine({ at }: { at: string }) {
  const { t, date } = useT();
  const d = new Date(at), n = new Date(), y = new Date(); y.setDate(n.getDate() - 1);
  const label = d.toDateString() === n.toDateString() ? t("today") : d.toDateString() === y.toDateString() ? t("nt_yesterday") : date(d);
  return <div className="my-3 text-center text-[11px] font-bold uppercase tracking-wide text-ink-2" aria-hidden>{label}</div>;
}

function Reacts({ m, onToggle }: { m: ChatMsg; onToggle: (e: string | null) => void }) {
  if (!m.reacts.length) return null;
  const agg = new Map<string, { n: number; me: boolean }>();
  for (const r of m.reacts) { const a = agg.get(r.e) || { n: 0, me: false }; a.n++; a.me ||= r.me; agg.set(r.e, a); }
  return (
    <span className={cn("mt-1 flex flex-wrap gap-1", m.mine && "justify-end")}>
      {[...agg].map(([e, a]) => (
        <button key={e} type="button" onClick={() => onToggle(a.me ? null : e)}
          className={cn("rounded-full border px-1.5 py-0.5 text-xs", a.me ? "border-green bg-mint" : "border-line bg-surface")}>
          {e}{a.n > 1 ? ` ${a.n}` : ""}
        </button>
      ))}
    </span>
  );
}

function Bubble({ m, group, canModerate, onReact, onDelete, onReport }: {
  m: ChatMsg; group: boolean; canModerate: boolean;
  onReact: (e: string | null) => void; onDelete: () => void; onReport: (c: CCard) => void;
}) {
  const { t, date } = useT();
  const [pick, setPick] = useState(false);
  const time = date(Date.parse(m.at), { hour: "numeric", minute: "2-digit" });
  return (
    <div className={cn("group/m flex w-full gap-2", m.mine ? "justify-end" : "justify-start")}>
      {!m.mine && (m.sender ? (
        <Link to={`/connect/u/${m.sender.id}`} className="mt-auto shrink-0 no-underline" tabIndex={-1} aria-hidden>
          <CAvatar card={m.sender} size={30} />
        </Link>) : <span className="w-[30px] shrink-0" aria-hidden />)}
      <div className={cn("relative max-w-[78%] sm:max-w-[65%]", m.mine && "text-right")}>
        {group && !m.mine && m.sender && (
          <Link to={`/connect/u/${m.sender.id}`} className="mb-0.5 block truncate text-left text-xs font-bold text-green-ink no-underline">{m.sender.name || m.sender.username}</Link>
        )}
        <div className={cn("relative inline-block rounded-2xl px-3.5 py-2 text-left text-[15px] leading-snug",
          m.deleted ? "border border-dashed border-line text-ink-2" : m.mine ? "rounded-br-md bg-green text-white" : "rounded-bl-md border border-line bg-surface text-ink")}>
          {m.deleted ? <i className="text-sm">{t("cn_msg_deleted")}</i> : <span className="whitespace-pre-wrap break-words">{m.body}</span>}
          <span className={cn("ml-2 inline-flex translate-y-0.5 items-center gap-0.5 whitespace-nowrap text-[10px]", m.mine && !m.deleted ? "text-white/75" : "text-ink-2")}>
            {time}
            {m.mine && !m.deleted && (m.pending ? <Check className="size-3 opacity-60" aria-label={t("cn_sending")} /> : m.read ? <CheckCheck className="size-3" aria-label={t("cn_read")} /> : <Check className="size-3" aria-label={t("cn_sent")} />)}
          </span>
        </div>
        {!m.deleted && (
          <span className={cn("absolute -top-2.5 hidden gap-0.5 group-hover/m:flex", m.mine ? "left-0 -translate-x-1" : "right-0 translate-x-1")}>
            <button type="button" onClick={() => setPick((v) => !v)} aria-label={t("cn_react_a")}
              className="grid size-6 place-items-center rounded-full border border-line bg-surface text-ink-2 shadow-sm hover:text-ink"><Smile className="size-3.5" aria-hidden /></button>
            {(m.mine || canModerate || (!m.mine && m.sender)) && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button type="button" aria-label={t("cn_more_a")} className="grid size-6 place-items-center rounded-full border border-line bg-surface text-ink-2 shadow-sm hover:text-ink"><MoreHorizontal className="size-3.5" aria-hidden /></button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align={m.mine ? "start" : "end"}>
                  {(m.mine || canModerate) && <DropdownMenuItem className="text-err" onClick={onDelete}><Trash2 className="mr-1.5 size-4" aria-hidden />{t("cn_msg_delete")}</DropdownMenuItem>}
                  {!m.mine && m.sender && <DropdownMenuItem className="text-err" onClick={() => m.sender && onReport({ ...m.sender, interests: [] })}><Flag className="mr-1.5 size-4" aria-hidden />{t("cn_report_t")}</DropdownMenuItem>}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </span>
        )}
        {pick && (
          <span className={cn("absolute z-10 mt-1 flex gap-0.5 rounded-full border border-line bg-surface p-1 shadow-card", m.mine ? "right-0" : "left-0")} role="group" aria-label={t("cn_react_a")}>
            {REACTIONS.map((e) => (
              <button key={e} type="button" className="rounded-full px-1 text-lg hover:bg-mint" onClick={() => { setPick(false); onReact(e); }}>{e}</button>
            ))}
          </span>
        )}
        <Reacts m={m} onToggle={onReact} />
      </div>
    </div>
  );
}

function Chat() {
  const { t } = useT();
  const { id = "" } = useParams();
  const nav = useNavigate();
  const when = useWhen();
  const [meta, setMeta] = useState<InboxRow | null | undefined>(undefined);
  const [page, setPage] = useState<ChatPage | null>(null);
  const [older, setOlder] = useState<ChatMsg[]>([]);
  const [noMore, setNoMore] = useState(false);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [report, setReport] = useState<CCard | null>(null);
  const [myRole, setMyRole] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const stick = useRef(true);

  const load = useCallback(() => {
    cvMessages(id).then((p) => { setPage(p); void cvRead(id).then(cnPoke).catch(() => undefined); })
      .catch(() => setPage({ items: [], others_read: null, muted: false }));
  }, [id]);
  useEffect(() => {
    setPage(null); setOlder([]); setNoMore(false); setMeta(undefined); setMyRole(null); setPinned(null);
    load();
    cvList().then((rows) => {
      const r = rows.find((x) => x.id === id) || null;
      setMeta(r);
      if (r?.kind === "group" && r.group) {
        grpGet(r.group.id).then((g) => { setMyRole(g.role); setPinned(g.pinned); }).catch(() => undefined);
      }
    }).catch(() => setMeta(null));
  }, [id, load]);
  const live = useLive({ table: "messages", filter: `conversation_id=eq.${id}`, poll: 12000, enabled: !!id, onChange: load });
  useLive({ table: "message_reactions", poll: 0, enabled: !!id, onChange: load });

  const msgs = useMemo(() => {
    const seen = new Set<number>();
    const all = [...older, ...(page?.items || [])].filter((m) => (seen.has(m.id) ? false : (seen.add(m.id), true)));
    all.sort((a, b) => a.id - b.id);
    const read = page?.others_read ? Date.parse(page.others_read) : 0;
    return all.map((m) => ({ ...m, read: m.mine && Date.parse(m.at) <= read }));
  }, [older, page]);

  useEffect(() => { if (stick.current) endRef.current?.scrollIntoView({ block: "end" }); }, [msgs.length]);
  const onScroll = () => {
    const el = boxRef.current; if (!el) return;
    stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
  };

  const send = async () => {
    const body = draft.trim();
    if (!body || sending) return;
    setSending(true); setDraft(""); stick.current = true;
    const tmp: ChatMsg = { id: Date.now() * 1000, body, deleted: false, at: new Date().toISOString(), mine: true, sender: null, reacts: [], pending: true };
    setOlder((o) => [...o, tmp]);
    try { await cvSend(id, body); load(); }
    catch (e) { cnErr(t, e); setDraft(body); }
    setOlder((o) => o.filter((m) => m !== tmp));
    setSending(false);
  };
  const loadOlder = async () => {
    const first = msgs.find((m) => !m.pending);
    if (!first) return;
    try {
      const p = await cvMessages(id, first.id);
      if (!p.items.length) setNoMore(true);
      setOlder((o) => [...p.items, ...o]);
      stick.current = false;
    } catch (e) { cnErr(t, e); }
  };
  const react = async (m: ChatMsg, e: string | null) => { try { await cvReact(m.id, e); load(); } catch (err) { cnErr(t, err); } };
  const del = async (m: ChatMsg) => { try { await cvDelete(m.id); load(); } catch (err) { cnErr(t, err); } };
  const mute = async () => {
    if (!page) return;
    try { await cvMute(id, !page.muted); setPage({ ...page, muted: !page.muted }); toast.success(t(page.muted ? "cn_unmuted" : "cn_muted_ok")); cnPoke(); }
    catch (e) { cnErr(t, e); }
  };

  const isGroup = meta?.kind === "group";
  const title = isGroup ? meta?.group?.name : (meta?.peer?.name || meta?.peer?.username);
  useTitle(title || t("cn_msg_t"));
  const canModerate = isGroup && !!myRole && ["owner", "admin", "moderator"].includes(myRole);

  return (
    <div className="mx-auto flex h-[calc(100dvh-140px)] min-h-[420px] w-full max-w-3xl flex-col">
      <Card className="flex items-center gap-2.5 rounded-b-none p-3">
        <Button asChild variant="ghost" size="icon" aria-label={t("back")}><Link to="/connect/messages"><ArrowLeft className="size-5" aria-hidden /></Link></Button>
        {meta === undefined ? <Loader2 className="size-4 animate-spin text-ink-2" aria-hidden /> : isGroup ? (
          <>
            <GroupBadge emoji={meta?.group?.emoji || "👥"} size={40} />
            <Link to={`/connect/g/${meta?.group?.id}`} className="min-w-0 flex-1 no-underline">
              <b className="block truncate text-[15px] text-ink">{title}</b>
              <small className="flex items-center gap-1 text-xs text-ink-2"><Users className="size-3" aria-hidden />{t("cn_grp_members_n", { n: meta?.group?.members || 0 })}</small>
            </Link>
          </>
        ) : meta?.peer ? (
          <>
            <CAvatar card={meta.peer} size={40} />
            <Link to={`/connect/u/${meta.peer.id}`} className="min-w-0 flex-1 no-underline">
              <b className="block truncate text-[15px] text-ink">{title}</b>
              {meta.peer.username && <small className="block truncate text-xs text-ink-2">@{meta.peer.username}</small>}
            </Link>
          </>
        ) : <b className="min-w-0 flex-1 truncate text-[15px]">{t("cn_msg_t")}</b>}
        <span className="relative flex size-2.5 shrink-0" title={live ? t("cn_live") : t("cn_live_off")} aria-label={live ? t("cn_live") : t("cn_live_off")}>
          <span className={cn("size-2.5 rounded-full", live ? "bg-green" : "bg-ink-2/40")} />
        </span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" aria-label={t("cn_more_a")}><MoreHorizontal className="size-5" aria-hidden /></Button></DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {isGroup
              ? <DropdownMenuItem asChild><Link to={`/connect/g/${meta?.group?.id}`} className="no-underline">{t("cn_grp_open")}</Link></DropdownMenuItem>
              : meta?.peer && <DropdownMenuItem asChild><Link to={`/connect/u/${meta.peer.id}`} className="no-underline">{t("cn_view_profile")}</Link></DropdownMenuItem>}
            <DropdownMenuItem onClick={mute}>{page?.muted ? <Bell className="mr-1.5 size-4" aria-hidden /> : <BellOff className="mr-1.5 size-4" aria-hidden />}{t(page?.muted ? "cn_unmute" : "cn_mute")}</DropdownMenuItem>
            {!isGroup && meta?.peer && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-err" onClick={() => meta.peer && setReport({ ...meta.peer, interests: [] })}><Flag className="mr-1.5 size-4" aria-hidden />{t("cn_report_t")}</DropdownMenuItem>
                <DropdownMenuItem className="text-err" onClick={async () => { try { await cBlock(meta.peer!.id, true); toast.success(t("cn_blocked_ok")); nav("/connect/messages"); } catch (e) { cnErr(t, e); } }}>
                  <ShieldBan className="mr-1.5 size-4" aria-hidden />{t("cn_block")}
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </Card>
      {pinned && (
        <div className="flex items-center gap-2 border-x border-line bg-warn-bg px-3 py-1.5 text-xs font-semibold text-ink">
          <Pin className="size-3.5 shrink-0 text-gold" aria-hidden /><span className="truncate">{pinned}</span>
        </div>
      )}
      <div ref={boxRef} onScroll={onScroll} className="flex-1 overflow-y-auto border-x border-line bg-canvas px-3 py-3">
        {page === null ? (
          <div className="grid h-full place-items-center"><Loader2 className="size-5 animate-spin text-ink-2" aria-label={t("loading")} /></div>
        ) : (
          <>
            {!noMore && (page?.items.length || 0) >= 50 && (
              <div className="pb-2 text-center"><Button variant="outline" size="sm" onClick={loadOlder}>{t("cn_msg_older")}</Button></div>
            )}
            {!msgs.length && <p className="py-10 text-center text-sm text-ink-2">{t(isGroup ? "cn_msg_first_g" : "cn_msg_first")}</p>}
            {msgs.map((m, i) => {
              const prev = msgs[i - 1];
              const newDay = !prev || new Date(prev.at).toDateString() !== new Date(m.at).toDateString();
              return (
                <div key={m.id} className="mb-1.5">
                  {newDay && <DayLine at={m.at} />}
                  <Bubble m={m} group={!!isGroup} canModerate={canModerate}
                    onReact={(e) => react(m, e)} onDelete={() => del(m)} onReport={setReport} />
                </div>
              );
            })}
            <div ref={endRef} />
          </>
        )}
      </div>
      <Card className="flex items-end gap-2 rounded-t-none p-2.5">
        <textarea
          value={draft} onChange={(e) => setDraft(e.target.value.slice(0, 2000))} rows={1}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(); } }}
          placeholder={t("cn_msg_ph")} aria-label={t("cn_msg_ph")}
          className="max-h-32 min-h-[42px] flex-1 resize-none rounded-xl border border-line bg-canvas px-3 py-2.5 text-[15px] text-ink outline-none focus:border-green" />
        <Button size="icon" className="size-[42px] shrink-0" onClick={send} disabled={sending || !draft.trim()} aria-label={t("cn_send")}>
          {sending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <SendHorizonal className="size-5" aria-hidden />}
        </Button>
      </Card>
      <p className="mt-1.5 text-center text-[11px] text-ink-2">{t("cn_msg_note")} · {meta?.last ? when(Date.parse(meta.last.at)) : ""}</p>
      <ReportDialog target={report} open={!!report} onClose={() => setReport(null)} />
    </div>
  );
}

export default function ConnectChat() {
  return <MeProvider><SignInGate><Chat /></SignInGate></MeProvider>;
}
