/* One exercise of any type. Instructions, hints and feedback use the explanation language;
   the English content (prompt, options, sentences, audio) always stays English. */
import { useMemo, useState } from "react";
import { CheckCircle2, Lightbulb, RotateCcw, ArrowRight, XCircle, Volume2, Snail } from "lucide-react";
import { answered, checkEx, type EAns, type EEx, type Support } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { canAudio, say as sayAudio } from "@/lib/audio";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TrLine, useXL } from "./xl";

const LET = ["A", "B", "C", "D", "E", "F"];
/** Same order every time for the same exercise (no reshuffle on re-render). */
function shuffled<T>(arr: T[], seed: string) {
  let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const a = arr.map((v, i) => ({ v, k: Math.sin(h + i * 97) })).sort((x, y) => x.k - y.k).map((x) => x.v);
  return a;
}
const PAIR = ["bg-[#DCF2E5] ring-[#078443]", "bg-[#E1EEFB] ring-[#2D6FB2]", "bg-[#FFF0D2] ring-[#C98A0B]", "bg-[#EFE6FB] ring-[#6B46B5]", "bg-[#FCE3EC] ring-[#B03A6A]", "bg-[#E3F5F5] ring-[#1E8A8A]"];

export function correctText(ex: EEx): string {
  switch (ex.kind) {
    case "mc": case "listen": return ex.options[ex.answer];
    case "multi": return ex.answer.map((i) => ex.options[i]).join(" · ");
    case "fill": return ex.prompt.replace("___", ex.answer[0]);
    case "dict": return ex.answer[0];
    case "order": return ex.words.join(" ");
    case "fix": {
      const w = ex.sentence.split(" ");
      // Keep any punctuation that was attached to the wrong word, so the
      // corrected sentence still ends with its full stop.
      const tail = (w[ex.at].match(/[.,!?;:]+$/) ?? [""])[0];
      w[ex.at] = ex.answer[0] + tail;
      return w.join(" ");
    }
    case "match": return ex.pairs.map((p) => p.en).join(", ");
  }
}

