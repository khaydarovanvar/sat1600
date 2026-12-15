/* Tutor pieces shared by Question Review (AI-07), AI Practice (AI-09) and the Solution page.
   Live AI replies (kind "ai") come from lib/ai.ts. Every other reply is built from the question's verified solution, and says so. */
import { AlertTriangle, CheckCircle2, Info, Loader2 } from "lucide-react";
import type { AiMsg, Question } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { LETTERS } from "@/components/common";
import { MathText, SafeMathText } from "@/components/MathText";
import { aiOn } from "@/lib/ai";
import { MascotImg } from "@/components/Mascot";
import type { Pose } from "@/lib/mascot";

/** A solution is usable only if it has steps and the keyed answer exists. Otherwise we show a content issue, never an invented solution. */
export const verified = (q: Question) => q.steps.length > 0 && q.answer >= 0 && q.answer < q.choices.length;
export const hintCount = (q: Question) => Math.max(1, q.steps.length - 1);

export function ContentIssue({ onReport }: { onReport?: () => void }) {
  const { t } = useT();
  return (
    <div className="rounded-xl border border-warn-line bg-warn-bg p-4 text-sm" role="status">
      <b className="flex items-center gap-2"><AlertTriangle className="size-4 text-gold" />{t("tu_issue_t")}</b>
      <p className="mt-1">{t("tu_issue_d")}</p>
      {onReport && <button type="button" className="mt-2 font-semibold text-green-ink hover:underline" onClick={onReport}>{t("hp_report")}</button>}
    </div>
  );
}

export function Steps({ q }: { q: Question }) {
  const { t } = useT();
  return (
    <>
      <ol className="grid gap-2.5">
        {q.steps.map((s, k) => (
          <li key={k} className="flex gap-2.5"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-green text-xs font-bold text-white">{k + 1}</span><MathText text={s} className="min-w-0" /></li>
        ))}
      </ol>
      <p className="mt-3 flex items-start gap-2 rounded-xl bg-mint p-3"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-ink" /><span><b>{t("final")}:</b> {LETTERS[q.answer]}) <MathText text={q.choices[q.answer]} /></span></p>
    </>
  );
}

export function WhyOthers({ q, picked }: { q: Question; picked?: number }) {
  const { t } = useT();
  return (
    <ul className="grid gap-2">
      {q.choices.map((c, k) => k === q.answer ? null : (
        <li key={k} className="rounded-lg border border-line p-2.5">
          <b className="flex flex-wrap items-center gap-2">{LETTERS[k]}) <MathText text={c} />{picked === k && <span className="rounded-full bg-err-bg px-2 py-0.5 text-[11px] text-err">{t("your_ans")}</span>}</b>
          <span className="mt-0.5 block text-ink-2">{q.whyWrong?.[k] ? <MathText text={q.whyWrong[k]} /> : t("wrong_gen")}</span>
        </li>
      ))}
    </ul>
  );
}

/** One tutor reply, grounded in the verified solution. */
export function Reply({ m, q, picked }: { m: AiMsg; q: Question; picked?: number }) {
  const { t } = useT();
  if (m.kind === "hint") return <div><b className="text-purple-ink">{t("tu_hint_n", { n: (m.n ?? 0) + 1 })}</b><MathText as="p" text={q.steps[m.n ?? 0]} className="mt-1" /></div>;
  if (m.kind === "explain") return <div><b>{t("key_idea")}</b><MathText as="p" text={q.steps[q.steps.length - 1]} className="mt-1" /></div>;
  if (m.kind === "steps") return <Steps q={q} />;
  if (m.kind === "why") return <WhyOthers q={q} picked={picked} />;
  if (m.kind === "off") return <OffNote reason={m.text} />;
  if (m.kind === "ai") return <SafeMathText as="div" text={m.text || ""} />;
  return <p>{m.text}</p>;
}

/** The pose the mascot wears beside a tutor reply: a lightbulb for a hint, the AI penguin to explain. */
export const replyPose = (m: AiMsg): Pose =>
  m.kind === "hint" ? "idea" : m.kind === "off" ? "thinking" : m.kind === "steps" || m.kind === "why" ? "studying" : "ai";

/** The little mascot beside what the tutor says. Decorative: the words carry the meaning. */
export function TutorFace({ m, className }: { m: AiMsg; className?: string }) {
  return <MascotImg pose={replyPose(m)} size="sm" className={"mt-0.5 shrink-0 " + (className ?? "")} />;
}

/** Why this reply comes from the written solution instead of the live AI. */
export function OffNote({ reason }: { reason?: string }) {
  const { t } = useT();
  const key = reason === "signin" || reason === "limit" || reason === "busy" ? "tu_" + reason : "tu_off";
  return <p className="flex items-start gap-1.5"><Info className="mt-0.5 size-4 shrink-0 text-purple" />{t(key)}</p>;
}

/** Shown in the chat while the AI is writing. */
export function Thinking() {
  const { t } = useT();
  return <div className="flex w-fit items-center gap-2 rounded-2xl rounded-bl-sm bg-canvas px-3.5 py-2.5 text-ink-2" role="status"><Loader2 className="size-4 animate-spin" />{t("ai_thinking")}</div>;
}

/** The small print under a tutor chat. */
export function TutorNote({ className }: { className?: string }) {
  const { t } = useT();
  return <p className={className}>{t(aiOn ? "grounded_ai" : "grounded")}</p>;
}
