/* IELTS AI Tutor: a chat about the IELTS test, strategy and English, in the student's language.
   Messages are kept on the student's account (last 30). Without the live AI it explains why and points to the Study Hub. */
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Headphones, Mic, PenLine, Send, Sparkles, Trash2 } from "lucide-react";
import { ieltsChat, ieltsSetup, saveChat, type ChatMsg, type IeltsSkill } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { aiOn, askIeltsChat, type AiFail, type Turn } from "@/lib/ai";
import { cn } from "@/lib/utils";
import { SafeMathText } from "@/components/MathText";
import { Thinking } from "@/components/tutor";
import { AiNote, IeltsHero } from "@/components/ieltsws";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

const SK: { k: IeltsSkill; I: typeof Headphones }[] = [{ k: "listening", I: Headphones }, { k: "reading", I: BookOpen }, { k: "writing", I: PenLine }, { k: "speaking", I: Mic }];
const STARTERS = ["ie_tu_s1", "ie_tu_s2", "ie_tu_s3", "ie_tu_s4"];

export default function IeltsTutor() {
  const { t, lang } = useT();
  useTitle(t("ie_tu_t"));
  const E = useEngine();
  const msgs = ieltsChat(E);
  const module = ieltsSetup(E).module || "academic";
  const [text, setText] = useState("");
  const [skill, setSkill] = useState<IeltsSkill | undefined>();
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [msgs.length, busy]);
  const send = async (raw: string) => {
    const message = raw.trim();
    if (!message || busy) return;
    const mine: ChatMsg = { role: "user", text: message.slice(0, 2000), at: Date.now() };
    const before = ieltsChat(E);
    saveChat(E, [...before, mine]); setText("");
    if (!aiOn) { saveChat(E, [...before, mine, { role: "assistant", text: "off", kind: "off", at: Date.now() }]); return; }
    setBusy(true);
    const history: Turn[] = before.filter((m) => m.kind !== "off").map((m) => ({ r: m.role === "user" ? "me" : "ai", text: m.text })).slice(-10) as Turn[];
    const r = await askIeltsChat({ message, history, lang, module, skill });
    setBusy(false);
    saveChat(E, [...ieltsChat(E), "text" in r ? { role: "assistant", text: r.text, kind: "ai", at: Date.now() } : { role: "assistant", text: r.fail, kind: "off", at: Date.now() }]);
  };
  return (
    <div className="grid gap-5">
      <IeltsHero title={t("ie_tu_t")} sub={t("ie_tu_sub")} mascot="ie-hero" kicker={t(module === "general" ? "ie_mk_gt" : "ie_mk_ac")} />
      <Card className="overflow-hidden">
        <CardContent className="grid gap-4 p-0">
          <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
            <span className="text-sm text-ink-2">{t("ie_tu_focus")}</span>
            {SK.map(({ k, I }) => <Button key={k} size="sm" variant={skill === k ? "default" : "outline"} aria-pressed={skill === k} onClick={() => setSkill(skill === k ? undefined : k)}><I />{t("ie_sk_" + k)}</Button>)}
            {msgs.length > 0 && <Button size="sm" variant="ghost" className="ml-auto" onClick={() => saveChat(E, [])}><Trash2 />{t("ie_tu_clear")}</Button>}
          </div>
          <div className="grid max-h-[60vh] min-h-[280px] content-start gap-3 overflow-y-auto px-4" aria-live="polite">
            {!msgs.length && (
              <div className="grid gap-3 py-4">
                <p className="flex items-start gap-2 text-ink-2"><Sparkles className="mt-0.5 size-5 shrink-0 text-green-ink" />{t("ie_tu_hello")}</p>
                <div className="flex flex-wrap gap-2">{STARTERS.map((k) => <Button key={k} variant="outline" size="sm" className="h-auto whitespace-normal py-1.5 text-left" onClick={() => send(t(k))}>{t(k)}</Button>)}</div>
              </div>
            )}
            {msgs.map((m, i) => m.role === "user" ? (
              <p key={i} className="ml-auto max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-green px-3.5 py-2.5 text-white">{m.text}</p>
            ) : m.kind === "off" ? (
              <div key={i} className="max-w-[85%]"><AiNote reason={(aiOn ? m.text : "off") as AiFail | "off"} />{!aiOn && <Link to="/ielts/hub" className="mt-1 inline-block text-sm font-semibold text-green-ink underline">{t("ie_tu_hub")}</Link>}</div>
            ) : (
              <div key={i} className={cn("max-w-[85%] rounded-2xl rounded-bl-sm bg-canvas px-3.5 py-2.5 text-[15px] leading-relaxed")}><SafeMathText as="div" text={m.text} /></div>
            ))}
            {busy && <Thinking />}
            <div ref={end} />
          </div>
          <form className="flex items-end gap-2 border-t border-line p-3" onSubmit={(e) => { e.preventDefault(); void send(text); }}>
            <Textarea aria-label={t("ie_tu_ask")} placeholder={t("ie_tu_ph")} value={text} maxLength={2000} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(text); } }} className="min-h-[48px] flex-1 resize-none" rows={2} />
            <Button type="submit" disabled={!text.trim() || busy} aria-label={t("ie_tu_send")}><Send /><span className="max-sm:hidden">{t("ie_tu_send")}</span></Button>
          </form>
        </CardContent>
      </Card>
      <p className="text-xs text-ink-2">{t("ie_tu_note")}</p>
    </div>
  );
}
