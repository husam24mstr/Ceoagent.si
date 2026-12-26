import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getEngine } from "./engines";

const Input = z.object({
  slug: z.string().min(1).max(80),
  scenario: z
    .string()
    .trim()
    .min(10, "Describe your scenario in at least 10 characters.")
    .max(2000),
});

/** Engine-page recommendation via our own OpenAI key (see ai-provider.ts). */
export const generateRecommendation = createServerFn({ method: "POST" })
  .validator((data: unknown) => Input.parse(data))
  .handler(async ({ data }): Promise<{ text: string } | { error: string }> => {
    const engine = getEngine(data.slug);
    if (!engine) return { error: "Unknown engine." };
    const { generateEngineRecommendation } = await import("./ai-provider");
    const result = await generateEngineRecommendation(engine, data.scenario);
    return result.ok ? { text: result.value } : { error: result.error };
  });
