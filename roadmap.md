# CeoAgent.si SaaS roadmap

Direction (2026-12-25): build CeoAgent.si as a SaaS product — not a domain sale — for solo founders/small teams, SMB CEOs/executives, and agencies/consultants. One core workflow: situation/numbers in -> decision memo + weekly executive brief.

## Done: prototype
- [x] Landing page with eight strategic engine demos and illustrative SI terminal
- [x] Live SI advisor server function behind engine pages
- [x] Pricing tiers ($29/$59/$99) and Vercel Analytics
- [x] Tests for routing, engines, pricing, sitemap, and brand

## In progress: SaaS repositioning
- [x] Remove domain-sale/acquisition positioning and Dynadot CTAs
- [x] Homepage copy for founders, executives, and agencies around one workflow
- [x] Remove unproven trust claims (forecast accuracy, SOC-2, live enterprise connectors)
- [x] Point canonical/OG/sitemap/robots at https://www.ceoagent.si
- [x] Replace mailto offer form with an early-access waitlist (Supabase insert-only storage + migration)
- [ ] Apply the waitlist migration in Supabase and verify a real signup end to end
- [ ] Add a proper og:image social card
- [ ] Remove the tracked `.env` file from the public repo and rotate any real secrets it contained

## MVP: real agent (branch `real-agent-mvp`)
- [x] Public `/try`: one free decision memo, copy/download Markdown
- [x] Auth and accounts (Supabase email/password), `/app` dashboard with saved reports
- [x] Usage limits per plan (free 3, Starter 30, Pro 150, Enterprise 500 memos/month)
- [x] AI advisor on our own OpenAI key (no Lovable gateway at runtime)
- [x] Stripe Checkout + signed webhook for Starter/Pro/Enterprise
- [ ] Apply migrations + set Vercel env vars + Stripe products/webhook (see README checklist), then verify end to end
- [ ] Weekly executive brief delivery

## Later: activity & growth
- [ ] Free tools/templates (runway calculator, decision-memo template) and sample reports
- [ ] Weekly content for founders, executives, and agencies
- [ ] Conversion events: signup, demo completion, checkout
- [ ] Multi-client workspaces for agencies; SSO, audit logs, and data connectors when real
