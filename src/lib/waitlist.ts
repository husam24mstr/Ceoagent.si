import { z } from "zod";

export const waitlistAudiences = ["founder", "executive", "agency"] as const;

export const waitlistSchema = z.object({
  name: z.string().trim().min(1, "Enter your name or company.").max(150),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  audience: z.enum(waitlistAudiences, { message: "Choose who you are joining as." }),
  source: z.string().trim().min(1).max(50).optional().default("website"),
  // Honeypot: real visitors leave this empty.
  companyWebsite: z.string().max(200).optional().default(""),
});

export type WaitlistInput = z.infer<typeof waitlistSchema>;
export type WaitlistResult =
  { status: "stored" } | { status: "not_configured" } | { status: "error" };

type WaitlistEnv = { url?: string; publishableKey?: string };

export async function submitWaitlist(
  input: unknown,
  env: WaitlistEnv = {
    url: import.meta.env["VITE_SUPABASE_URL"] as string | undefined,
    publishableKey: import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined,
  },
  fetchImpl: typeof fetch = fetch,
): Promise<WaitlistResult> {
  const parsed = waitlistSchema.parse(input);
  if (parsed.companyWebsite) return { status: "stored" };
  if (!env.url || !env.publishableKey) return { status: "not_configured" };
  try {
    const response = await fetchImpl(`${env.url.replace(/\/+$/, "")}/rest/v1/waitlist_signups`, {
      method: "POST",
      headers: {
        apikey: env.publishableKey,
        Authorization: `Bearer ${env.publishableKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: parsed.name,
        email: parsed.email,
        audience: parsed.audience,
        source: parsed.source,
      }),
    });
    return response.ok ? { status: "stored" } : { status: "error" };
  } catch {
    return { status: "error" };
  }
}
