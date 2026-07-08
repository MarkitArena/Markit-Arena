# Markit Arena — Phase 1 Foundation

This is the working starter website described in your project brief. It's a
real Next.js website — everything you see (standings, leaderboards, quizzes)
is currently filled in with placeholder ("mock") data so you can see and
click through the whole app before any live data is connected.

## What's actually built

- Every page from your brief: Home, About, Competitions, Predictions, Quiz
  Arena, Leaderboards, Login, Register, Dashboard, Fantasy Competitions
  (Division 1, Division 2, UCL Championship, Road to UCL), Guess The Player,
  Arena Points, Achievements, Fan Clubs, Profile, Notifications.
- The dark theme, colors, rounded cards and Inter font from your visual
  identity spec.
- Responsive layout (works on phone, tablet, desktop).

## What's NOT built yet (this is normal for "Phase 1 Foundation")

- No real login yet — anyone can view any page.
- No real data yet — standings/scores are realistic-looking sample data.
- No live connection to the official FPL or UCL Fantasy APIs yet.

These are Phase 2 work. The code is organized so that plugging in real data
later is straightforward (see `src/lib/mock-data.ts` — every page pulls
from this one file, and `src/lib/supabase.ts` / `supabase/schema.sql` are
already prepared for when you're ready).

---

## How to get this online (step by step)

You don't need to write any code to do this part.

### Step 1 — Get the code onto GitHub

1. Go to github.com and click **New repository**. Name it `markit-arena`
   and click **Create repository**.
2. On the new repo's page, click **uploading an existing file**.
3. Unzip the file I gave you, then drag the whole `markit-arena` folder's
   contents into the upload box (not the outer folder itself — its
   contents: `src`, `public`, `package.json`, etc.).
4. Click **Commit changes**.

*(If you'd rather do this from your computer's terminal instead, that
works too — but the drag-and-drop web upload is the simplest option.)*

### Step 2 — Deploy it so it's live on the internet

Since you mentioned you already have a Cloudflare account, the easiest
free option is **Cloudflare Pages**:

1. Log into your Cloudflare dashboard.
2. Go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Choose the `markit-arena` GitHub repo you just created.
4. When it asks for build settings, use:
   - **Framework preset:** Next.js
   - **Build command:** `npm run build`
   - **Build output directory:** leave as suggested by the Next.js preset
5. Click **Save and Deploy**. Cloudflare will give you a live `.pages.dev`
   web address in a few minutes.

*(Alternative: Vercel is the company that makes Next.js, so it deploys
Next.js sites with zero configuration — if Cloudflare Pages gives you any
trouble with the Next.js build, Vercel at vercel.com is the simplest
fallback: connect the same GitHub repo and click Deploy.)*

### Step 3 — Connect real data (Phase 2, whenever you're ready)

You already have a Supabase account, so when you want real accounts,
predictions, and quiz scores instead of sample data:

1. Create a new Supabase project.
2. Open the **SQL Editor** tab and run everything inside
   `supabase/schema.sql` (included in this project) — this sets up the
   database tables.
3. In Supabase, go to **Settings → API** and copy your **Project URL** and
   **anon public key**.
4. In your Cloudflare Pages project settings, add two environment
   variables: `NEXT_PUBLIC_SUPABASE_URL` and
   `NEXT_PUBLIC_SUPABASE_ANON_KEY` with those values.

At that point, an engineer (or a future session with me) can swap the
placeholder data in `src/lib/mock-data.ts` for real Supabase queries, page
by page, without touching the design.

---

## If you get stuck

Bring this project back to me any time — I can keep building on it,
explain any step in more detail, or help troubleshoot an error message
from GitHub or Cloudflare.
