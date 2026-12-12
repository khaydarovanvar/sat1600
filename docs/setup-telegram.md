# Sign in with Telegram — setup

The website code is ready. Telegram stays switched off ("coming soon") until these steps are done.

## 1. Create the bot (Telegram, about 2 minutes)
1. In Telegram, open **@BotFather** and send `/newbot`.
2. Name: `SAT1600`. Username: something ending in `bot`, e.g. `sat1600_login_bot`.
3. BotFather replies with a **token** like `1234567890:AAE...`. **Keep it secret. Never paste it in chat.**
   The number before the colon (`1234567890`) is the **bot ID**. That part is public.
4. Send `/setdomain`, choose the bot, then send `khaydarovanvar.github.io`.

## 2. Add the login checker (Supabase, about 3 minutes)
1. Supabase → **Edge Functions** → **Deploy a new function** → **Via Editor**.
2. Name it `telegram-login` (the live project uses the auto-generated name `swift-api`; set `VITE_TELEGRAM_FUNCTION` to match).
3. Replace the sample code with the whole file
   `supabase/functions/telegram-login/index.ts` (raw link:
   https://raw.githubusercontent.com/khaydarovanvar/sat1600/main/supabase/functions/telegram-login/index.ts),
   then press **Deploy**.
4. Open the function's **Details / Settings** and switch **Verify JWT** (Enforce JWT verification) **off**. Save.
   (The function checks Telegram's own signature instead.)
5. Edge Functions → **Secrets** → add `TELEGRAM_BOT_TOKEN` = the full token from BotFather. Save.

## 3. Switch it on in the website
Send the **bot username** and the **bot ID** (the number only). They are added to
`apps/web/.env.production` as `VITE_TELEGRAM_BOT_ID`, and the site is rebuilt.

## How it works
- The Telegram login window returns a signed payload. The edge function checks the signature with
  the bot token (HMAC-SHA256) and rejects logins older than 1 hour.
- It creates or finds the account `tg<telegram id>@telegram.sat1600.invalid` (a placeholder, never
  shown or emailed), stores name, username and photo, and returns a one-time sign-in code.
- Telegram doesn't share email or phone, so a Telegram account is separate from a Google or email
  account. A "Link Telegram" option in Settings is planned.
