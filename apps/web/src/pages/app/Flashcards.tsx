/* W-S27 Flashcards with spaced repetition */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Eye, RefreshCw, Shuffle, Volume2 } from "lucide-react";
import { VOCAB, VW } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { Note, PageHeader } from "@/components/common";
import { Bar, Grid } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { say } from "./Vocabulary";

const Kbd = ({ children }: { children: string }) => <kbd className="rounded-md border border-line-2 bg-surface px-1.5 py-0.5 font-sans text-xs font-semibold">{children}</kbd>;

export default function Flashcards() {
  const { t, lang } = useT();
  useTitle(t("fc_t"));
  const E = useEngine();
  const [deck, setDeck] = useState<string[]>(() => { const d = E.vocabDue().map((v) => v.w); return d.length ? d : VOCAB.filter((v) => E.vocabState(v.w).st !== "known").slice(0, 20).map((v) => v.w); });
  const [i, setI] = useState(0), [open, setOpen] = useState(false), [graded, setGraded] = useState<Set<string>>(new Set());
  const n = deck.length, done = graded.size, rv = E.vocabReviewedToday();
  const finished = !n || (done >= n && i >= n);
  const v = VW[deck[Math.min(i, n - 1)]];
  const trl = lang === "ru" ? "ru" : "uz";
  const grade = (g: boolean) => { const w = deck[i]; E.vocabGrade(w, g); setGraded(new Set(graded).add(w)); setOpen(false); setI(i + 1); };
  const move = (d: number) => { setI(Math.max(0, Math.min(n, i + d))); setOpen(false); };
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (/INPUT|SELECT|TEXTAREA|BUTTON/.test((e.target as HTMLElement).tagName) && e.key === " ") return;
      if (finished) return;
      if (e.key === " " && !open) { e.preventDefault(); setOpen(true); } else if (e.key === "ArrowRight") move(1); else if (e.key === "ArrowLeft") move(-1);
      else if (e.key === "1" && open) grade(false); else if (e.key === "2" && open) grade(true);
    };
    document.addEventListener("keydown", h); return () => document.removeEventListener("keydown", h);
  });

  return (
    <>
      <PageHeader title={t("fc_t")} sub={t("fc_s")} />
      <Grid>
        <Card className="p-5"><div className="flex justify-between text-sm"><b>{t("sess_prog")}</b><span>{t("of_n", { i: Math.min(done, n), n })}</span></div>
          <div className="mt-2 flex items-center gap-3"><Bar className="flex-1" value={n ? done / n : 0} /><b className="text-sm">{n ? Math.round((done / n) * 100) : 0}%</b></div></Card>
        <Card className="p-5"><div className="flex justify-between text-sm"><b>{t("daily_rev")}</b><span>{t("of_words", { a: rv, n: 30 })}</span></div><Bar className="mt-2" value={rv / 30} tone="warn" /></Card>
      </Grid>
      {finished ? (
        <Card className="mx-auto w-full max-w-xl p-8 text-center">
          <h2 className="flex items-center justify-center gap-2 font-display text-xl font-bold"><CheckCircle2 className="text-green-ink" />{t("fc_done_t")}</h2>
          <p className="mt-2 text-ink-2">{t("fc_done_d", { n: done })}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Button variant="outline" asChild><Link to="/vocabulary">{t("back_vocab")}</Link></Button>
            <Button onClick={() => { setDeck(VOCAB.filter((x) => E.vocabState(x.w).st === "new").slice(0, 20).map((x) => x.w)); setI(0); setGraded(new Set()); setOpen(false); }}>{t("fc_new")}</Button>
          </div>
        </Card>
      ) : (
        <>
          <Grid>
            <Card className="flex min-h-[320px] flex-col items-center justify-center gap-3 p-8 text-center">
              <Badge>{t("vocab")}</Badge>
              <div className="font-display text-[clamp(34px,4vw,48px)] font-extrabold text-deep-ink">{v.w}</div>
              <div className="flex items-center gap-1.5 text-ink-2">{v.ipa}<Button variant="ghost" size="icon-sm" aria-label={t("listen")} onClick={() => say(v.w)}><Volume2 /></Button></div>
              <Badge variant="outline">{v.pos}</Badge>
              {!open && <Button className="mt-3" onClick={() => setOpen(true)}>{t("reveal")}<Eye /></Button>}
            </Card>
            <Card className="p-6" aria-live="polite">
              {open ? (
                <div className="grid gap-3 text-sm">
                  <div><h3 className="text-xs font-bold uppercase tracking-wide text-ink-2">{t("definition")}</h3><p className="mt-1 text-base">{v.def}</p></div>
                  <div><h3 className="text-xs font-bold uppercase tracking-wide text-ink-2">{t("example").replace(/ \(.*\)/, "")}</h3><p className="mt-1 italic">{v.ex}</p></div>
                  <div><h3 className="text-xs font-bold uppercase tracking-wide text-ink-2">{t("translation")}</h3><p className="mt-1">{v[trl]}</p></div>
                  <div><h3 className="text-xs font-bold uppercase tracking-wide text-ink-2">{t("synonyms")}</h3><div className="mt-1.5 flex flex-wrap gap-1.5">{v.syn.split(", ").map((s) => <Badge key={s}>{s}</Badge>)}</div></div>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <Button variant="outline" className="h-auto flex-col gap-0.5 border-err-line py-2.5 text-err hover:bg-err-bg" onClick={() => grade(false)}><span className="flex items-center gap-1.5"><RefreshCw className="size-4" />{t("again")}</span><small className="font-medium">{t("again_s")}</small></Button>
                    <Button variant="outline" autoFocus className="h-auto flex-col gap-0.5 border-green py-2.5 text-green-ink hover:bg-mint" onClick={() => grade(true)}><span className="flex items-center gap-1.5"><Check className="size-4" />{t("got")}</span><small className="font-medium">{t("got_s")}</small></Button>
                  </div>
                </div>
              ) : <p className="grid h-full place-items-center text-ink-2">{t("keep_going")}</p>}
            </Card>
          </Grid>
          <div className="flex flex-wrap justify-between gap-2">
            <Button variant="outline" disabled={i === 0} onClick={() => move(-1)}><ArrowLeft />{t("back")}</Button>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => { setDeck(deck.slice(0, i).concat(deck.slice(i).sort(() => Math.random() - 0.5))); setOpen(false); }}><Shuffle />{t("shuffle")}</Button>
              <Button variant="outline" onClick={() => say(v.w)}><Volume2 />{t("audio")}</Button>
            </div>
            <Button onClick={() => move(1)}>{t("next")}<ArrowRight /></Button>
          </div>
        </>
      )}
      <p className="flex flex-wrap items-center gap-2.5 text-xs text-ink-2"><b>{t("kb")}</b><Kbd>←</Kbd><Kbd>→</Kbd>{t("kb_np")}<Kbd>Space</Kbd>{t("kb_rev")}<Kbd>1</Kbd>{t("again")}<Kbd>2</Kbd>{t("got")}</p>
      <Note className="text-xs">{t("fc_how")}</Note>
    </>
  );
}
