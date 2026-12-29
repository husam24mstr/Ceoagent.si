export const agentCatalog = [
  {
    title: "Research agents",
    text: "Market, competitor and customer research gathered and cross-checked for you.",
  },
  {
    title: "Marketing & content agents",
    text: "Campaigns, posts, pages and creative briefs drafted, reviewed and queued.",
  },
  {
    title: "Sales & outreach agents",
    text: "Prospect research, follow-ups and pipeline updates prepared for your approval.",
  },
  {
    title: "Finance agents",
    text: "Numbers watched, reports drafted, and cash or pricing decisions flagged early.",
  },
  {
    title: "Operations agents",
    text: "Recurring checks, status chasing and process work kept moving without you.",
  },
  {
    title: "Customer support agents",
    text: "Questions triaged and answers drafted in your voice, escalated when it matters.",
  },
  {
    title: "Coding & product agents",
    text: "Specs, fixes and releases coordinated across the tools your team already uses.",
  },
  {
    title: "Personal & admin agents",
    text: "Inbox, calendar, documents and follow-ups organised into one clear brief.",
  },
] as const;

export const agentHubSteps = [
  {
    step: "01",
    title: "Add your agents",
    text: "Connect the models you already use — ChatGPT, Claude, Gemini or OpenRouter with your own keys — and add specialised agents via API or MCP as integrations open.",
  },
  {
    step: "02",
    title: "Give CeoAgent the goal",
    text: "You state the outcome. CeoAgent breaks it into tasks and distributes the work across your agents, choosing the right agent for each part.",
  },
  {
    step: "03",
    title: "Agents execute, CeoAgent manages",
    text: "CeoAgent monitors progress, resolves routine questions and takes everyday decisions itself — within the limits you set — so work keeps moving without you.",
  },
  {
    step: "04",
    title: "You get the summary",
    text: "One summary of everything done, every decision taken and what is next: a decision memo for the big calls and a weekly brief for the whole operation.",
  },
] as const;

export const autonomyLevels = [
  {
    title: "Ask me first",
    text: "CeoAgent prepares everything and waits for your approval before acting. Full control, zero surprises.",
  },
  {
    title: "Decide & report",
    text: "CeoAgent takes routine decisions itself within your limits and reports each one in your summary, so you can review or reverse.",
  },
  {
    title: "Autopilot within limits",
    text: "CeoAgent runs the whole workflow end to end inside guardrails you define, and only escalates what truly needs you.",
  },
] as const;

export const guardrails = [
  "Money: spending above a limit you set always needs your approval.",
  "External sends: messages to customers or partners follow the approval rule you choose.",
  "Irreversible actions: deletions, contracts and commitments are escalated, never assumed.",
  "Every decision CeoAgent takes is logged in your summary — autonomy with a paper trail.",
] as const;

export const sampleHubSummary = {
  label: "Sample summary · illustrative, not generated from your data",
  title: "Your agents this week",
  lines: [
    "Research agent compared 3 competitors — pricing gap found, memo attached.",
    "Marketing agent drafted 5 posts; 2 approved automatically within your limits, 3 waiting for you.",
    "Sales agent prepared 12 follow-ups; none sent — external sends need your approval.",
    "Decision taken by CeoAgent: moved the launch post to Thursday to avoid the competitor announcement.",
    "Needs you: approve the $49 tool renewal and the partnership reply.",
  ],
} as const;
