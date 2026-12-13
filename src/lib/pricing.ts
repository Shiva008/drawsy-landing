import { siteConfig } from "@/config/site";

export type BillingPeriod = "monthly" | "yearly";

export type PricingPlan = {
  id: "free" | "pro" | "pro2" | "enterprise";
  name: string;
  subtitle: string;
  featured?: boolean;
  badge?: string;
  cta: string;
  ctaHref: (period: BillingPeriod) => string;
  ctaVariant: "primary" | "outline";
  footer?: string;
  features: Array<string | { previous: string; label: string }>;
  price: {
    monthly: string;
    yearly: string;
    suffix?: string;
    note?: string;
  };
};

export function checkoutHref(plan: "pro" | "pro2", period: BillingPeriod) {
  return `/billing/start?plan=${plan}&period=${period}`;
}

export const pricingIntro =
  "Start free and upgrade when you need more. Choose monthly or yearly billing. Cancel auto-renewal any time in Billing.";

// USD display prices. Annual totals are provisional pending final confirmation.
export const pricingPlans: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    subtitle: "Explore Drawsy AI",
    cta: "Start building free",
    ctaHref: () => siteConfig.appUrl,
    ctaVariant: "outline",
    footer: "No credit card required",
    features: [
      "Unlimited local canvas boards",
      "Local presentations and Kanban",
      "Sign in without moving local work",
      "Public sharing & export",
    ],
    price: {
      monthly: "$0",
      yearly: "$0",
      suffix: "forever",
    },
  },
  {
    id: "pro",
    name: "Pro",
    subtitle: "For individuals building more.",
    featured: true,
    cta: "Start Pro",
    ctaHref: (period) => checkoutHref("pro", period),
    ctaVariant: "primary",
    features: [
      "Everything in Free",
      { previous: "5 GB", label: "10 GB cloud media storage" },
      "Cloud sync for every canvas",
      "Presentation sync",
      "Kanban sync",
      "Invite people to Kanban boards",
      "Cloud comments",
    ],
    price: {
      monthly: "$6.90",
      yearly: "$69",
    },
  },
  {
    id: "pro2",
    name: "Pro 2",
    badge: "Cloud Workspace",
    subtitle: "For people who build with AI agents.",
    cta: "Start Pro 2",
    ctaHref: (period) => checkoutHref("pro2", period),
    ctaVariant: "primary",
    features: [
      "Everything in Pro",
      "Cloud Workspace: a private cloud computer for your AI agent",
      "100 hours of cloud runtime every month",
      "Your files and projects stay in your own sandbox",
    ],
    price: {
      monthly: "$11.99",
      yearly: "$119.90",
    },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "For organizations that need more control.",
    cta: "Contact sales",
    ctaHref: () => "mailto:" + siteConfig.salesEmail + "?subject=Drawsy%20AI%20Enterprise%20inquiry",
    ctaVariant: "outline",
    features: [
      "Everything in Pro 2",
      "SAML SSO / SCIM",
      "Advanced security & compliance",
      "Audit logs",
      "Data residency options",
      "Custom connectors",
      "Dedicated support",
      "Custom contracts",
    ],
    price: {
      monthly: "Custom",
      yearly: "Custom",
      note: "Let's build the right plan for your team.",
    },
  },
];

export const pricingTrust = [
  {
    title: "No credit card required",
    description: "Start creating for free.",
  },
  {
    title: "Cancel anytime",
    description: "Upgrade when you need more.",
  },
  {
    title: "Your data stays yours",
    description: "Work with confidence in your workspace.",
  },
  {
    title: "Built for collaboration",
    description: "Move from individual work to team workflows.",
  },
] as const;

export const compareRows = [
  { feature: "Media storage", free: "This device", pro: "10 GB cloud", pro2: "10 GB cloud", enterprise: "Custom" },
  { feature: "Cloud sync", free: "—", pro: "✓", pro2: "✓", enterprise: "Custom" },
  { feature: "Presentation sync", free: "—", pro: "✓", pro2: "✓", enterprise: "Custom" },
  { feature: "Kanban sync", free: "—", pro: "✓", pro2: "✓", enterprise: "Custom" },
  { feature: "Kanban invitations", free: "Local import", pro: "Live boards", pro2: "Live boards", enterprise: "Custom" },
  { feature: "Cloud comments", free: "—", pro: "✓", pro2: "✓", enterprise: "Custom" },
  { feature: "Cloud Workspace", free: "—", pro: "—", pro2: "100 hrs / month", enterprise: "Custom" },
] as const;
