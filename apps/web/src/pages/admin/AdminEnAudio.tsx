/* Admin · English audio. Records lesson lines with ElevenLabs through the "tts" Edge Function
   and saves MP3s to the public english-audio bucket. Also generates short voice-test clips so
   the owner can confirm which voice is female, male and narrator, and compare the two models.
   Costs credits only when clips are actually made; existing clips are skipped. */
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AudioLines, CircleDollarSign, FlaskConical, Mic, Play, RefreshCw } from "lucide-react";
import { EN_PATH, EN_SLOT, loadLesson, type ELesson } from "@sat1600/shared";
import { useT, useTitle } from "@/lib/hooks";
import { AdminHead, Guard, useAdmin } from "@/layouts/AdminShell";
import { clipPlan, planCost, recordClips, type TtsItem, type TtsMode, type TtsResult } from "@/lib/tts";
import { cloudOn } from "@/lib/cloud";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Note } from "@/components/common";

const SB = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || "";
const PUB = SB ? SB.replace(/\/$/, "") + "/storage/v1/object/public/english-audio/" : "";

const TESTS: TtsItem[] = (["f", "m", "n"] as const).flatMap((v, i) =>
  (["flash", "v3"] as const).map((model) => ({
    text: `Hello! I am voice number ${i + 1}. I read English lessons on SAT1600, and this is the ${model === "flash" ? "fast" : "expressive"} model.`,
    voice: v, model, test: `voice-${v}-${model}`,
  })));

export default function AdminEnAudio() {
  const { t } = useT();
  useTitle(t("ena_t"));
  const { can } = useAdmin();
  const edit = can("content.edit");
  const ready = useMemo(() => EN_PATH.filter((p) => p.ready), []);
  const [sel, setSel] = useState("a1-freq");
  const [L, setL] = useState<ELesson | null>(null);
  const [plan, setPlan] = useState<TtsItem[] | null>(null);
  const [busy, setBusy] = useState("");
  const [prog, setProg] = useState("");
  const [res, setRes] = useState<TtsResult | null>(null);
  const [mode, setMode] = useState<TtsMode>("listen");

  const pick = async (id: string, m: TtsMode = mode) => {
    setSel(id); setRes(null); setPlan(null);
    const l = await loadLesson(id);
    setL(l || null);
    if (l) setPlan(clipPlan(l, m));
  };
  const switchMode = (m: TtsMode) => { setMode(m); void pick(sel, m); };
  useMemo(() => { void pick(sel); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const run = async (items: TtsItem[], dry: boolean, label: string) => {
    setBusy(label); setRes(null); setProg("");
    const r = await recordClips(items, { dry, onStep: (s, n) => setProg(`${s}/${n}`) });
    setBusy(""); setProg("");
    if ("error" in r) { toast.error(r.error === "signin" ? t("ena_signin") : r.error); return; }
    setRes(r);
    toast.success(dry ? t("ena_counted") : t("ena_recorded", { n: r.made }));
  };

  const cost = plan ? planCost(plan) : null;
  const errs = res?.items.filter((i) => i.status === "error") || [];

  return (
    <Guard perm="content.view">
      <div className="grid gap-5">
        <AdminHead title={t("ena_t")} sub={t("ena_sub")} />
        {!cloudOn && <Note tone="warn">{t("ena_nocloud")}</Note>}

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><FlaskConical className="size-4" />{t("ena_test_h")}</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            <p className="text-sm text-ink-2">{t("ena_test_p")}</p>
            <div className="flex flex-wrap items-center gap-2">
              <Button disabled={!edit || !!busy} onClick={() => run(TESTS, false, "test")}>
                {busy === "test" ? <RefreshCw className="animate-spin" /> : <Mic />}{t("ena_test_b")}
              </Button>
              <span className="text-xs text-ink-2">{t("ena_test_cost")}</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {TESTS.map((x) => (
                <div key={x.test} className="flex items-center justify-between gap-2 rounded-xl border border-line p-2.5">
                  <span className="text-sm font-bold">{x.test}</span>
                  <audio controls preload="none" src={PUB + "test/" + x.test + ".mp3"} className="h-8 w-[55%]" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><AudioLines className="size-4" />{t("ena_rec_h")}</CardTitle></CardHeader>
          <CardContent className="grid gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select value={sel} onChange={(e) => void pick(e.target.value)}
                className="h-10 rounded-xl border border-line bg-surface px-3 text-sm font-semibold">
                {ready.map((p) => <option key={p.id} value={p.id}>{p.level.toUpperCase()} · {p.title}</option>)}
              </select>
              <div className="flex rounded-xl border border-line p-0.5 text-sm font-bold">
                {(["listen", "all"] as const).map((m) => (
                  <button key={m} type="button" onClick={() => switchMode(m)}
                    className={m === mode ? "rounded-lg bg-green px-3 py-1.5 text-white" : "rounded-lg px-3 py-1.5 text-ink-2"}>
                    {t(m === "listen" ? "ena_mode_listen" : "ena_mode_all")}
                  </button>
                ))}
              </div>
              {cost && <Badge variant="muted">{t("ena_cost", { c: cost.clips, ch: cost.chars, cr: cost.credits })}</Badge>}
            </div>
            <p className="text-xs text-ink-2">{t(mode === "listen" ? "ena_mode_listen_d" : "ena_mode_all_d")}</p>
            {!L && <p className="text-sm text-ink-2">…</p>}
            {L && (
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="outline" disabled={!plan || !!busy} onClick={() => plan && run(plan, true, "dry")}>
                  <CircleDollarSign />{t("ena_dry_b")}
                </Button>
                <Button disabled={!edit || !plan || !!busy} onClick={() => plan && confirm(t("ena_confirm", { cr: cost?.credits || 0 })) && run(plan, false, "rec")}>
                  {busy === "rec" ? <RefreshCw className="animate-spin" /> : <Play />}{t("ena_rec_b")}
                </Button>
                {prog && <span className="text-sm font-bold text-ink-2">{prog}</span>}
              </div>
            )}
            {res && (
              <div className="grid gap-2 rounded-xl bg-canvas p-3 text-sm">
                <b>{t("ena_res", { made: res.made, had: res.items.filter((i) => i.status === "had").length, ch: res.chars, cr: res.credits })}</b>
                {errs.length > 0 && (
                  <div className="grid gap-1">
                    <b className="text-red-600">{t("ena_errs", { n: errs.length })}</b>
                    {errs.slice(0, 5).map((e, i) => <code key={i} className="break-all text-xs">{e.note}</code>)}
                  </div>
                )}
              </div>
            )}
            <p className="text-xs text-ink-2">{t("ena_note")}</p>
          </CardContent>
        </Card>
      </div>
    </Guard>
  );
}
