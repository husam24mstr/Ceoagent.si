import {
  hubMemoSchema,
  hubProviderMeta,
  type HubAgentResult,
  type HubAgentSelection,
  type HubDelegateInput,
  type HubMemo,
  type HubSynthesizeInput,
} from "./agent-hub";

/**
 * Server-side BYOK provider proxy. Imported dynamically inside server
 * function handlers only. The user's API key is used for the single outbound
 * HTTPS call to their provider and is never stored or logged here.
 */

export type HubProviderResult =
  { ok: true; value: string } | { ok: false; error: string; code: string };

const TIMEOUT_MS = 60_000;
const TEST_TIMEOUT_MS = 15_000;

function errorForStatus(providerLabel: string, status: number): HubProviderResult {
  if (status === 401 || status === 403) {
    return {
      ok: false,
      code: "invalid_key",
      error: `${providerLabel} rejected this API key. Check the key and that it has API access.`,
    };
  }
  if (status === 429) {
    return {
      ok: false,
      code: "rate_limited",
      error: `${providerLabel} rate limit or quota reached on your key. Check your provider billing/limits and try again.`,
    };
  }
  if (status === 400 || status === 404) {
    return {
      ok: false,
      code: "provider_error",
      error: `${providerLabel} rejected the request — the model name may be wrong or unavailable on your key.`,
    };
  }
  return {
    ok: false,
    code: "provider_error",
    error: `${providerLabel} returned an error (${status}). Please try again.`,
  };
}

