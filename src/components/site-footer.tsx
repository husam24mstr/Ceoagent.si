import { ArrowUpRight, Mail } from "lucide-react";
import { LegalLinks } from "@/components/legal-links";
import { CONTACT_EMAIL } from "@/lib/brand";

const columns: { title: string; links: [string, string][] }[] = [
  {
    title: "Product",
    links: [
      ["/try", "Try the demo"],
      ["/#sample-memo", "Sample memo"],
      ["/agent-hub", "Agent Hub (Coming Soon)"],
      ["/#waitlist", "Join the waitlist"],
    ],
  },
  {
    title: "Learn",
    links: [
      ["/decision-memo", "Decision memo"],
      ["/decision-memo-template", "Memo template"],
      ["/guides", "Guides"],
      ["/for-founders", "For founders"],
    ],
  },
  {
    title: "Audiences",
    links: [
      ["/for-executives", "For executives"],
      ["/for-agencies", "For agencies"],
      ["/#how-it-works", "How it works"],
      ["/#security", "Trust & privacy"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 pb-8 pt-14">
      <div className="mx-auto max-w-6xl">
        <div
          aria-label="Domain for sale"
          className="mb-12 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface px-5 py-4"
        >
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Domain for sale:</span> ceoagent.si is
            available for acquisition.
          </p>
          <a
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
            href="/make-offer"
          >
            Make an offer <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-2.5">
              <span className="ca-mark" aria-hidden="true">
                CA
              </span>
              <span className="text-lg font-semibold">CeoAgent</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Your SI chief of staff. Decision memos and weekly briefs.
              <span className="mt-2 block font-medium text-gold">
                CeoAgent.si — .si for Super Intelligence
              </span>
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm text-primary"
            >
              <Mail className="h-4 w-4" /> Support <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold uppercase text-muted-foreground">
                {column.title}
              </h3>
              <nav aria-label={column.title} className="mt-4 flex flex-col">
                {column.links.map(([href, label]) => (
                  <a
                    key={href}
                    className="nav-link inline-flex min-h-11 items-center text-sm"
                    href={href}
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 CeoAgent. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.uneed.best/tool/ceoagent"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CeoAgent on Uneed"
              className="inline-flex items-center opacity-80 transition-opacity hover:opacity-100"
            >
              <img
                src="https://www.uneed.best/EMBED2.png"
                alt="Featured on Uneed"
                width={120}
                height={30}
                loading="lazy"
                className="h-[30px] w-auto rounded"
              />
            </a>
            <a
              href="https://aiagentsdirectory.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="CeoAgent on AI Agents Directory"
              className="inline-flex items-center opacity-80 transition-opacity hover:opacity-100"
            >
              <img
                src="https://aiagentsdirectory.com/featured-badge.svg"
                alt="Featured on AI Agents Directory"
                width={140}
                height={30}
                loading="lazy"
                className="h-[30px] w-auto rounded"
              />
            </a>
          </div>
          <LegalLinks />
        </div>
      </div>
    </footer>
  );
}
