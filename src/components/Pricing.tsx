"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Cloud, HardDrive, Minus } from "lucide-react";
import {
  annualSavingsMonths,
  featureMatrix,
  pricingFaq,
  pricingPlans,
  PRICING_CURRENCY,
} from "../config/pricing";
import type { BillingPeriod, Deployment, FeatureValue, PricingPlan } from "../config/pricing";
import { localeHref } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary, translateText } from "../i18n/dictionaries";
import type { Dictionary } from "../i18n/dictionaries";
import { fmt } from "../i18n/format";

type Copy = Dictionary["pricing"];
/** Translates English text from config/pricing.ts for the current locale. */
type Translate = (english: string) => string;

const deploymentOptions: { value: Deployment; icon: typeof Cloud }[] = [
  { value: "LOCAL", icon: HardDrive },
  { value: "CLOUD", icon: Cloud },
];

export default function Pricing({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).pricing;
  const tr: Translate = (english) => translateText(t.text, english);
  const [deployment, setDeployment] = useState<Deployment>("LOCAL");
  const [period, setPeriod] = useState<BillingPeriod>("MONTHLY");
  const [showMatrix, setShowMatrix] = useState(false);
  const matrixId = useId();

  const plans = pricingPlans.filter((plan) => plan.deployment === deployment);

  return (
    <section id="pricing" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="mx-auto max-w-[46ch] text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">{t.eyebrow}</p>
          <h2 className="mt-3 font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            {t.title}
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-500">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <div role="radiogroup" aria-label={t.deploymentAria} className="inline-flex rounded-full border border-surface-line bg-surface-soft p-1">
            {deploymentOptions.map(({ value, icon: Icon }) => {
              const selected = value === deployment;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setDeployment(value)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors sm:px-5 ${
                    selected ? "bg-navy-950 text-white shadow-card" : "text-ink-500 hover:text-navy-950"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {t.deployment[value].label}
                </button>
              );
            })}
          </div>
          <p className="text-[13.5px] text-ink-500" aria-live="polite">{t.deployment[deployment].description}</p>

          {deployment === "CLOUD" && (
            <div role="radiogroup" aria-label={t.billingAria} className="inline-flex items-center gap-1 text-[13px]">
              {(["MONTHLY", "ANNUAL"] as const).map((value) => {
                const selected = value === period;
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setPeriod(value)}
                    className={`rounded-full px-3 py-1.5 font-medium transition-colors ${
                      selected ? "bg-teal-100 text-navy-950" : "text-ink-500 hover:text-navy-950"
                    }`}
                  >
                    {value === "MONTHLY" ? t.monthly : t.annual}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div
          className={`mx-auto mt-10 grid grid-cols-1 gap-6 ${
            deployment === "LOCAL" ? "max-w-[1120px] lg:grid-cols-3" : "max-w-[880px] md:grid-cols-2"
          }`}
        >
          {plans.map((plan) => (
            <PlanCard key={plan.code} plan={plan} period={period} t={t} tr={tr} locale={locale} />
          ))}
        </div>

        <p className="mt-6 text-center text-[12.5px] text-ink-500">
          {fmt(t.currencyNote, { currency: PRICING_CURRENCY })}
          {deployment === "LOCAL" && t.localNote}
        </p>

        <div className="mt-14 text-center">
          <button
            type="button"
            aria-expanded={showMatrix}
            aria-controls={matrixId}
            onClick={() => setShowMatrix((value) => !value)}
            className="inline-flex items-center gap-2 rounded-full border border-surface-line px-5 py-2.5 text-[14px] font-semibold text-navy-950 transition-colors hover:border-teal-500"
          >
            {showMatrix ? t.hideAll : t.compareAll}
            <ChevronDown className={`h-4 w-4 transition-transform ${showMatrix ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
        </div>

        <div id={matrixId} hidden={!showMatrix} className="mt-8">
          <FeatureMatrix deployment={deployment} plans={plans} t={t} tr={tr} />
        </div>

        <div className="mx-auto mt-20 max-w-[760px]">
          <h3 className="text-center font-display text-[24px] font-bold tracking-tight text-navy-950">
            {t.faqTitle}
          </h3>
          <div className="mt-8 divide-y divide-surface-line rounded-xl2 border border-surface-line">
            {pricingFaq.map(({ question, answer }) => (
              <details key={question} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-navy-950 [&::-webkit-details-marker]:hidden">
                  {tr(question)}
                  <ChevronDown className="h-4 w-4 shrink-0 text-ink-500 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ink-500">{tr(answer)}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanCard({
  plan,
  period,
  t,
  tr,
  locale,
}: {
  plan: PricingPlan;
  period: BillingPeriod;
  t: Copy;
  tr: Translate;
  locale: Locale;
}) {
  const featured = Boolean(plan.badge);
  const savings = annualSavingsMonths(plan);

  return (
    <article
      className={`relative flex flex-col rounded-xl2 border bg-white p-6 sm:p-8 ${
        featured ? "border-teal-500 shadow-panel" : "border-surface-line shadow-card"
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-6 rounded-full bg-teal-500 px-3 py-1 text-[12px] font-semibold text-white">
          {tr(plan.badge)}
        </span>
      )}
      <h3 className="font-display text-[20px] font-bold text-navy-950">{plan.name}</h3>
      <p className="mt-2 min-h-[42px] text-[14px] leading-relaxed text-ink-500">{tr(plan.tagline)}</p>

      <div className="mt-6 flex items-baseline gap-1.5">
        <PriceLabel plan={plan} period={period} t={t} />
      </div>
      <p className="mt-2 text-[13px] text-ink-500">
        {tr(plan.priceNote)}
        {plan.updatesPerYear !== undefined && fmt(t.updatesAfter, { price: `$${plan.updatesPerYear}` })}
        {plan.billing === "SUBSCRIPTION" && period === "ANNUAL" && savings > 0 && fmt(t.saveMonths, { count: savings })}
      </p>

      <ul className="mt-6 flex-1 space-y-3">
        {plan.highlights.map((item) => (
          <li key={item} className="flex gap-3 text-[14px] leading-snug text-ink-700">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
            {tr(item)}
          </li>
        ))}
      </ul>

      <div className="mt-8 space-y-3">
        <Link
          href={localeHref(locale, plan.primaryCta.href)}
          data-cta="pricing"
          className={`group flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold transition-colors ${
            featured
              ? "bg-teal-500 text-white hover:bg-teal-400"
              : "bg-navy-950 text-white hover:bg-navy-800"
          }`}
        >
          {tr(plan.primaryCta.label)}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
        {plan.secondaryCta && (
          <Link
            href={localeHref(locale, plan.secondaryCta.href)}
            data-cta="pricing"
            className="block text-center text-[13.5px] font-medium text-ink-500 underline-offset-4 transition-colors hover:text-navy-950 hover:underline"
          >
            {tr(plan.secondaryCta.label)}
          </Link>
        )}
      </div>
    </article>
  );
}

function PriceLabel({ plan, period, t }: { plan: PricingPlan; period: BillingPeriod; t: Copy }) {
  if (plan.billing === "FREE") {
    return <span className="font-display text-[40px] font-bold leading-none text-navy-950">$0</span>;
  }
  if (plan.billing === "ONE_TIME") {
    return (
      <>
        <span className="font-display text-[40px] font-bold leading-none text-navy-950">${plan.price.oneTime}</span>
        <span className="text-[14px] text-ink-500">{t.oneTime}</span>
      </>
    );
  }
  const annual = period === "ANNUAL";
  const amount = annual ? plan.price.annual : plan.price.monthly;
  return (
    <>
      <span className="font-display text-[40px] font-bold leading-none text-navy-950">${amount}</span>
      <span className="text-[14px] text-ink-500">{fmt(t.perLocation, { period: annual ? t.year : t.month })}</span>
    </>
  );
}

function FeatureMatrix({ deployment, plans, t, tr }: { deployment: Deployment; plans: PricingPlan[]; t: Copy; tr: Translate }) {
  return (
    <div className="overflow-x-auto rounded-xl2 border border-surface-line">
      <table className="w-full min-w-[720px] border-collapse text-left text-[13.5px]">
        <caption className="sr-only">{t.matrixCaption}</caption>
        <thead>
          <tr className="bg-surface-soft">
            <th scope="col" className="px-5 py-4 font-semibold text-ink-500">{t.feature}</th>
            {plans.map((plan) => (
              <th key={plan.code} scope="col" className="px-4 py-4 font-display text-[14px] font-bold text-navy-950">
                {plan.name}
                <span className="mt-0.5 block font-body text-[11.5px] font-medium text-ink-500">
                  {plan.deployment === "LOCAL" ? t.local : t.cloud}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        {featureMatrix[deployment].map((group) => (
          <tbody key={group.title}>
            <tr>
              <th scope="colgroup" colSpan={plans.length + 1} className="border-t border-surface-line bg-white px-5 pb-2 pt-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-teal-500">
                {tr(group.title)}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.label} className="border-t border-surface-line">
                <th scope="row" className="px-5 py-3 font-medium text-navy-950">{tr(row.label)}</th>
                {plans.map((plan) => (
                  <td key={plan.code} className="px-4 py-3 text-ink-700">
                    <MatrixValue value={row.values[plan.code] ?? false} t={t} tr={tr} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

function MatrixValue({ value, t, tr }: { value: FeatureValue; t: Copy; tr: Translate }) {
  if (value === true) {
    return (
      <>
        <Check className="h-4 w-4 text-teal-500" aria-hidden="true" />
        <span className="sr-only">{t.included}</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <Minus className="h-4 w-4 text-ink-300" aria-hidden="true" />
        <span className="sr-only">{t.notIncluded}</span>
      </>
    );
  }
  return <>{tr(value)}</>;
}
