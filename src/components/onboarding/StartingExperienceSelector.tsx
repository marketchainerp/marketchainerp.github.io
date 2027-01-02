"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileUp, Sparkles, Store } from "lucide-react";
import type { StartingExperience } from "../../types/onboarding";
import { onboardingErrorMessage, registerWorkspace } from "../../services/onboarding-api";
import { onboardingErrorType, trackEvent } from "../../lib/analytics";
import { localeHref } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { useLocale } from "../../i18n/useLocale";

import OnboardingNavigation from "./OnboardingNavigation";
import { useOnboardingCredentials } from "./OnboardingCredentialsProvider";
import RegistrationComplete from "./RegistrationComplete";
import { useOnboardingState } from "./useOnboardingState";

const options = [
  { value: "DEMO" as const, icon: Sparkles, recommended: true },
  { value: "FRESH" as const, icon: Store, recommended: false },
  { value: "IMPORT" as const, icon: FileUp, recommended: false },
];

export default function StartingExperienceSelector() {
  const router = useRouter();
  const locale = useLocale();
  const dictionary = getDictionary(locale).onboarding;
  const t = dictionary.experience;
  const { state, updateState } = useOnboardingState();
  const { credentials, clearCredentials } = useOnboardingCredentials();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [accessToken, setAccessToken] = useState("");
  const submitting = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!state.startingExperience) {
      setError(t.required);
      return;
    }

    if (state.startingExperience === "DEMO") {
      trackEvent("onboarding_step", {
        step: "experience",
        experience: "DEMO",
        ...(state.businessType ? { business_type: state.businessType } : {}),
      });
      router.push(localeHref(locale, "/onboarding/demo-preview"));
      return;
    }

    if (!state.businessName.trim() || !state.businessType) {
      setError(t.incomplete);
      return;
    }

    if (!credentials) {
      setError(dictionary.credentialsLost);
      return;
    }

    if (submitting.current) return;
    submitting.current = true;

    setLoading(true);
    setError("");

    try {
      const result = await registerWorkspace({
        email: credentials.email,
        password: credentials.password,
        businessName: state.businessName.trim(),
        businessType: state.businessType,
        startingExperience: state.startingExperience,
      });
      if (!result.client?.id) throw new Error(dictionary.incompleteResponse);
      if (!result.auth?.accessToken) throw new Error(t.missingToken);
      setAccessToken(result.auth.accessToken);
      trackEvent("onboarding_step", { step: "experience", business_type: state.businessType, experience: state.startingExperience });
      trackEvent("sign_up", { method: "email", business_type: state.businessType, experience: state.startingExperience });
      clearCredentials();
      setCompleted(true);
    } catch (err) {
      trackEvent("onboarding_error", { step: "create_workspace", error_type: onboardingErrorType(err) });
      setError(onboardingErrorMessage(err, dictionary.api, t.createFailed));
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  if (completed && state.startingExperience) {
    return (
      <RegistrationComplete
        experience={state.startingExperience}
        accessToken={state.startingExperience === "FRESH" ? accessToken : undefined}
      />
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="grid grid-cols-1 gap-3">
        {options.map((option) => {
          const selected = state.startingExperience === option.value;
          const Icon = option.icon;
          const text = t.options[option.value];

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setError("");
                updateState({ startingExperience: option.value as StartingExperience });
              }}
              className={`rounded-xl border p-4 text-left transition-colors sm:p-5 ${
                selected
                  ? "border-teal-500 bg-teal-100"
                  : "border-surface-line bg-white hover:bg-surface-soft"
              }`}
            >
              <span className="flex items-start gap-4">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${
                    selected ? "bg-navy-950" : "bg-surface-soft"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${selected ? "text-teal-300" : "text-ink-700"}`}
                    strokeWidth={1.75}
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-[15.5px] font-semibold text-navy-950">
                      {text.title}
                    </span>
                    {option.recommended && (
                      <span className="rounded-full bg-navy-950 px-2 py-0.5 text-[11px] font-semibold text-white">
                        {t.recommended}
                      </span>
                    )}
                  </span>
                  <span className="mt-1.5 block text-[13.5px] leading-relaxed text-ink-500">
                    {text.description}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {error && (
        <p className="mt-4 rounded-xl border border-signal-warning/30 bg-signal-warningSoft px-4 py-3 text-[13.5px] leading-relaxed text-signal-warning">
          {error}
          {" "}<Link href={localeHref(locale, "/signup")} className="font-semibold underline">{dictionary.editAccount}</Link>
        </p>
      )}
      <OnboardingNavigation
        backHref="/onboarding/business-type"
        disabled={loading}
        loading={loading}
        continueLabel={
          state.startingExperience === "DEMO"
            ? t.previewDemo
            : state.startingExperience === "IMPORT"
            ? t.createImport
            : t.create
        }
      />
    </form>
  );
}
