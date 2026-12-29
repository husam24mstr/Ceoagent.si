export interface SeoSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface SeoPage {
  path: string;
  keyword: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: SeoSection[];
  faqs: SeoFaq[];
  showSample?: boolean;
}

export interface Guide {
  slug: string;
  keyword: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: SeoSection[];
  faqs: SeoFaq[];
}

const demoNote =
  "CeoAgent.si is in early access: you can explore the demo and a clearly labeled sample memo today, and join the waitlist for the full product. Plans are coming soon.";

export const seoPages: Record<string, SeoPage> = {
  decisionMemo: {
    path: "/decision-memo",
    keyword: "decision memo",
    title: "What Is a Decision Memo? Format, Example & Demo | CeoAgent.si",
    description:
      "A decision memo turns a hard call into a verdict, reasoning, 7/30/90-day actions, risks and metrics. See the format, a sample memo, and try the CeoAgent.si demo.",
    eyebrow: "Decision memo · guide & demo",
    h1: "What is a decision memo — and why leaders write one before they commit",
    intro:
      "A decision memo is a short, structured document that records a consequential choice before you make it: the verdict, the reasoning behind it, the actions that follow, the risks you accept, and the metrics that will tell you if you were right. It replaces scattered notes and gut-feel debates with one page everyone can challenge.",
    showSample: true,
    sections: [
      {
        heading: "The anatomy of a good decision memo",
        paragraphs: [
          "Every strong decision memo answers five questions in order. First, what is the verdict — the actual decision, stated in one or two sentences, not a list of options. Second, why — the two or four facts or numbers that carry the argument. Third, what happens next, split into actions for the next 7, 30 and 90 days so momentum and accountability are built in. Fourth, what could go wrong, paired with a concrete mitigation for each risk. Fifth, which metrics you will watch, and when you will revisit the call.",
          "That structure is exactly what the CeoAgent.si demo produces from your situation and numbers, so you can judge the format on a real example before the full product opens.",
        ],
        bullets: [
          "Verdict — the decision, stated plainly, with the constraint that shaped it",
          "Why — the numbers and facts that make the verdict defensible",
          "Actions — owned next steps for 7, 30 and 90 days",
          "Risks & mitigations — what could break, and what you will do about it",
          "Metrics & open questions — how you will know, and what you still do not know",
        ],
      },
      {
        heading: "When a decision memo beats a meeting",
        paragraphs: [
          "Meetings reward whoever talks fastest. A memo rewards whoever thinks clearest. Writing the verdict and the numbers down forces hidden assumptions into the open: runway math, pipeline coverage, hiring capacity, churn. Readers can disagree with a specific line instead of relitigating the whole topic, and the decision stays on record when results arrive — which is how teams actually learn.",
          "Use a decision memo for hiring plans, pricing changes, market entry, budget allocation, product bets and any call that is expensive to reverse.",
        ],
      },
      {
        heading: "See one, then try your own",
        paragraphs: [
          "Below is a sample memo for a common founder decision — hire now or wait — labeled as illustrative. It shows the exact output format: verdict first, reasoning tied to numbers, dated actions, risks with mitigations, and metrics to watch.",
          demoNote,
        ],
      },
    ],
    faqs: [
      {
        question: "How long should a decision memo be?",
        answer:
          "One page is the target. If the verdict, reasoning, actions, risks and metrics do not fit on one page, the decision is probably two decisions — split it.",
      },
      {
        question: "What is the difference between a decision memo and a proposal?",
        answer:
          "A proposal asks for permission and lists options. A decision memo commits to a verdict and records why, what happens next, and how success will be measured.",
      },
      {
        question: "Can I generate a decision memo with CeoAgent.si?",
        answer:
          "The demo is available to explore today with a labeled sample memo, and the full product is coming soon. Join the waitlist to be first in when live generation and saved reports open for everyone.",
      },
    ],
  },
  decisionMemoTemplate: {
    path: "/decision-memo-template",
    keyword: "decision memo template",
    title: "Free Decision Memo Template (Copy & Use) | CeoAgent.si",
    description:
      "Copy a practical decision memo template: verdict, why, 7/30/90-day actions, risks, metrics and open questions. Includes a filled sample and a free demo.",
    eyebrow: "Free template",
    h1: "Decision memo template you can copy today",
    intro:
      "Use this template for any consequential call — a hire, a price change, a market bet. Fill in the verdict first, then force every later section to justify it with numbers. Copy the structure below into your doc tool of choice.",
    showSample: true,
    sections: [
      {
        heading: "How to fill it in (15 minutes)",
        paragraphs: [
          "Start with the constraint, not the ambition: cash, runway, capacity, deadline. Then write the verdict in one sentence. If you cannot, you are not deciding yet — you are still exploring, and the open-questions section is where the blockers belong.",
          "Keep each action owned and dated. “Improve pipeline” is a wish; “split the 22 open opportunities into founder-led and rep-owned by Friday” is an action.",
        ],
        bullets: [
          "Verdict: one sentence, plus the constraint that shaped it",
          "Why: 2–4 facts with numbers, not adjectives",
          "Actions: 7 days (start), 30 days (prove), 90 days (decide again)",
          "Risks: each risk paired with a mitigation you control",
          "Metrics: 3 numbers max, reviewed on a named cadence",
          "Open questions: what would change the verdict if answered differently",
        ],
      },
      {
        heading: "Common template mistakes",
        paragraphs: [
          "The most common failure is a verdict section that lists options instead of choosing. The second is metrics nobody reviews. The third is risks without mitigations — a worry list is not a plan. The sample memo below shows each section filled in for a hiring decision so you can copy the depth, not just the headings.",
          demoNote,
        ],
      },
    ],
    faqs: [
      {
        question: "Is this decision memo template free to use?",
        answer:
          "Yes. Copy the structure and use it in your own documents. The CeoAgent.si demo shows the same format filled in as a sample memo.",
      },
      {
        question: "Who should write the decision memo?",
        answer:
          "The person closest to the decision and its numbers. Reviewers should challenge specific lines — assumptions, metrics, mitigations — rather than rewrite the verdict by committee.",
      },
    ],
  },
  forFounders: {
    path: "/for-founders",
    keyword: "decision making tool for founders",
    title: "Decision Memos for Founders | CeoAgent.si Demo",
    description:
      "Founders: turn hiring, pricing, runway and growth calls into structured decision memos with verdicts, 7/30/90-day actions, risks and metrics. Try the demo.",
    eyebrow: "For founders & small teams",
    h1: "Founder decisions, written down like they matter — because they do",
    intro:
      "As a founder you make expensive calls with incomplete data every week: hire or wait, raise prices or grow volume, chase a new segment or double down. CeoAgent.si turns your situation and numbers into a decision memo you can act on and revisit, instead of a thread of opinions.",
    showSample: true,
    sections: [
      {
        heading: "Decisions founders bring to CeoAgent.si",
        paragraphs: [
          "The pattern is always the same: a real constraint (runway, capacity, churn), two plausible options, and a cost for waiting. A memo forces the trade-off into numbers before emotion or urgency decides for you.",
        ],
        bullets: [
          "Hiring: one sales rep now vs two after pipeline proves out (see the sample memo)",
          "Pricing: raise prices 15% now vs grow volume first",
          "Runway: cut burn, raise a bridge, or push for revenue milestones",
          "Product: build the enterprise feature or fix onboarding drop-off",
          "Growth: new channel test budget vs doubling down on what works",
        ],
      },
      {
        heading: "Why the 7/30/90 structure fits startups",
        paragraphs: [
          "Startups die from unreviewed decisions, not from single bad ones. Splitting actions into 7, 30 and 90 days builds the review into the decision itself: start now, prove within a month, and explicitly decide again within a quarter with fresh metrics. That cadence matches how runway and pipeline actually move.",
          demoNote,
        ],
      },
    ],
    faqs: [
      {
        question: "I am a solo founder. Is a decision memo overkill?",
        answer:
          "No — solo founders benefit most, because the memo is the second brain that challenges your assumptions and remembers why you chose what you chose when results arrive.",
      },
      {
        question: "What numbers should I bring to the demo?",
        answer:
          "Cash and monthly burn, revenue or MRR and growth rate, pipeline or customer counts, and the cost of the option you are considering. Rough, honest numbers beat precise guesses.",
      },
    ],
  },
  forExecutives: {
    path: "/for-executives",
    keyword: "executive decision memo",
    title: "Executive Decision Memos & Weekly Briefs | CeoAgent.si",
    description:
      "Executives: board-grade decision memos and weekly briefs from your numbers — verdict, actions, risks, metrics. See a sample memo and try the demo.",
    eyebrow: "For CEOs & executives",
    h1: "Board-grade decision memos without the board-pack overhead",
    intro:
      "Executives do not need more dashboards; they need decisions recorded with reasoning, owners and review dates. CeoAgent.si formats your situation and numbers as a decision memo — verdict, why, 7/30/90-day actions, risks and metrics — ready to share with a leadership team or board.",
    showSample: true,
    sections: [
      {
        heading: "From weekly numbers to a weekly brief",
        paragraphs: [
          "The same structure powers a weekly executive brief: what changed in the numbers, which decisions are due, which risks moved, and which metrics need attention. A consistent format means leadership reads for changes and decisions, not for narrative — and nothing important hides in a slide footnote.",
        ],
        bullets: [
          "Budget allocation across teams with explicit trade-offs",
          "Market entry or exit calls with staged commitments",
          "Hiring plans tied to pipeline, capacity and runway",
          "Pricing and packaging changes with churn risk stated upfront",
          "Board updates that lead with decisions, not activity",
        ],
      },
      {
        heading: "Decisions your future self can audit",
        paragraphs: [
          "When a call works, a memo shows which assumption carried it. When it does not, the memo shows exactly where reality diverged — the metric, the risk, the open question. That audit trail is how executive teams compound judgment instead of repeating debates.",
          demoNote,
        ],
      },
    ],
    faqs: [
      {
        question: "How is this different from a board report?",
        answer:
          "A board report describes what happened. A decision memo commits to what happens next: verdict, dated actions, risks with mitigations, and the metrics that will trigger a revisit.",
      },
      {
        question: "Can my leadership team use the same format?",
        answer:
          "Yes — the format is deliberately simple: verdict, why, 7/30/90 actions, risks, metrics, open questions. Consistency across teams is what makes memos comparable and reviewable.",
      },
    ],
  },
  forAgencies: {
    path: "/for-agencies",
    keyword: "decision memo for consultants",
    title: "Decision Memos for Agencies & Consultants | CeoAgent.si",
    description:
      "Agencies and consultants: give every client the same decision-memo format — verdict, actions, risks, metrics — and make your advice auditable. Try the demo.",
    eyebrow: "For agencies & consultants",
    h1: "One decision format for every client you advise",
    intro:
      "Consultants and agencies sell judgment, but judgment delivered in calls and slide decks evaporates. A decision memo per client decision — verdict, reasoning tied to their numbers, dated actions, risks and metrics — makes your advice concrete, trackable and renewable.",
    showSample: true,
    sections: [
      {
        heading: "Why clients renew advisors who write memos",
        paragraphs: [
          "A memo gives the client something to act on Monday morning and something to measure at the next review. When the 30- and 90-day actions come due, the conversation is about results against a written verdict — not about whether the advice was ever clear.",
        ],
        bullets: [
          "Fractional executives: weekly briefs in one consistent format per client",
          "Growth consultants: channel and budget bets with staged proof points",
          "Ops advisors: hiring and process decisions with owners and dates",
          "Agency leads: scope and pricing calls recorded before they become disputes",
        ],
      },
      {
        heading: "Same structure, every engagement",
        paragraphs: [
          "Because every memo shares the verdict / why / 7-30-90 / risks / metrics structure, you can compare decisions across clients and spot your own patterns: which assumptions you over-weight, which risks you under-price. That is how an advisory practice gets sharper, not just busier.",
          demoNote,
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use the memo format with clients today?",
        answer:
          "Yes — copy the free decision memo template and use the sample memo as a depth reference. The full CeoAgent.si product, with saved reports per client, is coming soon; join the waitlist for early access.",
      },
      {
        question: "Does CeoAgent.si replace client workshops?",
        answer:
          "No. Workshops surface options and alignment; the memo records the verdict, actions and metrics afterwards so the workshop outcome survives the week.",
      },
    ],
  },
};

export const guides: Guide[] = [
  {
    slug: "how-to-write-a-decision-memo",
    keyword: "how to write a decision memo",
    title: "How to Write a Decision Memo (Step by Step) | CeoAgent.si",
    description:
      "Step-by-step guide to writing a decision memo: verdict first, numbers over adjectives, 7/30/90 actions, risks with mitigations, and metrics you will actually review.",
    h1: "How to write a decision memo, step by step",
    intro:
      "A decision memo is one page that commits you: verdict, reasoning, dated actions, risks and metrics. Here is how to write one in about fifteen minutes, using the same structure as the CeoAgent.si demo and sample memo.",
    sections: [
      {
        heading: "1. State the constraint before the ambition",
        paragraphs: [
          "Every real decision is shaped by a constraint: cash, runway, capacity, a deadline, a contract. Write it in the first line. “With $420k cash and $31k monthly burn, we have roughly 13 months of runway” immediately tells the reader which options are even possible — and stops the memo becoming a wish list.",
        ],
      },
      {
        heading: "2. Write the verdict in one sentence",
        paragraphs: [
          "The verdict is the decision, not the topic. “Hire one sales rep now; second only after pipeline coverage proves out” can be agreed or challenged. “Sales hiring strategy” cannot. If your verdict needs the word “and” three times, split it into two memos.",
        ],
      },
      {
        heading: "3. Justify with numbers, not adjectives",
        paragraphs: [
          "Pick the two to four facts that actually carry the argument: pipeline coverage, growth rate, churn, cycle length, unit cost. Each “why” line should contain a number a skeptic could check. Adjectives like “strong” and “promising” are where weak decisions hide.",
        ],
      },
      {
        heading: "4. Split actions into 7, 30 and 90 days",
        paragraphs: [
          "Seven days is for starting: scorecards, splits of responsibility, first steps. Thirty days is for proof: the earliest evidence the decision is working. Ninety days is for deciding again with fresh data — including the explicit condition for reversing or doubling down. Every action needs an owner and a date.",
        ],
        bullets: [
          "7 days — start: define the scorecard and who owns what",
          "30 days — prove: first measurable signal, reviewed weekly",
          "90 days — decide again: the threshold for continuing, reversing or scaling",
        ],
      },
      {
        heading: "5. Pair every risk with a mitigation",
        paragraphs: [
          "A risk without a mitigation is anxiety, not analysis. “Rep ramps slowly” becomes useful only next to “90-day scorecard with a clear exit decision.” If you cannot name a mitigation you control, the risk belongs in open questions — and may be a reason to delay the verdict.",
        ],
      },
      {
        heading: "6. Choose metrics you will actually review",
        paragraphs: [
          "Three metrics maximum, each with a review cadence. Runway in months, pipeline coverage versus quota, cycle length by segment. Then list open questions: the unknowns that would change the verdict if answered differently. That list is your research agenda for the next 30 days.",
          "Want the format filled in for you? Explore the demo and the labeled sample memo, and join the waitlist for the full product — plans are coming soon.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long should a decision memo be?",
        answer:
          "One page. Verdict, why, 7/30/90 actions, risks, metrics and open questions — if it runs longer, split the decision.",
      },
      {
        question: "Who reviews a decision memo?",
        answer:
          "Anyone affected by the call. Reviewers challenge specific lines — an assumption, a metric, a mitigation — which keeps debate concrete and fast.",
      },
    ],
  },
  {
    slug: "weekly-executive-brief-template",
    keyword: "weekly executive brief template",
    title: "Weekly Executive Brief Template & Guide | CeoAgent.si",
    description:
      "A practical weekly executive brief template: numbers that moved, decisions due, risks, metrics and next actions — in the decision-memo format leaders actually read.",
    h1: "The weekly executive brief: a template leaders actually read",
    intro:
      "Most weekly reports fail because they describe activity. A weekly executive brief works when it leads with decisions: what changed in the numbers, which calls are due, which risks moved, and what happens next. Here is the template, built on the same structure as a decision memo.",
    sections: [
      {
        heading: "The five sections of a weekly brief",
        paragraphs: [
          "Keep the order fixed every week so readers scan for change, not format. Consistency is the feature: when a section is empty, that itself is information.",
        ],
        bullets: [
          "Numbers that moved — the 3–5 metrics that changed materially, with direction and size",
          "Decisions due — calls that must be made this week, each ready for a decision memo",
          "Actions check — last week's 7-day actions: done, slipped, or killed, with owners",
          "Risks that moved — new risks, and mitigations that are working or failing",
          "Next 7 days — the committed actions and the metric each one should move",
        ],
      },
      {
        heading: "Write it from the numbers, not from meetings",
        paragraphs: [
          "Start the brief from your metric list, not from your calendar. If a number moved, say by how much and what you believe caused it. If a decision is due, link its memo. Meetings then discuss the brief instead of reconstructing the week from memory — which is where most leadership time quietly goes.",
        ],
      },
      {
        heading: "Connect the brief to your decision memos",
        paragraphs: [
          "Every decision due in the brief should graduate into a decision memo with a verdict and 7/30/90 actions; every memo's 30- and 90-day checkpoints should reappear in the brief when they come due. That loop — brief surfaces decisions, memos record them, brief reviews them — is the operating rhythm CeoAgent.si is built around. Explore the demo and sample memo to see the format, and join the waitlist for the full product.",
        ],
      },
    ],
    faqs: [
      {
        question: "How long should a weekly executive brief be?",
        answer:
          "One page, five fixed sections: numbers that moved, decisions due, actions check, risks that moved, next 7 days. If it needs an appendix, link memos instead of expanding the brief.",
      },
      {
        question: "Who should write the weekly brief?",
        answer:
          "One owner, close to the numbers — typically the CEO, chief of staff or ops lead. Contributors supply metrics; one voice keeps the brief decision-focused.",
      },
    ],
  },
  {
    slug: "founder-decision-making-framework",
    keyword: "founder decision making framework",
    title: "A Founder Decision-Making Framework That Uses Your Numbers | CeoAgent.si",
    description:
      "A practical founder decision-making framework: constraint first, verdict in one sentence, staged 7/30/90 commitments, risks with mitigations, metrics with review dates.",
    h1: "A founder decision-making framework built on your numbers",
    intro:
      "Founders do not lack frameworks; they lack a format that forces their own numbers into the decision before urgency does. This framework is deliberately small: five moves, applied the same way to hiring, pricing, runway and product bets.",
    sections: [
      {
        heading: "Move 1 — Name the constraint",
        paragraphs: [
          "Runway, capacity, churn, a deadline: the binding constraint decides which options exist. Write it first, with numbers. Most bad founder decisions are good ideas applied past their constraint — two hires on ten months of runway, a new segment while onboarding leaks.",
        ],
      },
      {
        heading: "Move 2 — Commit to a verdict, staged",
        paragraphs: [
          "Decide, but stage the commitment: the smallest version that tests the belief. One rep before two. A price test on new customers before repricing everyone. Staging converts irreversible bets into sequenced evidence — and the memo records the threshold for the next stage before optimism moves the goalposts.",
        ],
      },
      {
        heading: "Move 3 — Pre-write the reversal conditions",
        paragraphs: [
          "Before you start, write what would make you stop, reverse or double down, and by when. “Second hire only if rep-owned pipeline coverage is at least 3x quota by day 90” is a decision your future self can execute without a fresh emotional debate.",
        ],
        bullets: [
          "Continue if: the proof metric hits its threshold by the review date",
          "Reverse if: the risk you named materializes despite mitigation",
          "Double down if: results beat the threshold early — decide the scale-up now, not later",
        ],
      },
      {
        heading: "Move 4 — Review on the memo's schedule, not your mood",
        paragraphs: [
          "The 7/30/90 actions in a decision memo are review appointments with your past reasoning. Keep them even when things feel fine — especially then. Founders who review on schedule catch drift while it is cheap; founders who review on anxiety catch it when it is expensive.",
        ],
      },
      {
        heading: "Move 5 — Keep the audit trail",
        paragraphs: [
          "Saved memos turn scattered calls into a track record: which assumptions you over-weight, which risks you under-price, which metrics actually predicted outcomes. That record is the closest thing a founder has to compounding judgment. CeoAgent.si is built to produce and save exactly this format — explore the demo and sample memo today, and join the waitlist for the full product and plans, coming soon.",
        ],
      },
    ],
    faqs: [
      {
        question: "How is this different from generic decision frameworks?",
        answer:
          "It starts from your constraint and your numbers, commits to a staged verdict, and pre-writes reversal conditions with review dates — instead of scoring options in the abstract.",
      },
      {
        question: "What decisions does this framework fit?",
        answer:
          "Hiring, pricing, runway and burn, channel bets, product scope, market entry — any call that is expensive to reverse and shaped by a measurable constraint.",
      },
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

export const decisionMemoTemplateText = `DECISION MEMO

Decision: [one sentence]
Date / Owner: [date] / [name]
Constraint: [cash, runway, capacity or deadline, with numbers]

VERDICT
[The decision, in one or two sentences, including what you are NOT doing yet.]

WHY
- [Fact with a number that carries the argument]
- [Fact with a number]
- [Fact with a number]

ACTIONS
Next 7 days (start):
- [Owned, dated action]
Next 30 days (prove):
- [Earliest measurable signal, reviewed weekly]
Next 90 days (decide again):
- [Threshold for continuing, reversing or scaling]

RISKS & MITIGATIONS
- Risk: [what could break] → Mitigation: [what you control]
- Risk: [what could break] → Mitigation: [what you control]

METRICS TO WATCH (max 3, with review cadence)
- [Metric, reviewed weekly/monthly]

OPEN QUESTIONS
- [Unknown that would change the verdict if answered differently]`;
