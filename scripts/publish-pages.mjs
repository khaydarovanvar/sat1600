// Copies the built web app (apps/web/dist) into homepage/, which GitHub Pages serves
// at https://khaydarovanvar.github.io/sat1600/homepage/. Old files in homepage/ are replaced.
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "apps/web/dist"), out = join(root, "homepage");
if (!existsSync(join(dist, "index.html"))) { console.error("Build the web app first: pnpm --filter @sat1600/web build"); process.exit(1); }
// Keep the previous version's code files for one more release, so pages opened before an update
// (or a browser-cached index.html) can still load them; anything older is removed.
const assets = join(out, "assets"), keepFile = join(out, "assets", ".previous.json");
const current = existsSync(assets) ? readdirSync(assets).filter((f) => !f.startsWith(".")) : [];
const older = existsSync(keepFile) ? JSON.parse(readFileSync(keepFile, "utf8")) : [];
const fresh = new Set(readdirSync(join(dist, "assets")));
const keep = current.filter((f) => !older.includes(f) || fresh.has(f));
const saved = new Map(keep.filter((f) => !fresh.has(f)).map((f) => [f, readFileSync(join(assets, f))]));
if (existsSync(out)) for (const f of readdirSync(out)) rmSync(join(out, f), { recursive: true, force: true });
cpSync(dist, out, { recursive: true });
for (const [f, b] of saved) writeFileSync(join(assets, f), b);
writeFileSync(keepFile, JSON.stringify([...saved.keys()]));
writeFileSync(join(out, ".nojekyll"), "");
console.log("Published", dist, "->", out);
