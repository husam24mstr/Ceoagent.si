import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MemoForm } from "@/components/memo-form";
import { MemoResult } from "@/components/memo-result";
import type { DecisionMemo, MemoInput } from "@/lib/agent";
import { generateMemo } from "@/lib/agent.functions";

const TRIAL_KEY = "ceoagent-free-memo-used";

export const Route = createFileRoute("/try")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Try the agent free | CeoAgent.si" },
      {
        name: "description",
        content:
          "Give CeoAgent.si a real decision and your numbers, and get a structured decision memo free — verdict, 7/30/90-day actions, risks, and metrics.",
      },
      { property: "og:title", content: "Try the agent free | CeoAgent.si" },
      { property: "og:url", content: "https://www.ceoagent.si/try" },
    ],
    links: [{ rel: "canonical", href: "https://www.ceoagent.si/try" }],
  }),
  component: TryPage,
});

function TryPage() {
  const run = useServerFn(generateMemo);
  const [memo, setMemo] = useState<DecisionMemo | null>(null);
  const [lastInput, setLastInput] = useState<MemoInput | undefined>(undefined);
  const [trialUsed, setTrialUsed] = useState(false);

  useEffect(() => {
    try {
      setTrialUsed(window.localStorage.getItem(TRIAL_KEY) === "1");
    } catch {
      setTrialUsed(false);
    }
  }, []);

  async function generate(input: MemoInput) {
    const result = await run({ data: input });
    if (!result.ok) return { ok: false, error: result.error };
    setMemo(result.memo);
    setLastInput(input);
    setTrialUsed(true);
    try {
      window.localStorage.setItem(TRIAL_KEY, "1");
    } catch {
      // Private browsing etc.: the memo still shows; the account CTA remains.
    }
    return { ok: true };
  }

  return (
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-14 sm:pt-20">
      <p className="text-xs font-semibold uppercase text-primary">Free trial · no account needed</p>
      <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Put the agent to work.</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
        Describe a real decision, add your numbers, and CeoAgent.si returns a decision memo:
        verdict, why, actions for the next 7/30/90 days, risks, and metrics to watch. Your first
        memo is free.
      </p>

      <div className="mt-10">
        {trialUsed && !memo ? (
          <section className="rounded-lg border border-primary/40 bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-semibold">You have used your free memo.</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Create a free account to run the agent again, save your reports, and upgrade when you
              need more memos each month.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="premium" className="h-12 px-6">
                <Link to="/signup">
                  Create free account <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="glass" className="h-12 px-6">
                <Link to="/pricing">See pricing</Link>
              </Button>
            </div>
          </section>
        ) : (
          <MemoForm onGenerate={generate} />
        )}
      </div>

      {memo && (
        <div className="mt-10 flex flex-col gap-6">
          <MemoResult memo={memo} input={lastInput} />
          <section className="rounded-lg border border-border bg-surface p-6 text-center sm:p-8">
            <h2 className="text-2xl font-semibold">Want this for every decision?</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Create a free account to save reports and run more memos — free accounts include 3
              memos a month, paid plans go up to 500.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild variant="premium" className="h-12 px-6">
                <Link to="/signup">
                  Create free account <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="glass" className="h-12 px-6">
                <Link to="/pricing">See pricing</Link>
              </Button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
