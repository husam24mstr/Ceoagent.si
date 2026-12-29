import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  BrainCircuit,
  Cpu,
  Database,
  Gem,
  Hexagon,
  LineChart,
  Mail,
  Radar,
  ShieldAlert,
  TrendingUp,
  Workflow,
  Handshake,
  Coins,
  ScanSearch,
  ShieldCheck,
  LockKeyhole,
  Fingerprint,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/lib/brand";
import { SIChatDemo } from "@/components/si-chat-demo";
import { WaitlistForm } from "@/components/waitlist-form";
import { SampleMemoPreview } from "@/components/sample-memo";
import { engines } from "@/lib/engines";
import { LegalLinks } from "@/components/legal-links";
import { OG_IMAGE_URL, softwareApplicationJsonLd } from "@/lib/seo-head";

function NeuralVisual() {
  const nodes = [
    { x: 62, y: 22 }, { x: 78, y: 14 }, { x: 88, y: 30 }, { x: 70, y: 40 },
    { x: 84, y: 52 }, { x: 58, y: 56 }, { x: 74, y: 68 }, { x: 90, y: 74 },
    { x: 64, y: 84 }, { x: 82, y: 90 }, { x: 50, y: 34 }, { x: 94, y: 46 },
  ];
  const links: [number, number][] = [[0,1],[0,3],[1,2],[2,3],[2,5],[3,4],[3,6],[4,7],[4,11],[5,6],[5,10],[6,8],[7,9],[8,9],[0,10],[6,11]];
  return (
    <div className="hero-neural absolute inset-0 -z-20" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {links.map(([a, b]) => {
          const start = nodes[a];
          const end = nodes[b];
          if (!start || !end) return null;
          return <line key={`${a}-${b}`} className="stream" x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="var(--primary)" strokeOpacity="0.35" strokeWidth="0.18" vectorEffect="non-scaling-stroke" />;
        })}
        {nodes.map((n, i) => (
          <circle key={i} className="node" style={{ animationDelay: `${i * 0.4}s` }} cx={n.x} cy={n.y} r="0.55" fill={i % 3 === 0 ? "var(--gold)" : "var(--primary)"} />
        ))}
      </svg>
    </div>
  );
}

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "CeoAgent.si — Try the decision memo demo" },
      {
        name: "description",
        content:
          "Try the CeoAgent.si demo: describe a decision, add your numbers, and get a structured decision memo — verdict, 7/30/90-day actions, risks, and metrics. Full product and plans coming soon.",
      },
      { property: "og:title", content: "CeoAgent.si — Try the decision memo demo" },
      {
        property: "og:description",
        content:
          "Try the CeoAgent.si demo: describe a decision, add your numbers, and get a structured decision memo — verdict, 7/30/90-day actions, risks, and metrics. Full product and plans coming soon.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:site_name", content: "CeoAgent.si" },
      { property: "og:url", content: "https://www.ceoagent.si/" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:title", content: "CeoAgent.si — Try the decision memo demo" },
      { name: "twitter:description", content: "Try the CeoAgent.si demo: describe a decision, add your numbers, and get a structured decision memo — verdict, 7/30/90-day actions, risks, and metrics. Full product and plans coming soon." },
      { name: "robots", content: "index, follow" },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: "https://www.ceoagent.si/" }],
    scripts: [{ type: "application/ld+json", children: softwareApplicationJsonLd }],
  }),
  component: Index,
});

const CONTACT = `mailto:${CONTACT_EMAIL}`;

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

const capabilities = [
  {
    icon: Radar,
    title: "Predictive Market Dynamics",
    text: "Explore market shifts and competitor moves with structured scenarios before you commit.",
    metric: { value: "Scenarios", label: "market outlooks", delta: "assumptions made explicit" },
  },
  {
    icon: Boxes,
    title: "Resource Allocation",
    text: "Compare budget and hiring trade-offs against the priorities you set.",
    metric: { value: "Trade-offs", label: "budget and hiring", delta: "options, ranked" },
  },
  {
    icon: BarChart3,
    title: "Automated Board Reporting",
    text: "Turn your inputs into a clear board-style report with owners and next actions.",
    metric: { value: "Memo", label: "board-ready format", delta: "decisions and owners" },
  },
  {
    icon: ShieldAlert,
    title: "Risk & Crisis Mitigation",
    text: "Simulates potential business risks and provides preemptive strategic protocols.",
    metric: { value: "Risks", label: "stress-tested", delta: "mitigations attached" },
  },
  {
    icon: LineChart,
    title: "KPI Review",
    text: "Review the metrics you provide and surface bottlenecks worth your attention.",
    metric: { value: "KPIs", label: "reviewed weekly", delta: "bottlenecks surfaced" },
  },
  {
    icon: Handshake,
    title: "M&A Deal Flow Analysis",
    text: "Assess a potential acquisition against your criteria, risks, and walk-away points.",
    metric: { value: "M&A", label: "deal review", delta: "criteria before commitment" },
  },
  {
    icon: Coins,
    title: "Capital Efficiency Simulator",
    text: "Models cash flow and runway across thousands of economic scenarios.",
    metric: { value: "Runway", label: "scenario modeling", delta: "capital decisions, stress-tested" },
  },
  {
    icon: ScanSearch,
    title: "Competitor Reverse-Engineering",
    text: "Organize what you know about rivals into a clearer view of their likely moves.",
    metric: { value: "Signals", label: "competitive intelligence", delta: "A sharper view of your market." },
  },
];

