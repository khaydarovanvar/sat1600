/* CN-09 Create study group, matching the uploaded design: form left, benefits right. */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Check, Globe, Loader2, Lock } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { grpCreate } from "@/lib/chat";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GMascot } from "@/components/game";
import { cnErr, MeProvider, SignInGate } from "@/components/connect/ui";
import { PROGRAMS, progName } from "./ConnectGroups";

const EMOJIS = ["📚", "🧮", "✍️", "🎧", "🗣️", "📖", "🧠", "🚀", "🏆", "🌱", "💡", "🔥"];
const SIZES = [10, 25, 50, 100, 200];

function NewGroup() {
  const { t } = useT();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [program, setProgram] = useState<string>("sat");
  const [level, setLevel] = useState("");
  const [privacy, setPrivacy] = useState<"public" | "private">("public");
  const [max, setMax] = useState(50);
  const [emoji, setEmoji] = useState("📚");
  const [goal, setGoal] = useState("");
  const [busy, setBusy] = useState(false);
  const ok = name.trim().length >= 3;
  const create = async () => {
    if (!ok || busy) return;
    setBusy(true);
    try {
      const id = await grpCreate({ name: name.trim(), description: desc.trim(), program, level: level.trim(), privacy, max, emoji, goal: goal.trim() });
      toast.success(t("cn_gn_ok"));
      nav(`/connect/g/${id}`);
    } catch (e) { cnErr(t, e); }
    setBusy(false);
  };
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1fr_300px]">
      <Card className="grid gap-5 p-5 sm:p-6">
        <header>
          <h1 className="font-display text-2xl font-extrabold">{t("cn_gn_t")}</h1>
          <p className="text-sm text-ink-2">{t("cn_gn_d")}</p>
        </header>
        <div className="grid gap-1.5">
          <Label htmlFor="gn-name">{t("cn_gn_name")} *</Label>
          <Input id="gn-name" value={name} onChange={(e) => setName(e.target.value.slice(0, 60))} placeholder={t("cn_gn_name_ph")} />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="gn-desc">{t("cn_gn_desc")}</Label>
          <Textarea id="gn-desc" value={desc} onChange={(e) => setDesc(e.target.value.slice(0, 300))} placeholder={t("cn_gn_desc_ph")} rows={3} />
          <small className="justify-self-end text-xs text-ink-2">{desc.length} / 300</small>
        </div>
        <div className="grid gap-1.5">
          <Label>{t("cn_gn_focus")}</Label>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={t("cn_gn_focus")}>
            {PROGRAMS.map((p) => (
              <button key={p} type="button" role="radio" aria-checked={program === p} onClick={() => setProgram(p)}
                className={cn("flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-bold", program === p ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2 hover:border-green/50")}>
                {program === p && <Check className="size-4" aria-hidden />}{progName(t, p)}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="gn-level">{t("cn_gn_level")}</Label>
            <Input id="gn-level" value={level} onChange={(e) => setLevel(e.target.value.slice(0, 24))} placeholder={t("cn_gn_level_ph")} />
          </div>
          <div className="grid gap-1.5">
            <Label>{t("cn_gn_size")}</Label>
            <Select value={String(max)} onValueChange={(v) => setMax(Number(v))}>
              <SelectTrigger aria-label={t("cn_gn_size")}><SelectValue /></SelectTrigger>
              <SelectContent>{SIZES.map((s) => <SelectItem key={s} value={String(s)}>{t("cn_gn_size_n", { n: s })}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="gn-goal">{t("cn_gn_goal")}</Label>
          <Input id="gn-goal" value={goal} onChange={(e) => setGoal(e.target.value.slice(0, 120))} placeholder={t("cn_gn_goal_ph")} />
        </div>
        <div className="grid gap-1.5">
          <Label>{t("cn_gn_emoji")}</Label>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={t("cn_gn_emoji")}>
            {EMOJIS.map((e) => (
              <button key={e} type="button" role="radio" aria-checked={emoji === e} onClick={() => setEmoji(e)}
                className={cn("grid size-11 place-items-center rounded-xl border text-xl", emoji === e ? "border-green bg-mint" : "border-line bg-surface hover:border-green/50")}>{e}</button>
            ))}
          </div>
        </div>
        <div className="grid gap-1.5">
          <Label>{t("cn_gn_vis")}</Label>
          <div className="grid gap-2" role="radiogroup" aria-label={t("cn_gn_vis")}>
            {(["public", "private"] as const).map((p) => (
              <button key={p} type="button" role="radio" aria-checked={privacy === p} onClick={() => setPrivacy(p)}
                className={cn("flex items-start gap-3 rounded-xl border px-4 py-3 text-left", privacy === p ? "border-green bg-mint/50" : "border-line hover:border-green/50")}>
                <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2", privacy === p ? "border-green" : "border-line")} aria-hidden>
                  {privacy === p && <span className="size-2.5 rounded-full bg-green" />}
                </span>
                {p === "public" ? <Globe className="mt-0.5 size-4 shrink-0 text-green-ink" aria-hidden /> : <Lock className="mt-0.5 size-4 shrink-0 text-ink-2" aria-hidden />}
                <span><b className="block text-sm">{t("cn_gn_" + p)}</b><small className="text-xs text-ink-2">{t("cn_gn_" + p + "_d")}</small></span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button asChild variant="outline"><Link to="/connect/groups">{t("cancel")}</Link></Button>
          <Button onClick={create} disabled={!ok || busy} className="gap-1">
            {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}{t("cn_gn_create")}
          </Button>
        </div>
      </Card>
      <Card className="hidden flex-col items-center gap-3 p-5 text-center lg:flex">
        <GMascot name="study" w={150} />
        <h2 className="font-display text-base font-extrabold">{t("cn_gn_why")}</h2>
        <ul className="grid w-full gap-2 text-left text-sm">
          {[1, 2, 3, 4, 5].map((i) => (
            <li key={i} className="flex items-center gap-2"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-green text-white" aria-hidden><Check className="size-3" /></span>{t("cn_gn_why" + i)}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

export default function ConnectGroupNew() {
  const { t } = useT();
  useTitle(t("cn_gn_t"));
  return <MeProvider><SignInGate><NewGroup /></SignInGate></MeProvider>;
}
