import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MemoForm } from "@/components/memo-form";
import { MemoResult } from "@/components/memo-result";
import { SampleMemoPreview } from "@/components/sample-memo";
import { SiteFooter } from "@/components/site-footer";
import type { DecisionMemo, MemoInput } from "@/lib/agent";
import { generateMemo } from "@/lib/agent.functions";

const TRIAL_KEY = "ceoagent-free-memo-used";

export const Route = createFileRoute("/try")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Try the demo — decision memo agent | CeoAgent.si" },
      {
        name: "description",
        content:
          "Try the CeoAgent.si demo free: describe a decision, add your numbers, and get a structured decision memo — verdict, 7/30/90-day actions, risks, and metrics. Full product and plans coming soon.",
      },
      { property: "og:title", content: "Try the demo — decision memo agent | CeoAgent.si" },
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
  const [generationError, setGenerationError] = useState("");

  useEffect(() => {
    try {
      setTrialUsed(window.localStorage.getItem(TRIAL_KEY) === "1");
    } catch {
      setTrialUsed(false);
    }
  }, []);

  async function generate(input: MemoInput) {
    setGenerationError("");
    const result = await run({ data: input });
    if (!result.ok) {
      setGenerationError(result.error);
      return { ok: false, error: result.error };
    }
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
    <>
      <main className="mx-auto max-w-4xl px-6 pb-20 pt-14 sm:pt-20">
        <p className="text-xs font-semibold uppercase text-primary">
          Free demo · no account needed · full product &amp; plans coming soon
        </p>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
          Try the demo: put the agent to work.
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Describe a real decision, add your numbers, and CeoAgent.si returns a decision memo:
          verdict, why, actions for the next 7/30/90 days, risks, and metrics to watch. Start from a
          sample prompt below, or bring your own decision. Your first memo is free.
        </p>

        <div className="mt-10">
          {trialUsed && !memo ? (
            <section className="rounded-lg border border-primary/40 bg-surface p-6 sm:p-8">
              <h2 className="text-2xl font-semibold">You have used your free memo.</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Create a free account to run the agent again and save your reports. Full product and
                plans are coming soon — join the waitlist to hear when they open.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="premium" className="h-12 px-6">
                  <Link to="/signup">
                    Create free account <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="glass" className="h-12 px-6">
                  <a href="/#waitlist">Join the waitlist</a>
                </Button>
              </div>
            </section>
          ) : (
            <section
              aria-label="Demo form"
              className="rounded-xl border border-border bg-card p-5 sm:p-8"
            >
              <MemoForm onGenerate={generate} />
            </section>
          )}
        </div>

        {generationError && !memo && (
          <section
            role="alert"
            className="mt-10 rounded-lg border border-primary/40 bg-surface p-6 sm:p-8"
          >
            <h2 className="text-xl font-semibold">The live demo could not generate just now.</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              That is on our side, not your input — live generation is temporarily unavailable while
              we finish launching. Please try again later, or join the waitlist and we will tell you
              when the full product opens. Meanwhile, the sample memo below shows exactly what the
              agent produces.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">Detail: {generationError}</p>
          </section>
        )}

        {!memo && (
          <section aria-labelledby="sample-memo-title" className="mt-14">
            <h2 id="sample-memo-title" className="text-2xl font-semibold">
              See what you get
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              This sample shows the memo format the demo returns for a real decision.
            </p>
            <div className="mt-8">
              <SampleMemoPreview />
            </div>
          </section>
        )}

        {memo && (
          <div className="mt-10 flex flex-col gap-6">
            <MemoResult memo={memo} input={lastInput} />
            <section className="rounded-lg border border-border bg-surface p-6 text-center sm:p-8">
              <h2 className="text-2xl font-semibold">Want this for every decision?</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                Create a free account to save reports and run more memos. Full product and plans are
                coming soon — join the waitlist to be first in.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button asChild variant="premium" className="h-12 px-6">
                  <Link to="/signup">
                    Create free account <ArrowRight />
                  </Link>
                </Button>
                <Button asChild variant="glass" className="h-12 px-6">
                  <a href="/#waitlist">Join the waitlist</a>
                </Button>
              </div>
            </section>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
