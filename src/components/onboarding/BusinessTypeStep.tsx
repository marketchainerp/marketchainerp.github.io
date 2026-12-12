"use client";

import { useEffect, useState } from "react";
import type { BusinessTypeOption } from "../../types/onboarding";
import { getBusinessTypes } from "../../services/onboarding-api";
import BusinessTypeSelector from "./BusinessTypeSelector";

/** Loads business types in the browser, so this step works as a static page. */
export default function BusinessTypeStep() {
  const [businessTypes, setBusinessTypes] = useState<BusinessTypeOption[] | null>(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    getBusinessTypes()
      .then((types) => { if (active) setBusinessTypes(types); })
      .catch((error) => {
        if (!active) return;
        setLoadError(error instanceof Error ? error.message : "Unable to load business types.");
        setBusinessTypes([]);
      });
    return () => { active = false; };
  }, []);

  if (businessTypes === null) {
    return (
      <p role="status" className="rounded-xl border border-surface-line bg-surface-soft p-5 text-[14px] text-ink-500">
        Loading business types…
      </p>
    );
  }

  return <BusinessTypeSelector businessTypes={businessTypes} loadError={loadError} />;
}
