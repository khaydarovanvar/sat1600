import { FunctionsHttpError } from "@supabase/supabase-js";
import { cleanFeedback, type AiMsg, type Crit, type IeltsFeedback, type Lang, type Question } from "@sat1600/shared";
import { cloudOn, cloudState, sb } from "@/lib/cloud";

/* Live AI tutor. Calls the Supabase Edge Function in supabase/functions/ai-tutor, which holds the provider key.
   Switched on by VITE_AI_FUNCTION (the function's name). Until then, and whenever a call fails,
   the tutor answers from the question's verified solution exactly as before. */

const FN = import.meta.env.VITE_AI_FUNCTION as string | undefined;
export const aiOn = cloudOn && !!FN;

export type AiFail = "signin" | "limit" | "busy";
export type Turn = { r: "me" | "ai"; text: string };

/** The parts of a chat the AI should see again: what the student typed and earlier AI replies. */
export const historyOf = (msgs: AiMsg[]): Turn[] =>
  msgs.flatMap((m): Turn[] => (m.r === "me" && m.kind === "text" && m.text ? [{ r: "me", text: m.text }] : m.kind === "ai" && m.text ? [{ r: "ai", text: m.text }] : [])).slice(-10);

/** Models sometimes write Markdown or $…$ math; turn it into the \( … \) and <b> the app renders. */
export function tidy(s: string) {
  return s
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, m: string) => `\\(${m.trim()}\\)`)
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, m: string) => `\\(${m.trim()}\\)`)
    .replace(/\$([^$\n]{1,200}?)\$/g, (all, m: string) => (/[\\^_={}]|^[a-zA-Z]$/.test(m) ? `\\(${m}\\)` : all))
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function askTutor(o: { q: Question; message: string; history: Turn[]; lang: Lang; revealed: boolean; picked?: number; answerText?: string }): Promise<{ text: string } | { fail: AiFail }> {
  if (!aiOn || !sb) return { fail: "busy" };
  if (!cloudState().session) return { fail: "signin" };
  const { q } = o;
  const body = {
    q: { id: q.id, sub: q.sub, stem: q.stem, passage: q.passage, choices: q.choices, answer: q.answer, answerText: o.answerText, steps: q.steps, whyWrong: q.whyWrong },
    message: o.message.slice(0, 1000), history: o.history, lang: o.lang, revealed: o.revealed, picked: o.picked,
  };
  try {
    const { data, error } = await sb.functions.invoke<{ text?: string }>(FN!, { body });
    if (error) {
      const status = error instanceof FunctionsHttpError ? (error.context as Response).status : 0;
      return { fail: status === 401 ? "signin" : status === 429 ? "limit" : "busy" };
    }
    const text = typeof data?.text === "string" ? tidy(data.text) : "";
    return text ? { text } : { fail: "busy" };
  } catch {
    return { fail: "busy" };
  }
}

/** IELTS Writing / Speaking: an AI band estimate per criterion, from the same function. One call counts as one message. */
export async function askIelts(o: { task: "w1a" | "w1g" | "w2" | "s1" | "s2" | "s3"; prompt: string; text: string; lang: Lang; crits: Crit[] }): Promise<{ fb: IeltsFeedback } | { fail: AiFail }> {
  if (!aiOn || !sb) return { fail: "busy" };
  if (!cloudState().session) return { fail: "signin" };
  try {
    const { data, error } = await sb.functions.invoke<{ feedback?: unknown }>(FN!, { body: { mode: "ielts", task: o.task, prompt: o.prompt.slice(0, 2000), text: o.text.slice(0, 12000), lang: o.lang } });
    if (error) {
      const status = error instanceof FunctionsHttpError ? (error.context as Response).status : 0;
      return { fail: status === 401 ? "signin" : status === 429 ? "limit" : "busy" };
    }
    const fb = cleanFeedback(data?.feedback, o.crits);
    return fb ? { fb } : { fail: "busy" };
  } catch {
    return { fail: "busy" };
  }
}

/** IELTS AI Tutor chat: general IELTS coaching (format, strategy, language). One reply counts as one message. */
export async function askIeltsChat(o: { message: string; history: Turn[]; lang: Lang; module: "academic" | "general"; skill?: string }): Promise<{ text: string } | { fail: AiFail }> {
  if (!aiOn || !sb) return { fail: "busy" };
  if (!cloudState().session) return { fail: "signin" };
  try {
    const { data, error } = await sb.functions.invoke<{ text?: string }>(FN!, { body: { mode: "ielts_chat", message: o.message.slice(0, 2000), history: o.history.map((h) => ({ r: h.r, text: h.text.slice(0, 3000) })).slice(-10), lang: o.lang, module: o.module, skill: o.skill } });
    if (error) {
      const status = error instanceof FunctionsHttpError ? (error.context as Response).status : 0;
      return { fail: status === 401 ? "signin" : status === 429 ? "limit" : "busy" };
    }
    const text = typeof data?.text === "string" ? tidy(data.text) : "";
    return text ? { text } : { fail: "busy" };
  } catch {
    return { fail: "busy" };
  }
}
