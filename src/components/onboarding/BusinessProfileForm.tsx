"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import OnboardingNavigation from "./OnboardingNavigation";
import { useOnboardingState } from "./useOnboardingState";

export default function BusinessProfileForm() {
  const router = useRouter();
  const { state, updateState } = useOnboardingState();
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const businessName = state.businessName.trim();

    if (!businessName) {
      setError("Enter your business name.");
      return;
    }

    if (businessName.length > 120) {
      setError("Business name must be 120 characters or fewer.");
      return;
    }

    updateState({ businessName });
    router.push("/onboarding/business-type");
  }

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="businessName" className="text-[13.5px] font-semibold text-navy-950">
        Business Name
      </label>
      <input
        id="businessName"
        value={state.businessName}
        onChange={(event) => {
          setError("");
          updateState({ businessName: event.target.value });
        }}
        className="mt-2 w-full rounded-xl border border-surface-line px-4 py-3 text-[15px] text-navy-950 outline-none transition-colors focus:border-teal-500"
        placeholder="Brown Coffee House"
        maxLength={120}
      />
      {error && <p className="mt-2 text-[13px] font-medium text-signal-risk">{error}</p>}
      <OnboardingNavigation backHref="/signup" />
    </form>
  );
}
