import { createFileRoute, Link } from "@tanstack/react-router";
import { track } from "@vercel/analytics";
import { ArrowRight, Check, Gem, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaitlistForm } from "@/components/waitlist-form";
import {
  agentCatalog,
  agentHubSteps,
  autonomyLevels,
  guardrails,
  sampleHubSummary,
} from "@/lib/agent-hub-content";
import { CONTACT_EMAIL } from "@/lib/brand";
import { seoHead } from "@/lib/seo-head";

export const Route = createFileRoute("/agent-hub")({
  staticData: { sitemap: true },
  head: () =>
    seoHead({
      title: "Agent Hub — one agent for all your work | CeoAgent.si",
      description:
        "Coming soon: add your agents to CeoAgent, delegate all your work, and get one summary. CeoAgent distributes tasks, decides within your limits, and escalates only what needs you.",
      path: "/agent-hub",
      faqs: [
        {
          question: "Is the Agent Hub live today?",
          answer:
            "Not yet — it is in development. The decision-memo demo and sample memo are available today; join the waitlist to be first in when Agent Hub opens.",
        },
        {
          question: "Which agents will I be able to add?",
          answer:
            "Models such as ChatGPT, Claude, Gemini and OpenRouter with your own API keys first, then specialised agents connected via API or MCP as integrations open.",
        },
        {
          question: "Will CeoAgent decide things without me?",
          answer:
            "Only within limits you set. You choose the autonomy level, and money, external sends and irreversible actions follow your approval rules. Every decision is logged in your summary.",
        },
      ],
    }),
  component: AgentHubPage,
});

function AgentHubPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 pb-20 pt-14 sm:pt-20">
      <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-gold shadow-glow">
        <Gem className="h-3.5 w-3.5 icon-pulse" /> Coming Soon · Agent Hub in development
      </span>
      <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-6xl">
        One comprehensive agent for <span className="text-gold">all your work</span>.
      </h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        CeoAgent is becoming the CEO of your agents. Add the agents you already work with, give
        CeoAgent the goal, and it distributes the work across them, manages execution, takes routine
        decisions itself to keep things moving — and gives you one clear summary of everything,
        without you having to run any of it.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Button asChild variant="premium" className="breathing h-12 px-6">
          <Link to="/try" onClick={() => track("demo_cta_click", { page: "/agent-hub" })}>
            Try the demo today <ArrowRight />
          </Link>
        </Button>
        <Button asChild variant="gold" className="h-12 px-6">
          <a href="#waitlist" onClick={() => track("waitlist_cta_click", { page: "/agent-hub" })}>
            Join the Agent Hub waitlist
          </a>
        </Button>
      </div>

      <section aria-label="Add your agents" className="mt-20">
        <p className="text-xs font-semibold uppercase text-gold">Add your agents</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          Every agent you use, under one CEO.
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          Connect models — ChatGPT, Claude, Gemini, OpenRouter — with your own API keys, and add
          specialised agents via API or MCP as integrations open. Planned agent types include:
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {agentCatalog.map((agent) => (
            <div key={agent.title} className="glass rounded-lg p-6">
              <h3 className="font-semibold">{agent.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{agent.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="How Agent Hub works" className="mt-20">
        <p className="text-xs font-semibold uppercase text-gold">How it works</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          You set the goal. CeoAgent runs the work.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {agentHubSteps.map((step) => (
            <div key={step.step} className="glass rounded-lg p-7">
              <span className="text-gradient text-sm font-bold">{step.step}</span>
              <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label="Autonomy levels" className="mt-20">
        <p className="text-xs font-semibold uppercase text-gold">Autonomy with control</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          It decides on its own — inside your limits.
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          CeoAgent is designed to take decisions itself so work moves forward without waiting for
          you. You choose how much freedom it has, per agent and per type of decision:
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {autonomyLevels.map((level) => (
            <div key={level.title} className="rounded-lg border border-gold/40 bg-card p-6">
              <h3 className="font-semibold text-gold">{level.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{level.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-lg border border-border bg-surface p-7">
          <h3 className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="h-5 w-5 text-gold" /> Guardrails that always apply
          </h3>
          <ul className="mt-4 space-y-2">
            {guardrails.map((rule) => (
              <li key={rule} className="flex gap-3 text-muted-foreground">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-label="Sample Agent Hub summary" className="mt-20">
        <p className="text-xs font-semibold uppercase text-gold">See the output</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
          One summary of everything your agents did.
        </h2>
        <div className="mt-8 rounded-xl border border-gold/40 bg-card p-7 sm:p-9">
          <span className="rounded-full border border-gold/60 bg-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold">
            {sampleHubSummary.label}
          </span>
          <h3 className="mt-5 text-xl font-semibold">{sampleHubSummary.title}</h3>
          <ul className="mt-4 space-y-3">
            {sampleHubSummary.lines.map((line) => (
              <li key={line} className="flex gap-3 text-muted-foreground">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="waitlist"
        className="mt-20 rounded-xl border-2 border-gold/60 bg-card p-8 text-center shadow-glow sm:p-12"
      >
        <Gem className="mx-auto h-8 w-8 text-gold icon-pulse" />
        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gold">
          Coming Soon
        </p>
        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
          Be first to put all your agents under one CEO.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Agent Hub is in development. Join the waitlist and we will tell you when you can add your
          agents — meanwhile, the decision-memo demo is ready today.
        </p>
        <div className="mx-auto mt-6 max-w-2xl text-left">
          <WaitlistForm source="agent-hub" />
        </div>
        <div className="mt-6">
          <Button asChild variant="premium" className="breathing h-12 px-6">
            <Link to="/try" onClick={() => track("demo_cta_click", { page: "/agent-hub" })}>
              Try the demo today <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <p className="mt-12 text-sm text-muted-foreground">
        <span className="font-semibold text-gold">Domain for sale:</span> CeoAgent.si is available
        for acquisition.{" "}
        <a
          className="text-gold underline-offset-4 hover:underline"
          href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Offer for CeoAgent.si domain")}`}
        >
          Make an offer
        </a>
      </p>
    </main>
  );
}
