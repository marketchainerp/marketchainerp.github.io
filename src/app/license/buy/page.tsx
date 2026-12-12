import type { Metadata } from "next";
import JsonLd from "../../../components/JsonLd";
import { breadcrumbJsonLd } from "../../../config/structuredData";
import { pageMetadata } from "../../../config/site";
import Link from "next/link";
import { Check, FileKey, KeyRound, QrCode, RefreshCw, Wifi } from "lucide-react";
import NotifyForm from "../../../components/NotifyForm";
import StandalonePage, { SectionCard } from "../../../components/StandalonePage";
import { PRO_UPDATES_PRICE_PER_YEAR, pricingPlans } from "../../../config/pricing";

export const metadata: Metadata = pageMetadata({
  title: "Pro License — One-Time Purchase for Offline POS & ERP",
  socialTitle: "MarketChain Pro License — one-time purchase",
  description:
    "Upgrade MarketChain Community Edition to Pro with a one-time license. Unlock every feature offline: full reports, multiple terminals and more. Keep your data.",
  path: "/license/buy/",
});

const activationMethods = [
  { icon: Wifi, title: "Online", text: "Enter your key once while connected. After that, no internet is needed." },
  { icon: QrCode, title: "Offline", text: "Scan a request code with any phone and type the activation code back in." },
  { icon: FileKey, title: "License file", text: "Import a license file from a USB drive." },
];

export default function BuyLicensePage() {
  const plan = pricingPlans.find((item) => item.code === "PRO_LICENSE")!;

  return (
    <StandalonePage>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Pro License", path: "/license/buy/" }])} />
      <div className="mx-auto max-w-[760px] space-y-6">
        <SectionCard>
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">Pro License</p>
          <h1 className="mt-3 font-display text-[31px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            Unlock every feature, offline
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-500">{plan.tagline}</p>

          <div className="mt-6 flex items-baseline gap-1.5">
            <span className="font-display text-[40px] font-bold leading-none text-navy-950">${plan.price.oneTime}</span>
            <span className="text-[14px] text-ink-500">one-time</span>
          </div>
          <p className="mt-2 text-[13px] text-ink-500">{plan.priceNote}</p>

          <ul className="mt-6 space-y-3">
            {plan.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-[14px] leading-snug text-ink-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-4 border-t border-surface-line pt-6">
            <div role="status" className="rounded-xl border border-surface-line bg-surface-soft p-4 text-[14px] leading-relaxed text-ink-700">
              <span className="font-semibold text-navy-950">License sales open soon.</span> Leave your email and we will
              tell you when you can buy a Pro License.
            </div>
            <NotifyForm topic="PRO_LICENSE" />
          </div>
        </SectionCard>

        <SectionCard>
          <div id="upgrade" className="scroll-mt-8">
            <div className="flex items-center gap-3">
              <RefreshCw className="h-5 w-5 text-teal-500" aria-hidden="true" />
              <h2 className="font-display text-[20px] font-bold text-navy-950">Already using Community Edition?</h2>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-700">
              Community and Pro are the same app. Enter your license key in your existing installation and Pro features
              switch on. There is nothing to reinstall, and your products, sales and inventory stay where they are.
            </p>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="flex items-center gap-3">
            <KeyRound className="h-5 w-5 text-teal-500" aria-hidden="true" />
            <h2 className="font-display text-[20px] font-bold text-navy-950">Activate with or without internet</h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {activationMethods.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-surface-line p-4">
                <Icon className="h-5 w-5 text-teal-500" aria-hidden="true" />
                <p className="mt-3 text-[14px] font-semibold text-navy-950">{title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-500">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[13.5px] leading-relaxed text-ink-500">
            Updates are included for one year. After that, your version keeps working forever. Renew updates for
            ${PRO_UPDATES_PRICE_PER_YEAR}/year whenever you want new features.
          </p>
        </SectionCard>

        <p className="text-center text-[13.5px] text-ink-500">
          Haven&apos;t tried MarketChain yet?{" "}
          <Link href="/download" className="font-semibold text-teal-500 underline">
            Start with the free Community Edition
          </Link>
          .
        </p>
      </div>
    </StandalonePage>
  );
}
