import { WAITLIST_PATH } from "./brand";

export const waitlistDestination = WAITLIST_PATH;
export const subscriptionTiers = [
  { name: "Starter", monthlyUSD: 29, tagline: "For solo founders and small teams.", featured: false, cta: "Join the waitlist", features: ["3 strategic engines", "25 decision simulations / month", "Weekly executive brief", "Decision memo export", "Email support"] },
  { name: "Pro", monthlyUSD: 59, tagline: "For SMB CEOs and executive teams.", featured: true, cta: "Join the waitlist", features: ["All 8 strategic engines", "Unlimited decision simulations", "Live SI advisor recommendations", "Board-ready reports", "5 team seats", "Priority support"] },
  { name: "Enterprise", monthlyUSD: 99, tagline: "For agencies, consultants, and multi-client teams.", featured: false, cta: "Talk to us", features: ["Everything in Pro", "Multi-client workspaces (planned)", "Client-ready reports", "SSO and data connectors (planned)", "Audit logs (planned)", "Onboarding support"] },
] as const;
