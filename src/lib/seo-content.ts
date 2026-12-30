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
  "CeoAgent is in early access: you can explore the demo and a clearly labeled sample memo today, and join the waitlist for the full product. Plans are coming soon.";

export const seoPages: Record<string, SeoPage> = {
  decisionMemo: {
    path: "/decision-memo",
    keyword: "decision memo",
    title: "What Is a Decision Memo? Format, Example & Demo | CeoAgent",
    description:
      "A decision memo turns a hard call into a verdict, reasoning, 7/30/90-day actions, risks and metrics. See the format, a sample memo, and try the CeoAgent demo.",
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
          "That structure is exactly what the CeoAgent demo produces from your situation and numbers, so you can judge the format on a real example before the full product opens.",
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
        question: "Can I generate a decision memo with CeoAgent?",
        answer:
          "The demo is available to explore today with a labeled sample memo, and the full product is coming soon. Join the waitlist to be first in when live generation and saved reports open for everyone.",
      },
    ],
  },
  decisionMemoTemplate: {
    path: "/decision-memo-template",
    keyword: "decision memo template",
    title: "Free Decision Memo Template (Copy & Use) | CeoAgent",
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
          "Yes. Copy the structure and use it in your own documents. The CeoAgent demo shows the same format filled in as a sample memo.",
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
    title: "Decision Memos for Founders | CeoAgent Demo",
    description:
      "Founders: turn hiring, pricing, runway and growth calls into structured decision memos with verdicts, 7/30/90-day actions, risks and metrics. Try the demo.",
    eyebrow: "For founders & small teams",
    h1: "Founder decisions, written down like they matter — because they do",
    intro:
      "As a founder you make expensive calls with incomplete data every week: hire or wait, raise prices or grow volume, chase a new segment or double down. CeoAgent turns your situation and numbers into a decision memo you can act on and revisit, instead of a thread of opinions.",
    showSample: true,
    sections: [
      {
        heading: "Decisions founders bring to CeoAgent",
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
    title: "Executive Decision Memos & Weekly Briefs | CeoAgent",
    description:
      "Executives: board-grade decision memos and weekly briefs from your numbers — verdict, actions, risks, metrics. See a sample memo and try the demo.",
    eyebrow: "For CEOs & executives",
    h1: "Board-grade decision memos without the board-pack overhead",
    intro:
      "Executives do not need more dashboards; they need decisions recorded with reasoning, owners and review dates. CeoAgent formats your situation and numbers as a decision memo — verdict, why, 7/30/90-day actions, risks and metrics — ready to share with a leadership team or board.",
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
    title: "Decision Memos for Agencies & Consultants | CeoAgent",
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
          "Yes — copy the free decision memo template and use the sample memo as a depth reference. The full CeoAgent product, with saved reports per client, is coming soon; join the waitlist for early access.",
      },
      {
        question: "Does CeoAgent replace client workshops?",
        answer:
          "No. Workshops surface options and alignment; the memo records the verdict, actions and metrics afterwards so the workshop outcome survives the week.",
      },
    ],
  },
};

