# Setting up Supabase and Google sign-in

Two parts: about 15 minutes in total. You only send me **two things**, and neither is secret:
the Supabase **Project URL** and the **Publishable key**. Everything secret stays inside Supabase or Google.

---

## Part 1 — Supabase project (about 5 minutes)

1. Go to **supabase.com** and press **Start your project**. Sign in with your GitHub account.
2. Press **New project**.
   - **Name:** `sat1600`
   - **Database password:** press **Generate a password** and save it in a password manager.
     **Don't send it to me** — I don't need it.
   - **Region:** **Central EU (Frankfurt)** — the closest to Uzbekistan.
   - Plan: **Free**.
3. Press **Create new project** and wait about 2 minutes while it starts.
4. Open **Project Settings** (gear icon, bottom left) → **API Keys**, or the **Connect** button at the top.
   Copy and send me:
   - the **Project URL** — looks like `https://abcdefghijkl.supabase.co`
   - the **Publishable key** — starts with `sb_publishable_…`
     (if you only see an older **anon public** key, send that one).

   These two are meant to be public: every website using Supabase puts them in its page.
   **Never send the "secret" or "service_role" key in chat.** When the server needs it later,
   I'll ask for it through a secure form.

5. Open **Authentication** → **URL Configuration**:
   - **Site URL:** `https://khaydarovanvar.github.io/sat1600/homepage/`
   - **Redirect URLs** → **Add URL**, add both:
     - `https://khaydarovanvar.github.io/sat1600/homepage/**`
     - `http://localhost:5173/**`
   - Press **Save**.

---

## Part 2 — Google sign-in (about 10 minutes)

### A. In Supabase: copy the callback address

1. **Authentication** → **Sign In / Providers** → **Google**.
2. Copy the **Callback URL (for OAuth)**. It looks like
   `https://abcdefghijkl.supabase.co/auth/v1/callback`. Keep this tab open.

### B. In Google Cloud: create the sign-in client

1. Go to **console.cloud.google.com** and sign in with the Google account that should own SAT1600.
2. At the top, open the project picker → **New project** → name it `SAT1600` → **Create**, then select it.
3. Open the menu → **APIs & Services** → **OAuth consent screen** (it may be called **Google Auth Platform**) → **Get started**:
   - **App name:** `SAT1600`
   - **User support email:** your email
   - **Audience:** **External**
   - **Contact email:** your email
   - Agree and press **Create**.
4. Still in Google Auth Platform → **Audience** → press **Publish app** → **Confirm**.
   (SAT1600 only asks for name, email and photo, so Google doesn't need to review it.
   Without this step only test users can sign in.)
5. **Clients** → **Create client**:
   - **Application type:** **Web application**
   - **Name:** `SAT1600 web`
   - **Authorized JavaScript origins** → **Add URI**: `https://khaydarovanvar.github.io`
     and also `http://localhost:5173`
   - **Authorized redirect URIs** → **Add URI**: paste the **Callback URL** from step A.
   - Press **Create**.
6. A window shows the **Client ID** and **Client secret**.

### C. Back in Supabase: switch Google on

1. On the Google provider page from step A, turn **Enable Sign in with Google** on.
2. Paste the **Client ID** and the **Client secret** there (directly into Supabase — **not** into our chat).
3. Press **Save**.

---

## Then

Send me the **Project URL** and the **Publishable key**. I'll connect the website,
create the database tables, check everything on the live site, and tell you when to try
**Continue with Google**.
