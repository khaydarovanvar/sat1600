/* AI-A08 Exam integrity & audit: a restricted console of objective exam events (start, navigation, saves, pauses, connection
   changes, submits). Flags are rule-based signals, never conclusions. Any consequential decision needs a human reviewer, a
   written reason, and can be appealed; the appeal is decided by a different role. Every step is written to the audit log. */
import { useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, CheckCircle2, Download, Flag, Lock, PlayCircle, RefreshCw, Search, ShieldCheck, Users } from "lucide-react";
import { caseNext, igCase, igStep, integrityAttempts, type CaseSt, type ExamEvK } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const EVK: ExamEvK[] = ["start", "nav", "save", "pause", "resume", "offline", "online", "module", "break_end", "submit"];
const CS: Record<CaseSt, "muted" | "purple" | "default" | "warn" | "err" | "outline"> = { open: "muted", review: "purple", cleared: "default", noted: "outline", held: "err", appeal: "warn", upheld: "err", overturned: "default" };
const PAGE = 12;

export default function AdminIntegrity() {
  const { t, date } = useT();
  useTitle(t("ig_t"));
  const { E, can } = useAdmin();
  const review = can("integrity.review"), exp = can("audit.export");
  const all = integrityAttempts(E);
  const [f, setF] = useState({ flag: "all", st: "all", cat: "all" }), [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(null), [note, setNote] = useState(""), [page, setPage] = useState(0);
  const list = all.filter((a) => (f.flag === "all" || (f.flag === "flagged" ? a.flags.length > 0 : !a.flags.length)) && (f.st === "all" || igCase(E, a.sid).st === f.st)
    && (!q.trim() || (a.sid + " " + a.user).toLowerCase().includes(q.trim().toLowerCase())));
  const a = all.find((x) => x.sid === sel) || list.find((x) => x.flags.length) || list[0] || null;
  const cs = a ? igCase(E, a.sid) : null;
  const ev = a ? a.events.filter((e) => f.cat === "all" || e.k === f.cat) : [];
  const pages = Math.max(1, Math.ceil(ev.length / PAGE)), pg = Math.min(page, pages - 1);
  const when = (at: number) => date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const evs = all.flatMap((x) => x.events);
  const stats = [
    { k: "ig_m_attempts", v: all.length, I: Users }, { k: "ig_m_starts", v: evs.filter((e) => e.k === "start").length, I: PlayCircle },
    { k: "ig_m_reconnects", v: evs.filter((e) => e.k === "online").length, I: RefreshCw }, { k: "ig_m_flagged", v: all.filter((x) => x.flags.length).length, I: Flag },
    { k: "ig_m_done", v: all.length ? Math.round((all.filter((x) => x.end).length / all.length) * 100) + "%" : "—", I: CheckCircle2 },
  ];
  const step = (st: CaseSt) => {
    if (!a) return;
    try { igStep(E, a.sid, st, note); setNote(""); toast.success(t("ig_done_" + st)); }
    catch (e) { toast.error(t("ig_e_" + (e as Error).message)); }
  };
  const csv = () => {
    const rows = [["attempt", "user", "time_utc", "event", "module", "question"], ...all.flatMap((x) => x.events.map((e) => [x.sid, x.user, new Date(e.at).toISOString(), e.k, e.sec != null ? String(e.sec + 1) : "", e.q != null ? String(e.q + 1) : ""]))];
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
    const u = URL.createObjectURL(blob), el = document.createElement("a"); el.href = u; el.download = "exam-events.csv"; el.click(); URL.revokeObjectURL(u);
  };
  const fSel = (k: keyof typeof f, label: string, opts: [string, string][]) => (
    <div className="grid min-w-0 gap-1"><Label className="text-xs text-ink-2">{label}</Label>
      <Select value={f[k]} onValueChange={(v) => { setF({ ...f, [k]: v }); setPage(0); }}><SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
        <SelectContent>{opts.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select></div>
  );
  const minNote: Partial<Record<CaseSt, number>> = { noted: 10, held: 20, appeal: 10, upheld: 10, overturned: 10 };

  return (
    <Guard perm="integrity.view">
      <AdminHead title={t("ig_t")} sub={t("ig_s")} crumb={t("adn_integrity")}>
        {exp && <Button variant="outline" onClick={csv}><Download />{t("ig_export")}</Button>}
      </AdminHead>
      <div className="flex items-start gap-3 rounded-xl border border-gold/50 bg-gold/10 p-4 text-sm"><AlertTriangle className="mt-0.5 size-5 shrink-0 text-gold" /><p>{t("ig_rule")}</p></div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {stats.map(({ k, v, I }) => <Card key={k}><CardContent className="grid gap-1 p-4"><span className="flex items-center gap-2 text-xs text-ink-2"><I className="size-4" />{t(k)}</span><b className="text-2xl">{v}</b></CardContent></Card>)}
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <Card className="min-w-0"><CardContent className="grid content-start gap-3 p-5">
          <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
            <Label htmlFor="ig-q" className="sr-only">{t("ig_search")}</Label><Input id="ig-q" type="search" className="pl-9" placeholder={t("ig_search")} value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="grid gap-2 sm:grid-cols-2">
            {fSel("flag", t("ig_f_flag"), [["all", t("all")], ["flagged", t("ig_flagged")], ["none", t("ig_unflagged")]])}
            {fSel("st", t("ig_f_case"), [["all", t("all")], ...(["open", "review", "cleared", "noted", "held", "appeal", "upheld", "overturned"] as CaseSt[]).map((s) => [s, t("ig_cs_" + s)] as [string, string])])}
          </div>
          <div className="overflow-x-auto"><table className="w-full min-w-[480px] text-sm">
            <thead className="text-left text-xs uppercase text-ink-2"><tr><th className="py-2 pr-2">{t("ig_attempt")}</th><th className="pr-2">{t("ig_user")}</th><th className="pr-2">{t("ig_started")}</th><th className="pr-2">{t("ig_flags")}</th><th>{t("ig_case")}</th></tr></thead>
            <tbody>{list.map((x) => { const c = igCase(E, x.sid); return (
              <tr key={x.sid} className={cn("cursor-pointer border-t border-line hover:bg-canvas", a?.sid === x.sid && "bg-mint/40")} onClick={() => { setSel(x.sid); setNote(""); setPage(0); }}>
                <td className="py-2 pr-2"><button type="button" className="font-mono font-semibold" aria-current={a?.sid === x.sid}>{x.sid}</button>{x.sample && <Badge variant="muted" className="ml-1.5">{t("adm_sample")}</Badge>}</td>
                <td className="pr-2 font-mono text-xs">{x.user === "U-LOCAL" ? t("ig_this_browser") : x.user}</td>
                <td className="whitespace-nowrap pr-2 text-ink-2">{date(x.start, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</td>
                <td className="pr-2">{x.flags.length ? <Badge variant={x.flags.some((g) => g.sev === "medium") ? "warn" : "outline"}><Flag className="size-3" />{x.flags.length}</Badge> : <span className="text-ink-2">—</span>}</td>
                <td><Badge variant={CS[c.st]}>{t("ig_cs_" + c.st)}</Badge></td></tr>); })}
              {!list.length && <tr><td colSpan={5} className="py-8 text-center text-ink-2">{t("qa_empty")}</td></tr>}</tbody></table></div>
          <p className="flex items-start gap-2 text-xs text-ink-2"><Lock className="mt-0.5 size-3.5 shrink-0" />{t("ig_privacy")}</p>
        </CardContent></Card>

        {a && cs ? (
          <Card className="min-w-0"><CardContent className="grid content-start gap-4 p-5">
            <div className="flex flex-wrap items-center gap-2"><b className="font-mono text-lg">{a.sid}</b><Badge variant={CS[cs.st]}>{t("ig_cs_" + cs.st)}</Badge>{a.sample && <Badge variant="muted">{t("adm_sample")}</Badge>}</div>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-sm">
              <dt className="text-ink-2">{t("ig_user")}</dt><dd className="font-mono">{a.user === "U-LOCAL" ? t("ig_this_browser") : a.user}</dd>
              <dt className="text-ink-2">{t("ig_test")}</dt><dd>{t(a.t === "math" ? "math_only" : a.t === "rw" ? "rw_only" : "full_sat")}</dd>
              <dt className="text-ink-2">{t("ig_started")}</dt><dd>{when(a.start)}</dd>
              <dt className="text-ink-2">{t("ig_ended")}</dt><dd>{a.end ? when(a.end) : t("ig_not_ended")}</dd>
              <dt className="text-ink-2">{t("ig_ip")}</dt><dd>{t("ig_not_collected")}</dd>
            </dl>

            <section className="grid gap-2"><h3 className="text-sm font-bold">{t("ig_signals")}</h3>
              {a.flags.length ? <ul className="grid gap-1.5 text-sm">{a.flags.map((g, i) => <li key={i} className="flex items-start gap-2 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2"><Flag className="mt-0.5 size-4 shrink-0 text-gold" /><span className="flex-1">{t("ig_fl_" + g.k, g.p)}</span><Badge variant={g.sev === "medium" ? "warn" : "outline"}>{t("ig_sev_" + g.sev)}</Badge></li>)}</ul>
                : <p className="text-sm text-ink-2">{t("ig_no_signals")}</p>}
              <small className="text-xs text-ink-2">{t("ig_signals_d")}</small></section>

            <section className="grid gap-2"><div className="flex flex-wrap items-end justify-between gap-2"><h3 className="text-sm font-bold">{t("ig_timeline", { n: a.events.length })}</h3>
              <div className="w-48">{fSel("cat", t("ig_f_event"), [["all", t("ig_all_events")], ...EVK.map((k) => [k, t("ig_ev_" + k)] as [string, string])])}</div></div>
              <ol className="grid gap-1 text-sm">{ev.slice(pg * PAGE, pg * PAGE + PAGE).map((e, i) => (
                <li key={i} className={cn("grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)_auto] items-center gap-2 rounded-md px-2 py-1", (e.k === "offline" || e.k === "pause") && "bg-gold/10")}>
                  <span className="truncate font-mono text-xs text-ink-2">{when(e.at)}</span><span>{t("ig_ev_" + e.k)}</span>
                  <span className="text-xs text-ink-2">{e.sec != null ? t("ig_mod_q", { m: e.sec + 1, q: e.q != null ? e.q + 1 : "—" }) : ""}</span></li>))}</ol>
              {pages > 1 && <div className="flex items-center justify-between text-sm"><Button size="sm" variant="ghost" disabled={pg === 0} onClick={() => setPage(pg - 1)}>{t("prev")}</Button><span>{t("qa_page", { p: pg + 1, n: pages })}</span><Button size="sm" variant="ghost" disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}>{t("next")}</Button></div>}
            </section>

            <section className="grid gap-2 rounded-xl border border-line p-4"><h3 className="flex items-center gap-2 text-sm font-bold"><ShieldCheck className="size-4" />{t("ig_review")}</h3>
              <p className="text-sm text-ink-2">{t("ig_cs_" + cs.st + "_d")}</p>
              {review && caseNext(cs.st).length > 0 && <>
                {caseNext(cs.st).some((s) => minNote[s]) && <><Label htmlFor="ig-note">{t("ig_note")}</Label><Textarea id="ig-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("ig_note_ph")} /></>}
                <div className="flex flex-wrap justify-end gap-2">{caseNext(cs.st).map((s) => (
                  <Button key={s} variant={s === "held" || s === "upheld" ? "outline" : s === "cleared" || s === "overturned" || s === "review" ? "default" : "outline"} className={cn((s === "held" || s === "upheld") && "text-err")}
                    disabled={note.trim().length < (minNote[s] || 0)} onClick={() => step(s)}>{t("ig_do_" + s)}</Button>))}</div>
                {caseNext(cs.st).includes("held") && <small className="text-xs text-ink-2">{t("ig_held_rule")}</small>}
                {cs.st === "appeal" && <small className="text-xs text-ink-2">{t("ig_appeal_rule")}</small>}
              </>}
              {!review && <p className="text-sm text-ink-2">{t("bpb_readonly")}</p>}
              {cs.hist.length > 0 && <ul className="grid gap-1 border-t border-line pt-2 text-sm">{[...cs.hist].reverse().map((h, i) => (
                <li key={i}><span className="flex flex-wrap items-center gap-2"><Badge variant={CS[h.st]}>{t("ig_cs_" + h.st)}</Badge><span>{t("adm_r_" + h.by)}</span><span className="text-ink-2">{when(h.at)}</span></span>{h.note && <p className="mt-0.5 break-words text-ink-2">{h.note}</p>}</li>))}</ul>}
            </section>
          </CardContent></Card>
        ) : <Card><CardContent className="p-8 text-center text-sm text-ink-2">{t("qa_pick")}</CardContent></Card>}
      </div>
    </Guard>
  );
}
