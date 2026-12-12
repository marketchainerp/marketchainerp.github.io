/**
 * Central pricing and edition configuration.
 *
 * Prices are marketing figures only. Billing, license issuance and activation
 * are owned by the backend; this file must stay in step with what billing
 * actually charges before checkout goes live.
 */

export type Deployment = "LOCAL" | "CLOUD";
export type BillingModel = "FREE" | "ONE_TIME" | "SUBSCRIPTION";
export type PlanCode = "COMMUNITY" | "PRO_LICENSE" | "CLOUD_STARTER" | "CLOUD_BUSINESS";
export type BillingPeriod = "MONTHLY" | "ANNUAL";

export type PlanCta = {
  label: string;
  href: string;
};

export type PricingPlan = {
  code: PlanCode;
  name: string;
  tagline: string;
  deployment: Deployment;
  billing: BillingModel;
  /** Price in USD. For SUBSCRIPTION: per location per month (monthly) and per year (annual). */
  price: { monthly?: number; annual?: number; oneTime?: number };
  priceNote: string;
  badge?: string;
  highlights: string[];
  primaryCta: PlanCta;
  secondaryCta?: PlanCta;
};

export const PRICING_CURRENCY = "USD";

/** Optional yearly updates plan for a Pro License after the included first year. */
export const PRO_UPDATES_PRICE_PER_YEAR = 59;

export const pricingPlans: PricingPlan[] = [
  {
    code: "COMMUNITY",
    name: "Community",
    tagline: "Run one shop on your own computer, free forever.",
    deployment: "LOCAL",
    billing: "FREE",
    price: {},
    priceNote: "Free forever · works offline",
    highlights: [
      "POS, sales, products and inventory",
      "Recipes and ingredients",
      "Basic reports",
      "1 location · up to 3 users",
      "Community forum support",
    ],
    primaryCta: { label: "Download free", href: "/download" },
  },
  {
    code: "PRO_LICENSE",
    name: "Pro License",
    tagline: "Unlock every offline feature with a one-time purchase.",
    deployment: "LOCAL",
    billing: "ONE_TIME",
    price: { oneTime: 199 },
    priceNote: "One-time per location · 1 year of updates included",
    badge: "Best for offline",
    highlights: [
      "Everything in Community",
      "Full business intelligence and financial reports",
      "Multiple POS terminals on your local network",
      "Unlimited local users · scheduled backups",
      `Optional updates plan: $${PRO_UPDATES_PRICE_PER_YEAR}/year after year one`,
    ],
    primaryCta: { label: "Buy license", href: "/license/buy" },
    secondaryCta: { label: "Upgrade from Community", href: "/license/buy#upgrade" },
  },
  {
    code: "CLOUD_STARTER",
    name: "Cloud Starter",
    tagline: "Your business in the cloud, with backup and remote access.",
    deployment: "CLOUD",
    billing: "SUBSCRIPTION",
    price: { monthly: 15, annual: 150 },
    priceNote: "Per location · offline POS mode included",
    highlights: [
      "POS, inventory, purchasing and suppliers",
      "Cloud backup and access from anywhere",
      "Basic business reports",
      "1–3 locations · 5 users per location",
      "Email support",
    ],
    primaryCta: { label: "Start free trial", href: "/signup" },
  },
  {
    code: "CLOUD_BUSINESS",
    name: "Cloud Business",
    tagline: "Multi-branch control and full financial intelligence.",
    deployment: "CLOUD",
    billing: "SUBSCRIPTION",
    price: { monthly: 39, annual: 390 },
    priceNote: "Per location · offline POS mode included",
    badge: "Most popular",
    highlights: [
      "Everything in Cloud Starter",
      "Unlimited locations and stock transfers",
      "Full business intelligence and financial reports",
      "Accounting integration and API access",
      "15 users per location · priority chat support",
    ],
    primaryCta: { label: "Start free trial", href: "/signup" },
  },
];

/** A cell is true (included), false (not included) or a short qualifier. */
export type FeatureValue = boolean | string;

export type FeatureRow = {
  label: string;
  values: Record<PlanCode, FeatureValue>;
};

export type FeatureGroup = {
  title: string;
  rows: FeatureRow[];
};

