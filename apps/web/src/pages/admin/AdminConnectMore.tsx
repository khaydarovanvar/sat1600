/* Admin Connect console, second half: study groups, battles, the battle question pool and the log. */
import { useState } from "react";
import { toast } from "sonner";
import { Ban, Search, Trash2 } from "lucide-react";
import { useT } from "@/lib/hooks";
import { acnBattleCancel, acnBattles, acnGroupClose, acnGroups, acnLog, acnQuestions, acnQuestionSet, type CnBattle, type CnGroup } from "@/lib/cnadmin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { acnErr, Loading, Person, ReasonDialog, useLoad } from "@/components/connect/admin";
import { cn } from "@/lib/utils";
import { progName } from "@/pages/connect/ConnectGroups";

const Pills = <T extends string>({ value, list, label, onPick, name }: { value: T; list: readonly T[]; label: string; onPick: (v: T) => void; name: (v: T) => string }) => (
  <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={label}>
    {list.map((x) => (
      <button key={x} type="button" role="radio" aria-checked={value === x} onClick={() => onPick(x)}
        className={cn("rounded-full border px-3 py-1.5 text-sm font-semibold", value === x ? "border-green bg-green text-white" : "border-line-2 hover:bg-mint")}>{name(x)}</button>
    ))}
  </div>
);

function SearchBox({ value, onChange, onGo, label }: { value: string; onChange: (v: string) => void; onGo: () => void; label: string }) {
  const { t } = useT();
  return (
    <form className="flex min-w-[220px] flex-1 gap-2" onSubmit={(e) => { e.preventDefault(); onGo(); }}>
      <div className="relative flex-1"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-2" aria-hidden />
        <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={label} aria-label={label} className="pl-9" /></div>
      <Button type="submit" variant="outline">{t("search")}</Button>
    </form>
  );
}

