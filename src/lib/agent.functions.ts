import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import {
  canGenerate,
  effectivePlan,
  memoInputSchema,
  planLimits,
  remainingMemos,
  startOfMonthISO,
  type DecisionMemo,
  type Plan,
} from "./agent";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type GenerateMemoResult =
  { ok: true; memo: DecisionMemo } | { ok: false; error: string; code: string };

/** Public free-trial generation for /try (trial count enforced client-side). */
export const generateMemo = createServerFn({ method: "POST" })
  .validator((data: unknown) => memoInputSchema.parse(data))
  .handler(async ({ data }): Promise<GenerateMemoResult> => {
    const { generateDecisionMemo } = await import("./ai-provider");
    const result = await generateDecisionMemo(data);
    return result.ok
      ? { ok: true, memo: result.value }
      : { ok: false, error: result.error, code: result.code };
  });

export type SavedMemoResult =
  | { ok: true; memo: DecisionMemo; reportId: string; plan: Plan; remaining: number }
  | { ok: false; error: string; code: string; plan?: Plan; remaining?: number };

/**
 * Authenticated generation: enforces the monthly plan limit by counting this
 * month's saved reports, then saves the new memo to agent_reports (RLS: own
 * rows only).
 */
export const generateAndSaveMemo = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => memoInputSchema.parse(data))
  .handler(async ({ data, context }): Promise<SavedMemoResult> => {
    const { supabase, userId } = context;

    const { data: subscription } = await supabase
      .from("subscriptions")
      .select("plan,status")
      .eq("user_id", userId)
      .maybeSingle();
    const plan = effectivePlan(subscription?.plan, subscription?.status);

    const { count, error: countError } = await supabase
      .from("agent_reports")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId)
      .gte("created_at", startOfMonthISO());
    if (countError) {
      console.error("usage count failed", countError.message);
      return {
        ok: false,
        code: "storage_error",
        error:
          "Could not check your monthly usage. Has the agent_reports migration been applied in Supabase?",
      };
    }
    const used = count ?? 0;
    if (!canGenerate(plan, used)) {
      return {
        ok: false,
        code: "limit_reached",
        plan,
        remaining: 0,
        error: `You have used all ${planLimits[plan]} memos on the ${plan} plan this month. Upgrade on the pricing page to keep going.`,
      };
    }

    const { generateDecisionMemo } = await import("./ai-provider");
    const result = await generateDecisionMemo(data);
    if (!result.ok)
      return {
        ok: false,
        error: result.error,
        code: result.code,
        plan,
        remaining: remainingMemos(plan, used),
      };

    const { data: report, error: insertError } = await supabase
      .from("agent_reports")
      .insert({
        user_id: userId,
        title: result.value.title,
        mode: data.mode,
        audience: data.audience,
        horizon: data.horizon,
        input: data,
        memo: result.value,
      })
      .select("id")
      .single();
    if (insertError || !report) {
      console.error("report insert failed", insertError?.message);
      return {
        ok: false,
        code: "storage_error",
        error: "The memo was generated but could not be saved. Please try again.",
      };
    }
    return {
      ok: true,
      memo: result.value,
      reportId: report.id,
      plan,
      remaining: remainingMemos(plan, used + 1),
    };
  });

const checkoutInput = z.object({ plan: z.enum(["starter", "pro", "enterprise"]) });

export type CheckoutFnResult =
  { ok: true; url: string } | { ok: false; error: string; code: string };

/** Start Stripe Checkout for the signed-in user. */
export const startCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => checkoutInput.parse(data))
  .handler(async ({ data, context }): Promise<CheckoutFnResult> => {
    const { createCheckoutSession } = await import("./billing");
    const request = getRequest();
    const origin = request ? new URL(request.url).origin : "https://www.ceoagent.si";
    const email = typeof context.claims["email"] === "string" ? context.claims["email"] : undefined;
    return createCheckoutSession({
      plan: data.plan,
      userId: context.userId,
      ...(email ? { email } : {}),
      origin,
    });
  });
