// Regenerates the Battle Arena question pool inside supabase/migrations/0009_arena.sql
// from the app's SAT question bank and English vocabulary. Run: node scripts/arena-seed.mjs
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";

const root = new URL("..", import.meta.url).pathname;
const require = createRequire(join(root, "packages/shared/package.json"));
let esbuild;
try { esbuild = require("esbuild"); } catch { try { esbuild = createRequire(join(root, "apps/web/package.json"))("esbuild"); } catch { esbuild = createRequire(join(root, "node_modules/.pnpm/node_modules/x.js"))("esbuild"); } }

const dir = mkdtempSync(join(tmpdir(), "arena-"));
const out = join(dir, "pool.mjs");
await esbuild.build({
  stdin: { contents: `export { BANK } from "./packages/shared/src/content/questions"; export { EN_WORDS } from "./packages/shared/src/englishstudy";`, resolveDir: root, loader: "ts" },
  bundle: true, platform: "node", format: "esm", outfile: out, logLevel: "error",
});
const { BANK, EN_WORDS } = await import(out);
rmSync(dir, { recursive: true, force: true });

const lit = (v) => (v == null ? "null" : "'" + String(v).replace(/'/g, "''") + "'");
const js = (v) => lit(JSON.stringify(v)) + "::jsonb";
const rows = [];
for (const q of Object.values(BANK)) {
  if (q.passage && q.passage.includes("<table")) continue; // tables don't fit the battle screen
  rows.push(`(${lit("sat-" + q.id)}, 'sat', ${lit(q.sub)}, ${lit(q.difficulty)}, null, ${lit(q.stem)}, ${lit(q.passage || null)}, ${js(q.choices)}, ${q.answer}, ${js(q.steps)})`);
}
// English vocabulary: "What does X mean?" with three meanings of other words from the same level.
let seed = 20261214; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const byLevel = {};
for (const w of EN_WORDS) (byLevel[w.level] ||= []).push(w);
for (const w of EN_WORDS) {
  const pool = (byLevel[w.level] || []).filter((x) => x.w !== w.w && x.def.en !== w.def.en);
  if (pool.length < 3) continue;
  const picks = []; while (picks.length < 3) { const c = pool[Math.floor(rnd() * pool.length)]; if (!picks.includes(c)) picks.push(c); }
  const ans = Math.floor(rnd() * 4), choices = picks.map((x) => x.def.en); choices.splice(ans, 0, w.def.en);
  const steps = [`"${w.w}" (${w.pos}) means: ${w.def.en}`, `Example: ${w.ex}`];
  rows.push(`(${lit("en-" + w.w.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}, 'english', 'vocab', 'm', ${lit(w.level)}, ${lit(`What does <b>${w.w}</b> mean?`)}, null, ${js(choices)}, ${ans}, ${js(steps)})`);
}
const seen = new Set(), uniq = rows.filter((r) => { const id = r.slice(1, r.indexOf("'", 2) + 1); if (seen.has(id)) return false; seen.add(id); return true; });
const sql = `insert into public.arena_questions (id, program, sub, difficulty, level, stem, passage, choices, answer, steps) values\n${uniq.join(",\n")}\non conflict (id) do update set program = excluded.program, sub = excluded.sub, difficulty = excluded.difficulty, level = excluded.level,\n  stem = excluded.stem, passage = excluded.passage, choices = excluded.choices, answer = excluded.answer, steps = excluded.steps, active = true;`;
const f = join(root, "supabase/migrations/0009_arena.sql");
const src = readFileSync(f, "utf8");
const a = src.indexOf("-- ARENA-SEED-START"), b = src.indexOf("-- ARENA-SEED-END");
writeFileSync(f, src.slice(0, a) + "-- ARENA-SEED-START\n" + sql + "\n" + src.slice(b));
console.log(`arena pool: ${uniq.length} questions (${uniq.filter((r) => r.includes("'sat'")).length} SAT, ${uniq.filter((r) => r.includes("'english'")).length} English)`);
