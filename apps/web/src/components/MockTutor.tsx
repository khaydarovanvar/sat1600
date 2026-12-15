/* AI tutor for one mock-test question in AI Companion Mode. Uses the same ai-tutor function as the rest
 * of the app. Before the student checks the question the app has no answer to send, so the tutor
 * coaches the approach only; after Check it gets the official explanation and can walk through it. */
import { useEffect, useRef, useState } from "react";
import { Lightbulb, ListChecks, MessageSquare, Send, Shuffle, Target } from "lucide-react";
import type { Question } from "@sat1600/shared";
import { useT } from "@/lib/hooks";
import { aiOn, askTutor, type Turn } from "@/lib/ai";
import type { BankQ, Checked } from "@/lib/mocks";
import { SafeMathText } from "@/components/MathText";
import { Thinking } from "@/components/tutor";
import { RMascot } from "@/components/reaction";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export type ChatMsg = { r: "me" | "ai"; text: string; off?: boolean };

/** Splits an explanation into at most 12 steps of at most 2,000 characters (the tutor function's limits). */
function stepsOf(r: string | null | undefined): string[] {
  const parts = (r || "").split(/\n+/).map((s) => s.trim()).filter(Boolean);
  const out: string[] = [];
  for (const p of parts) for (let i = 0; i < p.length; i += 1900) out.push(p.slice(i, i + 1900));
  if (out.length > 12) return [...out.slice(0, 11), out.slice(11).join(" ").slice(0, 1990)];
  return out;
}

function asQuestion(q: BankQ, c?: Checked): { q: Question; answerText?: string } {
  const steps = c ? stepsOf(c.rationale) : [];
  const solved = !!c && steps.length > 0;
  const choices = q.qtype === "mc" ? q.choices ?? [] : [];
  return {
    q: {
      id: q.id.slice(0, 80), sub: q.section, domain: "", skill: "", difficulty: "m",
      stem: q.stem.slice(0, 4000), passage: q.stimulus ? q.stimulus.slice(0, 8000) : undefined, choices,
      answer: solved && q.qtype === "mc" && c.answer != null ? c.answer : -1, steps: solved ? steps : [],
    },
    answerText: solved && q.qtype === "spr" ? (c.answerDisp || c.accept?.[0] || undefined) : undefined,
  };
}

export function MockTutor({ q, checked, picked, msgs, setMsgs }: {
  q: BankQ; checked?: Checked; picked?: number; msgs: ChatMsg[]; setMsgs: (qid: string, m: ChatMsg[]) => void;
}) {
  const { t, lang } = useT();
  const [ask, setAsk] = useState(""), [waiting, setWaiting] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const live = useRef(msgs); live.current = msgs;
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [msgs.length, waiting, q.id]);
  const done = !!checked;

  const send = async (text: string) => {
    const v = text.trim(); if (!v || waiting) return;
    const qid = q.id, before = live.current;
    const history: Turn[] = before.filter((m) => !m.off).map((m) => ({ r: m.r, text: m.text })).slice(-10);
    const withMe = [...before, { r: "me" as const, text: v }];
    setMsgs(qid, withMe);
    if (!aiOn) { setMsgs(qid, [...withMe, { r: "ai", text: t("tu_busy"), off: true }]); return; }
    setWaiting(qid);
    const { q: qq, answerText } = asQuestion(q, checked);
    const r = await askTutor({ q: qq, message: v, history, lang, revealed: done && (qq.answer >= 0 || !!answerText), picked, answerText });
    setWaiting(null);
    setMsgs(qid, [...withMe, "text" in r ? { r: "ai", text: r.text } : { r: "ai", text: t("tu_" + r.fail), off: true }]);
  };

  const btns: [string, JSX.Element, boolean][] = [
    [t("mk_ai_hint"), <Lightbulb key="h" />, !done],
    [t("mk_ai_concept"), <MessageSquare key="c" />, true],
    [t("mk_ai_steps"), <ListChecks key="s" />, done],
    [t("mk_ai_why"), <Target key="w" />, done && q.qtype === "mc"],
    [t("mk_ai_similar"), <Shuffle key="x" />, true],
  ];
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-3 px-4 pt-4">
        <RMascot name="ai" w={220} h={230} className="h-11 w-auto shrink-0" />
        <span className="min-w-0">
          <b className="block text-sm">{t("mk_tab_ai")}</b>
          <small className="flex items-center gap-1.5 text-ink-2"><span className="size-2 rounded-full bg-green" aria-hidden="true" />{t("tu_online")}</small>
        </span>
      </div>
      <div className="flex flex-wrap gap-2 p-4">
        {btns.filter((b) => b[2]).map(([l, ic]) => (
          <button key={l} type="button" onClick={() => void send(l)} disabled={!!waiting}
            className="flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-2 text-left text-sm font-semibold hover:border-purple/50 disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-purple">{ic}{l}</button>
        ))}
        <p className="w-full text-xs text-ink-2">{t(done ? "mk_ai_after" : "mk_ai_before")}</p>
      </div>
      <div className="min-h-[200px] flex-1 overflow-y-auto border-t border-line px-4 py-3 text-sm" aria-live="polite">
        {!msgs.length && (
          <p className="flex items-start gap-2.5 text-ink-2">
            <RMascot name="idea" w={200} h={210} className="h-10 w-auto shrink-0" />
            <span>{t("mk_ai_empty")}</span>
          </p>
        )}
        <div className="grid gap-2">
          {msgs.map((m, k) => m.r === "me"
            ? <div key={k} className="max-w-[85%] justify-self-end rounded-2xl rounded-br-sm bg-green px-3.5 py-2 text-white">{m.text}</div>
            : <div key={k} className={m.off ? "rounded-2xl rounded-bl-sm border border-warn-line bg-warn-bg px-3.5 py-2.5" : "rounded-2xl rounded-bl-sm bg-canvas px-3.5 py-2.5"}><SafeMathText as="div" text={m.text} /></div>)}
          {waiting === q.id && <Thinking />}
        </div>
        <div ref={endRef} />
      </div>
      <form className="flex gap-2 border-t border-line p-3" onSubmit={(e) => { e.preventDefault(); const v = ask; setAsk(""); void send(v); }}>
        <label htmlFor="mk-chat" className="sr-only">{t("ask_ph")}</label>
        <Input id="mk-chat" placeholder={t("ask_ph")} value={ask} maxLength={1000} onChange={(e) => setAsk(e.target.value)} autoComplete="off" />
        <Button type="submit" size="icon" aria-label={t("send_btn")} disabled={!!waiting}><Send /></Button>
      </form>
      <p className="px-4 pb-3 text-xs text-ink-2">{t("mk_ai_note")}</p>
    </div>
  );
}
