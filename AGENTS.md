<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- CeoAgent.si is a SaaS product (not a domain sale) for founders/small teams, SMB executives, and agencies/consultants. Keep site URL, waitlist/pricing destinations, and contact identity in the shared brand module so every CTA uses the same destination.
- Use the shared Button premium/glass/gold variants for landing-page commands so interaction styling stays consistent.
- Keep the illustrative SI terminal and waitlist form in separate client components. Waitlist signups are validated and stored in Supabase (insert-only RLS, see supabase/migrations); if storage is not configured or fails, the form must say so and offer an email fallback — never claim a signup was stored when it was not.
- Do not publish unproven claims (forecast accuracy, SOC-2, live enterprise connectors, zero-data retention). Label demos illustrative and planned features as planned.
- Derive sitemap URLs from required route staticData.sitemap decisions using the versioned helper; omit lastmod without authoritative page-specific timestamps.
- Keep engine definitions and deterministic simulation logic in shared modules and render their console through one dynamic route; enumerate public parameter sets in route staticData so the sitemap includes concrete engine URLs.
- Manage console lifecycle with the shared reducer and timing constants; keep output panels fixed-height with internal scrolling and use native printing with report-only print styles for export.
- Mount persistent navigation in the root shell; share accessible animated access/legal dialogs across pages to keep their behavior consistent.
- Keep pricing definitions in a shared module so displayed tiers and behavioral tests use the same source.
