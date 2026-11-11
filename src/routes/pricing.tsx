import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, ArrowUpRight, Gem } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { subscriptionTiers, acquisitionTier, acquisitionDestination, offerDestination } from "@/lib/pricing";
import { EnterpriseDialog } from "@/components/enterprise-dialog";
import { LegalLinks } from "@/components/legal-links";

export const Route = createFileRoute("/pricing")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Pricing & Full Asset Acquisition | CeoAgent.si" },
    { name: "description", content: "Starter, Pro and Enterprise Super Intelligence plans from $29/mo — or acquire the full CeoAgent.si project and domain." },
    { property: "og:title", content: "Pricing & Full Asset Acquisition | CeoAgent.si" },
    { property: "og:description", content: "Starter $29, Pro $59, Enterprise $99 per month — plus full asset & domain acquisition." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:url", content: "https://founder-strategy-copilot.lovable.app/pricing" },
  ], links: [{ rel: "canonical", href: "https://founder-strategy-copilot.lovable.app/pricing" }] }),
  component: PricingPage,
});

function PricingPage() {
  const [accessOpen, setAccessOpen] = useState(false);
  return <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-6xl px-6 pb-10 pt-16 sm:pt-24">
    <div className="text-center"><p className="text-xs font-semibold uppercase text-primary">Pricing</p><h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Super Intelligence for every stage.</h1><p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">Simple monthly plans. Cancel anytime.</p></div>
    <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">{subscriptionTiers.map(tier => <article key={tier.name} className={`relative flex min-w-0 flex-col rounded-lg border p-6 sm:p-8 ${tier.featured ? "border-primary/60 bg-card shadow-glow" : "border-border bg-surface"}`}>
      {tier.featured && <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase text-primary-foreground">Most popular</span>}
      <h2 className="text-xl font-semibold">{tier.name}</h2><p className="mt-2 text-sm text-muted-foreground">{tier.tagline}</p>
      <p className="mt-6 text-4xl font-semibold">${tier.monthlyUSD}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
      <ul className="my-8 space-y-4">{tier.features.map(f => <li key={f} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{f}</li>)}</ul>
      <Button variant={tier.featured ? "premium" : "glass"} className="mt-auto h-12 w-full" onClick={() => setAccessOpen(true)}>Start {tier.name}</Button>
    </article>)}</div>
    <section aria-labelledby="acquisition-title" className="relative mt-16 overflow-hidden rounded-xl border-2 border-gold/60 bg-card p-8 shadow-glow sm:p-12">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      <div className="relative grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
        <div><p className="flex items-center gap-2 text-xs font-semibold uppercase text-gold"><Gem className="h-4 w-4" /> Exclusive · One owner only</p><h2 id="acquisition-title" className="mt-4 text-3xl font-semibold text-gold sm:text-4xl">{acquisitionTier.name}</h2><p className="mt-4 text-muted-foreground">Own CeoAgent.si outright — the premium domain, the complete product, and the brand. A turnkey Super Intelligence SaaS, ready to launch.</p>
          <Button asChild variant="gold" className="mt-8 h-14 w-full border-gold bg-gold px-8 text-base font-semibold text-gold-foreground hover:bg-gold/90 hover:text-gold-foreground sm:w-auto"><a href={acquisitionDestination} target="_blank" rel="noopener noreferrer">{acquisitionTier.cta}<ArrowUpRight /></a></Button>
          <p className="mt-4 text-xs text-muted-foreground">Private offers: <a className="text-gold underline-offset-4 hover:underline" href={offerDestination}>{offerDestination.replace("mailto:", "")}</a></p></div>
        <ul className="grid gap-4 sm:grid-cols-2">{acquisitionTier.features.map(f => <li key={f} className="flex gap-3 text-sm leading-relaxed"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{f}</li>)}</ul>
      </div>
    </section>
    <footer className="mt-16 flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:justify-between"><p className="text-xs text-muted-foreground">© 2026 CeoAgent.si · Super Intelligence</p><LegalLinks /></footer>
    <EnterpriseDialog kind={accessOpen ? "access" : null} onClose={() => setAccessOpen(false)} />
  </motion.main>;
}
