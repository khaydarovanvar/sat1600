import { useEffect } from "react";
import { useRouteError } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { useT } from "@/lib/hooks";
import { isStaleChunk, reloadForUpdate } from "@/lib/stale";
import { Button } from "@/components/ui/button";

/** Shown instead of the router's raw error. A missing code file after an update reloads the page by itself. */
export function RouteError() {
  const err = useRouteError();
  const { t } = useT();
  const stale = isStaleChunk(err);
  useEffect(() => { if (stale) reloadForUpdate(); }, [stale]);
  return (
    <main className="grid min-h-dvh place-items-center bg-canvas p-6 text-center">
      <div className="max-w-md">
        <h1 className="font-display text-2xl font-extrabold">{t(stale ? "err_update_t" : "err_t")}</h1>
        <p className="mt-2 text-ink-2">{t(stale ? "err_update_d" : "err_d")}</p>
        <Button className="mt-5" onClick={() => window.location.reload()}><RefreshCw />{t("err_reload")}</Button>
      </div>
    </main>
  );
}
