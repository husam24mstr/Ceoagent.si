import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useState } from "react";
import { LoaderCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AgentHubPanel } from "@/components/agent-hub-panel";
import { MemoForm } from "@/components/memo-form";
import { MemoResult } from "@/components/memo-result";
import {
  effectivePlan,
  memoSchema,
  modeTitle,
  planLimits,
  remainingMemos,
  startOfMonthISO,
  type DecisionMemo,
  type MemoInput,
  type Plan,
} from "@/lib/agent";
import { generateAndSaveMemo } from "@/lib/agent.functions";
import { getSupabase, isSupabaseConfigured, SUPABASE_NOT_CONFIGURED } from "@/lib/supabase-browser";

type Report = {
  id: string;
  title: string;
  mode: string;
  created_at: string;
  input: MemoInput;
  memo: DecisionMemo;
};

export const Route = createFileRoute("/app")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [{ title: "Your agent | CeoAgent" }, { name: "robots", content: "noindex" }],
  }),
  validateSearch: (
    search: Record<string, unknown>,
  ): { checkout?: "success" | "cancel" | undefined } => ({
    checkout:
      search["checkout"] === "success" || search["checkout"] === "cancel"
        ? search["checkout"]
        : undefined,
  }),
  component: AppPage,
});

function AppPage() {
  const navigate = useNavigate();
  const run = useServerFn(generateAndSaveMemo);
  const { checkout } = Route.useSearch();
  const configured = isSupabaseConfigured();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState<Plan>("free");
  const [used, setUsed] = useState(0);
  const [reports, setReports] = useState<Report[]>([]);
  const [open, setOpen] = useState<Report | null>(null);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    const supabase = getSupabase();
    const { data: sessionData } = await supabase.auth.getSession();
    const user = sessionData.session?.user;
    if (!user) {
      await navigate({ to: "/login" });
      return;
    }
    setEmail(user.email ?? "");
    const [subscription, reportRows, monthCount] = await Promise.all([
      supabase.from("subscriptions").select("plan,status").eq("user_id", user.id).maybeSingle(),
      supabase
        .from("agent_reports")
        .select("id,title,mode,created_at,input,memo")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50),
      supabase
        .from("agent_reports")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id)
        .gte("created_at", startOfMonthISO()),
    ]);
    setPlan(effectivePlan(subscription.data?.plan, subscription.data?.status));
    setUsed(monthCount.count ?? 0);
    if (reportRows.error) {
      setError(
        "Could not load your reports. Has the agent_reports migration been applied in Supabase?",
      );
    } else {
      setReports(
        (reportRows.data ?? []).flatMap((row) => {
          const memo = memoSchema.safeParse(row.memo);
          return memo.success ? [{ ...row, memo: memo.data, input: row.input as MemoInput }] : [];
        }),
      );
    }
    setLoading(false);
  }, [navigate]);

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }
    void refresh();
  }, [configured, refresh]);

  async function generate(input: MemoInput) {
    const result = await run({ data: input });
    if (!result.ok) return { ok: false, error: result.error };
    setPlan(result.plan);
    setUsed(planLimits[result.plan] - result.remaining);
    await refresh();
    setOpen({
      id: result.reportId,
      title: result.memo.title,
      mode: input.mode,
      created_at: new Date().toISOString(),
      input,
      memo: result.memo,
    });
    return { ok: true };
  }

  async function deleteReport(id: string) {
    const { error: deleteError } = await getSupabase().from("agent_reports").delete().eq("id", id);
    if (deleteError) {
      setError("Could not delete that report. Please try again.");
      return;
    }
    if (open?.id === id) setOpen(null);
    await refresh();
  }

  async function signOut() {
    await getSupabase().auth.signOut();
    await navigate({ to: "/" });
  }

  if (!configured) {
    return (
      <main className="mx-auto max-w-2xl px-6 pb-20 pt-14">
        <h1 className="text-3xl font-semibold">Your agent</h1>
        <p
          role="alert"
          className="mt-6 rounded-lg border border-border bg-surface p-5 text-sm leading-relaxed text-muted-foreground"
        >
          {SUPABASE_NOT_CONFIGURED}
        </p>
      </main>
    );
  }
  if (loading) {
    return (
      <main className="mx-auto max-w-4xl px-6 pb-20 pt-14" aria-busy="true">
        <p className="flex items-center gap-2 text-muted-foreground">
          <LoaderCircle className="animate-spin" /> Loading your dashboard…
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-6 pb-20 pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-primary">Your agent</p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Decision memos, on demand.</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {email} · <span className="capitalize text-foreground">{plan}</span> plan ·{" "}
            {remainingMemos(plan, used)} of {planLimits[plan]} memos left this month
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="glass">
            <a href="/#waitlist">Plans coming soon</a>
          </Button>
          <Button variant="ghost" onClick={signOut}>
            Sign out
          </Button>
        </div>
      </div>

      {checkout === "success" && (
        <p
          role="status"
          className="mt-6 rounded-lg border border-primary/50 bg-surface p-4 text-sm"
        >
          Checkout complete — thanks. Your plan updates here as soon as Stripe confirms the
          subscription (usually within a minute). Refresh if it still shows the old plan.
        </p>
      )}
      {checkout === "cancel" && (
        <p
          role="status"
          className="mt-6 rounded-lg border border-border bg-surface p-4 text-sm text-muted-foreground"
        >
          Checkout canceled. No charge was made; your current plan is unchanged.
        </p>
      )}
      {error && (
        <p role="alert" className="mt-6 text-sm text-gold">
          {error}
        </p>
      )}

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <section aria-labelledby="run-agent">
          <h2 id="run-agent" className="text-xl font-semibold">
            Run the agent
          </h2>
          <div className="mt-5">
            <MemoForm
              onGenerate={generate}
              submitLabel="Generate & save memo"
              showSamples={false}
            />
          </div>
        </section>
        <section aria-labelledby="saved-reports">
          <h2 id="saved-reports" className="text-xl font-semibold">
            Saved reports
          </h2>
          {reports.length === 0 ? (
            <p className="mt-5 text-sm text-muted-foreground">
              No reports yet. Run the agent and your memo will be saved here.
            </p>
          ) : (
            <ul className="mt-5 flex flex-col gap-3">
              {reports.map((report) => (
                <li
                  key={report.id}
                  className={`flex items-center gap-3 rounded-lg border p-4 ${open?.id === report.id ? "border-primary/60 bg-surface" : "border-border"}`}
                >
                  <button
                    type="button"
                    className="min-w-0 flex-1 text-left"
                    onClick={() => setOpen(report)}
                  >
                    <span className="block truncate font-medium">{report.title}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {modeTitle(report.mode)} · {new Date(report.created_at).toLocaleDateString()}
                    </span>
                  </button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label={`Delete ${report.title}`}
                    onClick={() => void deleteReport(report.id)}
                  >
                    <Trash2 />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {open && (
        <div className="mt-10">
          <MemoResult
            memo={open.memo}
            input={
              open.input && typeof open.input === "object" && "situation" in open.input
                ? open.input
                : undefined
            }
          />
        </div>
      )}

      <AgentHubPanel
        onMemoSaved={(memo, reportId, savedPlan, remaining) => {
          setPlan(savedPlan);
          setUsed(planLimits[savedPlan] - remaining);
          void refresh().then(() =>
            setOpen({
              id: reportId,
              title: memo.title,
              mode: "agent-hub",
              created_at: new Date().toISOString(),
              input: undefined as unknown as MemoInput,
              memo,
            }),
          );
        }}
      />
    </main>
  );
}
