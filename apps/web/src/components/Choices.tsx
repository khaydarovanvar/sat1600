import { CheckCircle2, XCircle } from "lucide-react";
import type { Question } from "@sat1600/shared";
import { cn } from "@/lib/utils";
import { MathText } from "./MathText";
import { Letter } from "./common";

/** Question passage, stem and answer choices as an accessible radio group.
 *  When `reveal` is set the correct and chosen answers are marked and the group is read-only. */
export function QuestionBody({ q, value, onChange, reveal, name, big }: {
  q: Question; value: number | null | undefined; onChange?: (i: number) => void; reveal?: boolean; name: string; big?: boolean;
}) {
  return (
    <div className={cn("min-w-0", big && "text-[17px]")}>
      {q.passage && <MathText as="p" text={q.passage} className="mb-4 rounded-xl border-l-4 border-green/40 bg-canvas px-4 py-3 leading-relaxed" />}
      <MathText as="p" text={q.stem} className="mb-4 font-medium" />
      <fieldset disabled={reveal || !onChange} className="grid gap-2.5">
        <legend className="sr-only">{q.stem.replace(/\\\(|\\\)|<[^>]+>/g, "")}</legend>
        {q.choices.map((c, i) => {
          const chosen = value === i, ok = reveal && i === q.answer, bad = reveal && chosen && i !== q.answer;
          return (
            <label key={i}
              className={cn("flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border-[1.5px] border-line bg-surface px-3.5 py-2.5 transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-green-soft/50",
                !reveal && "hover:border-green/60",
                chosen && !reveal && "border-green bg-mint",
                ok && "border-green bg-mint", bad && "border-err bg-err-bg", reveal && "cursor-default")}>
              <input type="radio" name={name} className="sr-only" checked={chosen} onChange={() => onChange?.(i)} />
              <Letter i={i} className={cn(chosen && !reveal && "border-green bg-green text-white", ok && "border-green bg-green text-white", bad && "border-err bg-err text-white")} />
              <MathText text={c} className="min-w-0 flex-1" />
              {ok && <CheckCircle2 className="size-5 shrink-0 text-green-ink" aria-hidden />}
              {bad && <XCircle className="size-5 shrink-0 text-err" aria-hidden />}
            </label>
          );
        })}
      </fieldset>
    </div>
  );
}
