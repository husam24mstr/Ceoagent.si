import { z } from "zod";
import { memoSchema } from "./agent";

/**
 * Agent Hub MVP (BYOK). Client-safe shared module: provider metadata, input
 * schemas, and browser-only key storage helpers.
 *
 * Security model v1: API keys live ONLY in the user's browser localStorage.
 * They are sent per-request over HTTPS to our server function, which proxies
 * the call to the provider and never stores or logs the key. Keys are never
 * written to Supabase or any CeoAgent database.
 */

export const hubProviders = ["openai", "anthropic", "google", "openrouter"] as const;
export type HubProvider = (typeof hubProviders)[number];

export const hubProviderMeta: Record<
  HubProvider,
  { label: string; agentName: string; defaultModel: string; keyHint: string; keyUrl: string }
> = {
  openai: {
    label: "OpenAI",
    agentName: "ChatGPT (OpenAI)",
    defaultModel: "gpt-4o-mini",
    keyHint: "Starts with sk-",
    keyUrl: "https://platform.openai.com/api-keys",
  },
  anthropic: {
    label: "Anthropic",
    agentName: "Claude (Anthropic)",
    defaultModel: "claude-sonnet-4-5",
    keyHint: "Starts with sk-ant-",
    keyUrl: "https://console.anthropic.com/settings/keys",
  },
  google: {
    label: "Google",
    agentName: "Gemini (Google)",
    defaultModel: "gemini-2.5-flash",
    keyHint: "Google AI Studio API key",
    keyUrl: "https://aistudio.google.com/apikey",
  },
  openrouter: {
    label: "OpenRouter",
    agentName: "OpenRouter",
    defaultModel: "openai/gpt-4o-mini",
    keyHint: "Starts with sk-or-",
    keyUrl: "https://openrouter.ai/keys",
  },
};

export type HubConnection = { apiKey: string; model: string };
export type HubConnections = Partial<Record<HubProvider, HubConnection>>;

export const HUB_STORAGE_KEY = "ceoagent.agent-hub.connections.v1";

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function defaultStorage(): StorageLike | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

const connectionSchema = z.object({
  apiKey: z.string().trim().min(8).max(512),
  model: z.string().trim().min(1).max(120),
});

export function loadConnections(storage: StorageLike | null = defaultStorage()): HubConnections {
  if (!storage) return {};
  try {
    const raw = storage.getItem(HUB_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const connections: HubConnections = {};
    for (const provider of hubProviders) {
      const result = connectionSchema.safeParse(parsed[provider]);
      if (result.success) connections[provider] = result.data;
    }
    return connections;
  } catch {
    return {};
  }
}

export function saveConnections(
  connections: HubConnections,
  storage: StorageLike | null = defaultStorage(),
): void {
  if (!storage) return;
  const clean: HubConnections = {};
  for (const provider of hubProviders) {
    const result = connectionSchema.safeParse(connections[provider]);
    if (result.success) clean[provider] = result.data;
  }
  if (Object.keys(clean).length === 0) storage.removeItem(HUB_STORAGE_KEY);
  else storage.setItem(HUB_STORAGE_KEY, JSON.stringify(clean));
}

export function removeConnection(
  connections: HubConnections,
  provider: HubProvider,
  storage: StorageLike | null = defaultStorage(),
): HubConnections {
  const next = { ...connections };
  delete next[provider];
  saveConnections(next, storage);
  return next;
}

/** Masked display: never render a full key back into the page. */
export function maskKey(apiKey: string): string {
  const trimmed = apiKey.trim();
  if (trimmed.length <= 8) return "••••";
  return `${trimmed.slice(0, 4)}••••${trimmed.slice(-4)}`;
}

export const hubAgentSelectionSchema = z.object({
  provider: z.enum(hubProviders),
  apiKey: z.string().trim().min(8, "API key looks too short.").max(512),
  model: z.string().trim().min(1).max(120),
});
export type HubAgentSelection = z.infer<typeof hubAgentSelectionSchema>;

export const hubDelegateInputSchema = z.object({
  goal: z
    .string()
    .trim()
    .min(20, "Describe the goal or decision in at least 20 characters.")
    .max(4000),
  context: z.string().trim().max(2000).optional().default(""),
  agents: z
    .array(hubAgentSelectionSchema)
    .min(1, "Connect and select at least one agent.")
    .max(4)
    .refine(
      (agents) => new Set(agents.map((agent) => agent.provider)).size === agents.length,
      "Each provider can be selected once.",
    ),
});
export type HubDelegateInput = z.infer<typeof hubDelegateInputSchema>;

export type HubAgentResult =
  | {
      provider: HubProvider;
      model: string;
      ok: true;
      answer: string;
      latencyMs: number;
    }
  | {
      provider: HubProvider;
      model: string;
      ok: false;
      error: string;
      code: string;
      latencyMs: number;
    };

export const hubSynthesizeInputSchema = z.object({
  goal: z.string().trim().min(20).max(4000),
  context: z.string().trim().max(2000).optional().default(""),
  synthesizer: hubAgentSelectionSchema,
  answers: z
    .array(
      z.object({
        provider: z.enum(hubProviders),
        model: z.string().trim().min(1).max(120),
        answer: z.string().trim().min(1).max(12000),
      }),
    )
    .min(1)
    .max(4),
});
export type HubSynthesizeInput = z.infer<typeof hubSynthesizeInputSchema>;

/** Decision memo plus the Agent Hub disagreement section. */
export const hubMemoSchema = memoSchema.extend({
  disagreements: z.array(z.string().trim().min(1).max(600)).min(1).max(8),
});
export type HubMemo = z.infer<typeof hubMemoSchema>;

export const hubTestInputSchema = hubAgentSelectionSchema;
export type HubTestInput = z.infer<typeof hubTestInputSchema>;
