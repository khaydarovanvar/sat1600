/* Vocabulary: dashboard with spaced-repetition stats and personal lists, flashcard sessions,
   and a details page per word. Definitions follow the explanation language; the words stay English. */
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpenText, CheckCircle2, Layers, Plus, RotateCcw, Search, Sparkles, Trash2, Volume2 } from "lucide-react";
import {
  CEFR, CEFR_CODE, EN_LESSON, EN_WORD, EN_WORDS, XP_EN, createList, deleteList, dueWords, enState, newWords,
  reviewWord, logReview, toggleInList, vocabStats, wordKey, wordLists, wordStage, type Cefr, type SrRec, type VocabWord, type WordStage,
} from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Bar, Crumbs } from "@/components/kit";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CefrBadge, Say, useXL } from "@/components/english/xl";

const STAGE_TONE: Record<WordStage, string> = {
  new: "bg-track text-ink-2", learning: "bg-gold-bg text-gold-ink", known: "bg-mint text-green-ink", mastered: "bg-deep text-white",
};
function StageTag({ r }: { r?: SrRec }) {
  const { t } = useT();
  const st = wordStage(r);
  return <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-bold", STAGE_TONE[st])}>{t("eng_stage_" + st)}</span>;
}
/** "today", "tomorrow" or "in {n} days". */
function dueText(t: (k: string, v?: Record<string, unknown>) => string, due: number, now = Date.now()) {
  const d = Math.ceil((due - now) / 86400000);
  return d <= 0 ? t("eng_today") : d === 1 ? t("eng_tomorrow") : t("eng_in_days", { n: d });
}

const ipa = (s?: string) => s?.replace(/^\/+|\/+$/g, "");

