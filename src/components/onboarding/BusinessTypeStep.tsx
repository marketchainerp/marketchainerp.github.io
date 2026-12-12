"use client";

import { useEffect, useState } from "react";
import type { BusinessTypeOption } from "../../types/onboarding";
import { getBusinessTypes, onboardingErrorMessage } from "../../services/onboarding-api";
import { getDictionary } from "../../i18n/dictionaries";
import { useLocale } from "../../i18n/useLocale";
import BusinessTypeSelector from "./BusinessTypeSelector";

/** Loads business types in the browser, so this step works as a static page. */
export default function BusinessTypeStep() {
  const dictionary = getDictionary(useLocale()).onboarding;
  const t = dictionary.businessType;
  const [businessTypes, setBusinessTypes] = useState<BusinessTypeOption[] | null>(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    getBusinessTypes()
      .then((types) => { if (active) setBusinessTypes(types); })
      .catch((error) => {
        if (!active) return;
        setLoadError(onboardingErrorMessage(error, dictionary.api, t.loadFailed));
        setBusinessTypes([]);
      });
    return () => { active = false; };
    // The page's locale never changes while it is open, so the messages need not be a dependency.
  }, []);

  if (businessTypes === null) {
    return (
      <p role="status" className="rounded-xl border border-surface-line bg-surface-soft p-5 text-[14px] text-ink-500">
        {t.loading}
      </p>
    );
  }

  return <BusinessTypeSelector businessTypes={businessTypes} loadError={loadError} />;
}
