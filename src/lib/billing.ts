import { normalizePlan, type Plan } from "./agent";

/**
 * Stripe billing via the REST API with fetch (no SDK dependency).
 * Server-side only. Secrets come from env; nothing here is safe to expose
 * except plan names.
 */

export type PaidPlan = Exclude<Plan, "free">;
export const paidPlans: PaidPlan[] = ["starter", "pro", "enterprise"];

export const stripePriceEnv: Record<PaidPlan, string> = {
  starter: "STRIPE_PRICE_STARTER",
  pro: "STRIPE_PRICE_PRO",
  enterprise: "STRIPE_PRICE_ENTERPRISE",
};

export type BillingEnv = {
  secretKey?: string | undefined;
  prices: Partial<Record<PaidPlan, string | undefined>>;
  siteUrl?: string | undefined;
};

export function billingEnvFromProcess(): BillingEnv {
  return {
    secretKey: process.env["STRIPE_SECRET_KEY"],
    prices: {
      starter: process.env[stripePriceEnv.starter],
      pro: process.env[stripePriceEnv.pro],
      enterprise: process.env[stripePriceEnv.enterprise],
    },
    siteUrl: process.env["SITE_URL"],
  };
}

export type CheckoutResult =
  | { ok: true; url: string }
  | { ok: false; error: string; code: "not_configured" | "provider_error" };

export async function createCheckoutSession(
  args: { plan: PaidPlan; userId: string; email?: string; origin: string },
  env: BillingEnv = billingEnvFromProcess(),
  fetchImpl: typeof fetch = fetch,
): Promise<CheckoutResult> {
  const priceId = env.prices[args.plan];
  if (!env.secretKey || !priceId) {
    return {
      ok: false,
      code: "not_configured",
      error: `Billing is not configured yet: set STRIPE_SECRET_KEY and ${stripePriceEnv[args.plan]} in Vercel environment variables and redeploy.`,
    };
  }
  const base = (env.siteUrl?.trim() || args.origin).replace(/\/+$/, "");
  const form = new URLSearchParams({
    mode: "subscription",
    "line_items[0][price]": priceId,
    "line_items[0][quantity]": "1",
    success_url: `${base}/app?checkout=success`,
    cancel_url: `${base}/app?checkout=cancel`,
    client_reference_id: args.userId,
    "metadata[user_id]": args.userId,
    "metadata[plan]": args.plan,
    "subscription_data[metadata][user_id]": args.userId,
    "subscription_data[metadata][plan]": args.plan,
  });
  if (args.email) form.set("customer_email", args.email);

  let response: Response;
  try {
    response = await fetchImpl("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });
  } catch {
    return {
      ok: false,
      code: "provider_error",
      error: "Could not reach Stripe. Please try again.",
    };
  }
  const payload = (await response.json().catch(() => null)) as { url?: string } | null;
  if (!response.ok || !payload?.url) {
    console.error("Stripe checkout session failed", response.status);
    return {
      ok: false,
      code: "provider_error",
      error: "Stripe could not start checkout. Please try again.",
    };
  }
  return { ok: true, url: payload.url };
}

/** Verify a Stripe webhook signature header (`t=...,v1=...`) via HMAC-SHA256. */
export async function verifyStripeSignature(
  payload: string,
  signatureHeader: string | null,
  secret: string,
  toleranceSeconds = 300,
  nowSeconds: number = Math.floor(Date.now() / 1000),
): Promise<boolean> {
  if (!signatureHeader || !secret) return false;
  const parts = new Map<string, string[]>();
  for (const piece of signatureHeader.split(",")) {
    const [key, value] = piece.split("=", 2);
    if (key && value) parts.set(key.trim(), [...(parts.get(key.trim()) ?? []), value.trim()]);
  }
  const timestamp = Number(parts.get("t")?.[0]);
  const signatures = parts.get("v1") ?? [];
  if (!Number.isFinite(timestamp) || signatures.length === 0) return false;
  if (Math.abs(nowSeconds - timestamp) > toleranceSeconds) return false;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign("HMAC", key, encoder.encode(`${timestamp}.${payload}`));
  const expected = [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  return signatures.some((signature) => timingSafeEqual(signature, expected));
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export type SubscriptionRow = {
  user_id: string;
  plan: Plan;
  status: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  current_period_end: string | null;
  updated_at: string;
};

type StripeObject = Record<string, unknown>;
const str = (value: unknown): string | null => (typeof value === "string" && value ? value : null);

/**
 * Map a verified Stripe event to a subscriptions-table upsert, or null when
 * the event is not one we act on / lacks the user metadata we set at checkout.
 */
export function subscriptionRowFromEvent(event: unknown): SubscriptionRow | null {
  const evt = event as { type?: string; data?: { object?: StripeObject } } | null;
  const object = evt?.data?.object;
  if (!evt?.type || !object) return null;
  const metadata = (object["metadata"] ?? {}) as StripeObject;
  const userId = str(metadata["user_id"]) ?? str(object["client_reference_id"]);
  if (!userId) return null;
  const now = new Date().toISOString();

  if (evt.type === "checkout.session.completed") {
    return {
      user_id: userId,
      plan: normalizePlan(metadata["plan"]),
      status: "active",
      stripe_customer_id: str(object["customer"]),
      stripe_subscription_id: str(object["subscription"]),
      current_period_end: null,
      updated_at: now,
    };
  }
  if (
    evt.type === "customer.subscription.updated" ||
    evt.type === "customer.subscription.deleted"
  ) {
    const periodEnd = object["current_period_end"];
    return {
      user_id: userId,
      plan: normalizePlan(metadata["plan"]),
      status:
        evt.type === "customer.subscription.deleted"
          ? "canceled"
          : (str(object["status"]) ?? "inactive"),
      stripe_customer_id: str(object["customer"]),
      stripe_subscription_id: str(object["id"]),
      current_period_end:
        typeof periodEnd === "number" ? new Date(periodEnd * 1000).toISOString() : null,
      updated_at: now,
    };
  }
  return null;
}

/** Upsert via Supabase REST with the service-role/secret key (bypasses RLS). */
export async function upsertSubscription(
  row: SubscriptionRow,
  env: { url?: string | undefined; serviceKey?: string | undefined } = {
    url: process.env["SUPABASE_URL"],
    serviceKey: process.env["SUPABASE_SERVICE_ROLE_KEY"] || process.env["SUPABASE_SECRET_KEY"],
  },
  fetchImpl: typeof fetch = fetch,
): Promise<{ ok: boolean; error?: string }> {
  if (!env.url || !env.serviceKey) {
    return { ok: false, error: "SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not configured" };
  }
  const response = await fetchImpl(
    `${env.url.replace(/\/+$/, "")}/rest/v1/subscriptions?on_conflict=user_id`,
    {
      method: "POST",
      headers: {
        apikey: env.serviceKey,
        // New sb_secret_ keys are opaque, not bearer tokens; legacy JWT keys need both.
        ...(env.serviceKey.startsWith("sb_") ? {} : { Authorization: `Bearer ${env.serviceKey}` }),
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal",
      },
      body: JSON.stringify(row),
    },
  ).catch(() => null);
  if (!response?.ok) {
    return { ok: false, error: `Supabase upsert failed (${response?.status ?? "network"})` };
  }
  return { ok: true };
}
