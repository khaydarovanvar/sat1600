# AI tutor — setup

The website code is ready. The tutor keeps answering from the written solution until these steps are done
and `VITE_AI_FUNCTION` is switched on.

**Plan:** start on **Cloudflare Workers AI** (free daily allowance), move to **Claude Haiku 5.5** later.
Switching provider is two secrets in Supabase. No website change is needed.

## 1. Database (Supabase, 1 minute)
Supabase → **SQL Editor** → New query → paste the whole file
`supabase/migrations/0005_ai_tutor.sql` → **Run**.
It adds a daily allowance per student (default 40 AI messages a day) so one account can't use up the budget.

## 2. Cloudflare key (about 3 minutes)
1. Sign in at dash.cloudflare.com (a free account is enough to start).
2. Go to **AI → Workers AI** → **Use REST API**.
3. **Create a Workers AI API Token** → **Create API Token** → copy it. **Keep it secret. Never paste it in chat.**
   (A custom token needs `Workers AI - Read` and `Workers AI - Edit`.)
4. On the same page, copy the **Account ID**.

## 3. The tutor function (Supabase, about 3 minutes)
1. Supabase → **Edge Functions** → **Deploy a new function** → **Via Editor**.
2. Name it `ai-tutor`.
3. Replace the sample code with the whole file `supabase/functions/ai-tutor/index.ts`, then **Deploy**.
4. Leave **Verify JWT** **on**. Only signed-in students can use the tutor.
5. Edge Functions → **Secrets** → add:
   - `CF_ACCOUNT_ID` = the Account ID
   - `CF_API_TOKEN` = the token

## 4. Switch it on in the website
Say "AI function deployed" (and its name if Supabase gave it a different one).
`VITE_AI_FUNCTION=ai-tutor` is then added to `apps/web/.env.production` and the site is rebuilt.

## What it costs on Cloudflare
- Default model: `@cf/google/gemma-4-26b-a4b-it` ($0.10 / $0.30 per million tokens; its step-by-step
  "thinking" is turned off because the verified solution is already in the prompt).
- One tutor reply is about 35 Neurons, so the **free 10,000 Neurons a day cover roughly 250–300 replies a day
  across all students**. The allowance resets at 00:00 UTC (05:00 in Tashkent).
- When the free allowance runs out on the Free plan, the tutor says it's busy and shows the written solution.
  To keep going past it, upgrade to **Workers Paid** ($5 a month); extra use costs $0.011 per 1,000 Neurons,
  roughly $0.40 per 1,000 replies.
- Usage: Cloudflare dashboard → AI → Workers AI.
- Optional secret `CF_AI_MODEL` changes the model, e.g. `@cf/openai/gpt-oss-120b` (stronger reasoning,
  about 3× the Neurons per reply).

## Later: switch to Claude Haiku 5.5
1. Get an API key at platform.claude.com (Settings → API keys). Add billing credit.
2. Supabase → Edge Functions → Secrets → add `ANTHROPIC_API_KEY` = the key, and set `AI_PROVIDER` = `anthropic`.
3. Done. No redeploy of the website. To go back, set `AI_PROVIDER` = `cloudflare`.

Haiku 5.5 costs $0.10 / $0.50 per million tokens: about $0.50 per 1,000 replies. It is stronger in Russian
and Uzbek than the free open models. Optional `ANTHROPIC_MODEL` picks another Claude model.

## Other settings (optional secrets)
- `AI_DAILY_LIMIT`: messages per student per day (default 40, max 500).

## How it works
- The website sends the question, its verified solution, the student's message and the last few chat turns.
- The function checks the sign-in, counts the message (`ai_tutor_take`), and asks the AI to help **from the
  verified solution only**, in the student's language. Before the student answers, it gives hints and never
  reveals the correct choice.
- AI replies are shown as plain text with math. HTML is escaped, so a reply can't run code on the page.
- If anything fails (not signed in, daily limit, provider busy), the student sees why, plus the written solution.

## IELTS Writing and Speaking feedback

The same `ai-tutor` function also marks IELTS Writing answers and Speaking transcripts. The website sends
`{ mode: "ielts", task, prompt, text, lang }`; the function asks the AI for a band per criterion and returns
`{ feedback: { bands, summary, strengths, improve } }`. The website works out the overall band itself and rejects
bands outside 0–9. Each estimate counts as one message against the daily limit.

To switch it on, re-deploy the function once (Supabase → Edge Functions → ai-tutor → Code → paste
`supabase/functions/ai-tutor/index.ts` → Deploy). No new secrets or database changes are needed. Until then the
Writing Studio and Speaking Practice show "The AI is busy right now" instead of an estimate.

Speaking audio never leaves the browser: only the transcript the student can see and edit is sent.

## IELTS AI Tutor chat

The IELTS AI Tutor page (`#/ielts/tutor`) uses the same `ai-tutor` function with `mode: "ielts_chat"`.
It answers questions about the IELTS format, strategy, grammar and vocabulary, in the language the
student asks for (or writes in, or the app's language). Each reply counts as one message against the
daily limit. Mock test results reuse the Writing/Speaking estimate (`mode: "ielts"`), one message per piece.

After pulling this change, redeploy the function once: Supabase → Edge Functions → ai-tutor → Code,
paste `supabase/functions/ai-tutor/index.ts`, Deploy. Until then the chat shows "The AI is busy right now".