export const guides: Guide[] = [
  {
    slug: "super-intelligence-si-vs-ai",
    keyword: "super intelligence si vs ai",
    title: "SI vs AI: Super Intelligence Explained, Honestly | CeoAgent",
    description:
      "SI vs AI explained: AI is one intelligence, SI (Super Intelligence) is many intelligences led as one. CeoAgent's thesis, how it gathers your SI agents, surfaces disagreement, and writes one decision memo.",
    h1: "SI vs AI: Super Intelligence is many intelligences, led as one",
    intro:
      "AI — Artificial Intelligence — is one intelligence at a time: one model, one tool, one confident answer, with you coordinating everything around it. SI — Super Intelligence — is our name for what comes next: many intelligences gathered, orchestrated and synthesized into decisions no single agent would reach alone. That is the thesis behind CeoAgent, and behind the .si in ceoagent.si: .si for Super Intelligence.",
    sections: [
      {
        heading: "The honest part first: SI is a thesis, not a claim",
        paragraphs: [
          "Nobody has built superintelligence, and CeoAgent does not claim to have. SI is a direction, not a finished state: as models multiply and specialise, the scarce skill stops being access to one smart model and becomes leadership of many — deciding which agent gets which work, where their answers conflict, and what the combined verdict should be. CeoAgent is built for that leadership layer, and we label what is live today versus Coming Soon on every page.",
        ],
      },
      {
        heading: "AI is one intelligence. SI is many, led as one",
        paragraphs: [
          "With AI tools, you are the integration layer: three tabs, three half-answers, and the synthesis happens in your head. With SI, a lead agent does that work — it receives your goal, distributes it to the SI agents you already use, compares what comes back, and hands you one decision you can act on and audit later.",
        ],
        bullets: [
          "AI: one model, one answer, hidden assumptions, you coordinate",
          "SI: many models and specialised agents, one lead agent coordinating",
          "AI output: a chat transcript you still have to turn into a decision",
          "SI output: one decision memo — verdict, why, 7/30/90 actions, risks, metrics",
        ],
      },
      {
        heading: "How CeoAgent gathers your SI agents",
        paragraphs: [
          "Agent Hub early access is live for signed-in users: connect ChatGPT (OpenAI), Claude (Anthropic), Gemini (Google) or OpenRouter with your own API keys — bring your own key (BYOK), so usage runs on your provider accounts with no token markup from us. Your keys stay on your device, never in our database. Delegate one goal to all connected agents in parallel, compare their answers side by side, then synthesize. Specialised agents via API/MCP and full autonomy within limits you set are Coming Soon; see Agent Hub for exactly what is live.",
        ],
      },
      {
        heading: "Disagreement is the signal, not the noise",
        paragraphs: [
          "Ask several agents the same goal with the same numbers and they will often disagree — on assumptions, risks, even the verdict. A single AI answer hides those assumptions; SI surfaces them. Every CeoAgent memo keeps a 'where your agents disagreed' section, so you can see which variable the decision actually depends on and check that variable instead of trusting one confident paragraph. Our guide to SI agent orchestration goes deeper on routing, comparing and synthesizing.",
        ],
      },
      {
        heading: "From many answers to one decision memo",
        paragraphs: [
          "The unit of SI output is not chat, it is a decision: verdict, reasoning, 7/30/90-day actions, risks with mitigations, metrics and open questions — saved to your account and exportable as Markdown. Start free: try the demo and its clearly labeled sample memo to see the format, then open Agent Hub when you are ready to connect your own agents.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does SI mean?",
        answer:
          "SI means Super Intelligence: many intelligences — models and specialised agents — gathered, orchestrated and synthesized by one lead agent into decisions beyond any single agent. It is CeoAgent's thesis and the meaning of the .si in ceoagent.si.",
      },
      {
        question: "Is SI the same as superintelligence?",
        answer:
          "No. Superintelligence as a finished, beyond-human system does not exist today, and CeoAgent does not claim it does. SI names the practical next step: leading many existing intelligences as one, with disagreement surfaced and decisions documented.",
      },
      {
        question: "Which agents can CeoAgent gather today?",
        answer:
          "In Agent Hub early access: ChatGPT (OpenAI), Claude (Anthropic), Gemini (Google) and OpenRouter, connected with your own API keys (BYOK) that stay on your device. Specialised API/MCP agents are Coming Soon.",
      },
      {
        question: "Can I try CeoAgent for free?",
        answer:
          "Yes — the demo and labeled sample memo are free with no account. Agent Hub early access runs on your own provider keys, so you can start with a provider free tier where one is offered.",
      },
    ],
  },
  {
    slug: "chatgpt-vs-claude-vs-gemini-for-decisions",
    keyword: "chatgpt vs claude vs gemini for business decisions",
    title: "ChatGPT vs Claude vs Gemini for Decisions — Or Ask All Three | CeoAgent",
    description:
      "ChatGPT (OpenAI) vs Claude (Anthropic) vs Gemini (Google) for business decisions: honest strengths, when to use each, no fake benchmarks — and why asking all three in CeoAgent Agent Hub beats picking one.",
    h1: "ChatGPT vs Claude vs Gemini for decisions — or ask all three",
    intro:
      "Founders and executives keep asking which model makes the best business decisions: ChatGPT (OpenAI), Claude (Anthropic) or Gemini (Google). The honest answer is that each is strong in different ways, the lead changes with every release, and any ranking with precise scores would be outdated or invented — so this guide gives no fake benchmarks. It explains when each tends to help, and why the better move for an expensive decision is not picking a winner at all: ask all three the same goal, see where they disagree, and synthesize one decision memo. That is SI — Super Intelligence: many intelligences, led as one — and it is what CeoAgent Agent Hub does with your own keys.",
    sections: [
      {
        heading: "ChatGPT (OpenAI): the broad generalist",
        paragraphs: [
          "ChatGPT is usually the first model teams reach for, and for decisions its strength is breadth: strategy brainstorming, market framing, drafting the options list, and turning a messy situation into structured pros and cons. If you need a fast first pass on a hiring, pricing or growth call — or help wording the decision itself — it is a sensible default. The risk is the same as its strength: a fluent, confident answer can make a thin analysis feel finished. Treat its verdict as a draft to challenge, not a conclusion, and check the numbers it assumed on your behalf.",
        ],
        bullets: [
          "Reach for it: framing options, first-pass strategy, drafting and restructuring",
          "Watch for: confident tone outrunning the evidence you actually gave it",
        ],
      },
      {
        heading: "Claude (Anthropic): the careful reader",
        paragraphs: [
          "Claude tends to shine when the decision comes with long material to absorb: board notes, contracts, customer transcripts, a long memo draft. It is often the model people trust to read everything, keep track of caveats, and push back politely on weak reasoning. For decisions where the risk section matters more than the brainstorm — a market entry, a budget reallocation, a hire with real downside — that carefulness is valuable. The trade-off can be caution: a careful answer still needs you to force a verdict, a date and a reversal condition, or it stays analysis instead of becoming a decision.",
        ],
        bullets: [
          "Reach for it: long documents, risk review, challenging a draft memo",
          "Watch for: thorough analysis that stops short of committing to a verdict",
        ],
      },
      {
        heading: "Gemini (Google): the researcher in your workspace",
        paragraphs: [
          "Gemini's practical strength is proximity to Google's ecosystem and to current information: if your numbers live in Google Sheets, your notes in Docs and your context in Drive, asking Gemini can mean less copy-pasting and fresher grounding for market or competitor questions. For decisions that depend on what is true right now — pricing in your category, a competitor's latest move — that freshness helps. As with the others, freshness is not judgment: verify the sources behind any claim the decision depends on, and separate what it found from what it inferred.",
        ],
        bullets: [
          "Reach for it: current-information questions, decisions tied to Google Workspace material",
          "Watch for: retrieved facts blended with inference — check the sources that matter",
        ],
      },
      {
        heading: "Why picking one winner is the wrong frame",
        paragraphs: [
          "These are tendencies, not rankings: models update constantly, prompts and the numbers you supply matter as much as the model, and the same model can give a strong and a weak answer to the same decision on different days. More importantly, a single answer — from any of them — hides its assumptions. If the model silently assumes churn stays flat or a hire ramps in 60 days, the verdict inherits that guess without labeling it. For a cheap, reversible call, one model is fine. For an expensive-to-reverse call, the disagreement between models is exactly the information you need: it shows which variable the decision actually depends on.",
        ],
      },
      {
        heading: "Ask all three in CeoAgent Agent Hub (BYOK)",
        paragraphs: [
          "Agent Hub early access is live for signed-in users: connect ChatGPT (OpenAI), Claude (Anthropic), Gemini (Google) or OpenRouter with your own API keys — bring your own key (BYOK), keys stay on your device and never in our database, usage runs on your provider accounts with no token markup from us. State the goal and constraint once, with your numbers; CeoAgent delegates to all connected models in parallel so answers stay independent, shows them side by side, and synthesizes one decision memo — verdict, why, 7/30/90-day actions, risks with mitigations, metrics and open questions — including a 'where your agents disagreed' section so the synthesis stays auditable. Full autonomy and specialised API/MCP agents are Coming Soon. New to the idea? Read our SI vs AI guide first, then try the free demo to see the memo format before connecting anything.",
        ],
        bullets: [
          "Same goal, same numbers, three independent answers — no anchoring",
          "Disagreement surfaced explicitly instead of averaged away",
          "One saved decision memo out, not three chat transcripts",
          "Your keys, your provider billing, no token markup",
        ],
      },
    ],
    faqs: [
      {
        question: "Which is best for business decisions: ChatGPT, Claude or Gemini?",
        answer:
          "There is no stable winner and we will not invent benchmark scores. ChatGPT (OpenAI) is a strong broad generalist for framing options, Claude (Anthropic) tends to excel at careful reading and risk review, and Gemini (Google) is handy for current information and Google Workspace material. For expensive decisions, asking all three and comparing disagreement beats picking one.",
      },
      {
        question: "How do I ask ChatGPT, Claude and Gemini the same question at once?",
        answer:
          "In CeoAgent Agent Hub, connect the models with your own API keys (BYOK), state one goal with your numbers, and delegate in parallel. You get side-by-side answers plus one synthesized decision memo including where your agents disagreed.",
      },
      {
        question: "What does BYOK cost, and where are my keys stored?",
        answer:
          "Usage is billed by each provider on your own account — often nothing inside a provider free tier where one is offered — and CeoAgent adds no token markup. Keys stay in your browser's local storage on your device, are sent per request over HTTPS, and are never stored in our database or logged.",
      },
      {
        question: "Can I try CeoAgent before connecting any model?",
        answer:
          "Yes — the demo and clearly labeled sample memo are free with no account, so you can judge the decision-memo format first. Agent Hub early access is live for signed-in users; full autonomy is Coming Soon.",
      },
    ],
  },
  {
    slug: "how-to-write-a-decision-memo",
    keyword: "how to write a decision memo",
    title: "How to Write a Decision Memo (Step by Step) | CeoAgent",
    description:
      "Step-by-step guide to writing a decision memo: verdict first, numbers over adjectives, 7/30/90 actions, risks with mitigations, and metrics you will actually review.",
    h1: "How to write a decision memo, step by step",
    intro:
      "A decision memo is one page that commits you: verdict, reasoning, dated actions, risks and metrics. Here is how to write one in about fifteen minutes, using the same structure as the CeoAgent demo and sample memo.",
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
    title: "Weekly Executive Brief Template & Guide | CeoAgent",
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
          "Every decision due in the brief should graduate into a decision memo with a verdict and 7/30/90 actions; every memo's 30- and 90-day checkpoints should reappear in the brief when they come due. That loop — brief surfaces decisions, memos record them, brief reviews them — is the operating rhythm CeoAgent is built around. Explore the demo and sample memo to see the format, and join the waitlist for the full product.",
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
    title: "A Founder Decision-Making Framework That Uses Your Numbers | CeoAgent",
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
          "Saved memos turn scattered calls into a track record: which assumptions you over-weight, which risks you under-price, which metrics actually predicted outcomes. That record is the closest thing a founder has to compounding judgment. CeoAgent is built to produce and save exactly this format — explore the demo and sample memo today, and join the waitlist for the full product and plans, coming soon.",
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
  {
    slug: "ai-agent-orchestration",
    keyword: "ai agent orchestration",
    title: "SI Agent Orchestration: One Agent Leading Your Other Agents | CeoAgent",
    description:
      "SI agent orchestration (AI agent orchestration) in practice: connect the models and agents you already use, delegate one goal, compare answers, and get one decision memo.",
    h1: "SI agent orchestration: one agent leading your other agents",
    intro:
      "Most people now work with several models and specialised SI agents — one for writing, one for code, one for research — each in its own tab, with you as the manual coordinator. SI agent orchestration flips that: one lead agent receives your goal, distributes the work, compares what comes back, and hands you a single decision. That lead-agent role is what CeoAgent's Agent Hub is built for.",
    sections: [
      {
        heading: "The problem: you are the integration layer",
        paragraphs: [
          "Asking three models the same question means three tabs, three half-answers, and you doing the synthesis in your head. The models disagree, but nobody surfaces where or why. Orchestration removes you from the plumbing: the lead agent sends the same goal to each connected model or agent in parallel, collects the answers with their reasoning, and produces one structured output you can act on.",
        ],
      },
      {
        heading: "What good orchestration actually does",
        paragraphs: [
          "It is not just multi-model chat. A useful orchestrator does four things: routes (which agent gets which part of the goal), compares (where answers agree, where they conflict, and which assumptions drive the conflict), synthesizes (one verdict with actions, risks and metrics — not a pile of transcripts), and remembers (the decision and its review dates, so the next brief starts from the last verdict).",
        ],
        bullets: [
          "Route: send the goal to the agents best suited to it, in parallel",
          "Compare: surface disagreement explicitly instead of averaging it away",
          "Synthesize: one decision memo — verdict, why, 7/30/90 actions, risks, metrics",
          "Remember: save the memo and revisit it when the checkpoints come due",
        ],
      },
      {
        heading: "How CeoAgent Agent Hub works today",
        paragraphs: [
          "Agent Hub early access is live for signed-in users: connect ChatGPT (OpenAI), Claude (Anthropic), Gemini (Google) or OpenRouter with your own API keys, delegate one goal to all of them at once, compare the answer cards, then synthesize a decision memo that includes a 'where your agents disagreed' section. Your keys stay on your device, never in our database. Full autonomy — CeoAgent distributing work and taking routine decisions within limits you set — and specialised agents via API/MCP are Coming Soon.",
          "Start with the free demo and sample memo to see the output format, then open Agent Hub when you are ready to connect your own models.",
        ],
      },
      {
        heading: "Orchestration guardrails that matter",
        paragraphs: [
          "Autonomy without limits is how agents spend money or send messages you never approved. A serious orchestrator lets you set the level per agent and per decision type: ask me first, decide and report, or autopilot within limits — with money limits, external-send approval rules, irreversible actions escalated to you, and every decision logged. That control layer is part of CeoAgent's Coming Soon autonomy design, and the reason the memo — not the chat — is the unit of output.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is SI agent orchestration?",
        answer:
          "Coordinating multiple SI agents and models from one place: a lead agent distributes a goal, compares the answers, surfaces disagreement, and synthesizes one decision instead of leaving you to merge tabs by hand.",
      },
      {
        question: "Can I try agent orchestration for free?",
        answer:
          "The CeoAgent demo and sample memo are free to explore. Agent Hub early access works with your own provider API keys (BYOK), so you can start with a provider free tier where one is offered and pay only your provider for usage beyond it.",
      },
    ],
  },
  {
    slug: "multi-agent-decision-making",
    keyword: "multi-agent decision making",
    title: "Multi-Agent Decision Making: Better Calls From Disagreeing Models | CeoAgent",
    description:
      "How multi-agent decision making works: ask several SI agents the same goal, surface where they disagree, and synthesize one decision memo with actions and risks.",
    h1: "Multi-agent decision making: use disagreement, don't average it away",
    intro:
      "One model gives you one confident answer. Several models given the same goal often disagree — on assumptions, risks, even the verdict. That disagreement is not noise; it is the most useful part. Multi-agent decision making turns it into a better call by comparing answers explicitly and synthesizing one decision memo.",
    sections: [
      {
        heading: "Why a single model answer is fragile",
        paragraphs: [
          "A single answer hides its assumptions. If the model silently assumes your churn stays flat or your hire ramps in 60 days, the verdict inherits that guess without labeling it. Ask a second and third model the same goal with the same numbers and the hidden assumptions collide: one stresses runway, another stresses pipeline coverage, a third questions the timeline. Now you can see which assumption actually carries the decision.",
        ],
      },
      {
        heading: "The multi-agent workflow, step by step",
        paragraphs: [
          "State the goal and constraint once, with your numbers. Send it to each connected model in parallel so answers are independent, not anchored on each other. Compare: where do they agree (probably safe ground), where do they disagree (the real decision), and what evidence would settle it. Then synthesize one memo — verdict, why, 7/30/90 actions, risks with mitigations, metrics, open questions — with the disagreement section kept visible, not smoothed over.",
        ],
        bullets: [
          "Same goal, same numbers, independent answers — no anchoring",
          "Agreement map: what every model accepts vs what only one claims",
          "Disagreement section: the assumption each side depends on",
          "One memo out: verdict and dated actions, not three transcripts",
        ],
      },
      {
        heading: "Where this fits founder and executive calls",
        paragraphs: [
          "Hiring pace, pricing changes, market entry, budget allocation: expensive-to-reverse calls where one perspective is a liability. Multi-agent comparison is cheapest exactly where the decision is most expensive — a few model calls against a hire, a quarter of burn, or a pricing mistake. CeoAgent's Agent Hub runs this workflow today in early access: connect your own OpenAI, Anthropic, Google or OpenRouter keys, delegate, compare, synthesize. See the decision memo format first in the free demo.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does asking more models actually improve decisions?",
        answer:
          "It improves the visibility of assumptions. Independent answers that disagree show you which variable the verdict depends on, so you can check that variable instead of trusting one confident paragraph.",
      },
      {
        question: "What do I get at the end — three answers or one?",
        answer:
          "One decision memo: verdict, reasoning, 7/30/90 actions, risks, metrics, open questions — plus an explicit section on where your agents disagreed, so the synthesis stays auditable.",
      },
    ],
  },
  {
    slug: "bring-your-own-key-ai",
    keyword: "bring your own key ai byok",
    title: "Bring Your Own Key (BYOK) for SI Agents, Explained | CeoAgent",
    description:
      "BYOK explained: use your own OpenAI, Anthropic, Google or OpenRouter API keys inside an SI product — what it costs, where keys are stored, and how CeoAgent handles them.",
    h1: "Bring your own key (BYOK) for SI agents, explained",
    intro:
      "Bring your own key — BYOK — means an SI product runs on your provider API keys instead of reselling you model access at a markup. You connect keys from providers like OpenAI, Anthropic, Google or OpenRouter, usage is billed by the provider on your account, and the product charges for the workflow around the models, not the tokens.",
    sections: [
      {
        heading: "Why BYOK is good for users",
        paragraphs: [
          "Model access has become a commodity; the value is in what a product does with several models at once. With BYOK you keep your own provider relationship, your own spending limits and your own model choices. You can start with a provider free tier where one is offered, set hard caps in the provider dashboard, and revoke a key any time without asking the product's permission. There is no token markup hiding in a subscription.",
        ],
        bullets: [
          "Your keys, your provider billing, your spending caps",
          "Start on a provider free tier where offered; pay the provider only beyond it",
          "Choose models per task instead of accepting one bundled model",
          "Revoke or rotate a key instantly in the provider dashboard",
        ],
      },
      {
        heading: "The question that matters: where are keys stored?",
        paragraphs: [
          "BYOK is only as safe as the key handling. The safest designs keep keys on your device and send them per request over HTTPS to a server that proxies the provider call without storing or logging them. CeoAgent Agent Hub works exactly that way in early access: keys live only in your browser's local storage, are shown masked, can be removed in one click, and are never stored in our database or written into saved reports.",
        ],
      },
      {
        heading: "BYOK in CeoAgent Agent Hub",
        paragraphs: [
          "Connect any subset of OpenAI, Anthropic, Google (Gemini) and OpenRouter, test each connection, then delegate one goal to all connected models in parallel. Compare the answers, pick a synthesizer, and get one decision memo including where your agents disagreed — saved to your account without any key material in it. Explore the free demo and sample memo first; Agent Hub early access is live for signed-in users, and full autonomy with specialised API/MCP agents is Coming Soon.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does BYOK cost?",
        answer:
          "Whatever your provider charges for the calls you make — often nothing while you are inside a provider free tier, and typically cents per memo beyond it. CeoAgent does not mark up your tokens.",
      },
      {
        question: "Are my API keys stored on CeoAgent servers?",
        answer:
          "No. In Agent Hub early access your keys stay in your browser's local storage on your device, travel per request over HTTPS to proxy the provider call, and are never stored in our database or logged.",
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
