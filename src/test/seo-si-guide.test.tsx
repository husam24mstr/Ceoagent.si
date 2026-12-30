import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { guideBySlug, guides } from "@/lib/seo-content";

describe("SI vs AI SEO guide", () => {
  const guide = guideBySlug("super-intelligence-si-vs-ai");

  it("exists first in guides index with full structure", () => {
    expect(guide).toBeTruthy();
    expect(guides[0].slug).toBe("super-intelligence-si-vs-ai");
    expect(guide!.sections.length).toBeGreaterThanOrEqual(4);
    expect(guide!.faqs.length).toBeGreaterThanOrEqual(3);
    expect(guide!.title).toContain("Super Intelligence");
  });

  it("is honest: thesis, not claimed superintelligence", () => {
    const text = JSON.stringify(guide);
    expect(text).toContain("thesis, not a claim");
    expect(text).toContain("does not claim");
    expect(text).toContain("Coming Soon");
  });

  it("covers gathering agents, disagreement, memo and BYOK; company names exact", () => {
    const text = JSON.stringify(guide);
    for (const term of [
      "where your agents disagreed",
      "decision memo",
      "BYOK",
      "OpenAI",
      "ChatGPT",
      "Claude",
      "Anthropic",
      "Gemini",
      "OpenRouter",
    ]) {
      expect(text).toContain(term);
    }
  });

  it("llms.txt lists the guide", () => {
    expect(readFileSync("public/llms.txt", "utf8")).toContain(
      "https://www.ceoagent.si/guides/super-intelligence-si-vs-ai",
    );
  });
});
