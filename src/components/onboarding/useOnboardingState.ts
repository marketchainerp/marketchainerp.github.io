"use client";

import { useEffect, useState } from "react";
import type { LandingOnboardingState } from "../../types/onboarding";

const storageKey = "marketchain:onboarding";

export const initialOnboardingState: LandingOnboardingState = {
  businessName: "",
  businessType: null,
  startingExperience: null,
};

export function saveOnboardingState(updates: Partial<LandingOnboardingState>) {
  let current = initialOnboardingState;
  try {
    const stored = window.sessionStorage.getItem(storageKey);
    if (stored) current = { ...current, ...JSON.parse(stored) };
  } catch {
    // A damaged saved draft should not prevent a new onboarding attempt.
  }
  window.sessionStorage.setItem(storageKey, JSON.stringify({ ...current, ...updates }));
}

export function useOnboardingState() {
  const [state, setState] = useState<LandingOnboardingState>(initialOnboardingState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = window.sessionStorage.getItem(storageKey);
      if (stored) {
        setState({ ...initialOnboardingState, ...JSON.parse(stored) });
      }
    } catch {
      setState(initialOnboardingState);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!loaded) return;
    window.sessionStorage.setItem(storageKey, JSON.stringify(state));
  }, [loaded, state]);

  return {
    state,
    loaded,
    updateState: (updates: Partial<LandingOnboardingState>) =>
      setState((current) => ({ ...current, ...updates })),
  };
}
