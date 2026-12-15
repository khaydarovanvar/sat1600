/* English Academy design system: a living reference built from the real components, so it can't drift from the product. */
import { useState } from "react";
import { AlertTriangle, CheckCircle2, Inbox, Loader2, PartyPopper, XCircle } from "lucide-react";
import { CEFR, type EAns, type EEx } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { Bar } from "@/components/kit";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CefrBadge, ExplainLangCards, ExplainLangSelect, Say, SkillBadge, TrLine, useXL } from "@/components/english/xl";
import { Exercise } from "@/components/english/Exercise";

const COLORS = [["Deep green", "#06452F"], ["Emerald", "#078443"], ["Secondary green", "#0B6B43"], ["Pale mint", "#EAF7EF"], ["Background", "#F5F8F6"], ["White", "#FFFFFF"], ["Main text", "#14231C"], ["Secondary text", "#68766F"], ["Gold", "#E5A927"], ["Border", "#DCEAE1"]];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return <Card><CardHeader><CardTitle>{title}</CardTitle></CardHeader><CardContent className="grid gap-4">{children}</CardContent></Card>;
}

export default function EnDesign() {
  const { t } = useT();
  useTitle(t("eng_ds_t"));
  const x = useXL();
  // A small built-in sample; the design page must not pull lesson content files in.
  const sample: { ex: EEx } = { ex: { id: "design-mc", kind: "mc", prompt: "She ___ to school every day.", options: ["go", "goes", "going", "is go"], answer: 1,
    instr: { en: "Choose the correct answer.", ru: "Выберите правильный ответ.", uz: "To‘g‘ri javobni tanlang." },
    hint: { en: "he / she / it takes -es with go.", ru: "С he / she / it глагол go получает -es.", uz: "He / she / it bilan go fe’liga -es qo‘shiladi." },
    why: { en: "With she the verb takes -es: goes.", ru: "С she глагол получает -es: goes.", uz: "She bilan fe’l -es oladi: goes." } } };
  const [v, setV] = useState<EAns | undefined>();
  const [res, setRes] = useState<boolean | undefined>();
  return (
    <div className="grid gap-5">
      <div><h1 className="text-[clamp(26px,3vw,34px)] font-extrabold">{t("eng_ds_t")}</h1><p className="text-ink-2">{t("eng_ds_p")}</p></div>
      <Section title={t("eng_ds_colors")}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">{COLORS.map(([n, c]) => (
          <div key={c} className="overflow-hidden rounded-xl border border-line"><div className="h-14" style={{ background: c }} /><div className="p-2 text-xs"><b className="block">{n}</b><span className="font-mono text-ink-2">{c}</span></div></div>
        ))}</div>
      </Section>
      <Section title={t("eng_ds_type")}>
        <p className="font-display text-4xl font-extrabold">Your English Journey Starts Here</p>
        <p className="text-2xl font-extrabold">Present Simple: daily routines</p>
        <p className="text-base">Body text — clear and readable at 16px.</p>
        <p className="text-sm text-ink-2">Secondary text for hints and metadata.</p>
      </Section>
      <Section title={t("eng_ds_lang")}>
        <div className="flex flex-wrap items-center gap-3"><ExplainLangSelect forceAccount /><span className="text-sm text-ink-2">{t("eng_ds_lang_d")}</span></div>
        <ExplainLangCards value={x.acct} onChange={x.setAcct} />
      </Section>
      <Section title={t("eng_ds_badges")}>
        <div className="flex flex-wrap gap-2">{CEFR.map((c) => <CefrBadge key={c} level={c} />)}</div>
        <div className="flex flex-wrap gap-2">{CEFR.map((c) => <CefrBadge key={c} level={c} big />)}</div>
        <div className="flex flex-wrap gap-2">{(["listening", "reading", "writing", "speaking", "grammar", "vocabulary", "pronunciation"] as const).map((s) => <SkillBadge key={s} skill={s} />)}</div>
      </Section>
      <Section title={t("eng_ds_controls")}>
        <div className="flex flex-wrap gap-2"><Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button disabled>Disabled</Button></div>
        <div className="grid max-w-md gap-2"><Input placeholder="Input" /><Input disabled placeholder="Disabled input" /></div>
        <div className="grid max-w-md gap-2"><Bar value={35} /><Bar value={70} tone="warn" /><Bar value={100} /></div>
      </Section>
      <Section title={t("eng_ds_content")}>
        <div className="flex items-start gap-3 rounded-2xl border border-line p-3"><Say text="She goes to school every day." /><div><p lang="en" className="text-[17px] font-bold">She goes to school every day.</p><TrLine tr={{ ru: "Она ходит в школу каждый день.", uz: "U har kuni maktabga boradi." }} support={0} /></div></div>
        <div className="flex items-start gap-3 rounded-2xl border border-line p-3"><Say text="usually" /><div><p lang="en" className="text-[17px] font-bold">usually</p><TrLine tr={{ ru: "обычно", uz: "odatda" }} support={1} /></div></div>
      </Section>
      {sample && <Section title={t("eng_ds_ex")}>
        <Exercise ex={sample.ex} support={0} value={v} result={res} onChange={setV} onCheck={() => setRes(v === (sample.ex as { answer: number }).answer)} onRetry={() => { setV(undefined); setRes(undefined); }} />
      </Section>}
      <Section title={t("eng_ds_states")}>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl border border-line p-4"><Inbox className="size-6 text-ink-2" /><div><b>{t("eng_ds_empty")}</b><p className="text-sm text-ink-2">{t("eng_recent_none")}</p></div></div>
          <div className="flex items-center gap-3 rounded-2xl border border-line p-4"><Loader2 className="size-6 animate-spin text-green-ink" /><div><b>{t("eng_ds_loading")}</b><p className="text-sm text-ink-2">…</p></div></div>
          <div className="flex items-center gap-3 rounded-2xl border border-err-line bg-err-bg p-4"><AlertTriangle className="size-6 text-err" /><div><b>{t("eng_ds_error")}</b><p className="text-sm">{t("eng_say_none")}</p></div></div>
          <div className="flex items-center gap-3 rounded-2xl border border-green/40 bg-mint p-4"><PartyPopper className="size-6 text-green-ink" /><div><b>{t("eng_ds_complete")}</b><p className="text-sm">{t("eng_done_k")}</p></div></div>
          <div className="flex items-center gap-2 rounded-2xl border-2 border-green/50 bg-mint p-3 font-bold text-green-ink"><CheckCircle2 className="size-5" />{x.xt("eng_right")}</div>
          <div className="flex items-center gap-2 rounded-2xl border-2 border-err-line bg-err-bg p-3 font-bold text-err"><XCircle className="size-5" />{x.xt("eng_wrong")}</div>
        </div>
      </Section>
    </div>
  );
}
