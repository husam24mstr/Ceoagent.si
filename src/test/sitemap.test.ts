import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";
import { engines } from "@/lib/engines";

describe("Public sitemap", () => {
  it("includes homepage, engines and SEO pages but not the sitemap endpoint", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(sitemapStaticPaths(router)).toEqual(
      [
        "/",
        "/pricing",
        "/try",
        "/agent-hub",
        "/make-offer",
        "/decision-memo",
        "/decision-memo-template",
        "/for-founders",
        "/for-executives",
        "/for-agencies",
        "/guides",
        "/guides/super-intelligence-si-vs-ai",
        "/guides/chatgpt-vs-claude-vs-gemini-for-decisions",
        "/guides/how-to-write-a-decision-memo",
        "/guides/weekly-executive-brief-template",
        "/guides/founder-decision-making-framework",
        "/guides/ai-agent-orchestration",
        "/guides/multi-agent-decision-making",
        "/guides/bring-your-own-key-ai",
        ...engines.map((engine) => `/engines/${engine.slug}`),
      ].sort(),
    );
  });
  it("uses the published origin without fabricated modification dates", () => {
    const xml = sitemapXML("https://www.ceoagent.si", [{ path: "/" }]);
    expect(xml).toContain("<loc>https://www.ceoagent.si/</loc>");
    expect(xml).not.toContain("<lastmod>");
  });
});
