import { Link } from "@tanstack/react-router";
import { track } from "@vercel/analytics";
import { ArrowRight, ArrowUpRight, Check, Copy, Gem } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SampleMemoPreview } from "@/components/sample-memo";
import { CONTACT_EMAIL, WAITLIST_PATH } from "@/lib/brand";
import { decisionMemoTemplateText, guides, type SeoPage } from "@/lib/seo-content";

export function DemoCtas({ page }: { page: string }) {
  return (
    <div className="mt-9 flex flex-wrap gap-3">
      <Button asChild variant="premium" className="breathing h-12 px-6">
        <Link to="/try" onClick={() => track("demo_cta_click", { page })}>
          Try the demo <ArrowRight />
        </Link>
      </Button>
      <Button asChild variant="gold" className="h-12 px-6">
        <a href={WAITLIST_PATH} onClick={() => track("waitlist_cta_click", { page })}>
          Join the waitlist
        </a>
      </Button>
    </div>
  );
}

function ComingSoonBand({ page }: { page: string }) {
  return (
    <section className="mt-16 rounded-xl border-2 border-gold/60 bg-card p-8 text-center shadow-glow sm:p-10">
      <Gem className="mx-auto h-8 w-8 text-gold icon-pulse" />
      <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gold">Coming Soon</p>
      <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
        The full product &amp; plans are coming soon.
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
        Explore the demo and sample memo today, then join the waitlist to be first in when accounts,
        saved reports and plans open.
      </p>
      <div className="flex justify-center">
        <DemoCtas page={page} />
      </div>
    </section>
  );
}

function RelatedLinks({ currentPath }: { currentPath: string }) {
  const links = [
    { href: "/decision-memo", label: "What is a decision memo?" },
    { href: "/decision-memo-template", label: "Decision memo template" },
    { href: "/for-founders", label: "For founders" },
    { href: "/for-executives", label: "For executives" },
    { href: "/for-agencies", label: "For agencies & consultants" },
    { href: "/agent-hub", label: "Agent Hub (Coming Soon)" },
    { href: "/guides", label: "Guides" },
    ...guides.map((g) => ({ href: `/guides/${g.slug}`, label: g.h1 })),
  ].filter((l) => l.href !== currentPath);
  return (
    <nav aria-label="Related pages" className="mt-16 border-t border-border pt-8">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
        Keep exploring
      </h2>
      <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="nav-link inline-flex items-center gap-1 text-gold">
              {link.label} <ArrowUpRight className="h-3 w-3" />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted-foreground">
        <span className="font-semibold text-gold">Domain for sale:</span> CeoAgent.si is available
        for acquisition.{" "}
        <a
          className="text-gold underline-offset-4 hover:underline"
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Offer for CeoAgent.si domain")}`}
        >
          Make an offer
        </a>
      </p>
    </nav>
  );
}

export function TemplateBlock() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(decisionMemoTemplateText);
      setCopied(true);
      track("template_copy");
    } catch {
      setCopied(false);
    }
  }
  return (
    <section aria-label="Copyable decision memo template" className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold">The template</h2>
        <Button variant="gold" className="h-10 px-5" onClick={copy}>
          {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy template"}
        </Button>
      </div>
      <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-lg border border-border bg-surface p-6 text-sm leading-relaxed text-muted-foreground">
        {decisionMemoTemplateText}
      </pre>
    </section>
  );
}

export function SeoPageView({ page, children }: { page: SeoPage; children?: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-14 sm:pt-20">
      <p className="text-xs font-semibold uppercase text-primary">{page.eyebrow}</p>
      <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">{page.h1}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
      <DemoCtas page={page.path} />

      {children}

      {page.sections.map((section) => (
        <section key={section.heading} className="mt-12">
          <h2 className="text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="mt-4 leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
          {section.bullets && (
            <ul className="mt-5 space-y-2">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-muted-foreground">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {page.showSample && (
        <section aria-label="Sample decision memo" className="mt-14">
          <h2 className="mb-6 text-2xl font-semibold sm:text-3xl">Sample decision memo</h2>
          <SampleMemoPreview />
        </section>
      )}

      {page.faqs.length > 0 && (
        <section aria-label="Frequently asked questions" className="mt-14">
          <h2 className="text-2xl font-semibold sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-6 divide-y divide-border">
            {page.faqs.map((faq) => (
              <div key={faq.question} className="py-5">
                <h3 className="font-semibold">{faq.question}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <ComingSoonBand page={page.path} />
      <RelatedLinks currentPath={page.path} />
    </main>
  );
}
