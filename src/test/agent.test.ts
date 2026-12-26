import { describe, expect, it, vi } from "vitest";
import {
  canGenerate,
  effectivePlan,
  memoInputSchema,
  memoToMarkdown,
  planLimits,
  remainingMemos,
  samplePrompts,
  startOfMonthISO,
  type DecisionMemo,
} from "@/lib/agent";
import { generateDecisionMemo, generateEngineRecommendation } from "@/lib/ai-provider";

const validInput = samplePrompts[0]!.input;

const validMemo: DecisionMemo = {
  title: "Wait one quarter, sell first",
  verdict: "Delay the hires until pipeline coverage is proven.",
  why: ["Founder-led sales still convert best"],
  actions7Days: ["Define rep scorecard"],
  actions30Days: ["Build pipeline coverage report"],
  actions90Days: ["Hire first rep if coverage holds"],
  risks: [{ risk: "Pipeline stalls", mitigation: "Weekly pipeline review" }],
  metrics: ["Pipeline coverage >= 3x"],
  openQuestions: ["What is current win rate?"],
};

describe("memo input validation", () => {
  it("accepts a complete sample prompt", () => {
    expect(memoInputSchema.safeParse(validInput).success).toBe(true);
  });
  it("rejects a too-short situation", () => {
    expect(memoInputSchema.safeParse({ ...validInput, situation: "hire?" }).success).toBe(false);
  });
  it("rejects an unknown mode and audience", () => {
    expect(memoInputSchema.safeParse({ ...validInput, mode: "nope" }).success).toBe(false);
    expect(memoInputSchema.safeParse({ ...validInput, audience: "investor" }).success).toBe(false);
  });
  it("defaults numbers to empty", () => {
    const { numbers: _numbers, ...rest } = validInput;
    expect(memoInputSchema.parse(rest).numbers).toBe("");
  });
});

describe("plan limits", () => {
  it("matches the published limits", () => {
    expect(planLimits).toEqual({ free: 3, starter: 30, pro: 150, enterprise: 500 });
  });
  it("blocks generation at the limit", () => {
    expect(canGenerate("free", 2)).toBe(true);
    expect(canGenerate("free", 3)).toBe(false);
    expect(canGenerate("pro", 149)).toBe(true);
    expect(canGenerate("pro", 150)).toBe(false);
    expect(remainingMemos("starter", 31)).toBe(0);
  });
  it("only grants paid plans for live subscriptions", () => {
    expect(effectivePlan("pro", "active")).toBe("pro");
    expect(effectivePlan("pro", "trialing")).toBe("pro");
    expect(effectivePlan("pro", "canceled")).toBe("free");
    expect(effectivePlan("pro", "past_due")).toBe("free");
    expect(effectivePlan(undefined, undefined)).toBe("free");
    expect(effectivePlan("gold", "active")).toBe("free");
  });
  it("counts usage from the first of the UTC month", () => {
    expect(startOfMonthISO(new Date("2026-12-26T10:00:00Z"))).toBe("2026-12-01T00:00:00.000Z");
  });
});

describe("memo markdown", () => {
  it("includes every required section", () => {
    const markdown = memoToMarkdown(validMemo, validInput);
    for (const heading of [
      "## Verdict",
      "## Why",
      "## Actions — next 7 days",
      "## Actions — next 30 days",
      "## Actions — next 90 days",
      "## Risks & mitigations",
      "## Metrics to watch",
      "## Open questions",
    ]) {
      expect(markdown).toContain(heading);
    }
  });
});

describe("OpenAI provider", () => {
  it("returns an honest not-configured error without an API key", async () => {
    const fetchImpl = vi.fn();
    const result = await generateDecisionMemo(validInput, {}, fetchImpl as unknown as typeof fetch);
    expect(result).toMatchObject({ ok: false, code: "not_configured" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
  it("parses and validates a structured memo from the provider", async () => {
    const fetchImpl = vi.fn(async () =>
      Response.json({ choices: [{ message: { content: JSON.stringify(validMemo) } }] }),
    );
    const result = await generateDecisionMemo(
      validInput,
      { apiKey: "test-key" },
      fetchImpl as unknown as typeof fetch,
    );
    expect(result).toEqual({ ok: true, value: validMemo });
    const [url, init] = fetchImpl.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.openai.com/v1/chat/completions");
    expect(JSON.parse(String(init.body)).model).toBe("gpt-4o-mini");
  });
  it("rejects malformed provider output instead of faking a memo", async () => {
    const fetchImpl = vi.fn(async () =>
      Response.json({ choices: [{ message: { content: '{"title":"x"}' } }] }),
    );
    const result = await generateDecisionMemo(
      validInput,
      { apiKey: "test-key" },
      fetchImpl as unknown as typeof fetch,
    );
    expect(result).toMatchObject({ ok: false, code: "invalid_output" });
  });
  it("maps provider rate limits cleanly", async () => {
    const fetchImpl = vi.fn(async () => new Response("slow down", { status: 429 }));
    const result = await generateEngineRecommendation(
      { title: "KPI Review", summary: "s", measure: "m" },
      "a long enough scenario",
      { apiKey: "test-key" },
      fetchImpl as unknown as typeof fetch,
    );
    expect(result).toMatchObject({ ok: false, code: "rate_limited" });
  });
});
