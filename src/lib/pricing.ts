import { WAITLIST_PATH } from "./brand";
import { planLimits, type Plan } from "./agent";

export const waitlistDestination = WAITLIST_PATH;

export type SubscriptionTier = {
  plan: Exclude<Plan, "free">;
  name: string;
  monthlyUSD: number;
  tagline: string;
  featured: boolean;
  cta: string;
  features: string[];
};

export const subscriptionTiers: SubscriptionTier[] = [
  {
    plan: "starter",
    name: "Starter",
    monthlyUSD: 29,
    tagline: "For solo founders and small teams.",
    featured: false,
    cta: "Start Starter",
    features: [
      `${planLimits.starter} decision memos / month`,
      "All 8 strategic engines + general mode",
      "Saved reports in your dashboard",
      "Markdown export",
      "Email support",
    ],
  },
  {
    plan: "pro",
    name: "Pro",
    monthlyUSD: 59,
    tagline: "For SMB CEOs and executive teams.",
    featured: true,
    cta: "Start Pro",
    features: [
      `${planLimits.pro} decision memos / month`,
      "All 8 strategic engines + general mode",
      "Saved reports in your dashboard",
      "Markdown export",
      "Priority support",
    ],
  },
  {
    plan: "enterprise",
    name: "Enterprise",
    monthlyUSD: 99,
    tagline: "For agencies, consultants, and multi-client teams.",
    featured: false,
    cta: "Start Enterprise",
    features: [
      `${planLimits.enterprise} decision memos / month`,
      "Everything in Pro",
      "Multi-client workspaces (planned)",
      "SSO and data connectors (planned)",
      "Audit logs (planned)",
      "Onboarding support",
    ],
  },
];
