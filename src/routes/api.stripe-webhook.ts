import { createFileRoute } from "@tanstack/react-router";

/**
 * Stripe webhook: POST /api/stripe-webhook
 * Verifies the Stripe signature, then upserts the subscriptions table with
 * the service-role key. Configure this URL in Stripe Dashboard > Developers
 * > Webhooks with events checkout.session.completed,
 * customer.subscription.updated, customer.subscription.deleted.
 */
export const Route = createFileRoute("/api/stripe-webhook")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["STRIPE_WEBHOOK_SECRET"];
        if (!secret) {
          console.error("STRIPE_WEBHOOK_SECRET is not configured");
          return new Response("Webhook not configured", { status: 500 });
        }
        const payload = await request.text();
        const { verifyStripeSignature, subscriptionRowFromEvent, upsertSubscription } =
          await import("@/lib/billing");
        const valid = await verifyStripeSignature(
          payload,
          request.headers.get("stripe-signature"),
          secret,
        );
        if (!valid) return new Response("Invalid signature", { status: 400 });

        let event: unknown;
        try {
          event = JSON.parse(payload);
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }
        const row = subscriptionRowFromEvent(event);
        if (!row) return Response.json({ received: true, ignored: true });

        const result = await upsertSubscription(row);
        if (!result.ok) {
          console.error("subscription upsert failed", result.error);
          // 500 makes Stripe retry, which is what we want for transient DB errors.
          return new Response("Could not store subscription", { status: 500 });
        }
        return Response.json({ received: true });
      },
    },
  },
});
