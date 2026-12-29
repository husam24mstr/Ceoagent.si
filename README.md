# CeoAgent.si

**Your SI chief of staff.** CeoAgent (.si = Super Intelligence, not Artificial Intelligence) turns your situation and numbers into a decision memo today and a weekly executive brief that keeps priorities, risks, and owners in view.

Built for:

- **Solo founders & small teams** validating strategy and watching runway
- **SMB CEOs & executives** who need a clear weekly brief for their leadership team
- **Agencies & consultants** producing consistent, client-ready memos across accounts

Live site: [https://www.ceoagent.si](https://www.ceoagent.si)

## Status

Real-agent MVP. Anyone can generate one free decision memo at `/try`; free accounts (`/signup`) include 3 memos/month with saved reports in `/app`; Starter/Pro/Enterprise ($29/$59/$99 per month) raise the limit to 30/150/500 via Stripe Checkout. The agent calls OpenAI directly with our own key — no Lovable gateway at runtime. If a service is not configured, the UI says exactly which environment variable is missing instead of faking output.

Waitlist signups are stored in Supabase (`waitlist_signups`, insert-only row-level security) once the migration has been applied and the `VITE_SUPABASE_*` variables are configured; otherwise the form offers an email fallback instead of claiming success.

## Setup checklist (Supabase + Vercel + Stripe + OpenAI)

1. **Supabase** (supabase.com/dashboard): create/open the project, then SQL Editor → run each file in `supabase/migrations/` in order (`waitlist_signups`, `agent_reports`, `subscriptions` — all row-level-security protected). Authentication → URL Configuration: set Site URL to `https://www.ceoagent.si` and add redirect URLs `https://www.ceoagent.si/app` (and `http://localhost:3000/app` for local dev). Project Settings → API: copy Project URL, publishable key, and service-role/secret key.
2. **OpenAI** (platform.openai.com): create an API key with a spending limit.
3. **Stripe** (dashboard.stripe.com): create three recurring monthly Prices ($29 Starter, $59 Pro, $99 Enterprise) and copy their price IDs. Developers → Webhooks → add endpoint `https://www.ceoagent.si/api/stripe-webhook` with events `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`; copy the signing secret. Test with Stripe test-mode keys first.
4. **Vercel** project → Settings → Environment Variables (Production; repeat for Preview if wanted): `OPENAI_API_KEY`, `OPENAI_MODEL` (optional, default `gpt-4o-mini`), `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (or `SUPABASE_SECRET_KEY`), `STRIPE_SECRET_KEY`, `STRIPE_PRICE_STARTER`, `STRIPE_PRICE_PRO`, `STRIPE_PRICE_ENTERPRISE`, `STRIPE_WEBHOOK_SECRET`. See `.env.example` for names. Redeploy after adding them (the `VITE_*` values are baked in at build time).
5. **Test flow**: `/try` generates a memo → `/signup` creates an account → `/app` generates and saves a report → `/pricing` Start Pro opens Stripe Checkout (test card `4242 4242 4242 4242`) → back on `/app?checkout=success` the plan shows Pro once the webhook lands → cancel in Stripe and confirm the plan drops to free.

## Tech stack

- TanStack Start + React + TypeScript
- Tailwind CSS (executive dark mode)
- Framer Motion
- Supabase (auth, saved reports, subscriptions, waitlist) + Stripe billing + OpenAI
- Vercel Analytics

## Develop

```bash
npm install
npm run dev
npm test
npm run build
npm run lint
```

Never commit a real `.env` file — environment files are git-ignored; keep secrets in your hosting provider's environment settings.

## Contact

Support and early-access questions: houssamlahrazli16@gmail.com

## Free SEO: IndexNow (Bing/Yandex etc.)

IndexNow key file is public by design: `public/a847fb13c3eaba6027243f2ae92a924e.txt`
(served at https://www.ceoagent.si/a847fb13c3eaba6027243f2ae92a924e.txt).
After a deploy that adds/updates pages, ping IndexNow (free, no account):

```bash
curl "https://api.indexnow.org/indexnow?url=https://www.ceoagent.si/agent-hub&key=a847fb13c3eaba6027243f2ae92a924e"
```

Repeat per changed URL (or POST a urlList JSON to the same endpoint). Also submit
the sitemap free in Bing Webmaster Tools and Google Search Console.
