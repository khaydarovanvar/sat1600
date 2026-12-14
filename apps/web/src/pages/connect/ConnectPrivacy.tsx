/* CN-12 Privacy & Safety: your Connect profile, who can reach you, blocked students and your reports. */
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, Loader2, ShieldBan, ShieldCheck } from "lucide-react";
import { useT, useTitle } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { AVATAR_LOOK, AVATARS, cBlocked, cBlock, cMyReports, cSetup, INTEREST_TAGS, type CCard, type CMe, type CReportRow } from "@/lib/connect";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { CAvatar, cnErr, MeProvider, SignInGate, useMe } from "@/components/connect/ui";

/* First-run card: pick a username to join Connect. Also used on the Connect home page. */
export function SaveUsername({ onDone }: { onDone?: () => void }) {
  const { t } = useT();
  const [u, setU] = useState("");
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    try { await cSetup({ username: u.trim().toLowerCase() }); toast.success(t("cn_user_ok")); onDone?.(); }
    catch (e) { cnErr(t, e); }
    setBusy(false);
  };
  return (
    <Card className="border-green/50 bg-mint/40 p-5">
      <h2 className="font-display text-lg font-extrabold">{t("cn_user_t")}</h2>
      <p className="mt-1 text-sm text-ink-2">{t("cn_user_d")}</p>
      <div className="mt-3 flex max-w-md items-center gap-2">
        <span aria-hidden className="font-bold text-ink-2">@</span>
        <Input value={u} onChange={(e) => setU(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 20))}
          placeholder={t("cn_user_ph")} aria-label={t("cn_user_t")} />
        <Button onClick={save} disabled={busy || u.trim().length < 3}>{busy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : t("save")}</Button>
      </div>
      <p className="mt-2 text-xs text-ink-2">{t("cn_user_rules")}</p>
    </Card>
  );
}

function Sel({ value, options, onChange, label }: { value: string; options: { v: string; k: string }[]; onChange: (v: string) => void; label: string }) {
  const { t } = useT();
  return (
    <div className="flex gap-1.5" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.v} type="button" role="radio" aria-checked={value === o.v} onClick={() => onChange(o.v)}
          className={cn("rounded-full border px-3 py-1 text-xs font-bold", value === o.v ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2")}>
          {t(o.k)}
        </button>
      ))}
    </div>
  );
}

