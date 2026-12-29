import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  agentCatalog,
  agentHubSteps,
  autonomyLevels,
  guardrails,
  sampleHubSummary,
} from "@/lib/agent-hub-content";
import { submitWaitlist } from "@/lib/waitlist";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

describe("Agent Hub concept", () => {
  it("catalog covers all work areas and models", () => {
    expect(agentCatalog).toHaveLength(8);
    const route = source("src/routes/agent-hub.tsx");
    for (const text of [
      "One comprehensive agent for",
      "Coming Soon",
      "Add your agents",
      "ChatGPT, Claude, Gemini",
      "API or MCP",
      "Try the demo today",
      "Domain for sale",
      'source="agent-hub"',
      "sitemap: true",
      "seoHead",
    ]) {
      expect(route).toContain(text);
    }
    expect(route).not.toMatch(/\$(19|29|59|99)\b/);
  });

  it("autonomy is framed with guardrails, not live claims", () => {
    expect(agentHubSteps).toHaveLength(4);
    expect(autonomyLevels.map((l) => l.title)).toEqual([
      "Ask me first",
      "Decide & report",
      "Autopilot within limits",
    ]);
    expect(guardrails.join(" ")).toMatch(/Money/);
    expect(guardrails.join(" ")).toMatch(/Irreversible/);
    expect(sampleHubSummary.label).toMatch(/Sample summary/);
    expect(source("src/routes/agent-hub.tsx")).toContain("in development");
  });

  it("homepage links the vision without hiding the demo", () => {
    const home = source("src/routes/index.tsx");
    expect(home).toContain('id="agent-hub"');
    expect(home).toContain("/agent-hub");
    expect(home).toContain("Try the demo");
    expect(source("src/components/site-header.tsx")).toContain("/agent-hub");
  });

  it("waitlist records agent-hub interest source", async () => {
    let body = "";
    const fetchImpl = (async (_url: string, init: RequestInit) => {
      body = String(init.body);
      return new Response(null, { status: 201 });
    }) as typeof fetch;
    const result = await submitWaitlist(
      { name: "Test", email: "test@example.com", audience: "founder", source: "agent-hub" },
      { url: "https://example.supabase.co", publishableKey: "publishable" },
      fetchImpl,
    );
    expect(result.status).toBe("stored");
    expect(JSON.parse(body).source).toBe("agent-hub");
  });
});
