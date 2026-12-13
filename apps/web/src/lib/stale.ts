/* After a new version is published, a page opened earlier (or a browser-cached index.html) can ask for
   code files that no longer exist. Reload once to get the new version instead of showing an error. */
const KEY = "sat1600_reloaded_at";
export const isStaleChunk = (e: unknown) => /dynamically imported module|Importing a module script failed|error loading dynamically imported|Failed to fetch dynamically|Unable to preload CSS/i.test(String((e as Error)?.message ?? e));

/** Reloads the page, at most once a minute (so a real outage can't cause a reload loop). Returns false if it didn't. */
export function reloadForUpdate(): boolean {
  let last = 0; try { last = Number(sessionStorage.getItem(KEY) || 0); } catch { /* storage blocked */ }
  if (Date.now() - last < 60_000) return false;
  try { sessionStorage.setItem(KEY, String(Date.now())); } catch { /* ignore */ }
  window.location.reload();
  return true;
}

export function watchStaleChunks() {
  window.addEventListener("vite:preloadError", (e) => { if (reloadForUpdate()) e.preventDefault(); });
}
