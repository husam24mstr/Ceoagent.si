import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getEngine } from "./engines";

const Input = z.object({ slug: z.string().min(1).max(80), scenario: z.string().trim().min(10, "Describe your scenario in at least 10 characters.").max(2000) });

export const generateRecommendation = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => Input.parse(data))
  .handler(async ({ data }): Promise<{ text: string } | { error: string }> => {
    const engine = getEngine(data.slug);
    if (!engine) return { error: "Unknown engine." };
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) return { error: "The recommendation service is not configured." };
    const { createOpenAI } = await import("@ai-sdk/openai");
    const { streamText } = await import("ai");
    const provider = createOpenAI({ baseURL: "https://ai.gateway.lovable.dev/v1", apiKey, headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" } });
    try {
      const result = streamText({
        model: provider.responses("openai/gpt-6-astra"),
        maxRetries: 0,
        messages: [
          { role: "system", content: `You are the ${engine.title} engine of CeoAgent.si, a Super Intelligence strategic co-pilot for founders. Focus: ${engine.summary} Primary measure: ${engine.measure}. Write a concise executive recommendation (max 180 words) as: one-line verdict, 3 numbered actions, key risk, and a 30-day metric to watch. Plain text, no markdown headings. Never use the word "AI"; say "SI" if needed.` },
          { role: "user", content: data.scenario },
        ],
        providerOptions: { openai: { store: false, forceReasoning: true, reasoningEffort: "low", reasoningSummary: "auto", include: ["reasoning.encrypted_content"] } },
      });
      const text = (await result.text).trim();
      return text ? { text } : { error: "No recommendation was returned. Try rephrasing your scenario." };
    } catch (err) {
      const status = (err as { statusCode?: number }).statusCode;
      console.error("recommendation failed", status, err);
      if (status === 429) return { error: "Too many requests right now. Please wait a moment and try again." };
      if (status === 402 || status === 403) return { error: "The recommendation service is temporarily unavailable (usage limit reached)." };
      return { error: "The recommendation could not be generated. Please try again." };
    }
  });
