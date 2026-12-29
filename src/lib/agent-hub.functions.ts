import { createServerFn } from "@tanstack/react-start";
import {
  canGenerate,
  effectivePlan,
  planLimits,
  remainingMemos,
  startOfMonthISO,
  type Plan,
} from "./agent";
import {
  hubDelegateInputSchema,
  hubSynthesizeInputSchema,
  hubTestInputSchema,
  type HubAgentResult,
  type HubMemo,
} from "./agent-hub";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/**
 * Agent Hub server functions (authenticated). BYOK: the user's provider key
 * arrives per-request over HTTPS, is used for the outbound provider call,
 * and is never stored or logged. Only the synthesized memo is saved.
 */

export type HubTestResult = { ok: true } | { ok: false; error: string; code: string };

export const testAgentConnection = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => hubTestInputSchema.parse(data))
  .handler(async ({ data }): Promise<HubTestResult> => {
    const { testHubConnection } = await import("./agent-hub-provider");
    return testHubConnection(data);
  });

export type HubDelegateResult = { ok: true; results: HubAgentResult[] };

export const delegateToMyAgents = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => hubDelegateInputSchema.parse(data))
  .handler(async ({ data }): Promise<HubDelegateResult> => {
    const { delegateToAgents } = await import("./agent-hub-provider");
    return { ok: true, results: await delegateToAgents(data) };
  });

export type HubSynthesizeResult =
  | { ok: true; memo: HubMemo; reportId: string; plan: Plan; remaining: number }
  | { ok: false; error: string; code: string; plan?: Plan; remaining?: number };

/**
 * Synthesize the agents' answers into one memo and save it to agent_reports,
 * counting against the same monthly plan limit as regular memos. The saved
 * input records goal + which agents answered — never any API key.
 */
export const synthesizeAndSaveHubMemo = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator((data: unknown) => hubSynthesizeInputSchema.parse(data))
  .handler(async ({ data, context }): Promise<HubSynthesizeResult> => {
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
        error: "Could not check your monthly usage. Please try again.",
      };
    }
    const used = count ?? 0;
    if (!canGenerate(plan, used)) {
      return {
        ok: false,
        code: "limit_reached",
        plan,
        remaining: 0,
        error: `You have used all ${planLimits[plan]} memos on the ${plan} plan this month. Plans are coming soon — join the waitlist to be first in.`,
      };
    }

    const { synthesizeHubMemo } = await import("./agent-hub-provider");
    const result = await synthesizeHubMemo(data);
    if (!result.ok) {
      return {
        ok: false,
        error: result.error,
        code: result.code,
        plan,
        remaining: remainingMemos(plan, used),
      };
    }

    const { data: report, error: insertError } = await supabase
      .from("agent_reports")
      .insert({
        user_id: userId,
        title: result.value.title,
        mode: "agent-hub",
        audience: "founder",
        horizon: "90 days",
        input: {
          kind: "agent-hub",
          goal: data.goal,
          context: data.context,
          agents: data.answers.map((answer) => ({
            provider: answer.provider,
            model: answer.model,
          })),
          synthesizer: {
            provider: data.synthesizer.provider,
            model: data.synthesizer.model,
          },
        },
        memo: result.value,
      })
      .select("id")
      .single();
    if (insertError || !report) {
      console.error("hub report insert failed", insertError?.message);
      return {
        ok: false,
        code: "storage_error",
        error: "The memo was synthesized but could not be saved. Please try again.",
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
