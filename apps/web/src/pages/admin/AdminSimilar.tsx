/* AI-A06 Similar-question review: compare each suggested or AI-drafted variant with its source question, check the answer key
   against an independent solution, similarity, difficulty and translations, then approve, request changes or reject.
   Approved AI drafts only enter the question bank as drafts, so nothing unreviewed can reach a scored test. */
import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { CheckCircle2, RotateCcw, Search, XCircle } from "lucide-react";
import { BANK, sqChecks, sqDecide, sqItems, similarity, type SqItem, type SqStatus } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { Checks } from "@/components/admin";
import { DiffBadge, LETTERS, Note } from "@/components/common";
import { MathText, SafeMathText, plainText } from "@/components/MathText";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const SV: Record<SqStatus, "purple" | "default" | "warn" | "err"> = { pending: "purple", approved: "default", changes: "warn", rejected: "err" };

export default function AdminSimilar() {
  const { t, date } = useT();
  useTitle(t("sqr_t"));
  const { E, can } = useAdmin();
  const decide = can("content.edit");
  const all = sqItems(E);
  const [f, setF] = useState({ st: "pending", kind: "all", sub: "all" }), [q, setQ] = useState(""), [minSim, setMinSim] = useState(0);
  const [sel, setSel] = useState<string | null>(null), [note, setNote] = useState("");
  const simOf = (c: SqItem) => { const s = BANK[c.src]; return similarity((s.passage || "") + " " + s.stem, (c.data.passage || "") + " " + c.data.stem); };
  const list = all.filter((c) => (f.st === "all" || c.status === f.st) && (f.kind === "all" || c.kind === f.kind) && (f.sub === "all" || c.data.sub === f.sub) && simOf(c) >= minSim
    && (!q.trim() || (c.id + " " + c.src + " " + plainText(c.data.stem)).toLowerCase().includes(q.trim().toLowerCase())));
  const it = all.find((c) => c.id === sel) || list[0] || null;
  const src = it ? BANK[it.src] : null;
  const checks = it ? sqChecks(E, it) : [], fails = checks.filter((c) => c.lv === "fail").length;
  const counts = (s: string) => all.filter((c) => s === "all" || c.status === s).length;
  const act = (d: Exclude<SqStatus, "pending">) => {
    if (!it) return;
    try { const id = sqDecide(E, it.id, d, note); setNote(""); toast.success(id ? t("sqr_created", { id }) : t("sqr_done_" + d, { id: it.id })); }
    catch (e) { toast.error(t("sqr_e_" + (e as Error).message)); }
  };
  const fSel = (k: keyof typeof f, label: string, opts: [string, string][]) => (
    <div className="grid min-w-0 gap-1"><Label className="text-xs text-ink-2">{label}</Label>
      <Select value={f[k]} onValueChange={(v) => setF({ ...f, [k]: v })}><SelectTrigger aria-label={label}><SelectValue /></SelectTrigger>
        <SelectContent>{opts.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent></Select></div>
  );
  const qBox = (title: string, d: { stem: string; passage?: string; choices: string[]; answer: number }, safe: boolean, extra?: ReactNode) => {
    const M = safe ? SafeMathText : MathText;
    return (
      <section className="grid min-w-0 content-start gap-2 rounded-xl border border-line p-4"><h3 className="text-sm font-bold">{title}</h3>{extra}
        {d.passage && <M as="p" className="text-sm text-ink-2" text={d.passage} />}<M as="p" className="text-sm" text={d.stem} />
        <ul className="grid gap-1 text-sm">{d.choices.map((c, i) => <li key={i} className={cn("flex gap-2 rounded-md px-2 py-1", i === d.answer && "bg-mint font-semibold")}><b>{LETTERS[i]}.</b><M text={c} />{i === d.answer && <span className="ml-auto text-xs text-green-ink">{t("sqr_key")}</span>}</li>)}</ul></section>
    );
  };

  return (
    <Guard perm="content.view">
      <AdminHead title={t("sqr_t")} sub={t("sqr_s")} crumb={t("adn_similar")} />
      <Note>{t("sqr_note")}</Note>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("status")}>
        {(["all", "pending", "approved", "changes", "rejected"] as const).map((s) => <button key={s} type="button" aria-pressed={f.st === s} onClick={() => setF({ ...f, st: s })}
          className={cn("rounded-full border px-3 py-1.5 text-sm font-medium", f.st === s ? "border-green bg-green text-white" : "border-line bg-surface hover:bg-canvas")}>{t(s === "all" ? "all" : "sqr_st_" + s)} · {counts(s)}</button>)}
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
        <Card className="min-w-0"><CardContent className="grid content-start gap-3 p-5">
          <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
            <Label htmlFor="sq-q" className="sr-only">{t("sqr_search")}</Label><Input id="sq-q" type="search" className="pl-9" placeholder={t("sqr_search")} value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div className="grid gap-2 sm:grid-cols-2">
            {fSel("kind", t("sqr_kind"), [["all", t("all")], ["ai", t("sqr_kind_ai")], ["bank", t("sqr_kind_bank")]])}
            {fSel("sub", t("aq_f_sub"), [["all", t("all")], ["math", t("math")], ["rw", t("rw")]])}
          </div>
          <div className="grid gap-1"><Label htmlFor="sq-min" className="text-xs text-ink-2">{t("sqr_min_sim", { s: minSim.toFixed(2) })}</Label>
            <input id="sq-min" type="range" min={0} max={1} step={0.05} value={minSim} onChange={(e) => setMinSim(+e.target.value)} className="accent-[var(--color-green,#078443)]" /></div>
          <ul className="grid gap-1.5">{list.map((c) => (
            <li key={c.id}><button type="button" onClick={() => { setSel(c.id); setNote(""); }} aria-current={it?.id === c.id}
              className={cn("grid w-full gap-1 rounded-lg border px-3 py-2.5 text-left hover:bg-canvas", it?.id === c.id ? "border-green bg-mint/40" : "border-line")}>
              <span className="flex flex-wrap items-center gap-1.5 text-xs"><b className="font-mono">{c.id}</b><Badge variant={c.kind === "ai" ? "purple" : "outline"}>{t("sqr_kind_" + c.kind)}</Badge><Badge variant={SV[c.status]}>{t("sqr_st_" + c.status)}</Badge>{c.sample && <Badge variant="muted">{t("adm_sample")}</Badge>}</span>
              <span className="truncate text-sm text-ink-2">{plainText(c.data.stem)}</span>
              <small className="text-xs text-ink-2">{t("sqr_from", { id: c.src })} · {t("sqr_sim", { s: simOf(c).toFixed(2) })}</small></button></li>))}
            {!list.length && <li className="py-8 text-center text-sm text-ink-2">{t("qa_empty")}</li>}</ul>
        </CardContent></Card>

        {it && src ? (
          <Card className="min-w-0"><CardContent className="grid content-start gap-4 p-5">
            <div className="flex flex-wrap items-center gap-2"><b className="font-mono text-lg">{it.id}</b><Badge variant={it.kind === "ai" ? "purple" : "outline"}>{t("sqr_kind_" + it.kind)}</Badge><Badge variant={SV[it.status]}>{t("sqr_st_" + it.status)}</Badge>{it.sample && <Badge variant="muted">{t("adm_sample")}</Badge>}
              <span className="text-xs text-ink-2">{date(it.at, { month: "short", day: "numeric" })}</span></div>
            {it.kind === "ai" && it.status !== "approved" && <p className="rounded-lg bg-gold/15 px-3 py-2 text-sm">{t("sqr_unapproved")}</p>}
            <div className="grid min-w-0 gap-3 lg:grid-cols-2">
              {qBox(t("sqr_source", { id: src.id }), src, false, <span className="flex flex-wrap gap-1.5 text-xs"><DiffBadge f={src.difficulty} /><span className="text-ink-2">{src.skill}</span></span>)}
              {qBox(t(it.kind === "ai" ? "sqr_variant_ai" : "sqr_variant_bank", { id: it.data.id }), it.data, it.kind === "ai", <span className="flex flex-wrap gap-1.5 text-xs"><DiffBadge f={it.est} /><span className="text-ink-2">{it.data.skill}</span>{it.kind === "ai" && <span className="text-ink-2">{t("sqr_est")}</span>}</span>)}
            </div>
            <div className="grid min-w-0 gap-3 lg:grid-cols-2">
              <section className="grid content-start gap-2 rounded-xl border border-line p-4"><h3 className="text-sm font-bold">{t("sqr_indep", { a: LETTERS[it.indep.ans] || "?" })}</h3>
                <ol className="grid list-decimal gap-1 pl-5 text-sm">{it.indep.steps.map((s, i) => <li key={i}>{it.kind === "ai" ? <SafeMathText text={s} /> : <MathText text={s} />}</li>)}</ol>
                <small className="text-xs text-ink-2">{t("sqr_indep_d")}</small></section>
              <section className="grid content-start gap-2 rounded-xl border border-line p-4"><h3 className="text-sm font-bold">{t("sqr_locale")}</h3>
                {(["ru", "uz"] as const).map((l) => <div key={l} className="grid gap-0.5 text-sm"><b className="text-xs">{l.toUpperCase()}</b>{it.trans[l] ? <SafeMathText as="p" text={it.trans[l]!} /> : <span className="text-gold">{t("sqr_no_trans")}</span>}</div>)}</section>
            </div>
            <section className="grid gap-2"><div className="flex items-center justify-between"><h3 className="text-sm font-bold">{t("sqr_checks")}</h3>{fails ? <Badge variant="err"><XCircle className="size-3.5" />{t("bpb_fails", { n: fails })}</Badge> : <Badge><CheckCircle2 className="size-3.5" />{t("bpb_valid")}</Badge>}</div>
              <Checks items={checks} label={t("sqr_checks")} /></section>

            {decide && (it.status === "pending" || it.status === "changes") ? (
              <section className="grid gap-2"><Label htmlFor="sq-note">{t("qa_note_l")}</Label><Textarea id="sq-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("qa_note_ph")} />
                <div className="flex flex-wrap justify-end gap-2">
                  <Button variant="outline" disabled={note.trim().length < 10} onClick={() => act("changes")}><RotateCcw />{t("bpb_req_changes")}</Button>
                  <Button variant="outline" className="text-err" disabled={note.trim().length < 10} onClick={() => act("rejected")}><XCircle />{t("qa_reject")}</Button>
                  <Button disabled={fails > 0} onClick={() => act("approved")}><CheckCircle2 />{t(it.kind === "ai" ? "sqr_approve_ai" : "sqr_approve_bank")}</Button></div>
                <small className="text-xs text-ink-2">{t(it.kind === "ai" ? "sqr_approve_ai_d" : "sqr_approve_bank_d")}</small></section>
            ) : !decide ? <p className="text-sm text-ink-2">{t("bpb_readonly")}</p> : null}

            <section className="grid gap-1.5"><h3 className="text-sm font-bold">{t("qa_history")}</h3>
              {it.hist.length ? <ul className="grid gap-1 text-sm">{[...it.hist].reverse().map((h, i) => (
                <li key={i} className="rounded-lg border border-line px-3 py-2"><span className="flex flex-wrap items-center gap-2"><Badge variant={SV[h.d]}>{t("sqr_st_" + h.d)}</Badge><span>{t("adm_r_" + h.by)}</span><span className="text-ink-2">{date(h.at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span></span>
                  {h.created && <p className="mt-1">{t("sqr_created_l")} <Link className="font-mono text-green-ink underline" to={`/admin/questions/${h.created}`}>{h.created}</Link></p>}
                  {h.note && <p className="mt-1 break-words text-ink-2">{h.note}</p>}</li>))}</ul> : <p className="text-sm text-ink-2">{t("qa_no_history")}</p>}</section>
          </CardContent></Card>
        ) : <Card><CardContent className="p-8 text-center text-sm text-ink-2">{t("qa_pick")}</CardContent></Card>}
      </div>
    </Guard>
  );
}
