/* Question-bank text: passages, stems, choices and explanations as stored in Supabase.
 * Everything goes through SafeMathText (HTML escaped; only math, <b>, <i>, <u> and line breaks render).
 * Pipe tables ("| a | b |" with a "|---|" line under the header) become real tables. */
import { CheckCircle2, XCircle } from "lucide-react";
import type { Ans, BankQ, Checked } from "@/lib/mocks";
import { SafeMathText } from "@/components/MathText";
import { Letter } from "@/components/common";
import { Input } from "@/components/ui/input";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";

type Block = { k: "text"; s: string } | { k: "table"; head: string[]; rows: string[][] };
const cells = (l: string) => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
const isRow = (l: string) => /^\s*\|.*\|\s*$/.test(l);
const isSep = (l: string) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);

export function blocks(src: string): Block[] {
  const out: Block[] = [], lines = src.replace(/\r/g, "").split("\n");
  let buf: string[] = [];
  const flush = () => { if (buf.join("").trim()) out.push({ k: "text", s: buf.join("\n").trim() }); buf = []; };
  for (let i = 0; i < lines.length; i++) {
    if (isRow(lines[i]) && i + 1 < lines.length && isSep(lines[i + 1])) {
      flush();
      const head = cells(lines[i]), rows: string[][] = [];
      i += 2;
      while (i < lines.length && isRow(lines[i])) rows.push(cells(lines[i++]));
      i--;
      out.push({ k: "table", head, rows });
    } else buf.push(lines[i]);
  }
  flush();
  return out;
}

export function BankText({ text, className }: { text: string | null | undefined; className?: string }) {
  if (!text) return null;
  return (
    <div className={cn("grid gap-3", className)}>
      {blocks(text).map((b, i) => b.k === "text"
        ? <SafeMathText key={i} as="div" text={b.s} className="leading-relaxed" />
        : (
          <div key={i} className="overflow-x-auto">
            <table className="min-w-[60%] border-collapse text-sm">
              <thead><tr>{b.head.map((h, j) => <th key={j} scope="col" className="border border-line bg-canvas px-3 py-1.5 text-left font-bold"><SafeMathText text={h} /></th>)}</tr></thead>
              <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k} className="border border-line px-3 py-1.5"><SafeMathText text={c} /></td>)}</tr>)}</tbody>
            </table>
          </div>
        ))}
    </div>
  );
}

/** Figure stored as a data: URL (SVG or WebP). Shown as an image, so nothing inside it can run. */
export function BankFigure({ src, alt }: { src: string | null | undefined; alt?: string | null }) {
  if (!src || !/^data:image\/(svg\+xml|webp|png|jpeg);base64,/.test(src)) return null;
  return <img src={src} alt={alt || ""} className="mx-auto my-1 max-h-[420px] max-w-full rounded-lg bg-white object-contain p-1" loading="lazy" />;
}

/** A bank question: passage, figure, stem, then choices (radio group) or a grid-in box.
 *  With `result`, the right and chosen answers are marked and the inputs are read-only. */
export function BankQuestion({ q, value, onChange, result, big, split, noPassage, blue }: {
  q: BankQ; value: Ans | null | undefined; onChange?: (v: Ans) => void; big?: boolean; split?: boolean;
  /** The page shows the passage itself (practice workspace). */
  noPassage?: boolean;
  /** Bluebook-style blue for the picked, not yet checked choice. */
  blue?: boolean;
  result?: Pick<Checked, "correct" | "answer" | "answerDisp"> & { accept?: string[] | null };
}) {
  const { t } = useT();
  const ro = !!result || !onChange;
  const passage = !noPassage && (q.stimulus || q.figure) && (
    <div className="min-w-0">
      <BankFigure src={q.figure} alt={q.figure_alt} />
      <BankText text={q.stimulus} />
    </div>
  );
  const body = (
    <div className="min-w-0">
      <BankText text={q.stem} className="mb-4 font-medium" />
      {q.qtype === "mc" && q.choices ? (
        <fieldset disabled={ro} className="grid gap-2.5">
          <legend className="sr-only">{t("mk_choices")}</legend>
          {q.choices.map((c, i) => {
            const chosen = value === i, ok = !!result && i === result.answer, bad = !!result && chosen && i !== result.answer;
            return (
              <label key={i}
                className={cn("flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border-[1.5px] border-line bg-surface px-3.5 py-2.5 transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-green-soft/50",
                  !ro && (blue ? "hover:border-[#324DC7]/60" : "hover:border-green/60"),
                  chosen && !result && (blue ? "border-[#324DC7] bg-[#EDF0FC] shadow-[inset_0_0_0_1px_#324DC7] dark:bg-[#1d2c44]" : "border-green bg-mint"),
                  ok && "border-green bg-mint", bad && "border-err bg-err-bg", ro && "cursor-default")}>
                <input type="radio" name={"q-" + q.id} className="sr-only" checked={chosen} onChange={() => onChange?.(i)} />
                <Letter i={i} className={cn(chosen && !result && (blue ? "border-[#324DC7] bg-[#324DC7] text-white" : "border-green bg-green text-white"), ok && "border-green bg-green text-white", bad && "border-err bg-err text-white")} />
                <BankText text={c} className="min-w-0 flex-1" />
                {ok && <CheckCircle2 className="size-5 shrink-0 text-green-ink" aria-hidden />}
                {bad && <XCircle className="size-5 shrink-0 text-err" aria-hidden />}
              </label>
            );
          })}
        </fieldset>
      ) : (
        <div className="grid max-w-sm gap-2">
          <label htmlFor={"spr-" + q.id} className="text-sm font-semibold">{t("mk_your_answer")}</label>
          <Input id={"spr-" + q.id} inputMode="text" autoComplete="off" maxLength={12} readOnly={ro} value={value == null ? "" : String(value)}
            onChange={(e) => onChange?.(e.target.value.replace(/[^0-9./\-]/g, "").slice(0, 12))}
            className={cn("h-12 font-display text-lg tabular-nums", result && (result.correct ? "border-green bg-mint" : "border-err bg-err-bg"))} />
          <p className="text-xs text-ink-2">{t("mk_spr_help")}</p>
          {result && <p className="text-sm"><b>{t("mk_correct_ans")}:</b> {result.answerDisp || result.accept?.join(", ") || "—"}</p>}
        </div>
      )}
    </div>
  );
  if (split && passage) {
    return (
      <div className={cn("grid gap-6 lg:grid-cols-2", big && "text-[17px]")}>
        <div className="min-w-0 lg:border-r lg:border-line lg:pr-6">{passage}</div>
        {body}
      </div>
    );
  }
  return <div className={cn("grid gap-4", big && "text-[17px]")}>{passage}{body}</div>;
}
