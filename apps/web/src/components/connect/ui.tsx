/* Shared pieces of SAT1600 Connect: avatars, student cards, relation buttons,
   the report dialog and the sign-in gate. Friends live in Supabase only. */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Check, Clock, Loader2, LogIn, MessageCircle, MoreHorizontal, ShieldAlert, ShieldBan, Flag, UserMinus, UserPlus, X } from "lucide-react";
import { useT } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { cloudOn, useCloud } from "@/lib/cloud";
import { AVATAR_LOOK, cBlock, cCancel, cErrCode, cMe, cReport, cRequest, cRespond, cUnfriend, type CCard, type CMe, type Rel } from "@/lib/connect";
import { cvOpenDm } from "@/lib/chat";
import { cnMyRestriction } from "@/lib/cnadmin";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export const CIcon = ({ name, className, size = 40 }: { name: string; className?: string; size?: number }) => (
  <img src={`./assets/c-${name}.webp`} alt="" width={size} height={size}
    className={cn("pointer-events-none select-none object-contain", className)} style={{ width: size, height: size }} />
);

const HUES = [152, 200, 24, 260, 330, 90, 46, 180];
export function CAvatar({ card, size = 44, className }: { card: Pick<CCard, "id" | "name" | "username" | "avatar">; size?: number; className?: string }) {
  const look = card.avatar ? AVATAR_LOOK[card.avatar] : null;
  const label = (card.name || card.username || "?").trim();
  const initials = label.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() || "").join("") || "?";
  const hue = HUES[(card.id?.charCodeAt(card.id.length - 1) || 0) % HUES.length];
  return (
    <span aria-hidden className={cn("grid shrink-0 select-none place-items-center rounded-full font-extrabold text-white", look?.bg, className)}
      style={{ width: size, height: size, fontSize: size * (look ? 0.52 : 0.38), background: look ? undefined : `hsl(${hue} 45% 38%)` }}>
      {look ? look.e : initials}
    </span>
  );
}

export function InterestChips({ tags, max = 3, className }: { tags: string[]; max?: number; className?: string }) {
  const { t } = useT();
  if (!tags?.length) return null;
  return (
    <span className={cn("flex flex-wrap items-center gap-1", className)}>
      {tags.slice(0, max).map((x) => (
        <span key={x} className="rounded-full bg-chip px-2 py-0.5 text-[11px] font-bold text-ink-2">{t("cn_tag_" + x.replace(/-/g, "_"), { defaultValue: x })}</span>
      ))}
      {tags.length > max && <span className="text-[11px] font-bold text-ink-2">+{tags.length - max}</span>}
    </span>
  );
}

/* ---- my Connect profile, shared by the pages on one screen ---- */
type MeState = { me: CMe | null; loading: boolean; refresh: () => void };
const MeCtx = createContext<MeState>({ me: null, loading: true, refresh: () => {} });
export const useMe = () => useContext(MeCtx);
export function MeProvider({ children }: { children: ReactNode }) {
  const { session, ready } = useCloud();
  const [me, setMe] = useState<CMe | null>(null);
  const [loading, setLoading] = useState(true);
  const refresh = useCallback(() => {
    if (!cloudOn || !session) { setMe(null); setLoading(false); return; }
    cMe().then((m) => { setMe(m); setLoading(false); }).catch(() => setLoading(false));
  }, [session]);
  useEffect(() => { if (ready) refresh(); }, [ready, refresh]);
  const v = useMemo(() => ({ me, loading, refresh }), [me, loading, refresh]);
  return <MeCtx.Provider value={v}>{children}</MeCtx.Provider>;
}

export function cnErr(t: (k: string) => string, e: unknown) {
  const code = cErrCode(e instanceof Error ? e.message : "");
  toast.error(t("cn_err_" + code));
}

