import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import {
  HUB_STORAGE_KEY,
  hubDelegateInputSchema,
  hubMemoSchema,
  loadConnections,
  maskKey,
  removeConnection,
  saveConnections,
} from "@/lib/agent-hub";
import {
  buildChatRequest,
  buildSynthesisPrompt,
  callHubProvider,
  delegateToAgents,
  parseChatResponse,
  synthesizeHubMemo,
  testHubConnection,
} from "@/lib/agent-hub-provider";

const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

function fakeStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => void map.set(key, value),
    removeItem: (key: string) => void map.delete(key),
    map,
  };
}

const openai = { provider: "openai" as const, apiKey: "sk-test-openai-key", model: "gpt-4o-mini" };
const anthropic = {
  provider: "anthropic" as const,
  apiKey: "sk-ant-test-key",
  model: "claude-sonnet-4-5",
};

describe("BYOK key storage (browser only)", () => {
  it("saves, loads, masks and removes connections in local storage", () => {
    const storage = fakeStorage();
    saveConnections({ openai: { apiKey: openai.apiKey, model: openai.model } }, storage);
    expect(storage.map.has(HUB_STORAGE_KEY)).toBe(true);
    expect(loadConnections(storage)).toEqual({
      openai: { apiKey: openai.apiKey, model: openai.model },
    });
    expect(maskKey(openai.apiKey)).not.toContain("test-openai");
    expect(maskKey(openai.apiKey)).toContain("••••");
    const next = removeConnection(loadConnections(storage), "openai", storage);
    expect(next).toEqual({});
    expect(storage.map.has(HUB_STORAGE_KEY)).toBe(false);
  });

  it("drops malformed stored connections", () => {
    const storage = fakeStorage();
    storage.setItem(HUB_STORAGE_KEY, JSON.stringify({ openai: { apiKey: "x" }, bogus: 1 }));
    expect(loadConnections(storage)).toEqual({});
  });

  it("server functions never persist keys to the database", () => {
    const functions = source("src/lib/agent-hub.functions.ts");
    expect(functions).toContain("requireSupabaseAuth");
    // Saved input records providers/models only — no apiKey field in the insert.
    const insert = functions.slice(functions.indexOf(".insert("));
    expect(insert).not.toContain("apiKey");
    const provider = source("src/lib/agent-hub-provider.ts");
    expect(provider).not.toMatch(/console\.(log|error|warn)/);
  });
});

describe("provider request builders and parsers", () => {
  it("builds OpenAI/OpenRouter chat requests with bearer auth", () => {
    const req = buildChatRequest(openai, "sys", "user", { json: true });
    expect(req.url).toBe("https://api.openai.com/v1/chat/completions");
    expect(req.headers["Authorization"]).toBe(`Bearer ${openai.apiKey}`);
    expect(req.body).toMatchObject({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
    });
    const router = buildChatRequest(
      { provider: "openrouter", apiKey: "sk-or-test", model: "openai/gpt-4o-mini" },
      "sys",
      "user",
    );
    expect(router.url).toBe("https://openrouter.ai/api/v1/chat/completions");
  });

  it("builds Anthropic and Gemini requests with their own auth headers", () => {
    const claudeReq = buildChatRequest(anthropic, "sys", "user");
    expect(claudeReq.url).toBe("https://api.anthropic.com/v1/messages");
    expect(claudeReq.headers["x-api-key"]).toBe(anthropic.apiKey);
    expect(claudeReq.body).toMatchObject({ system: "sys", model: "claude-sonnet-4-5" });
    const gemini = buildChatRequest(
      { provider: "google", apiKey: "goog-test-key", model: "gemini-2.5-flash" },
      "sys",
      "user",
      { json: true },
    );
    expect(gemini.url).toContain("gemini-2.5-flash:generateContent");
    expect(gemini.headers["x-goog-api-key"]).toBe("goog-test-key");
    expect(gemini.url).not.toContain("goog-test-key");
  });

  it("parses each provider's answer shape", () => {
    expect(parseChatResponse("openai", { choices: [{ message: { content: " hi " } }] })).toBe("hi");
    expect(parseChatResponse("anthropic", { content: [{ type: "text", text: "hello" }] })).toBe(
      "hello",
    );
    expect(
      parseChatResponse("google", {
        candidates: [{ content: { parts: [{ text: "a" }, { text: "b" }] } }],
      }),
    ).toBe("ab");
    expect(parseChatResponse("openai", null)).toBe("");
  });
});

