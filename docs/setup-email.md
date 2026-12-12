# Account emails through Resend (sat1600.online)

Supabase sends sign-up confirmation, password reset and email-change messages. Its built-in sender only
reaches the project team, so real students need a custom SMTP sender: Resend, from `no-reply@sat1600.online`.

## 1. Resend: add the domain
1. resend.com → sign up → **Domains** → **Add domain** → `sat1600.online`, region **Ireland (eu-west-1)**.
2. Resend shows DNS records (an MX and a TXT for `send`, a TXT for `resend._domainkey`, optionally `_dmarc`).

## 2. Namecheap: add the records
Domain List → `sat1600.online` → **Manage** → **Advanced DNS** → **Add new record** for each one.
- In **Host**, type only the part before the domain: `send`, `resend._domainkey`, `_dmarc` (Namecheap adds `.sat1600.online` itself).
- MX record: Namecheap may ask to switch **Mail settings** to **Custom MX** first. The MX is only for `send`, so it doesn't affect any other mail.
- Value: paste exactly from Resend. TTL: Automatic.
Then press **Verify DNS records** in Resend (minutes, sometimes up to a few hours).

## 3. Resend: API key
**API Keys** → **Create API key** → name `supabase-smtp`, permission **Sending access**, domain `sat1600.online`.
Copy it once. It is a secret: it goes only into Supabase, never into chat or the repository.

## 4. Supabase: use Resend for auth emails
Authentication → **Emails** → **SMTP Settings** → enable custom SMTP:
| Field | Value |
|---|---|
| Sender email | `no-reply@sat1600.online` |
| Sender name | `SAT1600` |
| Host | `smtp.resend.com` |
| Port | `465` |
| Username | `resend` |
| Password | the Resend API key |

Authentication → **Rate Limits** → "Rate limit for sending emails": raise from 30 to about 100 per hour.

## 5. Supabase: email templates
Authentication → **Emails** → **Templates**. For each one, paste the subject from `supabase/templates/subjects.txt`
and the whole file as the body:
- Confirm sign up → `supabase/templates/confirm.html`
- Reset password → `supabase/templates/recovery.html`
- Change email address → `supabase/templates/email_change.html`

The templates pick English, Russian or Uzbek from the account's `lang` (set at sign-up and whenever the student
changes language); unknown → English. Tested with Go's html/template for every language, missing name and missing language.
