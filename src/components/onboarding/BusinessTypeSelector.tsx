"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Boxes,
  Bolt,
  Briefcase,
  Coffee,
  Droplets,
  Factory,
  HardHat,
  Shirt,
  ShoppingCart,
  Store,
  Utensils,
  Wheat,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { BusinessTypeOption } from "../../types/onboarding";
import OnboardingNavigation from "./OnboardingNavigation";
import { useOnboardingState } from "./useOnboardingState";

const iconsByName: Record<string, LucideIcon> = {
  "shopping-cart": ShoppingCart,
  coffee: Coffee,
  utensils: Utensils,
  wheat: Wheat,
  shirt: Shirt,
  boxes: Boxes,
  factory: Factory,
  briefcase: Briefcase,
  "hard-hat": HardHat,
  bolt: Bolt,
  faucet: Droplets,
  store: Store,
};

export default function BusinessTypeSelector({
  businessTypes,
  loadError,
}: {
  businessTypes: BusinessTypeOption[];
  loadError: string;
}) {
  const router = useRouter();
  const { state, updateState } = useOnboardingState();
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!state.businessType || !businessTypes.some((type) => type.code === state.businessType)) {
      setError("Choose the option that best describes your business.");
      return;
    }

    router.push("/onboarding/experience");
  }

  return (
    <form onSubmit={onSubmit}>
      {loadError && (
        <div role="alert" className="mb-4 rounded-xl border border-signal-warning/30 bg-signal-warningSoft px-4 py-3 text-[13px] text-signal-warning">
          <p>{loadError}</p>
          <button type="button" onClick={() => router.refresh()} className="mt-2 font-semibold underline">
            Try again
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {businessTypes.map((type) => {
          const Icon = iconsByName[type.icon] ?? Store;
          const selected = state.businessType === type.code;

          return (
            <button
              key={type.code}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setError("");
                updateState({
                  businessType: type.code,
                  startingExperience: state.businessType === type.code ? state.startingExperience : null,
                });
              }}
              className={`min-h-[148px] rounded-xl border p-4 text-left transition-colors ${
                selected
                  ? "border-teal-500 bg-teal-100"
                  : "border-surface-line bg-white hover:bg-surface-soft"
              }`}
            >
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  selected ? "bg-navy-950" : "bg-surface-soft"
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${selected ? "text-teal-300" : "text-ink-700"}`}
                  strokeWidth={1.75}
                />
              </span>
              <span className="mt-4 block text-[15px] font-semibold text-navy-950">
                {type.label}
              </span>
              <span className="mt-1.5 block text-[13px] leading-relaxed text-ink-500">
                {type.description}
              </span>
            </button>
          );
        })}
      </div>
      {error && <p className="mt-3 text-[13px] font-medium text-signal-risk">{error}</p>}
      <OnboardingNavigation backHref="/onboarding/business" disabled={!!loadError} />
    </form>
  );
}
