import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { guideBySlug, guides } from "@/lib/seo-content";

describe("ChatGPT vs Claude vs Gemini SEO guide", () => {
  const guide = guideBySlug("chatgpt-vs-claude-vs-gemini-for-decisions");

  it("exists second in guides index with full structure", () => {
    expect(guide).toBeTruthy();
    expect(guides[1].slug).toBe("chatgpt-vs-claude-vs-gemini-for-decisions");
    expect(guide!.sections.length).toBeGreaterThanOrEqual(4);
    expect(guide!.faqs.length).toBeGreaterThanOrEqual(3);
  });

  it("is honest: no fake benchmarks, tendencies not rankings", () => {
    const text = JSON.stringify(guide);
    expect(text).toContain("no fake benchmarks");
    expect(text).toContain("tendencies, not rankings");
    expect(text).not.toMatch(/\b\d{2}(\.\d+)?%\s*(accuracy|better|score)/i);
  });

  it("compares all three, company names exact, SI for CeoAgent", () => {
    const text = JSON.stringify(guide);
    for (const term of [
      "ChatGPT",
      "OpenAI",
      "Claude",
      "Anthropic",
      "Gemini",
      "Google",
      "OpenRouter",
      "Super Intelligence",
      "where your agents disagreed",
      "decision memo",
      "BYOK",
      "Coming Soon",
    ]) {
      expect(text).toContain(term);
    }
  });

  it("llms.txt lists the guide", () => {
    expect(readFileSync("public/llms.txt", "utf8")).toContain(
      "https://www.ceoagent.si/guides/chatgpt-vs-claude-vs-gemini-for-decisions",
    );
  });
});
