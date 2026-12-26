import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowUpRight, Gem, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { subscriptionTiers, type SubscriptionTier } from "@/lib/pricing";
import { planLimits } from "@/lib/agent";
import { startCheckout } from "@/lib/agent.functions";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase-browser";
import { LegalLinks } from "@/components/legal-links";

export const Route = createFileRoute("/pricing")({
  staticData: { sitemap: true },
  head: () => ({ meta: [
    { title: "Pricing | CeoAgent.si" },
    { name: "description", content: "CeoAgent.si pricing: free account with 3 memos/month, Starter $29, Pro $59, and Enterprise $99 per month for founders, executives, and agencies." },
    { property: "og:title", content: "Pricing | CeoAgent.si" },
    { property: "og:description", content: "Try the agent free, then Starter $29, Pro $59, Enterprise $99 per month." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:url", content: "https://www.ceoagent.si/pricing" },
    { name: "twitter:title", content: "Pricing | CeoAgent.si" },
    { name: "twitter:description", content: "Pricing for founders, executives, and agencies. Start free, upgrade when you need more memos." },
  ], links: [{ rel: "canonical", href: "https://www.ceoagent.si/pricing" }] }),
  component: PricingPage,
});

function PricingPage() {
  const navigate = useNavigate();
  const checkout = useServerFn(startCheckout);
  const [busyPlan, setBusyPlan] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function choose(tier: SubscriptionTier) {
    if (busyPlan) return;
    setError("");
    if (!isSupabaseConfigured()) { await navigate({ to: "/signup" }); return; }
    const { data } = await getSupabase().auth.getSession();
    if (!data.session) { await navigate({ to: "/signup" }); return; }
    setBusyPlan(tier.plan);
    try {
      const result = await checkout({ data: { plan: tier.plan } });
      if (result.ok) { window.location.href = result.url; }
      else { setError(result.error); setBusyPlan(null); }
    } catch {
      setError("Checkout could not be started. Please try again.");
      setBusyPlan(null);
    }
  }

  return <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-6xl px-6 pb-10 pt-16 sm:pt-24">
    <div className="text-center"><p className="text-xs font-semibold uppercase text-primary">Pricing</p><h1 className="mt-4 text-4xl font-semibold sm:text-5xl">A chief of staff for every stage.</h1><p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">Try the agent free first. Every account starts free with 3 memos a month — upgrade when you need more.</p></div>
    <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">{subscriptionTiers.map(tier => <article key={tier.name} className={`relative flex min-w-0 flex-col rounded-lg border p-6 sm:p-8 ${tier.featured ? "border-primary/60 bg-card shadow-glow" : "border-border bg-surface"}`}>
      {tier.featured && <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase text-primary-foreground">Most popular</span>}
      <h2 className="text-xl font-semibold">{tier.name}</h2><p className="mt-2 text-sm text-muted-foreground">{tier.tagline}</p>
      <p className="mt-6 text-4xl font-semibold">${tier.monthlyUSD}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
      <ul className="my-8 space-y-4">{tier.features.map(f => <li key={f} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{f}</li>)}</ul>
      <Button variant={tier.featured ? "premium" : "glass"} className="mt-auto h-12 w-full" disabled={busyPlan !== null} onClick={() => void choose(tier)}>{busyPlan === tier.plan ? <LoaderCircle className="animate-spin" /> : null}{tier.cta}</Button>
    </article>)}</div>
    {error && <p role="alert" className="mt-6 text-center text-sm text-gold">{error}</p>}
    <p className="mt-8 text-center text-sm text-muted-foreground">Free account: {planLimits.free} memos/month, no card required. <Link to="/try" className="text-gold hover:underline">Try one memo free</Link> before you sign up.</p>
    <section aria-labelledby="agencies-title" className="relative mt-16 overflow-hidden rounded-xl border-2 border-gold/60 bg-card p-8 shadow-glow sm:p-12">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
      <div className="relative grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
        <div><p className="flex items-center gap-2 text-xs font-semibold uppercase text-gold"><Gem className="h-4 w-4" /> Agencies &amp; consultants</p><h2 id="agencies-title" className="mt-4 text-3xl font-semibold text-gold sm:text-4xl">One workflow, every client.</h2><p className="mt-4 text-muted-foreground">Use the same decision-memo and weekly-brief format across the founders and executives you advise. Multi-client workspaces are planned for Enterprise — start on Enterprise today for the highest memo limit, and tell us how you work.</p>
          <Button asChild variant="gold" className="mt-8 h-14 w-full border-gold bg-gold px-8 text-base font-semibold text-gold-foreground hover:bg-gold/90 hover:text-gold-foreground sm:w-auto"><Link to="/try">Try the agent free<ArrowUpRight /></Link></Button></div>
        <ul className="grid gap-4 sm:grid-cols-2">{["Client-ready decision memos", "Saved client reports", "Consistent format across accounts", "Early-access onboarding"].map(f => <li key={f} className="flex gap-3 text-sm leading-relaxed"><Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />{f}</li>)}</ul>
      </div>
    </section>
    <footer className="mt-16 flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:justify-between"><p className="text-xs text-muted-foreground">© 2026 CeoAgent.si · Your AI chief of staff</p><LegalLinks /></footer>
  </motion.main>;
}