/* Gate: Connect needs an account. */
export function SignInGate({ children }: { children: ReactNode }) {
  const { t } = useT();
  const { session, ready } = useCloud();
  if (!cloudOn) return <Card className="p-6 text-sm text-ink-2">{t("cn_offline")}</Card>;
  if (!ready) return <div className="grid place-items-center py-16"><Loader2 className="size-6 animate-spin text-ink-2" aria-label={t("loading")} /></div>;
  if (!session) {
    return (
      <Card className="mx-auto max-w-md p-8 text-center">
        <CIcon name="connect" size={56} className="mx-auto" />
        <h2 className="mt-3 font-display text-xl font-extrabold">{t("cn_signin_t")}</h2>
        <p className="mt-1 text-sm text-ink-2">{t("cn_signin_d")}</p>
        <Button asChild className="mt-4"><Link to="/login"><LogIn className="mr-1 size-4" aria-hidden />{t("signin")}</Link></Button>
      </Card>
    );
  }
  return <>{children}</>;
}

/* ---- open (or start) the private chat with a friend ---- */
export function MessageButton({ id, size = "sm" }: { id: string; size?: "sm" | "default" }) {
  const { t } = useT();
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  return (
    <Button size={size} variant="outline" disabled={busy} className="gap-1" onClick={async () => {
      setBusy(true);
      try { const conv = await cvOpenDm(id); nav(`/connect/chat/${conv}`); } catch (e) { cnErr(t, e); }
      setBusy(false);
    }}>
      {busy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <MessageCircle className="size-4" aria-hidden />}{t("cn_msg")}
    </Button>
  );
}

