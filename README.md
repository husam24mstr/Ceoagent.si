# CeoAgent.si

**Your AI chief of staff.** CeoAgent.si turns your situation and numbers into a decision memo today and a weekly executive brief that keeps priorities, risks, and owners in view.

Built for:

- **Solo founders & small teams** validating strategy and watching runway
- **SMB CEOs & executives** who need a clear weekly brief for their leadership team
- **Agencies & consultants** producing consistent, client-ready memos across accounts

Live site: [https://www.ceoagent.si](https://www.ceoagent.si)

## Status

Early access. The public site includes illustrative engine demos and an early-access waitlist. Accounts, saved reports, and paid billing are the next MVP milestones — pricing shown on the site ($29/$59/$99 per month) is early-access pricing, and no charge is taken today.

Waitlist signups are stored in Supabase (`waitlist_signups`, insert-only row-level security) once `supabase/migrations/20261225161000_waitlist_signups.sql` has been applied and the `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` environment variables are configured. If storage is unavailable, the form says so and offers an email fallback instead of claiming success.

## Tech stack

- TanStack Start + React + TypeScript
- Tailwind CSS (executive dark mode)
- Framer Motion
- Supabase (waitlist storage; auth/data planned)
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
