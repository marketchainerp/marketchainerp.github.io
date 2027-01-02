/**
 * Central pricing and edition configuration.
 *
 * Prices are marketing figures only. Billing, license issuance and activation
 * are owned by the backend; this file must stay in step with what billing
 * actually charges before checkout goes live.
 */

export type Deployment = "LOCAL" | "CLOUD";
export type BillingModel = "FREE" | "ONE_TIME" | "SUBSCRIPTION";
export type PlanCode = "FREE" | "STARTER" | "STANDARD" | "CLOUD_STARTER" | "CLOUD_BUSINESS";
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
  /** Optional price for each further year of updates, in USD (30% of the plan). The first year is included. */
  updatesPerYear?: number;
  badge?: string;
  highlights: string[];
  primaryCta: PlanCta;
  secondaryCta?: PlanCta;
};

export const PRICING_CURRENCY = "USD";

export const pricingPlans: PricingPlan[] = [
  {
    code: "FREE",
    name: "Free",
    tagline: "For a very small stall that sells to walk-in customers.",
    deployment: "LOCAL",
    billing: "FREE",
    price: {},
    priceNote: "Free forever · works offline",
    highlights: [
      "POS in USD and riel, with work shifts",
      "Unlimited items, with sales and item reports",
      "Cash payments, with your shop name on receipts",
      "Scheduled and cloud backups",
      "1 user and 3 units of measure",
    ],
    primaryCta: { label: "Download free", href: "/download" },
  },
  {
    code: "STARTER",
    name: "Starter",
    tagline: "For a single stall or kiosk run by one person.",
    deployment: "LOCAL",
    billing: "ONE_TIME",
    price: { oneTime: 99 },
    priceNote: "One-time per computer · 1 year of updates included",
    updatesPerYear: 30,
    highlights: [
      "Everything in Free",
      "Stock tracking, stock movement and stock report",
      "KHQR with the amount filled in",
      "Selling from 1 phone, and Telegram alerts",
      "Your logo on receipts, and the cash drawer opens",
      "Customers, orders and invoices",
      "Expenses and Excel export of reports",
      "Unlimited units of measure",
    ],
    primaryCta: { label: "Get Starter", href: "/license/buy" },
  },
  {
    code: "STANDARD",
    name: "Standard",
    tagline: "For mini-marts, shops and cafés with staff.",
    deployment: "LOCAL",
    billing: "ONE_TIME",
    price: { oneTime: 199 },
    priceNote: "One-time per computer · 1 year of updates included",
    updatesPerYear: 60,
    badge: "Best for offline",
    highlights: [
      "Everything in Starter",
      "Unlimited users and phones on your shop Wi-Fi",
      "Promotions, variants and item packages",
      "Purchasing, suppliers and stock counts",
      "Expiry dates, IMEI numbers and repair tickets",
      "Drink options, cup stickers and queue numbers",
    ],
    primaryCta: { label: "Get Standard", href: "/license/buy" },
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
  values: Partial<Record<PlanCode, FeatureValue>>;
};

export type FeatureGroup = {
  title: string;
  rows: FeatureRow[];
};

/** One table for each deployment. LOCAL must match the locks in the desktop app (electron/license-plan.cjs). */
export const featureMatrix: Record<Deployment, FeatureGroup[]> = {
  LOCAL: [
    {
      title: "Computer and people",
      rows: [
        { label: "Works without internet", values: { FREE: true, STARTER: true, STANDARD: true } },
        { label: "Computers", values: { FREE: "1", STARTER: "1", STANDARD: "1" } },
        { label: "Users", values: { FREE: "1", STARTER: "1", STANDARD: "Unlimited" } },
        { label: "Selling from phones", values: { FREE: false, STARTER: "1 phone", STANDARD: "Unlimited, shop Wi-Fi" } },
      ],
    },
    {
      title: "Selling",
      rows: [
        { label: "POS, discounts and work shifts", values: { FREE: true, STARTER: true, STANDARD: true } },
        { label: "Prices in USD and riel", values: { FREE: true, STARTER: true, STANDARD: true } },
        { label: "KHQR payments", values: { FREE: false, STARTER: "Amount filled in", STANDARD: "Amount filled in" } },
        { label: "Customer display", values: { FREE: true, STARTER: true, STANDARD: true } },
        { label: "Receipts", values: { FREE: "Shop name only", STARTER: "With your logo", STANDARD: "With your logo" } },
        { label: "Your own document numbers", values: { FREE: false, STARTER: true, STANDARD: true } },
        { label: "Cash drawer", values: { FREE: false, STARTER: true, STANDARD: true } },
        { label: "Customers", values: { FREE: false, STARTER: true, STANDARD: true } },
        { label: "Orders and invoices, paid now or later", values: { FREE: false, STARTER: true, STANDARD: true } },
        { label: "Promotions", values: { FREE: false, STARTER: false, STANDARD: true } },
        { label: "Drink options, cup stickers and queue numbers", values: { FREE: false, STARTER: false, STANDARD: true } },
        { label: "Repair tickets and services", values: { FREE: false, STARTER: false, STANDARD: true } },
      ],
    },
    {
      title: "Items and stock",
      rows: [
        { label: "Items", values: { FREE: "Unlimited", STARTER: "Unlimited", STANDARD: "Unlimited" } },
        { label: "Units of measure", values: { FREE: "3", STARTER: "Unlimited", STANDARD: "Unlimited" } },
        { label: "Excel item import", values: { FREE: true, STARTER: true, STANDARD: true } },
        { label: "Stock tracking and stock movement", values: { FREE: false, STARTER: true, STANDARD: true } },
        { label: "Variants and item packages", values: { FREE: false, STARTER: false, STANDARD: true } },
        { label: "Expiry dates, IMEI and serial numbers", values: { FREE: false, STARTER: false, STANDARD: true } },
        { label: "Purchasing and suppliers", values: { FREE: false, STARTER: false, STANDARD: true } },
        { label: "Stock counts", values: { FREE: false, STARTER: false, STANDARD: true } },
        { label: "Price management", values: { FREE: false, STARTER: false, STANDARD: true } },
      ],
    },
    {
      title: "Money and reports",
      rows: [
        { label: "Sales and item reports", values: { FREE: true, STARTER: true, STANDARD: true } },
        { label: "Stock report", values: { FREE: false, STARTER: true, STANDARD: true } },
        { label: "Expenses and recurring bills", values: { FREE: false, STARTER: true, STANDARD: true } },
        { label: "Excel export of reports", values: { FREE: false, STARTER: true, STANDARD: true } },
        { label: "Purchase report", values: { FREE: false, STARTER: false, STANDARD: true } },
        { label: "Sales performance report", values: { FREE: false, STARTER: false, STANDARD: true } },
      ],
    },
    {
      title: "Data and support",
      rows: [
        { label: "Telegram alerts", values: { FREE: false, STARTER: true, STANDARD: true } },
        { label: "Demo stores to practise with", values: { FREE: "3", STARTER: "All 12", STANDARD: "All 12" } },
        { label: "Backups", values: { FREE: "Scheduled, local or cloud", STARTER: "Scheduled, local or cloud", STANDARD: "Scheduled, local or cloud" } },
        { label: "Updates", values: { FREE: "Always latest", STARTER: "1 year, then optional", STANDARD: "1 year, then optional" } },
        { label: "Support", values: { FREE: "Forum", STARTER: "Direct", STANDARD: "Direct" } },
      ],
    },
  ],
  CLOUD: [
    {
      title: "Deployment",
      rows: [
        { label: "Runs on", values: { CLOUD_STARTER: "Cloud", CLOUD_BUSINESS: "Cloud" } },
        { label: "Works without internet", values: { CLOUD_STARTER: "POS mode", CLOUD_BUSINESS: "POS mode" } },
        { label: "Locations", values: { CLOUD_STARTER: "1–3", CLOUD_BUSINESS: "Unlimited" } },
        { label: "Users", values: { CLOUD_STARTER: "5 per location", CLOUD_BUSINESS: "15 per location" } },
      ],
    },
    {
      title: "Operations",
      rows: [
        { label: "POS and sales", values: { CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
        { label: "Products and inventory", values: { CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
        { label: "Recipes and ingredients", values: { CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
        { label: "Purchasing and suppliers", values: { CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
        { label: "Expiry dates, IMEI and serial numbers", values: { CLOUD_STARTER: false, CLOUD_BUSINESS: true } },
        { label: "Repair tickets and item packages", values: { CLOUD_STARTER: false, CLOUD_BUSINESS: true } },
        { label: "Selling from phones", values: { CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
        { label: "Multi-branch and stock transfer", values: { CLOUD_STARTER: "Limited", CLOUD_BUSINESS: true } },
      ],
    },
    {
      title: "Insight",
      rows: [
        { label: "Basic reports", values: { CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
        { label: "Sales performance report", values: { CLOUD_STARTER: false, CLOUD_BUSINESS: true } },
        { label: "Excel export of reports", values: { CLOUD_STARTER: false, CLOUD_BUSINESS: true } },
        { label: "Business intelligence", values: { CLOUD_STARTER: "Basic", CLOUD_BUSINESS: true } },
        { label: "Financial reports", values: { CLOUD_STARTER: "Basic", CLOUD_BUSINESS: true } },
        { label: "Accounting integration and API", values: { CLOUD_STARTER: false, CLOUD_BUSINESS: true } },
      ],
    },
    {
      title: "Data and support",
      rows: [
        { label: "Backups", values: { CLOUD_STARTER: "Automatic, cloud", CLOUD_BUSINESS: "Automatic, cloud" } },
        { label: "Remote access", values: { CLOUD_STARTER: true, CLOUD_BUSINESS: true } },
        { label: "Updates", values: { CLOUD_STARTER: "Always latest", CLOUD_BUSINESS: "Always latest" } },
        { label: "Support", values: { CLOUD_STARTER: "Email", CLOUD_BUSINESS: "Priority chat" } },
      ],
    },
  ],
};

export const pricingFaq: { question: string; answer: string }[] = [
  {
    question: "Is the Free plan really free?",
    answer: "Yes. It is free forever on one computer, with no time limit and no card required.",
  },
  {
    question: "How do I upgrade to Starter or Standard?",
    answer: "Send us the device code shown in your app. We send back a license file, and you open it in the app you already have. You do not reinstall anything, and your products, sales and inventory stay exactly where they are.",
  },
  {
    question: "Does a license need internet?",
    answer: "No. Take a photo of the device code on the computer, send it to us from any phone, and open the license file we send back. The computer never needs to go online.",
  },
  {
    question: "What happens when my updates year ends?",
    answer: "Nothing stops working. You keep using your version forever. Renew the updates plan whenever you want new features and fixes.",
  },
  {
    question: "What happens to my data if I stay on Free?",
    answer: "Nothing is deleted. Selling and your backups work on every plan. A higher plan adds features to the same app and the same data.",
  },
  {
    question: "Can I move my license to a new computer?",
    answer: "Yes. Send us the device code of the new computer and we will send a license file for it. A license works on one computer.",
  },
  {
    question: "Can I move from an offline plan to Cloud later?",
    answer: "That is the plan. Moving an offline shop into a Cloud workspace is in development. Until it is ready, contact us and we will help you move.",
  },
];

export function annualSavingsMonths(plan: PricingPlan) {
  const { monthly, annual } = plan.price;
  if (!monthly || !annual) return 0;
  return Math.round((monthly * 12 - annual) / monthly);
}
