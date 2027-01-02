"use client";

import Link from "next/link";
import type { StartingExperience } from "../../types/onboarding";
import { trackEvent } from "../../lib/analytics";
import { localeHref } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { useLocale } from "../../i18n/useLocale";


export default function RegistrationComplete({
  experience,
  demoReady,
  accessToken,
}: {
  experience: StartingExperience;
  demoReady?: boolean;
  accessToken?: string;
}) {
  const locale = useLocale();
  const t = getDictionary(locale).onboarding.complete;
  const configuredAppUrl = process.env.NEXT_PUBLIC_MARKETCHAIN_APP_URL;
  let appUrl: string | null = null;
  if (configuredAppUrl) {
    try {
      const url = experience === "FRESH"
        ? new URL("/onboarding/setup", configuredAppUrl)
        : new URL(configuredAppUrl);
      if (experience === "FRESH" && accessToken) {
        url.searchParams.set("token", accessToken);
      }
      appUrl = url.toString();
    } catch {
      appUrl = null;
    }
  }
  const title = experience === "DEMO" && demoReady ? t.demoReady : t.accountReady;

  return (
    <div role="status" className="rounded-xl border border-teal-500/20 bg-teal-100 p-5">
      <h2 className="font-display text-[21px] font-bold text-navy-950">{title}</h2>
      <p className="mt-2 text-[14px] leading-relaxed text-ink-700">
        {experience === "FRESH" ? t.fresh : experience === "DEMO" && !demoReady ? t.demoNotReady : t.created}
      </p>
      {appUrl ? (
        <a
          href={appUrl}
          onClick={() => trackEvent("onboarding_complete", { experience })}
          rel={experience === "FRESH" ? "noreferrer" : undefined}
          className="mt-5 inline-flex rounded-full bg-navy-950 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-navy-800"
        >
          {experience === "FRESH" ? t.continueSetup : t.openApp}
        </a>
      ) : (
        <Link href={localeHref(locale, "/")} className="mt-5 inline-block text-[14px] font-semibold text-teal-500">
          {t.back}
        </Link>
      )}
    </div>
  );
}