describe("delegate + synthesize with mocked fetch", () => {
  it("runs agents in parallel and reports per-agent honest errors", async () => {
    const fetchImpl = vi.fn(async (url: string) => {
      if (String(url).includes("anthropic")) return new Response("no", { status: 401 });
      return Response.json({ choices: [{ message: { content: "Raise prices." } }] });
    }) as unknown as typeof fetch;
    const results = await delegateToAgents(
      {
        goal: "Should we raise prices 20% this quarter or wait?",
        context: "",
        agents: [openai, anthropic],
      },
      fetchImpl,
    );
    expect(results).toHaveLength(2);
    expect(results[0]).toMatchObject({ provider: "openai", ok: true, answer: "Raise prices." });
    expect(results[1]).toMatchObject({ provider: "anthropic", ok: false, code: "invalid_key" });
    if (!results[1]!.ok) expect(results[1]!.error).toMatch(/rejected this API key/);
  });

  it("maps rate limits honestly", async () => {
    const fetchImpl = (async () =>
      new Response("slow", { status: 429 })) as unknown as typeof fetch;
    const result = await callHubProvider(openai, "s", "u", {}, fetchImpl);
    expect(result).toMatchObject({ ok: false, code: "rate_limited" });
  });

  it("tests a connection with a cheap authenticated call", async () => {
    const fetchImpl = vi.fn(async () => Response.json({ data: [] })) as unknown as typeof fetch;
    await expect(testHubConnection(openai, fetchImpl)).resolves.toEqual({ ok: true });
    expect(String((fetchImpl as ReturnType<typeof vi.fn>).mock.calls[0]![0])).toContain(
      "/v1/models",
    );
  });

  it("synthesizes a memo with disagreements and validates the schema", async () => {
    const memo = {
      title: "Raise prices now",
      verdict: "Raise 20% for new clients first.",
      why: ["Margins are squeezed"],
      actions7Days: ["Draft new pricing page"],
      actions30Days: ["Roll out to new clients"],
      actions90Days: ["Review churn"],
      risks: [{ risk: "Churn", mitigation: "Grandfather existing clients" }],
      metrics: ["Churn < 5%"],
      openQuestions: ["Price elasticity?"],
      disagreements: ["Claude said wait, ChatGPT said raise now — resolve with a pricing test."],
    };
    expect(hubMemoSchema.safeParse(memo).success).toBe(true);
    const fetchImpl = (async () =>
      Response.json({
        choices: [{ message: { content: JSON.stringify(memo) } }],
      })) as unknown as typeof fetch;
    const result = await synthesizeHubMemo(
      {
        goal: "Should we raise prices 20% this quarter or wait?",
        context: "",
        synthesizer: openai,
        answers: [{ provider: "openai", model: "gpt-4o-mini", answer: "Raise now." }],
      },
      fetchImpl,
    );
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value.disagreements).toHaveLength(1);
    const prompt = buildSynthesisPrompt({
      goal: "Should we raise prices 20% this quarter or wait?",
      context: "",
      synthesizer: openai,
      answers: [{ provider: "anthropic", model: "claude-sonnet-4-5", answer: "Wait." }],
    });
    expect(prompt.system).toContain("disagreements");
    expect(prompt.user).toContain("Claude (Anthropic)");
  });

  it("rejects duplicate providers and short goals", () => {
    expect(hubDelegateInputSchema.safeParse({ goal: "short", agents: [openai] }).success).toBe(
      false,
    );
    expect(
      hubDelegateInputSchema.safeParse({
        goal: "Should we raise prices 20% this quarter or wait?",
        agents: [openai, openai],
      }).success,
    ).toBe(false);
  });
});

describe("Agent Hub surfaces", () => {
  it("/app mounts the panel and /agent-hub distinguishes live MVP from Coming Soon", () => {
    expect(source("src/routes/app.tsx")).toContain("AgentHubPanel");
    const page = source("src/routes/agent-hub.tsx");
    expect(page).toContain("Early access live");
    expect(page).toContain("your own API keys");
    expect(page).toContain("keys stay on your device");
    expect(page).toContain("Coming Soon");
    expect(page).toContain("/signup");
    expect(page).not.toMatch(/\$(19|29|59|99)\b/);
    const panel = source("src/components/agent-hub-panel.tsx");
    expect(panel).toContain("never saved in our database");
    expect(panel).toContain("Where your agents disagreed".length ? "Synthesize decision memo" : "");
    expect(source("src/components/memo-result.tsx")).toContain("Where your agents disagreed");
  });
});
