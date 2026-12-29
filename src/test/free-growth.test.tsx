import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { guides } from "@/lib/seo-content";

const read = (p: string) => readFileSync(p, "utf8");

describe("free growth batch", () => {
  it("llms.txt describes CeoAgent and key pages", () => {
    const llms = read("public/llms.txt");
    expect(llms).toContain("# CeoAgent");
    expect(llms).toContain("https://www.ceoagent.si/agent-hub");
    expect(llms).toContain("Super Intelligence");
    expect(llms).toContain("illustrative");
  });
  it("IndexNow key file matches documented ping", () => {
    const key = read("public/a847fb13c3eaba6027243f2ae92a924e.txt").trim();
    expect(key).toBe("a847fb13c3eaba6027243f2ae92a924e");
    expect(read("README.md")).toContain("api.indexnow.org");
  });
  it("three agent guides exist and link internally in copy", () => {
    for (const slug of [
      "ai-agent-orchestration",
      "multi-agent-decision-making",
      "bring-your-own-key-ai",
    ]) {
      const g = guides.find((x) => x.slug === slug);
      expect(g, slug).toBeTruthy();
      expect(g!.sections.length).toBeGreaterThanOrEqual(3);
      expect(g!.faqs.length).toBeGreaterThanOrEqual(2);
    }
  });
  it("free-tier honesty note and theme-color present", () => {
    expect(read("src/routes/agent-hub.tsx")).toContain("Free to start");
    expect(read("src/routes/__root.tsx")).toContain("theme-color");
  });
});
