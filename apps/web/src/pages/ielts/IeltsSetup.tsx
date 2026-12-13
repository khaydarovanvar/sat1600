/* IELTS setup: Academic or General Training, target band, current band and test date. */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpenCheck, Briefcase, CheckCircle2 } from "lucide-react";
import { BANDS, fmtBand, ieltsSetup, saveIeltsSetup, type IeltsModule } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { PageHeader, Note } from "@/components/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioCard } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function IeltsSetup() {
  const { t } = useT();
  useTitle(t("ie_setup_t"));
  const E = useEngine(), nav = useNavigate();
  const s0 = ieltsSetup(E);
  const [module, setModule] = useState<IeltsModule>(s0.module || "academic");
  const [target, setTarget] = useState(String(s0.target ?? 7));
  const [current, setCurrent] = useState(s0.current == null ? "none" : String(s0.current));
  const [date, setDate] = useState(s0.examDate || "");
  const today = new Date().toISOString().slice(0, 10);
  const badDate = !!date && date < today;
  const save = () => {
    if (badDate) return;
    saveIeltsSetup(E, { module, target: Number(target), current: current === "none" ? null : Number(current), examDate: date || null, done: true });
    nav("/ielts");
  };
  const mods = [
    { v: "academic" as const, icon: <BookOpenCheck />, d: t("ie_mod_ac_d") },
    { v: "general" as const, icon: <Briefcase />, d: t("ie_mod_gt_d") },
  ];
  return (
    <div className="mx-auto grid max-w-3xl gap-5">
      <PageHeader title={t("ie_setup_t")} sub={t("ie_setup_s")} mascot="glasses" />
      <Card>
        <CardHeader><CardTitle>{t("ie_mod_q")}</CardTitle></CardHeader>
        <CardContent>
          <RadioGroup value={module} onValueChange={(v) => setModule(v as IeltsModule)} className="sm:grid-cols-2" aria-label={t("ie_mod_q")}>
            {mods.map((m) => (
              <RadioCard key={m.v} value={m.v} className="items-start">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-green-ink [&_svg]:size-5">{m.icon}</span>
                <span className="min-w-0"><b className="block">{t("ie_mod_" + m.v)}</b><span className="text-sm text-ink-2">{m.d}</span></span>
              </RadioCard>
            ))}
          </RadioGroup>
          <p className="mt-3 text-sm text-ink-2">{t("ie_mod_help")}</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>{t("ie_bands_q")}</CardTitle></CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="ie-target">{t("ie_target")}</Label>
            <Select value={target} onValueChange={setTarget}>
              <SelectTrigger id="ie-target"><SelectValue /></SelectTrigger>
              <SelectContent>{BANDS.map((b) => <SelectItem key={b} value={String(b)}>{fmtBand(b)}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ie-current">{t("ie_current")}</Label>
            <Select value={current} onValueChange={setCurrent}>
              <SelectTrigger id="ie-current"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">{t("ie_current_none")}</SelectItem>
                {BANDS.filter((b) => b < 9).map((b) => <SelectItem key={b} value={String(b)}>{fmtBand(b)}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5 sm:col-span-2">
            <Label htmlFor="ie-date">{t("ie_date")} <span className="font-normal text-ink-2">({t("ie_optional")})</span></Label>
            <Input id="ie-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="max-w-[240px]" aria-invalid={badDate} />
            {badDate && <p className="text-sm text-err" role="alert">{t("ie_date_past")}</p>}
          </div>
        </CardContent>
      </Card>
      <Note>{t("ie_setup_note")}</Note>
      <div className="flex flex-wrap justify-end gap-2">
        {s0.done && <Button variant="outline" onClick={() => nav("/ielts")}>{t("cancel")}</Button>}
        <Button onClick={save} disabled={badDate}><CheckCircle2 />{t("ie_save")}</Button>
      </div>
    </div>
  );
}
