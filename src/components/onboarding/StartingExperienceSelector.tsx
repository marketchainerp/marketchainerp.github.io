"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileUp, Sparkles, Store } from "lucide-react";
import type { StartingExperience } from "../../types/onboarding";
import { registerWorkspace } from "../../services/onboarding-api";
import OnboardingNavigation from "./OnboardingNavigation";
import { useOnboardingCredentials } from "./OnboardingCredentialsProvider";
import RegistrationComplete from "./RegistrationComplete";
import { useOnboardingState } from "./useOnboardingState";

const options = [
  {
    value: "DEMO" as const,
    title: "Explore with Demo Data",
    description:
      "Explore MarketChain with realistic sample products, sales, inventory, purchases, and business reports.",
    icon: Sparkles,
    badge: "Recommended",
  },
  {
    value: "FRESH" as const,
    title: "Start Fresh",
    description: "Start with a clean workspace and set up your real business information.",
    icon: Store,
  },
  {
    value: "IMPORT" as const,
    title: "Import Existing Data",
    description: "Bring your existing products and inventory into MarketChain.",
    icon: FileUp,
  },
];

export default function StartingExperienceSelector() {
  const router = useRouter();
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
      setError("Choose how you would like to get started.");
      return;
    }

    if (state.startingExperience === "DEMO") {
      router.push("/onboarding/demo-preview");
      return;
    }

    if (!state.businessName.trim() || !state.businessType) {
      setError("Complete your business name and business type before creating a workspace.");
      return;
    }

    if (!credentials) {
      setError("Your account details were lost after a refresh. Re-enter them to continue.");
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
      if (!result.client?.id) throw new Error("Registration response was incomplete. Please check your account before retrying.");
      if (!result.auth?.accessToken) throw new Error("Registration succeeded, but the sign-in token was missing. Please contact support before continuing.");
      setAccessToken(result.auth.accessToken);
      clearCredentials();
      setCompleted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create your workspace.");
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
                      {option.title}
                    </span>
                    {option.badge && (
                      <span className="rounded-full bg-navy-950 px-2 py-0.5 text-[11px] font-semibold text-white">
                        {option.badge}
                      </span>
                    )}
                  </span>
                  <span className="mt-1.5 block text-[13.5px] leading-relaxed text-ink-500">
                    {option.description}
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
          {" "}<Link href="/signup" className="font-semibold underline">Edit account details</Link>
        </p>
      )}
      <OnboardingNavigation
        backHref="/onboarding/business-type"
        disabled={loading}
        loading={loading}
        continueLabel={
          state.startingExperience === "DEMO"
            ? "Preview demo"
            : state.startingExperience === "IMPORT"
            ? "Create account and import workspace"
            : "Create account and workspace"
        }
      />
    </form>
  );
}