export const featureMatrix: FeatureGroup[] = [
  {
    title: "Deployment",
    rows: [
      { label: "Runs on", values: { COMMUNITY: "Your PC", PRO_LICENSE: "Your PC or local server", CLOUD_STARTER: "Cloud", CLOUD_BUSINESS: "Cloud" } },
      { label: "Works without internet", values: { COMMUNITY: true, PRO_LICENSE: true, CLOUD_STARTER: "POS mode", CLOUD_BUSINESS: "POS mode" } },
      { label: "Locations", values: { COMMUNITY: "1", PRO_LICENSE: "1 per license", CLOUD_STARTER: "1–3", CLOUD_BUSINESS: "Unlimited" } },
      { label: "Users", values: { COMMUNITY: "3", PRO_LICENSE: "Unlimited (local)", CLOUD_STARTER: "5 per location", CLOUD_BUSINESS: "15 per location" } },
    ],
  },
  {
    title: "Operations",
    rows: [
      { label: "POS and sales", values: { COMMUNITY: true, PRO_LICENSE: true, CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
      { label: "Products and inventory", values: { COMMUNITY: true, PRO_LICENSE: true, CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
      { label: "Recipes and ingredients", values: { COMMUNITY: true, PRO_LICENSE: true, CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
      { label: "Purchasing and suppliers", values: { COMMUNITY: "Basic", PRO_LICENSE: true, CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
      { label: "Multiple POS terminals", values: { COMMUNITY: false, PRO_LICENSE: "Local network", CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
      { label: "Multi-branch and stock transfer", values: { COMMUNITY: false, PRO_LICENSE: false, CLOUD_STARTER: "Limited", CLOUD_BUSINESS: true } },
    ],
  },
  {
    title: "Insight",
    rows: [
      { label: "Basic reports", values: { COMMUNITY: true, PRO_LICENSE: true, CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
      { label: "Business intelligence", values: { COMMUNITY: false, PRO_LICENSE: true, CLOUD_STARTER: "Basic", CLOUD_BUSINESS: true } },
      { label: "Financial reports", values: { COMMUNITY: false, PRO_LICENSE: true, CLOUD_STARTER: "Basic", CLOUD_BUSINESS: true } },
      { label: "Accounting integration and API", values: { COMMUNITY: false, PRO_LICENSE: "Export only", CLOUD_STARTER: false, CLOUD_BUSINESS: true } },
    ],
  },
  {
    title: "Data and support",
    rows: [
      { label: "Backups", values: { COMMUNITY: "Manual", PRO_LICENSE: "Scheduled, local", CLOUD_STARTER: "Automatic, cloud", CLOUD_BUSINESS: "Automatic, cloud" } },
      { label: "Remote access", values: { COMMUNITY: false, PRO_LICENSE: false, CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
      { label: "Updates", values: { COMMUNITY: "Community releases", PRO_LICENSE: "1 year, then optional", CLOUD_STARTER: "Always latest", CLOUD_BUSINESS: "Always latest" } },
      { label: "Support", values: { COMMUNITY: "Forum", PRO_LICENSE: "Email, 1 year", CLOUD_STARTER: "Email", CLOUD_BUSINESS: "Priority chat" } },
    ],
  },
];

export const pricingFaq: { question: string; answer: string }[] = [
  {
    question: "Is Community Edition really free?",
    answer: "Yes. Community Edition is free forever for one location, with no time limit and no card required.",
  },
  {
    question: "How do I upgrade from Community to Pro?",
    answer: "Buy a Pro License and enter the key in your existing installation. You do not reinstall anything, and your products, sales and inventory stay exactly where they are.",
  },
  {
    question: "Does the Pro License need internet?",
    answer: "Only to activate once. Shops without internet can activate offline with a request code from any phone, or import a license file.",
  },
  {
    question: "What happens when my updates year ends?",
    answer: "Nothing stops working. You keep using your version forever. Renew the updates plan whenever you want new features and fixes.",
  },
  {
    question: "Can I move my license to a new computer?",
    answer: "Yes. You can deactivate a license on the old computer and activate it on the new one.",
  },
  {
    question: "Can I move from a local edition to Cloud later?",
    answer: "That is the plan. Migration from Community and Pro into a Cloud workspace is in development. Until it is ready, contact us and we will help you move.",
  },
];

export function annualSavingsMonths(plan: PricingPlan) {
  const { monthly, annual } = plan.price;
  if (!monthly || !annual) return 0;
  return Math.round((monthly * 12 - annual) / monthly);
}
