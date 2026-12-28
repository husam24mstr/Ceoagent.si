import type { DecisionMemo } from "./agent";

/**
 * Static, clearly-labeled example so visitors can judge the output format
 * before generating anything. Never presented as a generated result.
 */
export const sampleMemo: DecisionMemo = {
  title: "Hire one sales rep now, second only after pipeline proves out",
  verdict:
    "Hire one rep now and keep founder-led closing for strategic deals. With $420k cash and $31k monthly burn you have roughly 13 months of runway; two reps would cut that below 10 months before either ramps. One hire tests the motion without betting the runway on it.",
  why: [
    "22 open opportunities against one closer is a capacity bottleneck, not yet a proven repeatable motion.",
    "6%/month MRR growth supports one quota-carrying hire; it does not yet support two.",
    "Long sales cycles mean a second rep's revenue lands after the cash decision has already bitten.",
  ],
  actions7Days: [
    "Write the scorecard: pipeline coverage, cycle length, and close rate the new rep must hit by day 90.",
    "Split the 22 open opportunities into founder-led strategic deals and rep-owned standard deals.",
  ],
  actions30Days: [
    "Onboard the rep onto the standard-deal segment with weekly pipeline reviews.",
    "Track qualified meetings and stage conversion separately from founder-led deals.",
  ],
  actions90Days: [
    "Decide on the second hire only if rep-owned pipeline coverage is at least 3x quota.",
    "If coverage is below 2x, fix positioning and lead flow before adding headcount.",
  ],
  risks: [
    {
      risk: "Rep ramps slowly and burn rises without revenue",
      mitigation: "90-day scorecard with a clear exit decision, not an open-ended trial.",
    },
    {
      risk: "Founder becomes the bottleneck on every deal anyway",
      mitigation:
        "Reserve founder time for strategic deals only; standard deals close without you.",
    },
  ],
  metrics: [
    "Runway in months (cash ÷ burn), reviewed monthly",
    "Rep-owned pipeline coverage vs quota",
    "Sales cycle length and close rate by segment",
  ],
  openQuestions: [
    "What share of the 22 opportunities came from repeatable channels vs founder network?",
    "What is the fully-loaded cost of one rep, including tools and management time?",
  ],
};
