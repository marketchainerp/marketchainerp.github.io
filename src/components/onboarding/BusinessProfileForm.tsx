"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import OnboardingNavigation from "./OnboardingNavigation";
import { useOnboardingState } from "./useOnboardingState";
import { trackEvent } from "../../lib/analytics";
import { localeHref } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { useLocale } from "../../i18n/useLocale";


export default function BusinessProfileForm() {
  const router = useRouter();
  const locale = useLocale();
  const t = getDictionary(locale).onboarding.business;
  const { state, updateState } = useOnboardingState();
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const businessName = state.businessName.trim();

    if (!businessName) {
      setError(t.errors.required);
      return;
    }

    if (businessName.length > 120) {
      setError(t.errors.tooLong);
      return;
    }

    updateState({ businessName });
    trackEvent("onboarding_step", { step: "business_name" });
    router.push(localeHref(locale, "/onboarding/business-type"));
  }

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="businessName" className="text-[13.5px] font-semibold text-navy-950">
        {t.label}
      </label>
      <input
        id="businessName"
        value={state.businessName}
        onChange={(event) => {
          setError("");
          updateState({ businessName: event.target.value });
        }}
        className="mt-2 w-full rounded-xl border border-surface-line px-4 py-3 text-[15px] text-navy-950 outline-none transition-colors focus:border-teal-500"
        placeholder={t.placeholder}
        maxLength={120}
      />
      {error && <p className="mt-2 text-[13px] font-medium text-signal-risk">{error}</p>}
      <OnboardingNavigation backHref="/signup" />
    </form>
  );
}
