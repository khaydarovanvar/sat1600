/* IELTS question groups (all question types) and the marked review. */
import type { ReactNode } from "react";
import { CheckCircle2, MapPin, XCircle } from "lucide-react";
import { checkAnswer, type IGroup, type IQ } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const L = ["A", "B", "C", "D", "E", "F", "G"];
const TF = { tfng: ["TRUE", "FALSE", "NOT GIVEN"], ynng: ["YES", "NO", "NOT GIVEN"] } as const;

function Num({ n, state }: { n: number; state?: "ok" | "bad" }) {
  return <span className={cn("grid size-7 shrink-0 place-items-center rounded-lg border text-sm font-bold", state === "ok" ? "border-green bg-green text-white" : state === "bad" ? "border-err bg-err text-white" : "border-line-2 bg-surface")}>{n}</span>;
}

/** One answer control. Returns the input for the question type. */
function Control({ q, g, value, set, locked }: { q: IQ; g: IGroup; value: string; set: (v: string) => void; locked: boolean }) {
  const { t } = useT();
  if (g.type === "tfng" || g.type === "ynng") {
    return (
      <div role="radiogroup" aria-label={t("ie_q_n", { n: q.n })} className="flex flex-wrap gap-2">
        {TF[g.type].map((o) => {
          const on = value.toLowerCase() === o.toLowerCase();
          return <button key={o} type="button" role="radio" aria-checked={on} disabled={locked} onClick={() => set(o.toLowerCase())}
            className={cn("rounded-lg border px-3 py-1.5 text-sm font-bold", on ? "border-green bg-mint text-deep-ink" : "border-line-2 bg-surface hover:border-green", locked && "cursor-default")}>{o}</button>;
        })}
      </div>
    );
  }
  if (g.type === "mc") {
    return (
      <div role="radiogroup" aria-label={t("ie_q_n", { n: q.n })} className="grid gap-1.5">
        {(q.options || []).map((o, i) => {
          const on = value === L[i];
          return <button key={i} type="button" role="radio" aria-checked={on} disabled={locked} onClick={() => set(L[i])}
            className={cn("flex items-start gap-2.5 rounded-lg border px-3 py-2 text-left text-sm", on ? "border-green bg-mint" : "border-line-2 bg-surface hover:border-green", locked && "cursor-default")}>
            <b className={cn("grid size-6 shrink-0 place-items-center rounded-md border text-xs", on ? "border-green bg-green text-white" : "border-line-2")}>{L[i]}</b><span>{o}</span></button>;
        })}
      </div>
    );
  }
  if (g.type === "heading" || g.type === "match") {
    return (
      <Select value={value || undefined} onValueChange={set} disabled={locked}>
        <SelectTrigger className="w-full max-w-[360px]" aria-label={t("ie_q_n", { n: q.n })}><SelectValue placeholder={t("ie_choose")} /></SelectTrigger>
        <SelectContent>{(g.list || []).map((x) => <SelectItem key={x.key} value={x.key}>{x.key} · {x.text}</SelectItem>)}</SelectContent>
      </Select>
    );
  }
  return <Input value={value} disabled={locked} onChange={(e) => set(e.target.value)} aria-label={t("ie_q_n", { n: q.n })} autoComplete="off" spellCheck={false} className="h-9 w-56 max-w-full" />;
}

/** Completion prompt with the gap drawn inline. */
function Gap({ text, input }: { text: string; input: ReactNode }) {
  const [a, b] = text.split("______");
  if (b === undefined) return <div className="grid gap-2"><p>{text}</p>{input}</div>;
  return <p className="leading-[2.4]">{a}<span className="mx-1 inline-block align-middle">{input}</span>{b}</p>;
}

export function GroupView({ g, ans, set, review, from, to }: { g: IGroup; ans: Record<string, string>; set: (id: string, v: string) => void; review: boolean; from: number; to: number }) {
  const { t } = useT();
  return (
    <section className="grid gap-3 rounded-2xl border border-line bg-surface p-4" aria-label={t("ie_qs_range", { a: from, b: to })}>
      <div><b className="block text-sm">{t("ie_qs_range", { a: from, b: to })}</b><p className="mt-1 text-sm text-ink-2">{g.instr}</p></div>
      {g.list && g.type === "heading" && (
        <div className="rounded-xl bg-canvas p-3 text-sm"><b className="mb-1 block">{t("ie_headings")}</b>
          <ul className="grid gap-0.5">{g.list.map((x) => <li key={x.key}><b className="inline-block w-9">{x.key}</b>{x.text}</li>)}</ul></div>
      )}
      {g.title && <b className="text-[15px]">{g.title}</b>}
      <ol className="grid gap-3">
        {g.qs.map((q) => {
          const r = review ? checkAnswer(q, g, ans[q.id]) : null;
          const input = <Control q={q} g={g} value={ans[q.id] || ""} set={(v) => set(q.id, v)} locked={review} />;
          return (
            <li key={q.id} id={"q-" + q.id} className="flex gap-3">
              <Num n={q.n} state={r ? (r.ok ? "ok" : "bad") : undefined} />
              <div className="min-w-0 flex-1 text-[15px]">
                {g.type === "complete" ? <Gap text={q.prompt} input={input} /> : <div className="grid gap-2"><p>{q.prompt}</p>{input}</div>}
                {r && <Review q={q} g={g} given={ans[q.id] || ""} ok={r.ok} reason={r.reason} />}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Review({ q, g, given, ok, reason }: { q: IQ; g: IGroup; given: string; ok: boolean; reason?: string }) {
  const { t } = useT();
  const show = (v: string) => (g.type === "tfng" || g.type === "ynng" ? v.toUpperCase() : v);
  return (
    <div className={cn("mt-2 grid gap-1 rounded-xl border p-3 text-sm", ok ? "border-mint-2 bg-mint" : "border-err/25 bg-err/5")}>
      <span className="flex flex-wrap items-center gap-2 font-semibold">
        {ok ? <CheckCircle2 className="size-4 text-green-ink" /> : <XCircle className="size-4 text-err" />}
        {ok ? t("ie_correct") : reason === "blank" ? t("ie_blank") : reason === "too_long" ? t("ie_too_long", { n: g.words }) : t("ie_wrong")}
        {!ok && given && <span className="font-normal text-ink-2">· {t("ie_your")}: <b className="text-ink">{show(given)}</b></span>}
      </span>
      {!ok && <span>{t("ie_answer")}: <b>{show(q.answer[0])}</b>{q.answer.length > 1 && g.type === "complete" && <span className="text-ink-2"> ({t("ie_also")}: {q.answer.slice(1).join(", ")})</span>}</span>}
      <span className="text-ink-2">{q.expl}</span>
      {q.where && <Badge variant="muted" className="w-fit"><MapPin className="size-3" />{t("ie_where", { x: q.where })}</Badge>}
    </div>
  );
}
