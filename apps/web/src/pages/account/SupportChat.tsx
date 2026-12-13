/* W-S46 Support chat (ticket). No staffed desk is connected yet, so the page never pretends an agent is replying. */
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Calendar, CheckCircle2, Clock, FileText, Folder, Info, Paperclip, RefreshCw, RotateCcw, Send, WifiOff, X } from "lucide-react";
import { saveTicket, tickets, type Ticket, type TicketMsg } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { useOnline, fmtBytes } from "@/lib/offline";
import { Avatar } from "@/components/account";
import { EmptyState } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const OK_TYPES = ["image/png", "image/jpeg", "application/pdf"], MAX_FILES = 5, MAX_BYTES = 10 * 1048576;

export default function SupportChat() {
  const { id } = useParams();
  const { t, date } = useT();
  useTitle(t("sc_t"));
  const E = useEngine();
  const on = useOnline();
  const all = tickets(E), tk = all.find((x) => x.id === id);
  const [msg, setMsg] = useState(""), [files, setFiles] = useState<File[]>([]), [fErr, setFErr] = useState("");
  const fileRef = useRef<HTMLInputElement>(null), endRef = useRef<HTMLDivElement>(null);
  const u = E.user(), me = u.name || t("student");
  const when = (at: number) => date(at, { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [tk?.msgs.length]);
  // Queued messages go out automatically once the connection is back.
  useEffect(() => { if (on && tk?.msgs.some((m) => m.queued)) saveTicket(E, { ...tk, msgs: tk.msgs.map((m) => ({ ...m, queued: false })) }); }, [on]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!tk) return <Card><EmptyState icon={<FileText />} title={t("sc_nf")} desc={t("sc_nf_d")} action={<Button asChild><Link to="/help">{t("sc_back")}</Link></Button>} /></Card>;

  const upd = (p: Partial<Ticket>) => saveTicket(E, { ...tk, ...p });
  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files, ...Array.from(list)];
    if (next.some((f) => !OK_TYPES.includes(f.type))) { setFErr(t("sc_e_type")); return; }
    if (next.length > MAX_FILES) { setFErr(t("sc_e_count")); return; }
    if (next.reduce((a, f) => a + f.size, 0) > MAX_BYTES) { setFErr(t("sc_e_size")); return; }
    setFErr(""); setFiles(next);
  };
  const send = () => {
    if (!msg.trim() && !files.length) return;
    const m: TicketMsg = { from: "you", text: msg.trim(), at: Date.now(), files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })), queued: !on };
    upd({ msgs: [...tk.msgs, m] });
    setMsg(""); setFiles([]);
    if (!on) toast(t("sc_queued_t"));
  };
  const queued = tk.msgs.filter((m) => m.queued).length;
  const retry = () => { if (!navigator.onLine) { toast.error(t("sc_still_off")); return; } upd({ msgs: tk.msgs.map((m) => ({ ...m, queued: false })) }); toast.success(t("sc_sent_now")); };
  const others = all.filter((x) => x.id !== tk.id);

  return (
    <>
      <Link to="/help" className="flex w-fit items-center gap-1.5 text-sm font-semibold text-ink-2 hover:text-green-ink"><ArrowLeft className="size-4" />{t("sc_back")}</Link>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <Card className="flex min-h-[560px] flex-col">
          <div className="flex flex-wrap items-start gap-3 border-b border-line p-5">
            <span className="grid size-10 place-items-center rounded-xl bg-mint text-green-ink" aria-hidden><MessageIcon /></span>
            <div className="min-w-0 flex-1">
              <h1 className="flex flex-wrap items-center gap-2 font-display text-xl font-extrabold">{t("sc_ticket", { id: tk.id })}<Badge variant={tk.status === "open" ? "default" : "muted"}>{t("sc_st_" + tk.status)}</Badge></h1>
              <p className="text-sm text-ink-2">{t("sc_subject")}: {tk.subject}</p>
            </div>
          </div>
          <p className="mx-5 mt-4 flex items-start gap-2 rounded-xl bg-canvas px-3.5 py-2.5 text-xs text-ink-2" role="note"><Info className="mt-0.5 size-3.5 shrink-0" />{t("sc_agent_off")}</p>
          <ol className="flex flex-1 flex-col gap-4 overflow-y-auto p-5" aria-label={t("sc_conv")}>
            {tk.msgs.map((m, i) => (
              <li key={i} className="flex gap-3">
                {m.from === "you" ? <Avatar name={me} src={u.avatar} size={36} /> : <span className="grid size-9 place-items-center rounded-full bg-deep text-xs font-bold text-white">S</span>}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2"><b className="text-sm">{m.from === "you" ? t("sc_you") : m.from === "agent" ? t("sc_agent", { n: m.by || "" }) : t("sc_system")}</b><time className="text-xs text-ink-2">{when(m.at)}</time></div>
                  <div className={cn("mt-1 rounded-xl px-3.5 py-2.5 text-sm", m.from === "you" ? "bg-mint/60" : "bg-canvas")}>
                    {m.text && <p className="whitespace-pre-wrap break-words">{m.text}</p>}
                    {!!m.files?.length && <ul className="mt-2 flex flex-wrap gap-1.5">{m.files.map((f, k) => <li key={k} className="flex items-center gap-1 rounded-lg border border-line bg-surface px-2 py-1 text-xs"><Paperclip className="size-3" />{f.name} · {fmtBytes(f.size)}</li>)}</ul>}
                  </div>
                  {m.queued && <p className="mt-1 flex items-center gap-1 text-xs text-warn-ink"><Clock className="size-3" />{t("sc_queued")}</p>}
                </div>
              </li>
            ))}
            <div ref={endRef} />
          </ol>
          {tk.status === "open" ? (
            <div className="border-t border-line p-4">
              {!!files.length && <ul className="mb-2 flex flex-wrap gap-1.5">{files.map((f, k) => (
                <li key={k} className="flex items-center gap-1 rounded-lg border border-line bg-canvas px-2 py-1 text-xs">{f.name} · {fmtBytes(f.size)}
                  <button type="button" aria-label={t("sc_rm_file", { f: f.name })} onClick={() => setFiles(files.filter((_, j) => j !== k))}><X className="size-3" /></button></li>))}</ul>}
              <div className="flex items-end gap-2">
                <Button variant="outline" size="icon" aria-label={t("sc_attach")} onClick={() => fileRef.current?.click()}><Paperclip /></Button>
                <input ref={fileRef} type="file" multiple accept=".png,.jpg,.jpeg,.pdf" className="sr-only" tabIndex={-1} onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
                <label htmlFor="sc-msg" className="sr-only">{t("sc_type")}</label>
                <Textarea id="sc-msg" rows={1} value={msg} maxLength={4000} placeholder={t("sc_type")} onChange={(e) => setMsg(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} className="min-h-[44px] flex-1 resize-none" />
                <Button size="icon" aria-label={t("sc_send")} onClick={send} disabled={!msg.trim() && !files.length}><Send /></Button>
              </div>
              {fErr ? <p className="mt-1.5 text-xs text-err" role="alert">{fErr}</p> : <p className="mt-1.5 text-xs text-ink-2">{t("sc_limits")}</p>}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line p-4 text-sm"><span className="text-ink-2">{t("sc_closed_note")}</span>
              <Button variant="outline" size="sm" onClick={() => upd({ status: "open" })}><RotateCcw />{t("sc_reopen")}</Button></div>
          )}
        </Card>
        <div className="grid gap-4">
          <Card className="p-5">
            <h2 className="font-display text-lg font-bold">{t("sc_details")}</h2>
            <dl className="mt-3 grid gap-3 text-sm [&_dt]:flex [&_dt]:items-center [&_dt]:gap-2 [&_dt]:text-ink-2 [&_dd]:mt-0.5 [&_dd]:pl-6 [&_dd]:font-semibold [&_svg]:size-4">
              <div><dt><Folder />{t("hp_cat")}</dt><dd>{t("hp_c_" + tk.cat)}</dd></div>
              <div><dt><Calendar />{t("sc_created")}</dt><dd>{when(tk.created)}</dd></div>
              <div><dt><Info />{t("status")}</dt><dd className={tk.status === "open" ? "text-green-ink" : ""}>{t("sc_st_" + tk.status)}</dd></div>
            </dl>
            {tk.status === "open" && <Button variant="outline" size="sm" className="mt-4 w-full" onClick={() => { upd({ status: "resolved" }); toast.success(t("sc_resolved_t")); }}><CheckCircle2 />{t("sc_resolve")}</Button>}
          </Card>
          <Card className="p-5">
            <h2 className="font-display text-lg font-bold">{t("sc_other", { n: others.length })}</h2>
            {others.length ? <ul className="mt-2 grid gap-1">{others.slice(0, 5).map((x) => (
              <li key={x.id}><Link to={`/support/${x.id}`} className="flex items-start justify-between gap-2 rounded-lg px-2 py-2 hover:bg-mint/50">
                <span className="min-w-0"><b className="block text-sm">{x.id}</b><small className="block truncate text-xs text-ink-2">{x.subject}</small></span>
                <Badge variant={x.status === "open" ? "default" : "muted"}>{t("sc_st_" + x.status)}</Badge></Link></li>))}</ul>
              : <p className="mt-1 text-sm text-ink-2">{t("sc_no_other")}</p>}
          </Card>
          {(!on || queued > 0) && (
            <Card className="border-warn-line bg-warn-bg/60 p-5">
              <h2 className="flex items-center gap-2 font-bold"><WifiOff className="size-4 text-gold" />{t("sc_cant")}</h2>
              <p className="mt-1 text-sm">{t("sc_cant_d", { n: queued })}</p>
              <Button variant="outline" size="sm" className="mt-3" onClick={retry}><RefreshCw />{t("sc_retry")}</Button>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}

const MessageIcon = () => <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
