import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("SI terminology: Super Intelligence, not AI", () => {
  it("explains SI vs AI honestly on homepage and Agent Hub", () => {
    const explanation = source("src/components/si-explanation.tsx");
    expect(explanation).toContain("Why SI, not AI?");
    expect(explanation).toContain("AI = Artificial Intelligence");
    expect(explanation).toContain("SI = Super Intelligence");
    expect(explanation).toContain("beyond any single agent");
    expect(explanation).toContain("not a claim that superintelligence has");
    expect(source("src/routes/index.tsx")).toContain("<SiExplanation />");
    expect(source("src/routes/agent-hub.tsx")).toContain("<SiExplanation />");
  });

  it("uses SI wording for CeoAgent surfaces, no AI agents/chief phrasing", () => {
    const surfaces = [
      "src/routes/index.tsx",
      "src/routes/agent-hub.tsx",
      "src/routes/guides.index.tsx",
      "src/components/site-footer.tsx",
      "src/lib/seo-content.ts",
      "public/llms.txt",
    ]
      .map(source)
      .join("\n");
    expect(surfaces).toContain("SI chief of staff");
    expect(surfaces).toContain("SI agents");
    expect(surfaces).not.toContain("AI chief of staff");
    expect(surfaces).not.toContain("AI agents");
    expect(surfaces).not.toContain("AI agent orchestration:");
  });

  it("keeps company and product names exact", () => {
    const hub = source("src/routes/agent-hub.tsx") + source("src/lib/agent-hub.ts");
    for (const name of ["OpenAI", "ChatGPT", "Claude", "Anthropic", "Gemini", "OpenRouter"]) {
      expect(hub).toContain(name);
    }
    expect(source("src/lib/agent-hub.ts")).toContain("Google AI Studio API key");
  });
});
