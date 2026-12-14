/* English preferences: explanation language (saved to the account), explanation support level, study plan,
   and a short explanation of interface vs explanation vs target vs audio language. */
import { Link } from "react-router-dom";
import { Headphones, Languages, Monitor, Target } from "lucide-react";
import { CEFR, CEFR_CODE, EN_LEVEL, enState, saveEnSetup, setImmersion, supportFor, type Cefr, type Immersion } from "@sat1600/shared";
import { useEngine } from "@/lib/store";
import { useT, useTitle } from "@/lib/hooks";
import { LANGS } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CefrBadge, ExplainLangCards, useXL } from "@/components/english/xl";
import { SamePreview } from "./EnStart";

export default function EnPrefs() {
  const { t, lang } = useT();
  useTitle(t("eng_prefs_t"));
  const E = useEngine();
  const x = useXL();
  const st = enState(E), su = st.setup, imm = st.imm || "auto";
  return (
    <div className="grid gap-5">
      <div><h1 className="text-[clamp(26px,3vw,34px)] font-extrabold">{t("eng_prefs_t")}</h1><p className="text-ink-2">{t("eng_prefs_p")}</p></div>
      <Card><CardHeader><CardTitle>{t("eng_xl")}</CardTitle></CardHeader><CardContent className="grid gap-4">
        <ExplainLangCards value={x.acct} onChange={(v) => x.setAcct(v)} />
        <SamePreview highlight={x.acct} />
        <p className="text-sm text-ink-2">{t("eng_prefs_saved")}</p>
      </CardContent></Card>

      <Card><CardHeader><CardTitle>{t("eng_four_h")}</CardTitle></CardHeader><CardContent className="grid gap-3 md:grid-cols-2">
        {[
          { i: <Monitor />, k: "eng_four_ui", v: LANGS.find((l) => l.code === lang)?.name || lang },
          { i: <Languages />, k: "eng_four_xl", v: x.acct === "en" ? "English" : x.acct === "ru" ? "Русский" : "O‘zbekcha" },
          { i: <Target />, k: "eng_four_target", v: "English" },
          { i: <Headphones />, k: "eng_four_audio", v: "English" },
        ].map((r) => (
          <div key={r.k} className="flex gap-3 rounded-2xl border border-line p-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-green-ink [&_svg]:size-5">{r.i}</span>
            <div><b className="block text-sm">{t(r.k)}: <span className="text-green-ink">{r.v}</span></b><small className="text-ink-2">{t(r.k + "_d")}</small></div>
          </div>
        ))}
      </CardContent></Card>

      <Card><CardHeader><CardTitle>{t("eng_imm_h")}</CardTitle></CardHeader><CardContent className="grid gap-4">
        <p className="text-sm text-ink-2">{t("eng_imm_p")}</p>
        <div role="radiogroup" className="grid gap-2 md:grid-cols-3">
          {(["more", "auto", "less"] as Immersion[]).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={imm === k} onClick={() => setImmersion(E, k)}
              className={cn("grid gap-1 rounded-2xl border-2 p-3 text-left", imm === k ? "border-green bg-mint" : "border-line hover:border-green/60")}>
              <b>{t("eng_imm_" + k)}</b><small className="text-ink-2">{t("eng_imm_" + k + "_d")}</small>
            </button>
          ))}
        </div>
        <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-sm">
          <thead><tr className="text-left text-ink-2"><th className="py-1.5">{t("eng_levels")}</th><th>{t("eng_imm_now")}</th></tr></thead>
          <tbody>{CEFR.map((c: Cefr) => { const s = supportFor(c, imm); return (
            <tr key={c} className="border-t border-line"><td className="py-2"><CefrBadge level={c} /> <span className="ml-1 font-semibold">{EN_LEVEL[c].name}</span></td><td><b>{t("eng_sup_" + s)}</b> <span className="text-ink-2">— {t("eng_sup_d_" + s, { l: x.acct === "en" ? "English" : x.acct === "ru" ? "Русский" : "O‘zbekcha" })}</span></td></tr>
          ); })}</tbody>
        </table></div>
      </CardContent></Card>

      <Card><CardHeader><CardTitle>{t("eng_plan_h")}</CardTitle></CardHeader><CardContent className="flex flex-wrap items-center gap-3">
        <span className="text-sm">{t("eng_cur_level")}: <CefrBadge level={su.level || "prea1"} /></span>
        <span className="text-sm">{t("eng_target")}: <CefrBadge level={su.target || "a1"} /></span>
        <span className="text-sm">{t("eng_target_sub", { n: su.days || 5, m: su.mins || 20 })}</span>
        <div className="ml-auto flex flex-wrap gap-2">
          <Button variant="outline" asChild><Link to="/english/start?step=4">{t("eng_edit_plan")}</Link></Button>
          <Button variant="outline" asChild><Link to="/english/placement">{t("eng_pl_t")}</Link></Button>
          <Button variant="ghost" onClick={() => saveEnSetup(E, { done: false })} asChild><Link to="/english/start">{t("eng_redo_setup")}</Link></Button>
        </div>
      </CardContent></Card>
      <p className="text-xs text-ink-2">{t("eng_levels")}: {CEFR.map((c) => CEFR_CODE[c]).join(" → ")}</p>
    </div>
  );
}
