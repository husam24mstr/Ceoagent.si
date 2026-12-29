import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { DemoCtas } from "@/components/seo-page";
import { SiteFooter } from "@/components/site-footer";
import { seoHead } from "@/lib/seo-head";
import { guides } from "@/lib/seo-content";

export const Route = createFileRoute("/guides/")({
  staticData: { sitemap: true },
  head: () =>
    seoHead({
      title: "Decision-Making Guides for Founders & Executives | CeoAgent",
      description:
        "Practical guides on decision memos, weekly executive briefs and founder decision-making — the format behind the CeoAgent demo. Free to read, demo to try.",
      path: "/guides",
    }),
  component: GuidesIndex,
});

function GuidesIndex() {
  return (
    <>
      <main className="mx-auto max-w-4xl px-6 pb-20 pt-14 sm:pt-20">
        <p className="text-xs font-semibold uppercase text-primary">Guides</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Decision-making guides, built on real numbers
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          How to write a decision memo, run a weekly executive brief, orchestrate your AI agents,
          and make founder calls you can audit later. Each guide uses the same verdict / actions /
          risks / metrics format as the CeoAgent demo.
        </p>
        <DemoCtas page="/guides" />
        <div className="mt-14 space-y-6">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="rounded-xl border border-border bg-card p-7 transition-colors hover:border-primary/50"
            >
              <h2 className="text-2xl font-semibold">
                <Link
                  to="/guides/$slug"
                  params={{ slug: guide.slug }}
                  className="hover:text-primary"
                >
                  {guide.h1}
                </Link>
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{guide.description}</p>
              <Link
                to="/guides/$slug"
                params={{ slug: guide.slug }}
                className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary"
              >
                Read the guide <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
        <nav aria-label="Related pages" className="mt-14 border-t border-border pt-8 text-sm">
          <ul className="grid gap-2 sm:grid-cols-2">
            {[
              ["/decision-memo", "What is a decision memo?"],
              ["/decision-memo-template", "Decision memo template"],
              ["/for-founders", "For founders"],
              ["/for-executives", "For executives"],
              ["/for-agencies", "For agencies & consultants"],
              ["/agent-hub", "Agent Hub early access"],
              ["/try", "Try the demo"],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="nav-link inline-flex min-h-11 items-center gap-1">
                  {label} <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