async function fetchWithTimeout(
  fetchImpl: typeof fetch,
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  return fetchImpl(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
}

function isTimeout(error: unknown): boolean {
  return error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
}

type ChatRequest = { url: string; headers: Record<string, string>; body: unknown };

export function buildChatRequest(
  selection: HubAgentSelection,
  system: string,
  user: string,
  options: { json?: boolean; maxTokens?: number } = {},
): ChatRequest {
  const maxTokens = options.maxTokens ?? 1200;
  switch (selection.provider) {
    case "openai":
      return {
        url: "https://api.openai.com/v1/chat/completions",
        headers: {
          Authorization: `Bearer ${selection.apiKey}`,
          "Content-Type": "application/json",
        },
        body: {
          model: selection.model,
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
          temperature: 0.4,
          max_tokens: maxTokens,
          ...(options.json ? { response_format: { type: "json_object" } } : {}),
        },
      };
    case "openrouter":
      return {
        url: "https://openrouter.ai/api/v1/chat/completions",
        headers: {
          Authorization: `Bearer ${selection.apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://www.ceoagent.si",
          "X-Title": "CeoAgent",
        },
        body: {
          model: selection.model,
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
          temperature: 0.4,
          max_tokens: maxTokens,
          ...(options.json ? { response_format: { type: "json_object" } } : {}),
        },
      };
    case "anthropic":
      return {
        url: "https://api.anthropic.com/v1/messages",
        headers: {
          "x-api-key": selection.apiKey,
          "anthropic-version": "2023-06-01",
          "Content-Type": "application/json",
        },
        body: {
          model: selection.model,
          system,
          messages: [{ role: "user", content: user }],
          temperature: 0.4,
          max_tokens: maxTokens,
        },
      };
    case "google":
      return {
        url: `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selection.model)}:generateContent`,
        headers: {
          "x-goog-api-key": selection.apiKey,
          "Content-Type": "application/json",
        },
        body: {
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: "user", parts: [{ text: user }] }],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: maxTokens,
            ...(options.json ? { responseMimeType: "application/json" } : {}),
          },
        },
      };
  }
}

export function parseChatResponse(
  provider: HubAgentSelection["provider"],
  payload: unknown,
): string {
  const data = payload as Record<string, unknown> | null;
  if (!data) return "";
  if (provider === "openai" || provider === "openrouter") {
    const choices = data["choices"] as { message?: { content?: string } }[] | undefined;
    return choices?.[0]?.message?.content?.trim() ?? "";
  }
  if (provider === "anthropic") {
    const content = data["content"] as { type?: string; text?: string }[] | undefined;
    return (content ?? [])
      .filter((block) => block.type === "text" && block.text)
      .map((block) => block.text)
      .join("\n")
      .trim();
  }
  const candidates = data["candidates"] as
    { content?: { parts?: { text?: string }[] } }[] | undefined;
  return (candidates?.[0]?.content?.parts ?? [])
    .map((part) => part.text ?? "")
    .join("")
    .trim();
}

export async function callHubProvider(
  selection: HubAgentSelection,
  system: string,
  user: string,
  options: { json?: boolean; maxTokens?: number; timeoutMs?: number } = {},
  fetchImpl: typeof fetch = fetch,
): Promise<HubProviderResult> {
  const label = hubProviderMeta[selection.provider].label;
  const request = buildChatRequest(selection, system, user, options);
  let response: Response;
  try {
    response = await fetchWithTimeout(
      fetchImpl,
      request.url,
      { method: "POST", headers: request.headers, body: JSON.stringify(request.body) },
      options.timeoutMs ?? TIMEOUT_MS,
    );
  } catch (error) {
    return isTimeout(error)
      ? {
          ok: false,
          code: "timeout",
          error: `${label} did not answer in time. Try again or pick a faster model.`,
        }
      : {
          ok: false,
          code: "provider_error",
          error: `Could not reach ${label}. Please try again.`,
        };
  }
  if (!response.ok) return errorForStatus(label, response.status);
  const payload = await response.json().catch(() => null);
  const text = parseChatResponse(selection.provider, payload);
  if (!text) {
    return {
      ok: false,
      code: "invalid_output",
      error: `${label} returned an empty answer. Please try again.`,
    };
  }
  return { ok: true, value: text };
}

const TEST_ENDPOINTS: Record<
  HubAgentSelection["provider"],
  (selection: HubAgentSelection) => { url: string; headers: Record<string, string> }
> = {
  openai: (s) => ({
    url: "https://api.openai.com/v1/models",
    headers: { Authorization: `Bearer ${s.apiKey}` },
  }),
  openrouter: (s) => ({
    url: "https://openrouter.ai/api/v1/auth/key",
    headers: { Authorization: `Bearer ${s.apiKey}` },
  }),
  anthropic: (s) => ({
    url: "https://api.anthropic.com/v1/models",
    headers: { "x-api-key": s.apiKey, "anthropic-version": "2023-06-01" },
  }),
  google: (s) => ({
    url: "https://generativelanguage.googleapis.com/v1beta/models",
    headers: { "x-goog-api-key": s.apiKey },
  }),
};

/** Cheap authenticated call to verify a key without spending generation tokens. */
export async function testHubConnection(
  selection: HubAgentSelection,
  fetchImpl: typeof fetch = fetch,
): Promise<{ ok: true } | { ok: false; error: string; code: string }> {
  const label = hubProviderMeta[selection.provider].label;
  const endpoint = TEST_ENDPOINTS[selection.provider](selection);
  try {
    const response = await fetchWithTimeout(
      fetchImpl,
      endpoint.url,
      { method: "GET", headers: endpoint.headers },
      TEST_TIMEOUT_MS,
    );
    if (response.ok) return { ok: true };
    const mapped = errorForStatus(label, response.status);
    return mapped.ok ? { ok: true } : mapped;
  } catch (error) {
    return isTimeout(error)
      ? { ok: false, code: "timeout", error: `${label} did not answer in time.` }
      : { ok: false, code: "provider_error", error: `Could not reach ${label}.` };
  }
}

const DELEGATE_SYSTEM = [
  "You are one of the user's connected agents inside CeoAgent, the CEO of their agents.",
  "Answer the delegated goal directly and decisively: your recommendation, the reasoning, concrete next actions, and the key risk.",
  "Base it only on what the user provided; state assumptions, never invent company facts or statistics.",
  "Be concise and specific (max ~350 words). Plain text with short headings is fine.",
].join("\n");

export async function delegateToAgents(
  input: HubDelegateInput,
  fetchImpl: typeof fetch = fetch,
): Promise<HubAgentResult[]> {
  const user = [
    `Goal / decision: ${input.goal}`,
    input.context ? `Context / numbers: ${input.context}` : "Context / numbers: not provided",
  ].join("\n");
  return Promise.all(
    input.agents.map(async (selection): Promise<HubAgentResult> => {
      const started = Date.now();
      const result = await callHubProvider(selection, DELEGATE_SYSTEM, user, {}, fetchImpl);
      const latencyMs = Date.now() - started;
      return result.ok
        ? {
            provider: selection.provider,
            model: selection.model,
            ok: true,
            answer: result.value,
            latencyMs,
          }
        : {
            provider: selection.provider,
            model: selection.model,
            ok: false,
            error: result.error,
            code: result.code,
            latencyMs,
          };
    }),
  );
}

export function buildSynthesisPrompt(input: HubSynthesizeInput): { system: string; user: string } {
  const system = [
    "You are CeoAgent, the CEO of the user's agents. Several connected agents answered the same goal.",
    "Synthesize ONE decisive decision memo. Where agents agree, say so briefly; where they disagree, surface it explicitly — disagreements are where the user should look.",
    "Base it only on the goal and the agents' answers; never invent company facts or statistics.",
    "Reply with a single JSON object, no markdown fences, with exactly these keys:",
    '"title" (short string), "verdict" (2-4 sentences, clear recommendation),',
    '"why" (3-5 strings), "actions7Days" (2-4), "actions30Days" (2-4), "actions90Days" (2-4),',
    '"risks" (2-4 objects {"risk","mitigation"}), "metrics" (3-5), "openQuestions" (2-4),',
    '"disagreements" (1-5 strings: where the agents disagreed and what would resolve it; if they fully agreed, one string saying so).',
  ].join("\n");
  const answers = input.answers
    .map(
      (answer) =>
        `--- ${hubProviderMeta[answer.provider].agentName} (${answer.model}) ---\n${answer.answer}`,
    )
    .join("\n\n");
  const user = [
    `Goal / decision: ${input.goal}`,
    input.context ? `Context / numbers: ${input.context}` : "Context / numbers: not provided",
    "",
    "Agent answers:",
    answers,
  ].join("\n");
  return { system, user };
}

export async function synthesizeHubMemo(
  input: HubSynthesizeInput,
  fetchImpl: typeof fetch = fetch,
): Promise<{ ok: true; value: HubMemo } | { ok: false; error: string; code: string }> {
  const { system, user } = buildSynthesisPrompt(input);
  const result = await callHubProvider(
    input.synthesizer,
    system,
    user,
    { json: true, maxTokens: 2000 },
    fetchImpl,
  );
  if (!result.ok) return result;
  const jsonText = result.value.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    return {
      ok: false,
      code: "invalid_output",
      error: "The synthesizing agent returned an unreadable memo. Please try again.",
    };
  }
  const memo = hubMemoSchema.safeParse(parsed);
  if (!memo.success) {
    return {
      ok: false,
      code: "invalid_output",
      error: "The synthesizing agent returned an incomplete memo. Please try again.",
    };
  }
  return { ok: true, value: memo.data };
}
