import { ACQUISITION_URL, CONTACT_EMAIL } from "./brand";

export const offerDestination = `mailto:${CONTACT_EMAIL}`;
export const acquisitionDestination = ACQUISITION_URL;
export const subscriptionTiers = [
  { name: "Starter", monthlyUSD: 29, tagline: "For solo founders validating strategy.", featured: false, features: ["3 strategic engines", "25 SI simulations / month", "Weekly executive brief", "PDF board deck export", "Email support"] },
  { name: "Pro", monthlyUSD: 59, tagline: "For scaling leadership teams.", featured: true, features: ["All 8 strategic engines", "Unlimited SI simulations", "Live SI advisor recommendations", "Automated board reports", "5 team seats", "Priority support"] },
  { name: "Enterprise", monthlyUSD: 99, tagline: "For multi-entity organizations.", featured: false, features: ["Everything in Pro", "Unlimited seats & SSO", "SAP, Oracle, Salesforce, Snowflake connectors", "Cross-department analytics", "Audit logs & data residency", "Dedicated success manager"] },
] as const;
export const acquisitionTier = {
  name: "Full Asset & Domain Acquisition",
  cta: "Acquire Project & Domain",
  features: ["Premium CeoAgent.si domain", "Complete interactive prototype source code", "Brand identity & SI positioning", "8 engine simulation framework", "Pricing model & SEO foundation", "Handover scope by written agreement"],
} as const;
