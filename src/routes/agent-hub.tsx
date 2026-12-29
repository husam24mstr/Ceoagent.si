import { createFileRoute, Link } from "@tanstack/react-router";
import { track } from "@vercel/analytics";
import { ArrowRight, Check, Gem, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaitlistForm } from "@/components/waitlist-form";
import { SiteFooter } from "@/components/site-footer";
import { SiExplanation } from "@/components/si-explanation";
import {
  agentCatalog,
  agentHubSteps,
  autonomyLevels,
  guardrails,
  sampleHubSummary,
} from "@/lib/agent-hub-content";
import { seoHead } from "@/lib/seo-head";

export const Route = createFileRoute("/agent-hub")({
  staticData: { sitemap: true },
  head: () =>
    seoHead({
      title: "Agent Hub — one agent for all your work | CeoAgent",
      description:
        "Agent Hub early access is live: connect ChatGPT, Claude, Gemini or OpenRouter with your own API keys, delegate one goal to all of them, and get one decision memo — including where your agents disagreed.",
      path: "/agent-hub",
      faqs: [
        {
          question: "Is the Agent Hub live today?",
          answer:
            "Early access is live for signed-in users: connect OpenAI, Anthropic, Google or OpenRouter with your own API keys, delegate a goal, compare answers and synthesize one memo. Full autonomy and specialised API/MCP agents are still in development (Coming Soon).",
        },
        {
          question: "Which agents can I add?",
          answer:
            "Today: ChatGPT (OpenAI), Claude (Anthropic), Gemini (Google) and OpenRouter, using your own API keys (BYOK). Specialised agents connected via API or MCP come later as integrations open.",
        },
        {
          question: "Where are my API keys stored?",
          answer:
            "On your device only, in your browser storage. Keys are never saved in our database; each request sends your key over HTTPS to your provider, and usage is billed by your provider on your key.",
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
    <>
      <main className="mx-auto max-w-5xl px-6 pb-20 pt-14 sm:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/60 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary shadow-glow">
          <Gem className="h-3.5 w-3.5 icon-pulse" /> Early access live · Full autonomy Coming Soon
        </span>
        <h1 className="mt-6 text-4xl font-semibold leading-tight sm:text-6xl">
          One comprehensive agent for <span className="text-primary">all your work</span>.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          CeoAgent is becoming the CEO of your SI agents. Early access is live: connect ChatGPT,
          Claude, Gemini or OpenRouter with your own API keys, delegate one goal to all of them at
          once, compare their answers, and get one decision memo — including where your agents
          disagreed. Your keys stay on your device, never in our database. Full autonomy — CeoAgent
          distributing work, deciding within your limits and summarizing everything — is in
          development.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Free to start: the demo and sample memo cost nothing, and Agent Hub runs on your own
          provider keys — including a provider free tier where one is offered (for example Gemini).
          You pay your provider only for usage beyond its free tier; CeoAgent does not mark up your
          tokens.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild variant="premium" className="breathing h-12 px-6">
            <Link
              to="/signup"
              onClick={() => track("agent_hub_signup_click", { page: "/agent-hub" })}
            >
              Start Agent Hub early access <ArrowRight />
            </Link>
          </Button>
          <Button asChild variant="glass" className="h-12 px-6">
            <Link to="/login">Sign in to your agents</Link>
          </Button>
          <Button asChild variant="glass" className="h-12 px-6">
            <Link to="/try" onClick={() => track("demo_cta_click", { page: "/agent-hub" })}>
              Try the demo today
            </Link>
          </Button>
        </div>

        <div className="mt-20">
          <SiExplanation />
        </div>

        <section aria-label="Add your agents" className="mt-20">
          <p className="text-xs font-semibold uppercase text-primary">Add your agents</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Every SI agent you use, under one CEO.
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
          <p className="text-xs font-semibold uppercase text-primary">How it works</p>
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
          <p className="text-xs font-semibold uppercase text-primary">Autonomy with control</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            It decides on its own — inside your limits.
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
            CeoAgent is designed to take decisions itself so work moves forward without waiting for
            you. You choose how much freedom it has, per agent and per type of decision:
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {autonomyLevels.map((level) => (
              <div key={level.title} className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-semibold">{level.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{level.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-lg border border-border bg-surface p-7">
            <h3 className="flex items-center gap-2 font-semibold">
              <ShieldCheck className="h-5 w-5 text-primary" /> Guardrails that always apply
            </h3>
            <ul className="mt-4 space-y-2">
              {guardrails.map((rule) => (
                <li key={rule} className="flex gap-3 text-muted-foreground">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-label="Sample Agent Hub summary" className="mt-20">
          <p className="text-xs font-semibold uppercase text-primary">See the output</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            One summary of everything your agents did.
          </h2>
          <div className="mt-8 rounded-xl border border-border bg-card p-7 sm:p-9">
            <span className="rounded-full border border-gold/60 bg-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold">
              {sampleHubSummary.label}
            </span>
            <h3 className="mt-5 text-xl font-semibold">{sampleHubSummary.title}</h3>
            <ul className="mt-4 space-y-3">
              {sampleHubSummary.lines.map((line) => (
                <li key={line} className="flex gap-3 text-muted-foreground">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="waitlist"
          className="mt-20 rounded-xl border border-gold/40 bg-card p-8 sm:p-12"
        >
          <Gem className="h-8 w-8 text-gold" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-gold">
            Coming Soon
          </p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">Full autonomy is Coming Soon.</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Early access (connect your models, delegate, compare, synthesize) is live above. The
            full vision — specialised agents via API/MCP, CeoAgent distributing all your work and
            deciding within your limits — is still in development. Join the waitlist to be first in.
          </p>
          <div className="mt-6 max-w-2xl">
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
      </main>
      <SiteFooter />
    </>
  );
}
