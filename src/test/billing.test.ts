import { describe, expect, it, vi } from "vitest";
import {
  createCheckoutSession,
  subscriptionRowFromEvent,
  verifyStripeSignature,
} from "@/lib/billing";

async function signedHeader(payload: string, secret: string, timestamp: number): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = await crypto.subtle.sign("HMAC", key, encoder.encode(`${timestamp}.${payload}`));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return `t=${timestamp},v1=${hex}`;
}

describe("Stripe webhook signature verification", () => {
  const payload = JSON.stringify({ type: "checkout.session.completed" });
  const secret = "whsec_test_secret";
  const now = 1_800_000_000;

  it("accepts a correctly signed payload", async () => {
    const header = await signedHeader(payload, secret, now);
    await expect(verifyStripeSignature(payload, header, secret, 300, now)).resolves.toBe(true);
  });
  it("rejects a tampered payload and a wrong secret", async () => {
    const header = await signedHeader(payload, secret, now);
    await expect(verifyStripeSignature(`${payload} `, header, secret, 300, now)).resolves.toBe(
      false,
    );
    await expect(verifyStripeSignature(payload, header, "whsec_other", 300, now)).resolves.toBe(
      false,
    );
  });
  it("rejects stale timestamps and missing headers", async () => {
    const header = await signedHeader(payload, secret, now - 3600);
    await expect(verifyStripeSignature(payload, header, secret, 300, now)).resolves.toBe(false);
    await expect(verifyStripeSignature(payload, null, secret, 300, now)).resolves.toBe(false);
  });
});

describe("subscription rows from Stripe events", () => {
  it("maps checkout completion using our metadata", () => {
    const row = subscriptionRowFromEvent({
      type: "checkout.session.completed",
      data: {
        object: {
          client_reference_id: "user-1",
          customer: "cus_1",
          subscription: "sub_1",
          metadata: { user_id: "user-1", plan: "pro" },
        },
      },
    });
    expect(row).toMatchObject({
      user_id: "user-1",
      plan: "pro",
      status: "active",
      stripe_customer_id: "cus_1",
      stripe_subscription_id: "sub_1",
    });
  });
  it("maps subscription deletion to canceled", () => {
    const row = subscriptionRowFromEvent({
      type: "customer.subscription.deleted",
      data: {
        object: {
          id: "sub_1",
          customer: "cus_1",
          status: "active",
          metadata: { user_id: "user-1", plan: "starter" },
        },
      },
    });
    expect(row).toMatchObject({ plan: "starter", status: "canceled" });
  });
  it("ignores unrelated events and events without a user", () => {
    expect(subscriptionRowFromEvent({ type: "invoice.paid", data: { object: {} } })).toBeNull();
    expect(
      subscriptionRowFromEvent({ type: "checkout.session.completed", data: { object: {} } }),
    ).toBeNull();
  });
});

describe("Stripe checkout session", () => {
  it("returns not-configured when key or price is missing", async () => {
    const fetchImpl = vi.fn();
    const result = await createCheckoutSession(
      { plan: "pro", userId: "user-1", origin: "https://www.ceoagent.si" },
      { prices: {} },
      fetchImpl as unknown as typeof fetch,
    );
    expect(result).toMatchObject({ ok: false, code: "not_configured" });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
  it("creates a subscription checkout with user/plan metadata and /app returns", async () => {
    const fetchImpl = vi.fn(async () => Response.json({ url: "https://checkout.stripe.com/test" }));
    const result = await createCheckoutSession(
      {
        plan: "starter",
        userId: "user-1",
        email: "a@example.com",
        origin: "https://www.ceoagent.si",
      },
      { secretKey: "sk_test", prices: { starter: "price_1" } },
      fetchImpl as unknown as typeof fetch,
    );
    expect(result).toEqual({ ok: true, url: "https://checkout.stripe.com/test" });
    const body = new URLSearchParams(
      String((fetchImpl.mock.calls[0] as unknown as [string, RequestInit])[1].body),
    );
    expect(body.get("mode")).toBe("subscription");
    expect(body.get("line_items[0][price]")).toBe("price_1");
    expect(body.get("client_reference_id")).toBe("user-1");
    expect(body.get("metadata[plan]")).toBe("starter");
    expect(body.get("subscription_data[metadata][user_id]")).toBe("user-1");
    expect(body.get("success_url")).toBe("https://www.ceoagent.si/app?checkout=success");
    expect(body.get("cancel_url")).toBe("https://www.ceoagent.si/app?checkout=cancel");
  });
});
