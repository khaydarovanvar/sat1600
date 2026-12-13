/* AI-A04 AI output QA queue: reviewers compare an AI tutor response with the approved question, key and solution,
   then approve it, reject it or send it back for rework. Rejecting or rework needs a written reason, and every decision is audited.
   Items from students' "report a problem" are real; the rest are labelled sample responses until an AI provider is connected. */
import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, ChevronLeft, ChevronRight, Flag, RotateCcw, Search, ShieldAlert, XCircle } from "lucide-react";
import { BANK, QA_CATS, qaDecide, qaItems, type QaCat, type QaSev, type QaStatus } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { LETTERS, Note, SubjectBadge } from "@/components/common";
import { MathText, SafeMathText, plainText } from "@/components/MathText";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const SEV: Record<QaSev, "err" | "warn" | "muted"> = { high: "err", medium: "warn", low: "muted" };
const ST: Record<QaStatus, "purple" | "default" | "err" | "warn"> = { queue: "purple", approved: "default", rejected: "err", rework: "warn" };
const PAGE = 8;

export default function AdminAiQa() {
  const { t, date } = useT();
  useTitle(t("qa_t"));
  const { E, can } = useAdmin();
  const decide = can("content.edit");
  const all = qaItems(E);
  const [cat, setCat] = useState<"all" | QaCat>("all"), [f, setF] = useState({ st: "queue", sev: "all", lang: "all" }), [q, setQ] = useState("");
  const [page, setPage] = useState(0), [sel, setSel] = useState<string | null>(null), [note, setNote] = useState("");
  const list = all.filter((x) => (cat === "all" || x.cat === cat) && (f.st === "all" || x.status === f.st) && (f.sev === "all" || x.sev === f.sev) && (f.lang === "all" || x.lang === f.lang)
    && (!q.trim() || (x.id + " " + x.qid + " " + x.response + " " + (x.report || "")).toLowerCase().includes(q.trim().toLowerCase())));
  const pages = Math.max(1, Math.ceil(list.length / PAGE)), pg = Math.min(page, pages - 1);
  const it = all.find((x) => x.id === sel) || list[0] || null;
  const qn = it ? BANK[it.qid] : null;
  const open = all.filter((x) => x.status === "queue");
  const when = (at: number) => date(at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  const setFv = (k: keyof typeof f, v: string) => { setF({ ...f, [k]: v }); setPage(0); };
  const act = (d: Exclude<QaStatus, "queue">) => {
    if (!it) return;
    try { qaDecide(E, it.id, d, note); setNote(""); toast.success(t("qa_done_" + d, { id: it.id })); }
    catch { toast.error(t("qa_e_note")); }
  };
  const fSel = (k: keyof typeof f, label: string, opts: [string, string][]) => (
    <div className="grid min-w-0 gap-1"><Label className="text-xs text-ink-2">{label}</Label>
      <Select value={f[k]} onValueChange={(v) => setFv(k, v)}><SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
        <SelectContent>{opts.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select></div>
  );

  return (
    <Guard perm="content.view">
      <AdminHead title={t("qa_t")} sub={t("qa_s")} crumb={t("adn_ai_qa")} />
      <Note>{t("qa_note")}</Note>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[["qa_open", open.length, ""], ["qa_high", open.filter((x) => x.sev === "high").length, "text-err"], ["qa_reports", all.filter((x) => x.cat === "report").length, ""],
          ["qa_decided", all.filter((x) => x.status !== "queue").length, "text-green-ink"]].map(([k, n, c]) => (
          <Card key={k as string}><CardContent className="p-4"><small className="text-ink-2">{t(k as string)}</small><b className={cn("block text-2xl", c as string)}>{n as number}</b></CardContent></Card>))}
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label={t("qa_cats")}>
        {(["all", ...QA_CATS] as const).map((c) => { const n = all.filter((x) => (c === "all" || x.cat === c) && x.status === "queue").length; return (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => { setCat(c); setPage(0); }}
            className={cn("shrink-0 rounded-full border px-3 py-1.5 text-sm font-medium", cat === c ? "border-green bg-green text-white" : "border-line bg-surface hover:bg-canvas")}>
            {t("qa_c_" + c)}{n ? ` · ${n}` : ""}</button>); })}
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <Card className="min-w-0"><CardContent className="grid content-start gap-3 p-5">
          <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
            <Label htmlFor="qa-q" className="sr-only">{t("qa_search")}</Label>
            <Input id="qa-q" type="search" className="pl-9" placeholder={t("qa_search")} value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} /></div>
          <div className="grid gap-2 sm:grid-cols-3">
            {fSel("st", t("status"), [["all", t("all")], ["queue", t("qa_st_queue")], ["approved", t("qa_st_approved")], ["rejected", t("qa_st_rejected")], ["rework", t("qa_st_rework")]])}
            {fSel("sev", t("qa_sev"), [["all", t("all")], ["high", t("qa_sev_high")], ["medium", t("qa_sev_medium")], ["low", t("qa_sev_low")]])}
            {fSel("lang", t("qa_lang"), [["all", t("all")], ["en", "English"], ["ru", "Русский"], ["uz", "O‘zbekcha"]])}
          </div>
          <ul className="grid gap-1.5">
            {list.slice(pg * PAGE, pg * PAGE + PAGE).map((x) => (
              <li key={x.id}><button type="button" onClick={() => { setSel(x.id); setNote(""); }} aria-current={it?.id === x.id}
                className={cn("grid w-full gap-1 rounded-lg border px-3 py-2.5 text-left hover:bg-canvas", it?.id === x.id ? "border-green bg-mint/40" : "border-line")}>
                <span className="flex flex-wrap items-center gap-1.5 text-xs"><b className="font-mono">{x.id}</b><Badge variant={SEV[x.sev]}>{t("qa_sev_" + x.sev)}</Badge>
                  <Badge variant="outline">{t("qa_c_" + x.cat)}</Badge><Badge variant={ST[x.status]}>{t("qa_st_" + x.status)}</Badge>{x.sample && <Badge variant="muted">{t("adm_sample")}</Badge>}</span>
                <span className="truncate text-sm text-ink-2">{x.cat === "report" ? x.report : plainText(x.response.split("\n")[0])}</span>
                <small className="text-xs text-ink-2">{x.qid} · {x.lang.toUpperCase()} · {when(x.at)}</small>
              </button></li>))}
            {!list.length && <li className="py-8 text-center text-sm text-ink-2">{t("qa_empty")}</li>}
          </ul>
          {pages > 1 && <div className="flex items-center justify-between text-sm"><Button size="sm" variant="ghost" disabled={pg === 0} onClick={() => setPage(pg - 1)}><ChevronLeft />{t("prev")}</Button>
            <span>{t("qa_page", { p: pg + 1, n: pages })}</span><Button size="sm" variant="ghost" disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)}>{t("next")}<ChevronRight /></Button></div>}
        </CardContent></Card>

        {it && qn ? (
          <Card className="min-w-0"><CardContent className="grid content-start gap-4 p-5">
            <div className="flex flex-wrap items-center gap-2"><b className="font-mono text-lg">{it.id}</b><Badge variant={SEV[it.sev]}>{t("qa_sev_" + it.sev)}</Badge><Badge variant="outline">{t("qa_c_" + it.cat)}</Badge>
              <Badge variant={ST[it.status]}>{t("qa_st_" + it.status)}</Badge>{it.sample && <Badge variant="muted">{t("adm_sample")}</Badge>}</div>
            <p className="text-sm text-ink-2">{t("qa_c_" + it.cat + "_d")}</p>

            <section className="grid gap-2 rounded-xl border border-line p-4"><h3 className="flex items-center gap-2 text-sm font-bold"><SubjectBadge sub={qn.sub} />{t("qa_question", { id: qn.id })}</h3>
              {qn.passage && <MathText as="p" className="text-sm text-ink-2" text={qn.passage} />}
              <MathText as="p" className="text-sm" text={qn.stem} />
              <ul className="grid gap-1 text-sm">{qn.choices.map((c, i) => (<li key={i} className={cn("flex gap-2 rounded-md px-2 py-1", i === qn.answer && "bg-mint font-semibold")}><b>{LETTERS[i]}.</b><MathText text={c} />{i === qn.answer && <CheckCircle2 className="ml-auto size-4 text-green-ink" aria-label={t("qa_key")} />}</li>))}</ul>
            </section>

            <div className="grid min-w-0 gap-3 lg:grid-cols-2">
              <section className="grid content-start gap-2 rounded-xl border border-green/40 bg-mint/30 p-4"><h3 className="text-sm font-bold">{t("qa_approved_sol")}</h3>
                <ol className="grid list-decimal gap-1 pl-5 text-sm">{qn.steps.map((s, i) => <li key={i}><MathText text={s} /></li>)}</ol></section>
              {it.cat === "report" ? (
                <section className="grid content-start gap-2 rounded-xl border border-gold/50 bg-gold/10 p-4"><h3 className="flex items-center gap-2 text-sm font-bold"><Flag className="size-4" />{t("qa_report")}</h3>
                  <p className="whitespace-pre-wrap break-words text-sm">{it.report || t("qa_report_none")}</p></section>
              ) : (
                <section className="grid content-start gap-2 rounded-xl border border-err/30 bg-err-bg/40 p-4"><h3 className="flex items-center gap-2 text-sm font-bold"><ShieldAlert className="size-4" />{t("qa_ai_resp", { l: it.lang.toUpperCase() })}</h3>
                  <div className="grid gap-1 break-words text-sm">{it.response.split("\n").map((l, i) => <SafeMathText key={i} as="p" text={l} />)}</div></section>)}
            </div>

            {decide ? (
              <section className="grid gap-2"><Label htmlFor="qa-note">{t("qa_note_l")}</Label>
                <Textarea id="qa-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("qa_note_ph")} />
                <div className="flex flex-wrap justify-end gap-2">
                  <Button variant="outline" disabled={note.trim().length < 10} onClick={() => act("rework")}><RotateCcw />{t("qa_rework")}</Button>
                  <Button variant="outline" className="text-err" disabled={note.trim().length < 10} onClick={() => act("rejected")}><XCircle />{t("qa_reject")}</Button>
                  <Button onClick={() => act("approved")}><CheckCircle2 />{t("qa_approve")}</Button></div>
                <small className="text-xs text-ink-2">{t("qa_note_rule")}</small></section>
            ) : <p className="text-sm text-ink-2">{t("bpb_readonly")}</p>}

            <section className="grid gap-1.5"><h3 className="text-sm font-bold">{t("qa_history")}</h3>
              {it.decisions.length ? <ul className="grid gap-1 text-sm">{[...it.decisions].reverse().map((d, i) => (
                <li key={i} className="rounded-lg border border-line px-3 py-2"><span className="flex flex-wrap items-center gap-2"><Badge variant={ST[d.d]}>{t("qa_st_" + d.d)}</Badge><span>{t("adm_r_" + d.by)}</span><span className="text-ink-2">{when(d.at)}</span></span>
                  {d.note && <p className="mt-1 break-words text-ink-2">{d.note}</p>}</li>))}</ul> : <p className="text-sm text-ink-2">{t("qa_no_history")}</p>}
            </section>
          </CardContent></Card>
        ) : <Card><CardContent className="p-8 text-center text-sm text-ink-2">{t("qa_pick")}</CardContent></Card>}
      </div>
    </Guard>
  );
}
