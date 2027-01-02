import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HardDrive, KeyRound, ShieldCheck, WifiOff } from "lucide-react";
import JsonLd from "../JsonLd";
import NotifyForm from "../NotifyForm";
import PhoneAppCard from "../PhoneAppCard";
import PlatformDownloads from "../PlatformDownloads";
import StandalonePage, { SectionCard } from "../StandalonePage";
import { platformDownloads, releasesUrl } from "../../config/downloads";
import { pageMetadata } from "../../config/site";
import { breadcrumbJsonLd, softwareJsonLd } from "../../config/structuredData";
import { localeHref } from "../../i18n/config";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export function downloadMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).pages.download;
  return pageMetadata({ ...t, path: "/download/", locale });
}

const benefits = [
  { key: "offline", icon: WifiOff },
  { key: "data", icon: HardDrive },
  { key: "upgrade", icon: KeyRound },
] as const;

export default function DownloadPage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.download;
  const anyPublished = platformDownloads.some((item) => item.url);

  return (
    <StandalonePage locale={locale}>
      <JsonLd
        data={[
          softwareJsonLd,
          breadcrumbJsonLd([
            { name: dictionary.breadcrumbs.home, path: localeHref(locale, "/") },
            { name: dictionary.breadcrumbs.download, path: localeHref(locale, "/download/") },
          ]),
        ]}
      />
      <div className="mx-auto max-w-[760px] space-y-6">
        <SectionCard>
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">{t.eyebrow}</p>
          <h1 className="mt-3 font-display text-[31px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            {t.title}
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-500">{t.subtitle}</p>

          <div className="mt-8 space-y-5">
            <PlatformDownloads />
            <PhoneAppCard locale={locale} />
            {anyPublished ? (
              <p className="flex items-center gap-2 text-[13px] text-ink-500">
                <ShieldCheck className="h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                {releasesUrl ? (
                  <span>
                    {t.checksumBefore}{" "}
                    <a href={releasesUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-500 underline">
                      {t.checksumLink}
                    </a>{" "}
                    {t.checksumAfter}
                  </span>
                ) : (
                  t.onlyHere
                )}
              </p>
            ) : (
              <div className="space-y-4 border-t border-surface-line pt-5">
                <p className="text-[14px] leading-relaxed text-ink-700">
                  <span className="font-semibold text-navy-950">{t.comingSoonTitle}</span> {t.comingSoonText}
                </p>
                <NotifyForm topic="COMMUNITY_DOWNLOAD" />
                <p className="text-[13.5px] text-ink-500">
                  {t.tryToday}{" "}
                  <Link href={localeHref(locale, "/signup?experience=DEMO")} className="font-semibold text-teal-500 underline">
                    {t.tryTodayLink}
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>
        </SectionCard>

        <div className="grid gap-4 sm:grid-cols-3">
          {benefits.map(({ key, icon: Icon }) => (
            <div key={key} className="rounded-xl2 border border-surface-line bg-white p-5 shadow-card">
              <Icon className="h-5 w-5 text-teal-500" aria-hidden="true" />
              <p className="mt-3 text-[14.5px] font-semibold text-navy-950">{t.benefits[key].title}</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-500">{t.benefits[key].text}</p>
            </div>
          ))}
        </div>

        <SectionCard>
          <h2 className="font-display text-[20px] font-bold text-navy-950">{t.howTitle}</h2>
          <ol className="mt-5 space-y-3">
            {t.steps.map((step, index) => (
              <li key={step} className="flex gap-3 text-[14.5px] text-ink-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-[12.5px] font-semibold text-navy-950">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[13.5px] leading-relaxed text-ink-500">{t.requirements}</p>
        </SectionCard>

        <SectionCard className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-[18px] font-bold text-navy-950">{t.moreTitle}</h2>
            <p className="mt-1 text-[14px] text-ink-500">{t.moreText}</p>
          </div>
          <Link
            href={localeHref(locale, "/license/buy")}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-surface-line px-5 py-2.5 text-[14px] font-semibold text-navy-950 transition-colors hover:border-teal-500"
          >
            {t.moreCta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </SectionCard>
      </div>
    </StandalonePage>
  );
}
