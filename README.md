# SAT1600

Digital SAT preparation app. English is the default interface language, with full Russian and Uzbek (Latin) localization.
Switching language never touches saved progress.

## Stack

| Area | Technology |
| --- | --- |
| Web | React + TypeScript (Vite), Tailwind CSS, shadcn/ui (Radix), KaTeX for math |
| API | Node.js + Express + TypeScript (`apps/api`) |
| Database | Supabase PostgreSQL, SQL migrations in `supabase/migrations` with row-level security |
| Shared | `packages/shared`: types, translations (EN/RU/UZ), question bank, scoring and progress engine |
| Mobile | React Native + TypeScript (planned, will reuse `packages/shared`) |

## Commands

```bash
pnpm install
pnpm dev          # web app on http://localhost:5173
pnpm dev:api      # API on http://localhost:8787 (copy apps/api/.env.example to .env)
pnpm typecheck
pnpm pages        # build the web app and copy it to homepage/ for GitHub Pages
```

The live preview is served by GitHub Pages from `homepage/`: https://khaydarovanvar.github.io/sat1600/homepage/

## Notes

- Until Supabase is connected, progress is stored in the browser (`localStorage`, keys prefixed `sat1600_`).
  The API syncs the same keys to the `progress_kv` table once `SUPABASE_URL` and `SUPABASE_ANON_KEY` are set.
- Scores are unofficial preview estimates (method v0), never official SAT scores.
- The AI tutor runs in a Supabase Edge Function (`supabase/functions/ai-tutor`): Cloudflare Workers AI now, Claude Haiku 5.5 later.
  Until it is deployed and `VITE_AI_FUNCTION` is set, the tutor answers from the verified written solution. Setup: `docs/setup-ai.md`.
- Russian and Uzbek text is a draft and needs native-speaker review before launch.
