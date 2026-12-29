import { SITE_URL } from "./brand";
import type { SeoFaq } from "./seo-content";

export const OG_IMAGE_URL = `${SITE_URL}/og-image.svg`;

interface SeoHeadInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  faqs?: SeoFaq[];
  article?: boolean;
}

/** Unique title/description/canonical/OG/Twitter + JSON-LD for a public page. */
export function seoHead({
  title,
  description,
  path,
  type = "website",
  faqs,
  article,
}: SeoHeadInput) {
  const url = `${SITE_URL}${path}`;
  const scripts: { type: string; children: string }[] = [];
  if (article) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        url,
        image: OG_IMAGE_URL,
        author: { "@type": "Organization", name: "CeoAgent.si", url: SITE_URL },
        publisher: { "@type": "Organization", name: "CeoAgent.si", url: SITE_URL },
      }),
    });
  }
  if (faqs && faqs.length > 0) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }),
    });
  }
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:site_name", content: "CeoAgent.si" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE_URL },
      { name: "robots", content: "index, follow" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts,
  };
}

export const softwareApplicationJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "CeoAgent.si",
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Decision agent for founders, executives and agencies: describe a decision, add your numbers, and get a structured decision memo with verdict, 7/30/90-day actions, risks and metrics. Demo available; full product coming soon.",
  image: OG_IMAGE_URL,
});