/* ---- report dialog ---- */
const REASONS = ["behavior", "harassment", "spam", "impersonation", "cheating", "other"] as const;
export function ReportDialog({ target, open, onClose }: { target: CCard | null; open: boolean; onClose: () => void }) {
  const { t } = useT();
  const [reason, setReason] = useState<string>("behavior");
  const [detail, setDetail] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (open) { setReason("behavior"); setDetail(""); } }, [open]);
  const send = async () => {
    if (!target) return;
    setBusy(true);
    try { await cReport(target.id, "user", reason, detail || undefined); toast.success(t("cn_report_ok")); onClose(); }
    catch (e) { cnErr(t, e); }
    setBusy(false);
  };
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md">
        <DialogTitle>{t("cn_report_t")}</DialogTitle>
        <DialogDescription>{t("cn_report_d", { name: target?.username || target?.name || "" })}</DialogDescription>
        <div className="grid gap-1.5" role="radiogroup" aria-label={t("cn_report_why")}>
          {REASONS.map((r) => (
            <button key={r} type="button" role="radio" aria-checked={reason === r} onClick={() => setReason(r)}
              className={cn("flex items-center justify-between rounded-xl border px-3 py-2 text-left text-sm font-semibold", reason === r ? "border-green bg-mint/60" : "border-line hover:border-green/50")}>
              {t("cn_rr_" + r)}{reason === r && <Check className="size-4 text-green" aria-hidden />}
            </button>
          ))}
        </div>
        <Textarea value={detail} onChange={(e) => setDetail(e.target.value.slice(0, 1000))} placeholder={t("cn_report_ph")} rows={3} />
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>{t("cancel")}</Button>
          <Button onClick={send} disabled={busy}>{busy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Flag className="mr-1 size-4" aria-hidden />}{t("cn_report_send")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ---- relation button: Add friend / Requested / Accept / Friends ---- */
export function RelButton({ card, onRel, size = "sm" }: { card: CCard; onRel?: (rel: Rel) => void; size?: "sm" | "default" }) {
  const { t } = useT();
  const [rel, setRel] = useState<Rel>(card.rel || "none");
  const [busy, setBusy] = useState(false);
  useEffect(() => setRel(card.rel || "none"), [card.id, card.rel]);
  const run = async (fn: () => Promise<unknown>, next: Rel) => {
    setBusy(true);
    try { await fn(); setRel(next); onRel?.(next); }
    catch (e) { cnErr(t, e); }
    setBusy(false);
  };
  if (rel === "friends") return <Button size={size} variant="outline" disabled className="gap-1 opacity-80"><Check className="size-4" aria-hidden />{t("cn_friends_b")}</Button>;
  if (rel === "out") return <Button size={size} variant="outline" disabled={busy} className="gap-1" onClick={() => run(() => cCancel(card.id), "none")}><Clock className="size-4" aria-hidden />{t("cn_requested")}</Button>;
  if (rel === "in") {
    return (
      <span className="flex gap-1.5">
        <Button size={size} disabled={busy} className="gap-1" onClick={() => run(async () => cRespond(card.id, true), "friends")}><Check className="size-4" aria-hidden />{t("cn_accept")}</Button>
        <Button size={size} variant="outline" disabled={busy} onClick={() => run(async () => cRespond(card.id, false), "none")} aria-label={t("cn_decline")}><X className="size-4" aria-hidden /></Button>
      </span>
    );
  }
  return (
    <Button size={size} disabled={busy} className="gap-1" onClick={async () => {
      setBusy(true);
      try {
        const r = await cRequest(card.id);
        const next: Rel = r === "friends" ? "friends" : "out";
        setRel(next); onRel?.(next);
        if (r === "friends") toast.success(t("cn_now_friends"));
      } catch (e) { cnErr(t, e); }
      setBusy(false);
    }}>
      {busy ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <UserPlus className="size-4" aria-hidden />}{t("cn_add")}
    </Button>
  );
}

/* ---- per-student overflow menu: profile, unfriend, block, report ---- */
export function StudentMenu({ card, rel, onChanged }: { card: CCard; rel?: Rel; onChanged?: () => void }) {
  const { t } = useT();
  const [report, setReport] = useState(false);
  const act = async (fn: () => Promise<unknown>, ok: string) => {
    try { await fn(); toast.success(t(ok)); onChanged?.(); } catch (e) { cnErr(t, e); }
  };
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button variant="outline" size="sm" aria-label={t("cn_more_a")}><MoreHorizontal className="size-4" aria-hidden /></Button></DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem asChild><Link to={`/connect/u/${card.id}`} className="no-underline">{t("cn_view_profile")}</Link></DropdownMenuItem>
          {rel === "friends" && (
            <DropdownMenuItem onClick={() => act(() => cUnfriend(card.id), "cn_unfriended")}><UserMinus className="mr-1.5 size-4" aria-hidden />{t("cn_unfriend")}</DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => act(() => cBlock(card.id, true), "cn_blocked_ok")} className="text-err"><ShieldBan className="mr-1.5 size-4" aria-hidden />{t("cn_block")}</DropdownMenuItem>
          <DropdownMenuItem onClick={() => setReport(true)} className="text-err"><Flag className="mr-1.5 size-4" aria-hidden />{t("cn_report_t")}</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ReportDialog target={report ? card : null} open={report} onClose={() => setReport(false)} />
    </>
  );
}

/* ---- a student card used on Discover and friends grids ---- */
export function StudentCard({ card, children, onRel }: { card: CCard; children?: ReactNode; onRel?: (rel: Rel) => void }) {
  return (
    <Card className="flex min-w-0 flex-col gap-2.5 p-4">
      <div className="flex min-w-0 items-center gap-3">
        <Link to={`/connect/u/${card.id}`} className="shrink-0 no-underline" aria-hidden tabIndex={-1}><CAvatar card={card} size={46} /></Link>
        <div className="min-w-0">
          <Link to={`/connect/u/${card.id}`} className="block truncate font-bold text-ink no-underline hover:underline">{card.name || card.username}</Link>
          {card.username && <div className="truncate text-xs font-semibold text-ink-2">@{card.username}</div>}
        </div>
      </div>
      <InterestChips tags={card.interests} />
      <div className="mt-auto flex items-center justify-between gap-2 pt-1">
        {children ?? <RelButton card={card} onRel={onRel} />}
        <StudentMenu card={card} rel={card.rel} />
      </div>
    </Card>
  );
}

/** Shown to a student whose Connect access a staff member has paused, so it is never a mystery. */
export function RestrictionNotice() {
  const { t, date } = useT();
  const [r, setR] = useState<{ until: string | null; reason: string } | null>(null);
  useEffect(() => { cnMyRestriction().then(setR).catch(() => setR(null)); }, []);
  if (!r) return null;
  return (
    <div role="status" className="flex items-start gap-2.5 rounded-xl border border-warn-line bg-warn-bg px-4 py-3 text-sm">
      <ShieldAlert className="mt-0.5 size-4 shrink-0 text-warn-ink" aria-hidden />
      <span><b>{r.until ? t("cn_restr_until", { d: date(r.until, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) }) : t("cn_restr_t")}</b>{" "}
        {t("cn_restr_d")} <span className="text-ink-2">{t("cn_restr_reason", { r: r.reason })}</span></span>
    </div>
  );
}