const steps = [
  {
    icon: Database,
    step: "01",
    title: "Share your situation",
    text: "Describe the decision and add the numbers you have — revenue, runway, pipeline, or team capacity.",
  },
  {
    icon: BrainCircuit,
    step: "02",
    title: "SI analysis",
    text: "CeoAgent weighs scenarios, risks, and trade-offs, and shows the assumptions behind its view.",
  },
  {
    icon: ArrowUpRight,
    step: "03",
    title: "Decision memo + brief",
    text: "Get a structured memo: verdict, why, actions for the next 7/30/90 days, risks, and metrics to watch.",
  },
];

function Logo() {
  return <a href="/" aria-label="CeoAgent home" className="ca-logo">CA</a>;
}

function Capabilities() {
  const [active, setActive] = useState(0);
  const current = capabilities[active];
  if (!current) return null;
  const MetricIcon = current.icon;

  return (
    <section id="capabilities" className="mx-auto max-w-6xl px-6 py-24">
      <motion.div {...fadeUp} className="max-w-2xl">
        <span className="text-xs font-semibold uppercase  text-gold">Capabilities</span>
        <h2 className="mt-3 text-3xl font-bold  sm:text-4xl">Eight engines. One decision workflow.</h2>
        <p className="mt-4 text-muted-foreground">
          Pick the lens that fits the decision — market, capital, risk, KPIs, or competitors — and get the same clear memo format back. Demos are illustrative; bring your own numbers for a real brief.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <motion.div {...fadeUp} className="flex flex-col gap-3">
          {capabilities.map(({ icon: Icon, title }, i) => (
            <Button
              asChild
              variant="glass"
              key={title}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--glow-x", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--glow-y", `${e.clientY - r.top}px`);
              }}
              className={`cursor-glow h-auto min-h-16 w-full justify-start whitespace-normal rounded-lg px-4 py-3 text-left ${
                i === active ? "border-primary/60 glow" : "hover:border-primary/30"
              }`}
            >
              <Link to="/engines/$slug" params={{ slug: engines[i]?.slug ?? "predictive-market" }}>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition ${
                  i === active ? "bg-primary text-primary-foreground" : "bg-primary/15 text-primary"
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className={`font-semibold ${i === active ? "text-foreground" : "text-muted-foreground"}`}>
                {title}
              </span>
              <ArrowRight
                className={`ml-auto h-4 w-4 transition ${i === active ? "text-primary" : "text-muted-foreground/40"}`}
              />
              </Link>
            </Button>
          ))}
        </motion.div>

        <motion.div {...fadeUp} className="glass relative overflow-hidden rounded-lg p-8">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <MetricIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-bold ">{current.title}</h3>
              <p className="mt-3 text-muted-foreground">{current.text}</p>
              <div className="mt-8 border-t border-border pt-6">
                <motion.div
                  key={`m-${active}`}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.1 }}
                >
                  <span className="text-foreground text-4xl font-bold">
                    {current.metric.value}
                  </span>
                </motion.div>
                <p className="mt-2 text-sm font-medium">{current.metric.label}</p>
                <p className="mt-1 text-xs text-gold">{current.metric.delta}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen">
      <section id="services" className="enterprise-hero relative isolate overflow-hidden border-b border-border">
        <NeuralVisual />
        <div className="hero-shade absolute inset-0 -z-10" />
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-gold shadow-glow"><Gem className="h-3.5 w-3.5 icon-pulse" /> Coming Soon · Full product &amp; plans — demo available today</span>
            <h1 className="mt-7 max-w-2xl text-5xl font-semibold leading-tight sm:text-6xl">A decision agent for founders, executives &amp; agencies.</h1>
            <h2 className="mt-6 max-w-xl text-2xl font-medium leading-tight text-gold sm:text-3xl">Your situation in. A decision memo out.</h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">Describe a decision you face, add your numbers, and CeoAgent.si returns a structured decision memo: a clear verdict, why, actions for the next 7/30/90 days, risks, and metrics to watch. Try the demo free — no account needed.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="premium" className="breathing h-12 px-6"><Link to="/try">Try the demo <ArrowRight /></Link></Button>
              <Button asChild variant="glass" className="h-12 px-6"><a href="#sample-memo">See a sample memo <ArrowUpRight /></a></Button>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-6 text-xs text-muted-foreground"><span>For founders &amp; small teams</span><span>For SMB CEOs &amp; executives</span><span>For agencies &amp; consultants</span></div>
          </motion.div>
        </div>
      </section>

      <section id="audiences" className="border-b border-border px-6 py-12">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {[["Solo founders & small teams", "Validate strategy, watch runway, and decide what to focus on this week — without hiring a chief of staff."], ["SMB CEOs & executives", "Turn scattered updates into a weekly brief your leadership team can act on, with risks and owners attached."], ["Agencies & consultants", "Produce consistent, client-ready decision memos and briefs across every account you advise."]].map(([title, text]) => (
            <div key={title}><p className="text-xs font-semibold uppercase text-gold">{title}</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-b border-border px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="text-xs font-semibold uppercase text-gold">How it works</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">From your numbers to a decision you can defend.</h2>
          </motion.div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map(({ icon: Icon, step, title, text }, i) => (
              <motion.div key={title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.15 }} className="glass group relative rounded-lg p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/40">
                <span className="text-gradient text-sm font-bold">{step}</span>
                <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/15 text-primary transition group-hover:glow"><Icon className="h-6 w-6" /></div>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-muted-foreground">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample memo */}
      <section id="sample-memo" className="border-b border-border bg-surface px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <motion.div {...fadeUp} className="max-w-2xl">
            <span className="text-xs font-semibold uppercase text-gold">See the output</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">This is what the agent gives you.</h2>
            <p className="mt-4 text-muted-foreground">A real decision in, a structured memo out — verdict first, then the actions, risks, and metrics behind it.</p>
          </motion.div>
          <motion.div {...fadeUp} className="mt-10"><SampleMemoPreview /></motion.div>
          <div className="mt-10 text-center">
            <Button asChild variant="premium" className="breathing h-12 px-6"><Link to="/try">Try the demo with your decision <ArrowRight /></Link></Button>
          </div>
        </div>
      </section>

      {/* Agent Hub vision */}
      <section id="agent-hub" className="border-b border-border px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-gold shadow-glow"><Gem className="h-3.5 w-3.5 icon-pulse" /> Coming Soon · Agent Hub</span>
            <h2 className="mt-6 text-3xl font-bold sm:text-4xl">Soon: one comprehensive agent for all your work.</h2>
            <p className="mt-4 text-muted-foreground">Add your agents — research, marketing, sales, finance, operations, support, coding, admin — and CeoAgent will distribute all your work across them, take routine decisions itself within your limits to keep things moving, and give you one summary of everything. You set the goal; CeoAgent runs the team.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="gold" className="h-12 px-6"><a href="/agent-hub">Explore the Agent Hub vision <ArrowRight /></a></Button>
              <Button asChild variant="premium" className="breathing h-12 px-6"><Link to="/try">Try the demo today <ArrowRight /></Link></Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities */}
      <SIChatDemo />
      <Capabilities />

      <section id="security" className="border-y border-border bg-surface px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.15fr_1fr]">
          <motion.div {...fadeUp}>
            <ShieldCheck className="h-9 w-9 text-gold" />
            <p className="mt-6 text-xs font-semibold uppercase text-gold">Trust &amp; privacy</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Honest about where we are</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">CeoAgent.si is in early access. We would rather tell you exactly what is live, what is illustrative, and what is planned than borrow enterprise badges we have not earned yet.</p>
          </motion.div>
          <div className="divide-y divide-border">
            {[[ShieldCheck, "Illustrative demos, labeled", "Demo figures are examples, not your company data and not measured performance claims."], [LockKeyhole, "Private by default", "Waitlist details are stored for early-access contact only and are not publicly readable."], [Fingerprint, "Controls on the roadmap", "SSO, audit logs, and data connectors are planned — we will say so plainly until they ship."]].map(([Icon, title, text]) => {
              const SecurityIcon = Icon as typeof ShieldCheck;
              return <div key={String(title)} className="flex gap-5 py-6 first:pt-0 last:pb-0"><SecurityIcon className="mt-1 h-5 w-5 shrink-0 text-primary" /><div><h3 className="font-medium">{String(title)}</h3><p className="mt-2 text-sm text-muted-foreground">{String(text)}</p></div></div>;
            })}
          </div>
        </div>
      </section>

      <section id="coming-soon" className="border-b border-border px-6 py-20">
        <motion.div {...fadeUp} className="relative mx-auto max-w-5xl overflow-hidden rounded-xl border-2 border-gold/60 bg-card p-8 text-center shadow-glow sm:p-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />
          <div className="relative">
            <Gem className="mx-auto h-9 w-9 text-gold icon-pulse" />
            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-gold">Coming Soon</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">The full product &amp; plans are coming soon.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">Accounts, saved reports, and subscription plans are on the way. Explore the demo and sample memo today, then join the waitlist to be first in when the full product opens.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button asChild variant="premium" className="breathing h-12 px-6"><Link to="/try">Try the demo today <ArrowRight /></Link></Button>
              <Button asChild variant="gold" className="h-12 px-6"><a href="#waitlist">Join the waitlist</a></Button>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="waitlist" className="waitlist-band px-6 py-20 sm:py-24">
        <motion.div {...fadeUp} className="mx-auto max-w-5xl text-center">
          <Gem className="mx-auto h-8 w-8 text-gold icon-pulse" />
          <p className="mt-6 text-xs font-semibold uppercase text-muted-foreground">Stay in the loop</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">Be first to put <span className="text-gold">CeoAgent.si</span> to work.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">Explore the demo and sample memo today. Join the list and we will tell you when the full product and plans open.</p>
          <div className="mx-auto max-w-2xl"><WaitlistForm /></div>
        </motion.div>
      </section>

      <section aria-label="Domain for sale" className="border-t border-border px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 rounded-lg border border-gold/40 bg-surface px-6 py-5">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-gold">Domain for sale:</span>{" "}
            <span className="font-medium text-foreground">CeoAgent.si</span> is available for
            acquisition.
          </p>
          <Button asChild variant="gold" className="h-10 px-5">
            <a href={`${CONTACT}?subject=${encodeURIComponent("Offer for CeoAgent.si domain")}`}>
              Make an offer <ArrowUpRight />
            </a>
          </Button>
        </div>
      </section>

      <footer className="px-6 pb-8 pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 pb-16 md:grid-cols-[2fr_1fr_1fr_1fr]">
            <div><Logo /><p className="mt-5 text-xl font-semibold">CeoAgent.si</p><p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">Your AI chief of staff.<br />Decision memos and weekly briefs.</p><a href={CONTACT} className="mt-6 inline-flex items-center gap-2 text-sm text-gold"><Mail className="h-4 w-4" /> Support <ArrowUpRight className="h-3 w-3" /></a></div>
            <div><h3 className="text-xs font-semibold uppercase text-muted-foreground">Platform</h3><nav aria-label="Platform" className="mt-6 flex flex-col gap-4 text-sm"><a className="nav-link" href="#capabilities">Capabilities</a><a className="nav-link" href="#audiences">Who it is for</a><a className="nav-link" href="#how-it-works">How It Works</a><a className="nav-link" href="#security">Trust &amp; Privacy</a></nav></div>
            <div><h3 className="text-xs font-semibold uppercase text-muted-foreground">Company</h3><nav aria-label="Company" className="mt-6 flex flex-col gap-4 text-sm"><a className="nav-link" href="/try">Try the demo</a><a className="nav-link" href="#sample-memo">Sample memo</a><a className="nav-link" href="#waitlist">Join the list</a><a className="nav-link" href="/decision-memo">Decision memo</a><a className="nav-link" href="/decision-memo-template">Memo template</a><a className="nav-link" href="/agent-hub">Agent Hub (Coming Soon)</a><a className="nav-link" href="/guides">Guides</a><a className="nav-link" href="/for-founders">For founders</a><a className="nav-link" href="/for-executives">For executives</a><a className="nav-link" href="/for-agencies">For agencies</a><a className="nav-link" href={`${CONTACT}?subject=${encodeURIComponent("Offer for CeoAgent.si domain")}`}>Domain for sale — make an offer</a></nav></div>
            <div><h3 className="text-xs font-semibold uppercase text-muted-foreground">Trust & Legal</h3><nav aria-label="Trust and legal" className="mt-6 flex flex-col gap-4 text-sm"><LegalLinks /><a href="#security" className="nav-link">Security</a></nav></div>
          </div>
          <div className="flex flex-col justify-between gap-5 border-t border-border pt-7 text-xs text-muted-foreground sm:flex-row"><p>© 2026 CeoAgent.si. All rights reserved.</p><p>For founders, executives &amp; agencies</p></div>
        </div>
      </footer>
    </div>
    </MotionConfig>
  );
}