export function EnVocab() {
  const { t } = useT();
  useTitle(t("eng_vocab_t"));
  const E = useEngine();
  const x = useXL();
  const st = enState(E);
  const stats = vocabStats(E);
  const fresh = newWords(E).length;
  const lists = wordLists(E);
  const [q, setQ] = useState("");
  const [name, setName] = useState("");
  const [, bump] = useState(0);
  const found = useMemo(() => {
    const s = q.trim().toLowerCase();
    return !s ? EN_WORDS : EN_WORDS.filter((w) => w.w.toLowerCase().includes(s) || w.tr.ru.toLowerCase().includes(s) || w.tr.uz.toLowerCase().includes(s));
  }, [q]);

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-[clamp(24px,3vw,34px)] font-extrabold">{t("eng_vocab_t")}</h1><p className="max-w-2xl text-ink-2">{t("eng_vb_sub")}</p></div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card><CardContent className="grid gap-1 p-5"><span className="text-sm font-semibold text-ink-2">{t("eng_vb_total")}</span><b className="text-3xl">{stats.total}</b></CardContent></Card>
        <Card><CardContent className="grid gap-1 p-5"><span className="text-sm font-semibold text-ink-2">{t("eng_stage_known")} + {t("eng_stage_mastered")}</span><b className="text-3xl text-green-ink">{stats.known + stats.mastered}</b><Bar value={(stats.known + stats.mastered) / stats.total * 100} /></CardContent></Card>
        <Card><CardContent className="grid gap-1 p-5"><span className="text-sm font-semibold text-ink-2">{t("eng_stage_mastered")}</span><b className="text-3xl">{stats.mastered}</b><span className="text-xs text-ink-2">{t("eng_xp_note", { n: stats.mastered * XP_EN.word })}</span></CardContent></Card>
        <Card className={cn(stats.due > 0 && "border-gold/60 bg-gold-bg")}><CardContent className="grid gap-1 p-5"><span className="text-sm font-semibold text-ink-2">{t("eng_vb_due")}</span><b className="text-3xl">{stats.due}</b></CardContent></Card>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {stats.due > 0 && <Button size="lg" asChild><Link to="/english/vocabulary/review">{t("eng_vb_review_n", { n: stats.due })}<ArrowRight /></Link></Button>}
        {fresh > 0 && <Button size="lg" variant={stats.due ? "outline" : "default"} asChild><Link to="/english/vocabulary/review?mode=new"><Sparkles />{t("eng_vb_learn_new", { n: Math.min(10, fresh) })}</Link></Button>}
        {stats.due === 0 && <p className="text-sm text-ink-2">{t("eng_vb_none_due")}</p>}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card><CardHeader className="flex-row flex-wrap items-center justify-between gap-3 space-y-0"><CardTitle>{t("eng_vb_browse")}</CardTitle>
          <div className="relative w-56 max-w-full"><Search className="absolute left-2.5 top-2.5 size-4 text-ink-2" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("eng_vb_search")} className="pl-8" aria-label={t("eng_vb_search")} /></div></CardHeader>
          <CardContent className="grid gap-4">
            {CEFR.filter((c) => found.some((w) => w.level === c)).map((c: Cefr) => (
              <div key={c} className="grid gap-1.5">
                <div className="flex items-center gap-2"><CefrBadge level={c} /><span className="text-xs font-bold text-ink-2">{t("eng_words_n", { n: found.filter((w) => w.level === c).length })}</span></div>
                <ul className="grid gap-1 sm:grid-cols-2">
                  {found.filter((w) => w.level === c).map((w) => (
                    <li key={w.w} className="min-w-0"><Link to={"/english/word/" + encodeURIComponent(wordKey(w.w))} className="flex min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 no-underline hover:bg-mint">
                      <b lang="en" className="shrink-0 text-ink">{w.w}</b><span className="shrink-0 text-xs text-ink-2">{w.pos}</span>
                      {x.xl !== "en" && <span lang={x.xl} className="truncate text-sm text-ink-2">{x.tr(w.tr)}</span>}
                      <span className="ml-auto shrink-0 pl-1"><StageTag r={st.sr?.[wordKey(w.w)]} /></span>
                    </Link></li>
                  ))}
                </ul>
              </div>
            ))}
            {!found.length && <p className="text-sm text-ink-2">{t("eng_no_lessons")}</p>}
          </CardContent></Card>

        <Card className="self-start"><CardHeader><CardTitle className="flex items-center gap-2"><Layers className="size-4 text-green-ink" />{t("eng_vb_lists")}</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            {lists.map((l) => (
              <div key={l.id} className="grid gap-1.5 rounded-xl border border-line p-3">
                <div className="flex items-center gap-2"><b className="flex-1 truncate">{l.name}</b><span className="text-xs text-ink-2">{t("eng_words_n", { n: l.words.length })}</span>
                  <button type="button" aria-label={t("eng_vb_dellist")} title={t("eng_vb_dellist")} onClick={() => { deleteList(E, l.id); bump((n) => n + 1); }} className="text-ink-2 hover:text-err"><Trash2 className="size-4" /></button></div>
                {l.words.length
                  ? <Button size="sm" variant="outline" asChild><Link to={"/english/vocabulary/review?list=" + l.id}>{t("eng_vb_review_list")}</Link></Button>
                  : <p className="text-xs text-ink-2">{t("eng_vb_empty_list")}</p>}
              </div>
            ))}
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (name.trim()) { createList(E, name); setName(""); bump((n) => n + 1); } }}>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("eng_vb_listname")} aria-label={t("eng_vb_listname")} />
              <Button type="submit" variant="outline" disabled={!name.trim()}><Plus />{t("eng_vb_create")}</Button>
            </form>
          </CardContent></Card>
      </div>
    </div>
  );
}

