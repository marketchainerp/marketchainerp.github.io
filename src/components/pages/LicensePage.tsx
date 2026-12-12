import type { Metadata } from "next";
import Link from "next/link";
import { Check, FileKey, KeyRound, QrCode, RefreshCw, Wifi } from "lucide-react";
import JsonLd from "../JsonLd";
import NotifyForm from "../NotifyForm";
import StandalonePage, { SectionCard } from "../StandalonePage";
import { PRO_UPDATES_PRICE_PER_YEAR, pricingPlans } from "../../config/pricing";
import { pageMetadata } from "../../config/site";
import { breadcrumbJsonLd } from "../../config/structuredData";
import { localeHref } from "../../i18n/config";
import type { Locale } from "../../i18n/config";
import { getDictionary, translateText } from "../../i18n/dictionaries";
import { fmt } from "../../i18n/format";

export function licenseMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).pages.license;
  return pageMetadata({ ...t, path: "/license/buy/", locale });
}

const activationMethods = [
  { key: "online", icon: Wifi },
  { key: "offline", icon: QrCode },
  { key: "file", icon: FileKey },
] as const;

export default function LicensePage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.license;
  const tr = (english: string) => translateText(dictionary.pricing.text, english);
  const plan = pricingPlans.find((item) => item.code === "PRO_LICENSE")!;

  return (
    <StandalonePage locale={locale}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dictionary.breadcrumbs.home, path: localeHref(locale, "/") },
          { name: dictionary.breadcrumbs.proLicense, path: localeHref(locale, "/license/buy/") },
        ])}
      />
      <div className="mx-auto max-w-[760px] space-y-6">
        <SectionCard>
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">{t.eyebrow}</p>
          <h1 className="mt-3 font-display text-[31px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            {t.title}
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-500">{tr(plan.tagline)}</p>

          <div className="mt-6 flex items-baseline gap-1.5">
            <span className="font-display text-[40px] font-bold leading-none text-navy-950">${plan.price.oneTime}</span>
            <span className="text-[14px] text-ink-500">{t.oneTime}</span>
          </div>
          <p className="mt-2 text-[13px] text-ink-500">{tr(plan.priceNote)}</p>

          <ul className="mt-6 space-y-3">
            {plan.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-[14px] leading-snug text-ink-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                {tr(item)}
              </li>
            ))}
          </ul>

          <div className="mt-8 space-y-4 border-t border-surface-line pt-6">
            <div role="status" className="rounded-xl border border-surface-line bg-surface-soft p-4 text-[14px] leading-relaxed text-ink-700">
              <span className="font-semibold text-navy-950">{t.salesSoonTitle}</span> {t.salesSoonText}
            </div>
            <NotifyForm topic="PRO_LICENSE" />
          </div>
        </SectionCard>

        <SectionCard>
          <div id="upgrade" className="scroll-mt-8">
            <div className="flex items-center gap-3">
              <RefreshCw className="h-5 w-5 text-teal-500" aria-hidden="true" />
              <h2 className="font-display text-[20px] font-bold text-navy-950">{t.upgradeTitle}</h2>
            </div>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-700">{t.upgradeText}</p>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="flex items-center gap-3">
            <KeyRound className="h-5 w-5 text-teal-500" aria-hidden="true" />
            <h2 className="font-display text-[20px] font-bold text-navy-950">{t.activateTitle}</h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {activationMethods.map(({ key, icon: Icon }) => (
              <div key={key} className="rounded-xl border border-surface-line p-4">
                <Icon className="h-5 w-5 text-teal-500" aria-hidden="true" />
                <p className="mt-3 text-[14px] font-semibold text-navy-950">{t.methods[key].title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-500">{t.methods[key].text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[13.5px] leading-relaxed text-ink-500">
            {fmt(t.updatesNote, { price: `$${PRO_UPDATES_PRICE_PER_YEAR}` })}
          </p>
        </SectionCard>

        <p className="text-center text-[13.5px] text-ink-500">
          {t.notTried}{" "}
          <Link href={localeHref(locale, "/download")} className="font-semibold text-teal-500 underline">
            {t.notTriedLink}
          </Link>
          .
        </p>
      </div>
    </StandalonePage>
  );
}
