/* Admin pages and developer tools open only for accounts with an admin role in the database.
   (Builds without accounts — local development — keep the old open preview.) */
import type { ReactNode } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { LogOut, ShieldOff } from "lucide-react";
import { useT } from "@/lib/hooks";
import { accountLabel, cloudOn, signOut, useCloud } from "@/lib/cloud";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function NoAdminAccess({ compact }: { compact?: boolean }) {
  const { t } = useT();
  const nav = useNavigate();
  const { session } = useCloud();
  const who = accountLabel(session) || t("adm_this_acct");
  const body = (
    <div className="grid justify-items-center gap-3 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-err-bg text-err"><ShieldOff className="size-7" /></span>
      <h1 className="text-xl font-extrabold">{t("ana_t")}</h1>
      <p className="max-w-md text-ink-2">{t("ana_d", { who })}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" onClick={() => void signOut().then(() => nav("/admin/login"))}><LogOut />{t("ana_other")}</Button>
        <Button asChild><Link to="/dashboard">{t("ana_back")}</Link></Button>
      </div>
    </div>
  );
  return compact ? body : <main className="grid min-h-dvh place-items-center bg-canvas p-4"><Card className="w-full max-w-lg px-6 py-12">{body}</Card></main>;
}

export function AdminGate({ children }: { children: ReactNode }) {
  const { t } = useT();
  const c = useCloud();
  const loc = useLocation();
  if (!cloudOn) return <>{children}</>;
  if (!c.ready || (c.session && !c.roleReady)) return <main className="grid min-h-dvh place-items-center bg-canvas"><p role="status" className="text-ink-2">{t("adm_checking")}</p></main>;
  if (!c.session) return <Navigate to="/admin/login" replace state={{ from: loc.pathname + loc.search }} />;
  if (!c.role) return <NoAdminAccess />;
  return <>{children}</>;
}
