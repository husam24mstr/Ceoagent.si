import { agentModes, audienceLabels, memoSchema, type DecisionMemo, type MemoInput } from "./agent";

/**
 * Direct OpenAI provider (no gateway). Server-side only: imported dynamically
 * inside server-function handlers so the API key never reaches the browser.
 * Returns honest not-configured / provider errors instead of fake output.
 */

export type ProviderEnv = { apiKey?: string | undefined; model?: string | undefined };
export type ProviderResult<T> =
  | { ok: true; value: T }
  | {
      ok: false;
      error: string;
      code: "not_configured" | "rate_limited" | "provider_error" | "invalid_output";
    };

export const DEFAULT_OPENAI_MODEL = "gpt-4o-mini";
const OPENAI_CHAT_URL = "https://api.openai.com/v1/chat/completions";

export function providerEnvFromProcess(): ProviderEnv {
  return {
    apiKey: process.env["OPENAI_API_KEY"],
    model: process.env["OPENAI_MODEL"],
  };
}

async function chatCompletion(
  env: ProviderEnv,
  messages: { role: "system" | "user"; content: string }[],
  options: { json?: boolean; maxTokens?: number },
  fetchImpl: typeof fetch,
): Promise<ProviderResult<string>> {
  if (!env.apiKey) {
    return {
      ok: false,
      code: "not_configured",
      error:
        "The agent is not configured yet: OPENAI_API_KEY is missing on the server. Add it in Vercel environment variables and redeploy.",
    };
  }
  let response: Response;
  try {
    response = await fetchImpl(OPENAI_CHAT_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: env.model?.trim() || DEFAULT_OPENAI_MODEL,
        messages,
        temperature: 0.4,
        max_tokens: options.maxTokens ?? 1800,
        ...(options.json ? { response_format: { type: "json_object" } } : {}),
      }),
    });
  } catch {
    return {
      ok: false,
      code: "provider_error",
      error: "The agent could not reach the AI provider. Please try again.",
    };
  }
  if (response.status === 429) {
    return {
      ok: false,
      code: "rate_limited",
      error: "Too many requests right now. Please wait a moment and try again.",
    };
  }
  if (!response.ok) {
    console.error("OpenAI request failed", response.status);
    return {
      ok: false,
      code: "provider_error",
      error:
        response.status === 401 || response.status === 403
          ? "The agent's AI provider key was rejected. Check OPENAI_API_KEY on the server."
          : "The agent could not generate a memo. Please try again.",
    };
  }
  const payload = (await response.json().catch(() => null)) as {
    choices?: { message?: { content?: string } }[];
  } | null;
  const content = payload?.choices?.[0]?.message?.content?.trim();
  if (!content) {
    return {
      ok: false,
      code: "invalid_output",
      error: "The agent returned an empty memo. Please try again.",
    };
  }
  return { ok: true, value: content };
}

export async function generateDecisionMemo(
  input: MemoInput,
  env: ProviderEnv = providerEnvFromProcess(),
  fetchImpl: typeof fetch = fetch,
): Promise<ProviderResult<DecisionMemo>> {
  const mode = agentModes.find((entry) => entry.slug === input.mode);
  const system = [
    "You are CeoAgent.si, an AI chief of staff for founders, SMB executives, and agencies.",
    `Mode: ${mode?.title ?? "General decision"} — ${mode?.summary ?? ""}`,
    "Write a decisive, practical decision memo based only on what the user provided. State assumptions where numbers are missing; never invent company facts, market data, or statistics.",
    "Reply with a single JSON object, no markdown fences, with exactly these keys:",
    '"title" (short string), "verdict" (2-4 sentences, a clear recommendation),',
    '"why" (array of 3-5 short strings), "actions7Days" (array of 2-4 concrete actions),',
    '"actions30Days" (array of 2-4), "actions90Days" (array of 2-4),',
    '"risks" (array of 2-4 objects {"risk": string, "mitigation": string}),',
    '"metrics" (array of 3-5 metrics to watch, with a target or threshold where sensible),',
    '"openQuestions" (array of 2-4 questions whose answers would change the decision).',
  ].join("\n");
  const user = [
    `Who is deciding: ${audienceLabels[input.audience]}`,
    `Company / context: ${input.company}`,
    `Decision or situation: ${input.situation}`,
    input.numbers ? `Key numbers: ${input.numbers}` : "Key numbers: not provided",
    `Time horizon: ${input.horizon}`,
  ].join("\n");

  const result = await chatCompletion(
    env,
    [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    { json: true, maxTokens: 1800 },
    fetchImpl,
  );
  if (!result.ok) return result;
  let parsed: unknown;
  try {
    parsed = JSON.parse(result.value);
  } catch {
    return {
      ok: false,
      code: "invalid_output",
      error: "The agent returned an unreadable memo. Please try again.",
    };
  }
  const memo = memoSchema.safeParse(parsed);
  if (!memo.success) {
    return {
      ok: false,
      code: "invalid_output",
      error: "The agent returned an incomplete memo. Please try again.",
    };
  }
  return { ok: true, value: memo.data };
}

/** Short engine-page recommendation, same provider. */
export async function generateEngineRecommendation(
  engine: { title: string; summary: string; measure: string },
  scenario: string,
  env: ProviderEnv = providerEnvFromProcess(),
  fetchImpl: typeof fetch = fetch,
): Promise<ProviderResult<string>> {
  return chatCompletion(
    env,
    [
      {
        role: "system",
        content: `You are the ${engine.title} engine of CeoAgent.si, an AI chief of staff for founders, executives, and agencies. Focus: ${engine.summary} Primary measure: ${engine.measure}. Write a concise executive recommendation (max 180 words) as: one-line verdict, 3 numbered actions, key risk, and a 30-day metric to watch. Plain text, no markdown headings. Base it only on the scenario given; do not invent company facts.`,
      },
      { role: "user", content: scenario },
    ],
    { maxTokens: 500 },
    fetchImpl,
  );
}