function Privacy() {
  const { t, date } = useT();
  const { me, loading, refresh } = useMe();
  const [form, setForm] = useState<{ username: string; avatar: string; bio: string; interests: string[]; discoverable: boolean; requests: string; profile: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [blocked, setBlocked] = useState<CCard[] | null>(null);
  const [reports, setReports] = useState<CReportRow[] | null>(null);
  useEffect(() => {
    if (!me) return;
    setForm({
      username: me.username || "", avatar: me.avatar || "", bio: me.bio || "", interests: me.interests || [],
      discoverable: me.discoverable, requests: me.privacy?.requests || "everyone", profile: me.privacy?.profile || "everyone",
    });
    cBlocked().then(setBlocked).catch(() => setBlocked([]));
    cMyReports().then(setReports).catch(() => setReports([]));
  }, [me]);
  if (loading || (me && !form)) return <div className="grid place-items-center py-16"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (me && !me.username) return <div className="mx-auto max-w-2xl"><SaveUsername onDone={refresh} /></div>;
  if (!me || !form) return null;
  const save = async () => {
    setBusy(true);
    try {
      await cSetup({
        username: form.username !== me.username ? form.username : undefined,
        avatar: form.avatar || undefined, bio: form.bio, interests: form.interests,
        discoverable: form.discoverable,
        privacy: { requests: form.requests as CMe["privacy"]["requests"], profile: form.profile as CMe["privacy"]["profile"] },
      });
      toast.success(t("cn_saved")); refresh();
    } catch (e) { cnErr(t, e); }
    setBusy(false);
  };
  const unblock = async (id: string) => {
    try { await cBlock(id, false); toast.success(t("cn_unblocked")); setBlocked((b) => (b || []).filter((x) => x.id !== id)); } catch (e) { cnErr(t, e); }
  };
  return (
    <div className="mx-auto grid max-w-3xl gap-5">
      <header>
        <h1 className="font-display text-2xl font-extrabold">{t("cn_pv_t")}</h1>
        <p className="text-sm text-ink-2">{t("cn_pv_d")}</p>
      </header>
      <Card className="grid gap-4 p-5">
        <h2 className="font-display text-lg font-extrabold">{t("cn_pv_profile")}</h2>
        <div className="grid gap-1.5">
          <label htmlFor="cn-u" className="text-sm font-bold">{t("cn_user_t")}</label>
          <div className="flex max-w-sm items-center gap-2">
            <span aria-hidden className="font-bold text-ink-2">@</span>
            <Input id="cn-u" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 20) })} />
          </div>
        </div>
        <div className="grid gap-1.5">
          <span className="text-sm font-bold">{t("cn_pv_avatar")}</span>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t("cn_pv_avatar")}>
            <button type="button" role="radio" aria-checked={!form.avatar} onClick={() => setForm({ ...form, avatar: "" })}
              className={cn("rounded-full border-2 p-0.5", !form.avatar ? "border-green" : "border-transparent")}>
              <CAvatar card={{ id: me.id, name: me.name, username: me.username, avatar: null }} size={40} />
            </button>
            {AVATARS.map((a) => (
              <button key={a} type="button" role="radio" aria-checked={form.avatar === a} onClick={() => setForm({ ...form, avatar: a })}
                className={cn("rounded-full border-2 p-0.5", form.avatar === a ? "border-green" : "border-transparent")}>
                <span className={cn("grid size-10 place-items-center rounded-full text-xl", AVATAR_LOOK[a].bg)} aria-hidden>{AVATAR_LOOK[a].e}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="cn-bio" className="text-sm font-bold">{t("cn_pv_bio")}</label>
          <Textarea id="cn-bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value.slice(0, 200) })} rows={2} placeholder={t("cn_pv_bio_ph")} />
        </div>
        <div className="grid gap-1.5">
          <span className="text-sm font-bold">{t("cn_pv_interests")}</span>
          <div className="flex flex-wrap gap-1.5">
            {INTEREST_TAGS.map((x) => {
              const on = form.interests.includes(x);
              return (
                <button key={x} type="button" aria-pressed={on}
                  onClick={() => setForm({ ...form, interests: on ? form.interests.filter((i) => i !== x) : [...form.interests, x].slice(0, 8) })}
                  className={cn("rounded-full border px-3 py-1 text-xs font-bold", on ? "border-green bg-green text-white" : "border-line bg-surface text-ink-2")}>
                  {t("cn_tag_" + x.replace(/-/g, "_"))}
                </button>
              );
            })}
          </div>
        </div>
      </Card>
      <Card className="grid gap-4 p-5">
        <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><ShieldCheck className="size-5 text-green" aria-hidden />{t("cn_pv_who")}</h2>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-bold">{t("cn_pv_disc")}</div>
            <div className="text-xs text-ink-2">{t("cn_pv_disc_d")}</div>
          </div>
          <Switch checked={form.discoverable} onCheckedChange={(v) => setForm({ ...form, discoverable: v })} aria-label={t("cn_pv_disc")} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-bold">{t("cn_pv_req")}</div>
            <div className="text-xs text-ink-2">{t("cn_pv_req_d")}</div>
          </div>
          <Sel label={t("cn_pv_req")} value={form.requests} onChange={(v) => setForm({ ...form, requests: v })}
            options={[{ v: "everyone", k: "cn_pv_everyone" }, { v: "nobody", k: "cn_pv_nobody" }]} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-bold">{t("cn_pv_prof")}</div>
            <div className="text-xs text-ink-2">{t("cn_pv_prof_d")}</div>
          </div>
          <Sel label={t("cn_pv_prof")} value={form.profile} onChange={(v) => setForm({ ...form, profile: v })}
            options={[{ v: "everyone", k: "cn_pv_everyone" }, { v: "friends", k: "cn_pv_friends_only" }]} />
        </div>
        <p className="text-xs text-ink-2">{t("cn_pv_note")}</p>
      </Card>
      <div className="sticky bottom-3 z-10">
        <Button onClick={save} disabled={busy} className="w-full gap-1 shadow-lg sm:w-auto">
          {busy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Check className="size-4" aria-hidden />}{t("cn_pv_save")}
        </Button>
      </div>
      <Card className="p-5">
        <h2 className="flex items-center gap-2 font-display text-lg font-extrabold"><ShieldBan className="size-5 text-err" aria-hidden />{t("cn_pv_blocked")}</h2>
        {blocked === null ? <Loader2 className="mt-3 size-4 animate-spin text-ink-2" aria-label={t("loading")} />
          : blocked.length === 0 ? <p className="mt-2 text-sm text-ink-2">{t("cn_pv_blocked0")}</p> : (
            <ul className="mt-3 grid gap-2">
              {blocked.map((c) => (
                <li key={c.id} className="flex items-center gap-3">
                  <CAvatar card={c} size={34} />
                  <span className="min-w-0 flex-1 truncate text-sm font-bold">{c.name || c.username}</span>
                  <Button size="sm" variant="outline" onClick={() => unblock(c.id)}>{t("cn_unblock")}</Button>
                </li>
              ))}
            </ul>
          )}
      </Card>
      <Card className="p-5">
        <h2 className="font-display text-lg font-extrabold">{t("cn_pv_reports")}</h2>
        {reports === null ? <Loader2 className="mt-3 size-4 animate-spin text-ink-2" aria-label={t("loading")} />
          : reports.length === 0 ? <p className="mt-2 text-sm text-ink-2">{t("cn_pv_reports0")}</p> : (
            <ul className="mt-3 grid gap-2 text-sm">
              {reports.map((r) => (
                <li key={r.id} className="flex flex-wrap items-center gap-2">
                  <span className="font-bold">{r.target ? "@" + r.target : t("cn_pf_student")}</span>
                  <span className="text-ink-2">{t("cn_rr_" + r.reason)}</span>
                  <span className="rounded-full bg-chip px-2 py-0.5 text-[11px] font-bold text-ink-2">{t("cn_rs_" + r.status)}</span>
                  <span className="ml-auto text-xs text-ink-2">{date(new Date(r.at))}</span>
                </li>
              ))}
            </ul>
          )}
      </Card>
      <Card className="p-5">
        <h2 className="font-display text-lg font-extrabold">{t("cn_rules_t")}</h2>
        <ul className="mt-2 grid list-disc gap-1 pl-5 text-sm text-ink-2">
          <li>{t("cn_rules_1")}</li><li>{t("cn_rules_2")}</li><li>{t("cn_rules_3")}</li><li>{t("cn_rules_4")}</li>
        </ul>
      </Card>
    </div>
  );
}

export default function ConnectPrivacy() {
  const { t } = useT();
  useTitle(t("cn_pv_t"));
  return <MeProvider><SignInGate><Privacy /></SignInGate></MeProvider>;
}
