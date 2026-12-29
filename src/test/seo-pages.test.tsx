import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { decisionMemoTemplateText, guides, seoPages } from "@/lib/seo-content";
import { seoHead } from "@/lib/seo-head";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("SEO / traffic pages", () => {
  it("keyword pages have unique titles, descriptions and demo CTAs", () => {
    const pages = Object.values(seoPages);
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
    for (const page of pages) {
      expect(page.h1.length).toBeGreaterThan(20);
      expect(page.sections.length).toBeGreaterThanOrEqual(2);
      expect(page.faqs.length).toBeGreaterThanOrEqual(2);
      // No plan pricing visitor-facing while plans are deferred.
      expect(JSON.stringify(page)).not.toMatch(/\$(29|59|99)\b/);
    }
    const view = source("src/components/seo-page.tsx");
    expect(view).toContain("Try the demo");
    expect(view).toContain("Join the waitlist");
    expect(view).toContain("Coming Soon");
    expect(view).toContain("SiteFooter");
    expect(view).toContain('track("demo_cta_click"');
  });

  it("guides are substantive and internally linked", () => {
    expect(guides).toHaveLength(3);
    for (const guide of guides) {
      const words = JSON.stringify(guide).split(/\s+/).length;
      expect(words).toBeGreaterThan(350);
      expect(guide.sections.length).toBeGreaterThanOrEqual(3);
    }
    expect(source("src/routes/guides.index.tsx")).toContain("guides.map");
    expect(source("src/routes/guides.$slug.tsx")).toContain("sitemapParams");
  });

  it("routes opt into the sitemap and use shared SEO head", () => {
    for (const file of [
      "decision-memo.tsx",
      "decision-memo-template.tsx",
      "for-founders.tsx",
      "for-executives.tsx",
      "for-agencies.tsx",
      "guides.index.tsx",
      "guides.$slug.tsx",
    ]) {
      const route = source(`src/routes/${file}`);
      expect(route).toContain("sitemap: true");
      expect(route).toContain("seoHead");
    }
    const head = seoHead({
      title: "T",
      description: "D",
      path: "/decision-memo",
      faqs: [{ question: "Q?", answer: "A." }],
      article: true,
    });
    expect(head.links[0]?.href).toBe("https://www.ceoagent.si/decision-memo");
    expect(JSON.stringify(head.meta)).toContain("og-image.svg");
    expect(head.scripts.map((s) => s.children).join(" ")).toContain("FAQPage");
    expect(head.scripts.map((s) => s.children).join(" ")).toContain("Article");
  });

  it("template is copyable and homepage links to new pages with og:image + JSON-LD", () => {
    expect(decisionMemoTemplateText).toContain("VERDICT");
    expect(decisionMemoTemplateText).toContain("90 days");
    expect(existsSync(join(process.cwd(), "public/og-image.svg"))).toBe(true);
    const home = source("src/routes/index.tsx") + source("src/components/site-footer.tsx");
    for (const href of [
      "/decision-memo",
      "/decision-memo-template",
      "/guides",
      "/for-founders",
      "/for-executives",
      "/for-agencies",
    ]) {
      expect(home).toContain(href);
    }
    expect(home).toContain("og:image");
    expect(home).toContain("softwareApplicationJsonLd");
    expect(source("src/components/site-header.tsx")).toContain("/guides");
    expect(source("public/robots.txt")).toContain("Sitemap: https://www.ceoagent.si/sitemap.xml");
  });

  it("root head carries the Google Search Console verification meta tag", () => {
    const root = source("src/routes/__root.tsx");
    expect(root).toContain(
      '{ name: "google-site-verification", content: "EDik5WsPTnQbUZ1E-2GKzBw8GwK5LktIsNYKMzDBMOM" }',
    );
  });
});