export function GroupsTab({ canClose }: { canClose: boolean }) {
  const { t, date } = useT();
  const [q, setQ] = useState(""), [qq, setQq] = useState("");
  const { data, err, reload } = useLoad(() => acnGroups(qq), [qq]);
  const [closing, setClosing] = useState<CnGroup | null>(null);
  return (
    <div className="grid gap-3">
      <SearchBox value={q} onChange={setQ} onGo={() => setQq(q.trim())} label={t("acn_search_gr")} />
      {!data ? <Loading err={err} onRetry={reload} /> : !data.length ? <Card className="p-8 text-center text-sm text-ink-2">{t("acn_no_groups")}</Card> : (
        <Card className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="border-b border-line bg-canvas text-left text-xs font-bold uppercase tracking-wide text-ink-2">
              <th className="px-4 py-2.5">{t("acn_c_group")}</th><th className="py-2.5">{t("acn_c_owner")}</th><th className="py-2.5 text-right">{t("acn_c_members")}</th>
              <th className="py-2.5 text-right">{t("acn_c_msgs")}</th><th className="px-4 py-2.5 text-right">{t("acn_c_action")}</th></tr></thead>
            <tbody>
              {data.map((g) => (
                <tr key={g.id} className="border-b border-line/70 last:border-0">
                  <td className="px-4 py-2.5"><b className="block">{g.emoji} {g.name}</b>
                    <span className="text-xs text-ink-2">{progName(t, g.program)} · {t(g.privacy === "private" ? "cn_grp_private" : "acn_public")} · {date(g.created_at, { month: "short", day: "numeric" })}</span></td>
                  <td className="py-2.5"><Person p={g.owner} /></td>
                  <td className="py-2.5 text-right tabular-nums">{g.members}/{g.max}{g.pending > 0 && <span className="text-xs text-ink-2"> (+{g.pending})</span>}</td>
                  <td className="py-2.5 text-right tabular-nums">{g.messages_7d}</td>
                  <td className="px-4 py-2.5 text-right">{canClose
                    ? <Button size="sm" variant="outline" className="border-err/40 text-err" onClick={() => setClosing(g)}><Trash2 />{t("acn_close_g")}</Button>
                    : <span className="text-xs text-ink-2">{t("acn_close_only")}</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>)}
      <ReasonDialog open={!!closing} danger title={t("acn_close_t", { n: closing?.name || "" })} desc={t("acn_close_d")} cta={t("acn_close_g")}
        onClose={() => setClosing(null)} onOk={async (why) => { await acnGroupClose(closing!.id, why); toast.success(t("acn_closed_ok")); reload(); }} />
    </div>
  );
}

const subName = (t: (k: string) => string, b: { program: string; sub: string }) =>
  b.program === "english" ? t("arn_sub_vocab") : t(b.sub === "math" ? "arn_sub_math" : b.sub === "rw" ? "rw_long" : "arn_sub_mixed");

export function BattlesTab() {
  const { t, date } = useT();
  const [st, setSt] = useState<"open" | "done" | "cancelled" | "all">("open");
  const { data, err, reload } = useLoad(() => acnBattles(st), [st]);
  const [cancel, setCancel] = useState<CnBattle | null>(null);
  return (
    <div className="grid gap-3">
      <Pills value={st} list={["open", "done", "cancelled", "all"] as const} label={t("status")} onPick={setSt} name={(x) => t("acn_bf_" + x)} />
      {!data ? <Loading err={err} onRetry={reload} /> : !data.length ? <Card className="p-8 text-center text-sm text-ink-2">{t("acn_no_battles")}</Card> : (
        <Card className="overflow-hidden">
          <ul className="divide-y divide-line">
            {data.map((b) => (
              <li key={b.id} className="grid gap-2 p-3.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-ink-2">
                    <Badge variant={b.status === "done" ? "muted" : b.status === "cancelled" ? "outline" : "default"}>{t("acn_bs_" + b.status)}</Badge>
                    <span>{subName(t, b)} · {t("arn_f_" + b.fmt)} · {b.ranked ? t("arn_ranked") : t("arn_unranked")} · {t(b.mode === "friend" ? "acn_bm_friend" : "acn_bm_match")}</span>
                    <span>{date(b.created_at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {b.players.map((p) => (
                      <span key={p.id} className="flex items-center gap-2">
                        <Person p={p} />
                        <span className={cn("text-sm font-bold tabular-nums", b.winner === p.id && "text-green-ink")}>
                          {p.finished ? `${p.correct ?? 0}/${b.n}` : "–"}{b.winner === p.id && " ★"}</span>
                      </span>
                    ))}
                    {b.invitee && <span className="text-xs text-ink-2">{t("acn_invited", { n: b.invitee.name || "@" + (b.invitee.username || "") })}</span>}
                  </div>
                </div>
                {["waiting", "invited", "active"].includes(b.status) &&
                  <Button size="sm" variant="outline" className="border-err/40 text-err" onClick={() => setCancel(b)}><Ban />{t("acn_cancel_b")}</Button>}
              </li>
            ))}
          </ul>
        </Card>)}
      <ReasonDialog open={!!cancel} danger title={t("acn_cancel_bt")} desc={t("acn_cancel_bd")} cta={t("acn_cancel_b")}
        onClose={() => setCancel(null)} onOk={async (why) => { await acnBattleCancel(cancel!.id, why); toast.success(t("acn_saved")); reload(); }} />
    </div>
  );
}

const strip = (s: string) => s.replace(/<[^>]+>/g, "").replace(/\\\(|\\\)/g, "").replace(/\\[a-z]+/g, "");

export function QuestionsTab() {
  const { t } = useT();
  const [program, setProgram] = useState<"sat" | "english">("sat");
  const [sub, setSub] = useState("all");
  const [q, setQ] = useState(""), [qq, setQq] = useState("");
  const { data, err, reload } = useLoad(() => acnQuestions(program, sub, qq), [program, sub, qq]);
  const [busy, setBusy] = useState<string | null>(null);
  const toggle = async (id: string, on: boolean) => {
    setBusy(id);
    try { await acnQuestionSet(id, on); reload(); } catch (e) { acnErr(t, e); } finally { setBusy(null); }
  };
  const cnt = (k: string) => data?.counts[k] || 0;
  const subs = program === "sat" ? ["all", "math", "rw"] : ["all", "vocab"];
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Pills value={program} list={["sat", "english"] as const} label={t("acn_program")} onPick={(v) => { setProgram(v); setSub("all"); }} name={(x) => t(x === "sat" ? "acn_p_sat" : "acn_p_english")} />
        <Pills value={sub} list={subs} label={t("acn_subject")} onPick={setSub} name={(x) => (x === "all" ? t("acn_all") : x === "vocab" ? t("arn_sub_vocab") : t(x === "math" ? "arn_sub_math" : "rw_long"))} />
        <SearchBox value={q} onChange={setQ} onGo={() => setQq(q.trim())} label={t("acn_search_q")} />
      </div>
      {data && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {(program === "sat" ? ["sat:math", "sat:rw"] : ["english:vocab"]).map((k) => (
            <Card key={k} className="p-4"><span className="text-xs font-semibold text-ink-2">{k.endsWith("vocab") ? t("arn_sub_vocab") : t(k.endsWith("math") ? "arn_sub_math" : "rw_long")}</span>
              <div className="font-display text-2xl font-extrabold tabular-nums">{cnt(k + ":on")}<span className="text-sm font-semibold text-ink-2"> {t("acn_q_on")}{cnt(k + ":off") ? ` · ${cnt(k + ":off")} ${t("acn_q_off")}` : ""}</span></div></Card>
          ))}
        </div>)}
      <p className="text-xs text-ink-2">{t("acn_q_note")}</p>
      {!data ? <Loading err={err} onRetry={reload} /> : !data.rows.length ? <Card className="p-8 text-center text-sm text-ink-2">{t("acn_no_q")}</Card> : (
        <Card className="overflow-hidden">
          <ul className="divide-y divide-line">
            {data.rows.map((x) => (
              <li key={x.id} className={cn("flex items-start gap-3 p-3.5", !x.active && "bg-canvas")}>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-ink-2"><code>{x.id}</code>{x.level && <Badge variant="outline">{x.level}</Badge>}<span>{t("acn_used", { n: x.used })}</span></div>
                  <p className="mt-1 line-clamp-2 text-sm">{strip(x.stem)}</p>
                  <p className="mt-1 text-xs text-ink-2">{t("acn_answer")}: <b className="text-ink">{String.fromCharCode(65 + x.answer)}. {strip(x.choices[x.answer] || "")}</b></p>
                </div>
                <label className="flex shrink-0 items-center gap-2 text-xs font-semibold">
                  <span>{x.active ? t("acn_q_on1") : t("acn_q_off1")}</span>
                  <Switch checked={x.active} disabled={busy === x.id} onCheckedChange={(v) => toggle(x.id, v)} aria-label={t("acn_q_toggle", { id: x.id })} />
                </label>
              </li>
            ))}
          </ul>
        </Card>)}
    </div>
  );
}

export function LogTab() {
  const { t, date } = useT();
  const { data, err, reload } = useLoad(acnLog, []);
  return !data ? <Loading err={err} onRetry={reload} /> : !data.length ? <Card className="p-8 text-center text-sm text-ink-2">{t("acn_no_log")}</Card> : (
    <Card className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-sm">
        <thead><tr className="border-b border-line bg-canvas text-left text-xs font-bold uppercase tracking-wide text-ink-2">
          <th className="px-4 py-2.5">{t("acn_c_when")}</th><th className="py-2.5">{t("acn_c_staff")}</th><th className="py-2.5">{t("acn_c_what")}</th><th className="px-4 py-2.5">{t("acn_c_who")}</th></tr></thead>
        <tbody>
          {data.map((l) => {
            const d = l.detail as Record<string, string | number | null>;
            const extra = [d.reason, d.name, d.days != null ? t("acn_days", { n: d.days as number }) : null, d.to ? t("acn_st_" + d.to) : null, d.question].filter(Boolean).join(" · ");
            return (
              <tr key={l.id} className="border-b border-line/70 align-top last:border-0">
                <td className="whitespace-nowrap px-4 py-2.5 text-ink-2">{date(l.at, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</td>
                <td className="py-2.5"><Person p={l.actor} /></td>
                <td className="py-2.5"><b>{t("acn_a_" + l.action.replace(/^cn\./, "").replace(/\./g, "_"))}</b>{extra && <span className="block text-xs text-ink-2">{extra}</span>}</td>
                <td className="px-4 py-2.5">{l.target ? <Person p={l.target} /> : <span className="text-ink-2">–</span>}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}