export function Exercise({ ex, value, onChange, result, onCheck, onRetry, onNext, support, nextLabel }: {
  ex: EEx; value: EAns | undefined; onChange: (v: EAns | undefined) => void; result: boolean | undefined;
  onCheck: () => void; onRetry: () => void; onNext?: () => void; support: Support; nextLabel?: string;
}) {
  const { t } = useT();
  const x = useXL();
  const [hint, setHint] = useState(false);
  const done = result !== undefined;
  const ok = answered(ex, value);
  const say = (s: string, rate?: number) => sayAudio(s, { slow: rate != null && rate < 0.8 });

  return (
    <div className="grid gap-4">
      <div className="flex items-start gap-2">
        <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-green-ink">{x.xt("eng_kind_" + ex.kind)}</span>
      </div>
      <p lang={x.xl} className="text-[15px] font-semibold text-ink">{x.x3(ex.instr)}</p>

      {(ex.kind === "listen" || ex.kind === "dict" || (ex.kind === "mc" && ex.say)) && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-canvas p-3">
          <Button type="button" onClick={() => say((ex as { say: string }).say)} disabled={!canAudio()}><Volume2 />{t("eng_play")}</Button>
          <Button type="button" variant="outline" onClick={() => say((ex as { say: string }).say, 0.65)} disabled={!canAudio()}><Snail />{t("eng_play_slow")}</Button>
          <span className="text-xs text-ink-2">{canAudio() ? t("eng_audio_en") : t("eng_say_none")}</span>
        </div>
      )}

      {(ex.kind === "mc" || ex.kind === "listen") && (
        <div className="grid gap-2">
          {ex.prompt && <p lang="en" className="text-lg font-bold text-ink">{ex.prompt}</p>}
          <div role="radiogroup" className="grid gap-2 sm:grid-cols-2">
            {ex.options.map((o, i) => {
              const sel = value === i, right = done && i === ex.answer, bad = done && sel && i !== ex.answer;
              return (
                <button key={i} type="button" role="radio" aria-checked={sel} disabled={done} onClick={() => onChange(i)}
                  className={cn("flex items-center gap-3 rounded-xl border-2 bg-surface px-3 py-2.5 text-left font-semibold transition", sel ? "border-green bg-mint" : "border-line hover:border-green/60", right && "border-green bg-mint", bad && "border-err-line bg-err-bg")}>
                  <span className={cn("grid size-7 shrink-0 place-items-center rounded-full text-xs font-extrabold", sel || right ? "bg-green text-white" : "bg-track text-ink-2", bad && "bg-err text-white")}>{LET[i]}</span>
                  <span lang="en" className="flex-1">{o}</span>
                  {right && <CheckCircle2 className="size-5 text-green-ink" />}{bad && <XCircle className="size-5 text-err" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {ex.kind === "multi" && (
        <div className="grid gap-2">
          <p lang="en" className="text-lg font-bold text-ink">{ex.prompt}</p>
          <p className="text-xs text-ink-2">{x.xt("eng_multi_note")}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {ex.options.map((o, i) => {
              const cur = (value as number[] | undefined) || [], sel = cur.includes(i), want = ex.answer.includes(i);
              return (
                <button key={i} type="button" role="checkbox" aria-checked={sel} disabled={done}
                  onClick={() => onChange(sel ? cur.filter((k) => k !== i) : [...cur, i])}
                  className={cn("flex items-center gap-3 rounded-xl border-2 bg-surface px-3 py-2.5 text-left font-semibold", sel ? "border-green bg-mint" : "border-line hover:border-green/60", done && want && "border-green bg-mint", done && sel && !want && "border-err-line bg-err-bg")}>
                  <span className={cn("grid size-5 shrink-0 place-items-center rounded-md border-2", sel ? "border-green bg-green text-white" : "border-line-2")}>{sel && <CheckCircle2 className="size-3.5" />}</span>
                  <span lang="en">{o}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {ex.kind === "fill" && <FillIn ex={ex} value={value as string | undefined} onChange={onChange} done={done} result={result} support={support} />}
      {ex.kind === "dict" && (
        <div className="grid gap-1.5">
          <label htmlFor={"d-" + ex.id} className="text-sm font-semibold text-ink-2">{x.xt("eng_dict_lbl")}</label>
          <Input id={"d-" + ex.id} lang="en" spellCheck={false} autoComplete="off" disabled={done} value={(value as string) || ""} onChange={(e) => onChange(e.target.value)}
            className={cn("h-12 text-lg", done && (result ? "border-green" : "border-err"))} />
        </div>
      )}
      {ex.kind === "order" && <Order ex={ex} value={value as string[] | undefined} onChange={onChange} done={done} result={result} support={support} />}
      {ex.kind === "match" && <Match ex={ex} value={value as Record<string, string> | undefined} onChange={onChange} done={done} />}
      {ex.kind === "fix" && <Fix ex={ex} value={value as { at: number; fix: string } | undefined} onChange={onChange} done={done} result={result} />}

      {hint && !done && <p lang={x.xl} className="flex gap-2 rounded-xl border border-gold/40 bg-gold-bg px-3 py-2 text-sm text-gold-ink"><Lightbulb className="mt-0.5 size-4 shrink-0" />{x.x3(ex.hint)}</p>}

      {done && (
        <div role="status" className={cn("grid gap-1.5 rounded-2xl border-2 p-4", result ? "border-green/50 bg-mint" : "border-err-line bg-err-bg")}>
          <b className={cn("flex items-center gap-2", result ? "text-green-ink" : "text-err")}>{result ? <CheckCircle2 className="size-5" /> : <XCircle className="size-5" />}{x.xt(result ? "eng_right" : "eng_wrong")}</b>
          {!result && <p className="text-sm"><span className="font-semibold">{x.xt("eng_correct_is")}</span> <span lang="en" className="font-bold">{correctText(ex)}</span></p>}
          {!result && (ex.kind === "mc" || ex.kind === "listen") && typeof value === "number" && ex.wrong?.[value] && <p lang={x.xl} className="text-sm">{x.x3(ex.wrong[value]!)}</p>}
          <p lang={x.xl} className="text-sm text-ink">{x.x3(ex.why)}</p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {!done && <Button type="button" onClick={onCheck} disabled={!ok}>{x.xt("eng_check")}</Button>}
        {!done && <Button type="button" variant="outline" onClick={() => setHint(true)} disabled={hint}><Lightbulb />{x.xt("eng_hint")}</Button>}
        {done && !result && <Button type="button" variant="outline" onClick={() => { setHint(false); onRetry(); }}><RotateCcw />{x.xt("eng_retry")}</Button>}
        {done && onNext && <Button type="button" onClick={onNext}>{nextLabel || x.xt("eng_next_ex")}<ArrowRight /></Button>}
      </div>
    </div>
  );
}

function FillIn({ ex, value, onChange, done, result, support }: { ex: Extract<EEx, { kind: "fill" }>; value?: string; onChange: (v: string) => void; done: boolean; result?: boolean; support: Support }) {
  const { t } = useT();
  const [a, b] = ex.prompt.split("___");
  return (
    <div className="grid gap-2">
      <p lang="en" className="flex flex-wrap items-center gap-x-2 gap-y-2 text-lg font-bold leading-relaxed text-ink">
        <span>{a}</span>
        <input aria-label={t("eng_gap")} lang="en" spellCheck={false} autoComplete="off" disabled={done} value={value || ""} onChange={(e) => onChange(e.target.value)}
          className={cn("h-10 w-40 rounded-lg border-2 border-dashed border-green/60 bg-mint/50 px-2 text-center text-lg font-bold text-green-ink outline-none focus:border-solid focus:border-green", done && (result ? "border-solid border-green" : "border-solid border-err text-err"))} />
        <span>{b}</span>
      </p>
      <TrLine tr={ex.tr} support={support} />
    </div>
  );
}

function Order({ ex, value, onChange, done, result, support }: { ex: Extract<EEx, { kind: "order" }>; value?: string[]; onChange: (v: string[]) => void; done: boolean; result?: boolean; support: Support }) {
  const { t } = useT();
  const pool = useMemo(() => shuffled([...ex.words, ...(ex.extra || [])].map((w, i) => ({ w, i })), ex.id), [ex]);
  const cur = value || [];
  // which pool tokens are used: match by index stored as "i:word"
  const used = new Set(cur.map((c) => c.split(":")[0]));
  const words = (v: string[]) => v.map((c) => c.slice(c.indexOf(":") + 1));
  return (
    <div className="grid gap-3">
      <div aria-label={t("eng_your_sentence")} className={cn("flex min-h-14 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-2.5", done ? (result ? "border-green bg-mint" : "border-err-line bg-err-bg") : "border-line-2 bg-canvas")}>
        {cur.length === 0 && <span className="px-1 text-sm text-ink-2">{t("eng_order_ph")}</span>}
        {cur.map((c, k) => (
          <button key={c} type="button" disabled={done} onClick={() => onChange(cur.filter((_, j) => j !== k))} lang="en"
            className="rounded-lg bg-green px-3 py-1.5 font-bold text-white shadow-sm hover:bg-green/90">{words([c])[0]}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {pool.map(({ w, i }) => (
          <button key={i} type="button" disabled={done || used.has(String(i))} onClick={() => onChange([...cur, `${i}:${w}`])} lang="en"
            className={cn("rounded-lg border-2 border-line bg-surface px-3 py-1.5 font-bold text-ink hover:border-green", used.has(String(i)) && "opacity-30")}>{w}</button>
        ))}
      </div>
      <TrLine tr={ex.tr} support={support} />
    </div>
  );
}
/** Order answers are stored as "index:word"; checking uses the words only. */
export const orderWords = (v: string[]) => v.map((c) => c.slice(c.indexOf(":") + 1));

function Match({ ex, value, onChange, done }: { ex: Extract<EEx, { kind: "match" }>; value?: Record<string, string>; onChange: (v: Record<string, string>) => void; done: boolean }) {
  const { t } = useT();
  const x = useXL();
  const [pick, setPick] = useState<string | null>(null);
  const cur = value || {};
  const right = useMemo(() => shuffled(ex.pairs.map((p) => p.en), ex.id + "m"), [ex]);
  const idx = (en: string) => Object.keys(cur).indexOf(en);
  const owner = (m: string) => Object.keys(cur).find((k) => cur[k] === m);
  const choose = (m: string) => {
    if (!pick) return;
    const next = { ...cur };
    const prev = owner(m); if (prev) delete next[prev];
    next[pick] = m; onChange(next); setPick(null);
  };
  return (
    <div className="grid gap-2">
      <p className="text-xs text-ink-2">{x.xt("eng_match_note")}</p>
      <div className="grid grid-cols-2 gap-2 max-sm:gap-1.5">
        <div className="grid content-start gap-2">
          {ex.pairs.map((p) => {
            const k = idx(p.en), bad = done && cur[p.en] !== p.en;
            return (
              <button key={p.en} type="button" disabled={done} aria-pressed={pick === p.en} onClick={() => setPick(pick === p.en ? null : p.en)} lang="en"
                className={cn("flex min-h-12 items-center gap-2 rounded-xl border-2 bg-surface px-3 py-2 text-left font-bold", pick === p.en ? "border-green" : "border-line", k >= 0 && cn("ring-2", PAIR[k % PAIR.length]), bad && "border-err")}>
                {k >= 0 && <span className="grid size-5 place-items-center rounded-full bg-ink text-[10px] text-white">{k + 1}</span>}{p.en}
              </button>
            );
          })}
        </div>
        <div className="grid content-start gap-2">
          {right.map((m) => {
            const o = owner(m), k = o ? idx(o) : -1, pair = ex.pairs.find((p) => p.en === m)!;
            return (
              <button key={m} type="button" disabled={done || !pick} onClick={() => choose(m)} lang={x.xl}
                className={cn("flex min-h-12 items-center gap-2 rounded-xl border-2 border-line bg-surface px-3 py-2 text-left text-sm font-semibold disabled:cursor-default", pick && "hover:border-green", k >= 0 && cn("ring-2", PAIR[k % PAIR.length]))}>
                {k >= 0 && <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ink text-[10px] text-white">{k + 1}</span>}{x.x3(pair.m)}
              </button>
            );
          })}
        </div>
      </div>
      {!done && Object.keys(cur).length > 0 && <button type="button" onClick={() => onChange({})} className="justify-self-start text-xs font-bold text-green-ink hover:underline">{t("eng_clear_pairs")}</button>}
    </div>
  );
}

function Fix({ ex, value, onChange, done, result }: { ex: Extract<EEx, { kind: "fix" }>; value?: { at: number; fix: string }; onChange: (v: { at: number; fix: string }) => void; done: boolean; result?: boolean }) {
  const x = useXL();
  const words = ex.sentence.split(" ");
  const cur = value || { at: -1, fix: "" };
  return (
    <div className="grid gap-3">
      <p className="text-xs text-ink-2">{x.xt("eng_fix_note")}</p>
      <p lang="en" className="flex flex-wrap gap-1.5 text-lg font-bold">
        {words.map((w, i) => (
          <button key={i} type="button" disabled={done} onClick={() => onChange({ at: i, fix: cur.at === i ? cur.fix : "" })}
            className={cn("rounded-lg px-2 py-1 hover:bg-mint", cur.at === i && "bg-err-bg text-err line-through decoration-2", done && i === ex.at && "bg-mint text-green-ink no-underline")}>{w}</button>
        ))}
      </p>
      {cur.at >= 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor={"f-" + ex.id} className="text-sm font-semibold text-ink-2">{x.xt("eng_fix_lbl", { w: words[cur.at] })}</label>
          <Input id={"f-" + ex.id} lang="en" spellCheck={false} autoComplete="off" disabled={done} value={cur.fix} onChange={(e) => onChange({ at: cur.at, fix: e.target.value })}
            className={cn("h-10 w-44", done && (result ? "border-green" : "border-err"))} />
        </div>
      )}
    </div>
  );
}

/** Check an answer, translating the stored order format first. */
export function checkAnswer(ex: EEx, v: EAns | undefined) {
  if (ex.kind === "order" && Array.isArray(v)) return checkEx(ex, orderWords(v as string[]));
  return checkEx(ex, v);
}
