import type { BusinessTypeCode, StartingExperience } from "../types/onboarding";
import type { DesktopPlatform } from "../config/downloads";

/**
 * Google Analytics 4 custom events. Every call is a no-op when GA is not loaded
 * (no NEXT_PUBLIC_GA_MEASUREMENT_ID, local builds, blocked by the browser).
 *
 * Never put personal data in parameters (email, names, business name, messages):
 * Google's terms forbid it. Send codes only.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export type CtaLocation = "hero" | "navbar" | "cta_section" | "pricing" | "pos_packages" | "simulation";

export type OnboardingStep = "account" | "business_name" | "business_type" | "experience";

export type OnboardingErrorType =
  | "duplicate_account"
  | "session"
  | "validation"
  | "server"
  | "network"
  | "not_configured"
  | "unknown";

type AnalyticsEvents = {
  cta_click: { cta_location: CtaLocation; cta_target: string; cta_name?: string };
  onboarding_step: { step: OnboardingStep; business_type?: BusinessTypeCode; experience?: StartingExperience };
  sign_up: { method: "email"; business_type: BusinessTypeCode; experience: StartingExperience };
  onboarding_error: { step: "create_workspace" | "create_demo"; error_type: OnboardingErrorType };
  onboarding_complete: { experience: StartingExperience };
  generate_lead: { form: "guided_demo" };
  notify_signup: { topic: string };
  app_download: { platform: Lowercase<DesktopPlatform>; cta_location: string };
};

export function trackEvent<Name extends keyof AnalyticsEvents>(name: Name, params: AnalyticsEvents[Name]) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

/** A coarse, non-identifying category for a failed onboarding request. */
export function onboardingErrorType(error: unknown): OnboardingErrorType {
  // Checked by shape, not instanceof, so this module stays free of the API client
  // (it is loaded on every page by the click tracker).
  if (error instanceof Error && error.name === "OnboardingApiError") {
    const { kind, status = 0 } = error as Error & { kind?: string; status?: number };
    if (kind === "notConfigured") return "not_configured";
    if (status === 409) return "duplicate_account";
    if (status === 401 || status === 403) return "session";
    if (status === 400 || status === 422) return "validation";
    if (status >= 500) return "server";
    return "unknown";
  }
  // fetch() rejects with a TypeError when the network or CORS fails.
  if (error instanceof TypeError) return "network";
  return "unknown";
}
