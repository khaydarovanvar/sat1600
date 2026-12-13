import { useState } from "react";
import { Cloud, Smartphone } from "lucide-react";
import { useT } from "@/lib/hooks";
import { useEngine } from "@/lib/store";
import { accountLabel, cloudOn, resolveConflict, useCloud } from "@/lib/cloud";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

/** Asked once, when a student signs in on a device that already has guest progress and the account has progress too. */
export function ConflictDialog() {
  const { t } = useT();
  const { conflict } = useCloud();
  const [busy, setBusy] = useState(false);
  if (!cloudOn) return null;
  const pick = async (k: "account" | "device") => { setBusy(true); await resolveConflict(k); setBusy(false); };
  const opt = (k: "account" | "device", icon: JSX.Element, title: string, desc: string) => (
    <button type="button" disabled={busy} onClick={() => void pick(k)}
      className="flex w-full items-start gap-3 rounded-2xl border border-line p-4 text-left hover:border-green hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green disabled:opacity-60">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mint text-green-ink [&_svg]:size-5">{icon}</span>
      <span><b className="block">{title}</b><span className="text-sm text-ink-2">{desc}</span></span>
    </button>
  );
  return (
    <Dialog open={conflict}>
      <DialogContent onEscapeKeyDown={(e) => e.preventDefault()} onPointerDownOutside={(e) => e.preventDefault()} className="[&>button:last-child]:hidden">
        <DialogHeader><DialogTitle>{t("cf_t")}</DialogTitle><DialogDescription>{t("cf_d")}</DialogDescription></DialogHeader>
        <div className="grid gap-2.5">
          {opt("account", <Cloud />, t("cf_account"), t("cf_account_d"))}
          {opt("device", <Smartphone />, t("cf_device"), t("cf_device_d"))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** One line under the name in the account menu. */
export function useAccountLine() {
  const { t } = useT();
  const { session, sync } = useCloud();
  const E = useEngine();
  if (!cloudOn) return t("u_local");
  if (!session) return t("u_guest");
  const who = accountLabel(session);
  const what = E.get<boolean>("sample", false) ? t("sync_sample") : t(sync === "off" ? "sync_idle" : `sync_${sync}`);
  return `${who}${who ? " · " : ""}${what}`;
}
