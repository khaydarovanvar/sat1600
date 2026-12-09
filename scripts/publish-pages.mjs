// Copies the built web app (apps/web/dist) into homepage/, which GitHub Pages serves
// at https://khaydarovanvar.github.io/sat1600/homepage/. Old files in homepage/ are replaced.
import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "apps/web/dist"), out = join(root, "homepage");
if (!existsSync(join(dist, "index.html"))) { console.error("Build the web app first: pnpm --filter @sat1600/web build"); process.exit(1); }
if (existsSync(out)) for (const f of readdirSync(out)) rmSync(join(out, f), { recursive: true, force: true });
cpSync(dist, out, { recursive: true });
writeFileSync(join(out, ".nojekyll"), "");
console.log("Published", dist, "->", out);