export function EnFlashcards() {
  const { t } = useT();
  useTitle(t("eng_fc_t"));
  const E = useEngine();
  const x = useXL();
  const nav = useNavigate();
  const [sp] = useSearchParams();
  const [run, setRun] = useState(0);
  // The session is fixed when it starts (or when "Another session" bumps run).
  const cards = useMemo<VocabWord[]>(() => {
    const list = sp.get("list");
    if (list) { const l = wordLists(E).find((z) => z.id === list); return (l?.words || []).map((k) => EN_WORD[k]).filter(Boolean); }
    if (sp.get("mode") === "new") return newWords(E).slice(0, 10);
    return dueWords(E);
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [knew, setKnew] = useState(0);
  const w = cards[i];
  const st = enState(E);

  const answer = (ok: boolean) => {
    reviewWord(E, w.w, ok);
    if (ok) setKnew((k) => k + 1);
    if (i + 1 >= cards.length) logReview(E, cards.length);
    setOpen(false); setI(i + 1);
  };
  const again = () => { setI(0); setKnew(0); setOpen(false); setRun((r) => r + 1); };

  if (!cards.length) return (
    <div className="mx-auto grid w-full max-w-xl gap-4 text-center">
      <h1 className="text-2xl font-extrabold">{t("eng_fc_t")}</h1><p className="text-ink-2">{t("eng_fc_none")}</p>
      <Button asChild className="justify-self-center"><Link to="/english/vocabulary"><ArrowLeft />{t("eng_vocab_t")}</Link></Button>
    </div>
  );
  if (i >= cards.length) return (
    <div className="mx-auto grid w-full max-w-xl gap-4 text-center">
      <CheckCircle2 className="mx-auto size-12 text-green-ink" />
      <h1 className="text-2xl font-extrabold">{t("eng_fc_done_h")}</h1>
      <p className="text-ink-2">{t("eng_fc_done_sum", { r: knew, n: cards.length })}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={again}><RotateCcw />{t("eng_fc_more")}</Button>
        <Button variant="outline" onClick={() => nav("/english/vocabulary")}>{t("eng_vocab_t")}</Button>
      </div>
    </div>
  );
  const rec = st.sr?.[wordKey(w.w)];
  return (
    <div className="mx-auto grid w-full max-w-xl gap-4">
      <div className="flex items-center gap-3"><Bar value={(i / cards.length) * 100} className="flex-1" /><span className="text-xs font-bold text-ink-2">{t("eng_fc_card_of", { n: i + 1, of: cards.length })}</span></div>
      <Card><CardContent className="grid min-h-[320px] content-center gap-4 p-7 text-center">
        <div className="flex items-center justify-center gap-2">{!rec && <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-extrabold text-green-ink">{t("eng_fc_new_tag")}</span>}<CefrBadge level={w.level} /></div>
        <p lang="en" className="font-display text-5xl font-extrabold text-ink max-sm:text-4xl">{w.w}</p>
        <p className="text-sm text-ink-2">{w.ipa && <span lang="en">/{ipa(w.ipa)}/ · </span>}{w.pos} · <Say text={w.w} className="align-middle" /></p>
        {!open ? (
          <Button size="lg" className="justify-self-center" onClick={() => setOpen(true)}>{t("eng_fc_show")}</Button>
        ) : (
          <div className="grid gap-2 border-t border-line pt-4 text-left">
            <p lang={x.xl} className="text-lg font-semibold">{x.x3(w.def)}</p>
            {x.xl !== "en" && <p lang={x.xl} className="text-ink-2">{x.tr(w.tr)}</p>}
            <p lang="en" className="rounded-xl bg-mint px-3 py-2 text-deep-ink">{w.ex} <Say text={w.ex} /></p>
            {w.exTr && x.xl !== "en" && <p lang={x.xl} className="text-sm italic text-ink-2">{x.tr(w.exTr)}</p>}
            <div className="mt-2 flex justify-center gap-2">
              <Button variant="outline" size="lg" onClick={() => answer(false)}><RotateCcw />{t("eng_fc_again")}</Button>
              <Button size="lg" onClick={() => answer(true)}><CheckCircle2 />{t("eng_fc_knew")}</Button>
            </div>
          </div>
        )}
      </CardContent></Card>
    </div>
  );
}

export function EnWord() {
  const { t } = useT();
  const E = useEngine();
  const x = useXL();
  const { w: key = "" } = useParams();
  const [, bump] = useState(0);
  const w = EN_WORD[wordKey(decodeURIComponent(key))];
  useTitle(w ? w.w : t("eng_vocab_t"));
  if (!w) return <div className="grid gap-3"><p className="text-ink-2">{t("eng_wd_not_found")}</p><Button asChild className="justify-self-start"><Link to="/english/vocabulary"><ArrowLeft />{t("eng_vocab_t")}</Link></Button></div>;
  const rec = enState(E).sr?.[wordKey(w.w)];
  const lists = wordLists(E);
  const L = w.from ? EN_LESSON[w.from] : undefined;
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-4">
      <Crumbs items={[{ to: "/english/vocabulary", label: t("eng_vocab_t") }, { label: w.w }]} />
      <Card><CardContent className="grid gap-4 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 lang="en" className="font-display text-4xl font-extrabold">{w.w}</h1>
          <Say text={w.w} /><CefrBadge level={w.level} /><StageTag r={rec} />
        </div>
        <p className="text-sm text-ink-2">{w.ipa && <span lang="en">/{ipa(w.ipa)}/ · </span>}{w.pos}</p>
        <div className="grid gap-1"><b className="text-xs uppercase tracking-wide text-ink-2">{t("eng_wd_def")}</b><p lang={x.xl} className="text-lg">{x.x3(w.def)}</p></div>
        {x.xl !== "en" && <div className="grid gap-1"><b className="text-xs uppercase tracking-wide text-ink-2">{t("eng_wd_tr")}</b><p lang={x.xl} className="text-lg font-semibold text-green-ink">{x.tr(w.tr)}</p></div>}
        <div className="grid gap-1"><b className="text-xs uppercase tracking-wide text-ink-2">{t("eng_wd_example")}</b>
          <p lang="en" className="rounded-xl bg-mint px-3 py-2 text-deep-ink">{w.ex} <Say text={w.ex} /></p>
          {w.exTr && x.xl !== "en" && <p lang={x.xl} className="text-sm italic text-ink-2">{x.tr(w.exTr)}</p>}
        </div>
        {rec && <p className="text-sm text-ink-2">{t("eng_wd_next", { d: dueText(t, rec.due) })} · {t("eng_wd_reviews", { n: rec.n })}</p>}
        {L && <p className="text-sm"><BookOpenText className="mr-1 inline size-4 text-green-ink" />{t("eng_wd_in_lesson")}: <Link lang="en" to={"/english/lesson/" + L.id}>{L.title}</Link></p>}
        {lists.length > 0 && (
          <div className="grid gap-1.5 border-t border-line pt-3"><b className="text-xs uppercase tracking-wide text-ink-2">{t("eng_wd_add_list")}</b>
            <div className="flex flex-wrap gap-2">
              {lists.map((l) => { const on = l.words.includes(wordKey(w.w)); return (
                <button key={l.id} type="button" aria-pressed={on} onClick={() => { toggleInList(E, l.id, w.w); bump((n) => n + 1); }}
                  className={cn("rounded-full border-2 px-3 py-1 text-sm font-bold", on ? "border-green bg-mint text-green-ink" : "border-line text-ink-2 hover:border-green/60")}>{on && "✓ "}{l.name}</button>
              ); })}
            </div>
          </div>
        )}
      </CardContent></Card>
      <div className="flex gap-2"><Button variant="outline" asChild><Link to="/english/vocabulary"><ArrowLeft />{t("eng_vocab_t")}</Link></Button>
        <Button asChild><Link to="/english/vocabulary/review?mode=new"><Volume2 />{t("eng_fc_t")}</Link></Button></div>
    </div>
  );
}
