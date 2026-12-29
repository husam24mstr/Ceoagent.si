import { z } from "zod";

export const offerCurrencies = ["USD", "EUR"] as const;

const optionalAmount = z.preprocess(
  (value) => {
    if (value === null || value === undefined) return undefined;
    if (typeof value === "string") {
      const trimmed = value.trim().replace(/,/g, "");
      if (!trimmed) return undefined;
      return Number(trimmed);
    }
    return value;
  },
  z
    .number({ message: "Enter a valid offer amount, or leave it blank." })
    .finite("Enter a valid offer amount, or leave it blank.")
    .positive("Offer amount must be greater than zero.")
    .max(1_000_000_000, "Offer amount is too large.")
    .optional(),
);

export const domainOfferSchema = z.object({
  name: z.string().trim().min(1, "Enter your name or company.").max(150),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  offerAmount: optionalAmount,
  currency: z.enum(offerCurrencies, { message: "Choose a currency." }).default("USD"),
  message: z.string().trim().max(2000).optional().default(""),
  source: z.string().trim().min(1).max(50).optional().default("website"),
  // Honeypot: real visitors leave this empty.
  companyWebsite: z.string().max(200).optional().default(""),
});

export type DomainOfferInput = z.infer<typeof domainOfferSchema>;
export type DomainOfferResult =
  { status: "stored" } | { status: "not_configured" } | { status: "error" };

type DomainOfferEnv = { url?: string; publishableKey?: string };

export async function submitDomainOffer(
  input: unknown,
  env: DomainOfferEnv = {
    url: import.meta.env["VITE_SUPABASE_URL"] as string | undefined,
    publishableKey: import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined,
  },
  fetchImpl: typeof fetch = fetch,
): Promise<DomainOfferResult> {
  const parsed = domainOfferSchema.parse(input);
  if (parsed.companyWebsite) return { status: "stored" };
  if (!env.url || !env.publishableKey) return { status: "not_configured" };
  try {
    const response = await fetchImpl(`${env.url.replace(/\/+$/, "")}/rest/v1/domain_offers`, {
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
        offer_amount: parsed.offerAmount ?? null,
        currency: parsed.currency,
        message: parsed.message || null,
        source: parsed.source,
      }),
    });
    return response.ok ? { status: "stored" } : { status: "error" };
  } catch {
    return { status: "error" };
  }
}
