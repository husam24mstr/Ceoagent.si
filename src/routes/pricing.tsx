import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Gem } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LegalLinks } from "@/components/legal-links";

/**
 * Plans are deferred (Houssam, 2026-12-28): the demo is the product right
 * now. This route stays alive for existing links/SEO as a coming-soon page;
 * billing code remains in the repo for when plans launch.
 */
export const Route = createFileRoute("/pricing")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Plans coming soon — try the demo | CeoAgent.si" },
      {
        name: "description",
        content:
          "CeoAgent.si plans are coming soon. Try the decision-memo demo free today and join the waitlist to hear when the full product opens.",
      },
      { property: "og:title", content: "Plans coming soon — try the demo | CeoAgent.si" },
      {
        property: "og:description",
        content: "Try the CeoAgent.si decision-memo demo free. Full product and plans coming soon.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.ceoagent.si/pricing" },
      { name: "twitter:title", content: "Plans coming soon — try the demo | CeoAgent.si" },
      {
        name: "twitter:description",
        content: "Try the decision-memo demo free today. Plans coming soon.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.ceoagent.si/pricing" }],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-4xl px-6 pb-10 pt-16 sm:pt-24"
    >
      <section className="relative overflow-hidden rounded-xl border-2 border-gold/60 bg-card p-8 text-center shadow-glow sm:p-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
        <div className="relative">
          <Gem className="mx-auto h-9 w-9 text-gold icon-pulse" />
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-gold">
            Coming Soon
          </p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
            Plans coming soon — try the demo free.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            The full CeoAgent.si product and its plans are on the way. Today you can already put the
            agent to work: describe a decision, add your numbers, and get a structured decision memo
            in the free demo.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild variant="premium" className="breathing h-12 px-6">
              <Link to="/try">
                Try the demo <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="gold" className="h-12 px-6">
              <a href="/#waitlist">Join the waitlist</a>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            No card, no account needed for the demo. Join the waitlist and we will tell you when
            plans open.
          </p>
        </div>
      </section>
      <footer className="mt-16 flex flex-col gap-5 border-t border-border pt-8 sm:flex-row sm:justify-between">
        <p className="text-xs text-muted-foreground">© 2026 CeoAgent.si · Your AI chief of staff</p>
        <LegalLinks />
      </footer>
    </motion.main>
  );
}
