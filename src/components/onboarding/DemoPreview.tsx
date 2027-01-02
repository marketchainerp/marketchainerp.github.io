"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { demoPreviewByBusinessType, unavailableDemoPreview } from "../../config/business-type-preview";
import { onboardingErrorMessage, registerWorkspace } from "../../services/onboarding-api";
import { onboardingErrorType, trackEvent } from "../../lib/analytics";
import { localeHref } from "../../i18n/config";
import { getDictionary, translateText } from "../../i18n/dictionaries";
import { useLocale } from "../../i18n/useLocale";

import OnboardingNavigation from "./OnboardingNavigation";
import { useOnboardingCredentials } from "./OnboardingCredentialsProvider";
import RegistrationComplete from "./RegistrationComplete";
import { useOnboardingState } from "./useOnboardingState";

export default function DemoPreview() {
  const router = useRouter();
  const locale = useLocale();
  const dictionary = getDictionary(locale).onboarding;
  const t = dictionary.demoPreview;
  const tr = (english: string) => translateText(dictionary.previewText, english);
  const { state } = useOnboardingState();
  const { credentials, clearCredentials } = useOnboardingCredentials();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [demoReady, setDemoReady] = useState(false);
  const submitting = useRef(false);

  const preview = state.businessType
    ? demoPreviewByBusinessType[state.businessType] ?? unavailableDemoPreview
    : null;

  async function createDemo() {
    if (!state.businessName.trim() || !state.businessType) {
      router.push(localeHref(locale, "/onboarding/business"));
      return;
    }

    if (!preview?.demoSupported) return;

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
        startingExperience: "DEMO",
      });
      if (!result.client?.id) throw new Error(dictionary.incompleteResponse);
      setDemoReady(result.demo?.status === "READY");
      trackEvent("sign_up", { method: "email", business_type: state.businessType, experience: "DEMO" });
      clearCredentials();
      setCompleted(true);
    } catch (err) {
      trackEvent("onboarding_error", { step: "create_demo", error_type: onboardingErrorType(err) });
      setError(onboardingErrorMessage(err, dictionary.api, t.createFailed));
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  if (completed) return <RegistrationComplete experience="DEMO" demoReady={demoReady} />;

  if (!preview) {
    return (
      <div>
        <p className="rounded-xl border border-signal-warning/30 bg-signal-warningSoft px-4 py-3 text-[13.5px] leading-relaxed text-signal-warning">
          {t.chooseFirst}
        </p>
        <OnboardingNavigation backHref="/onboarding/experience">
          <Link
            href={localeHref(locale, "/onboarding/business-type")}
            className="rounded-full bg-navy-950 px-5 py-2.5 text-center text-[14.5px] font-semibold text-white transition-colors hover:bg-navy-800"
          >
            {t.chooseType}
          </Link>
        </OnboardingNavigation>
      </div>
    );
  }

  return (
    <div>
      <div className="rounded-xl border border-surface-line bg-surface-soft p-5">
        <h2 className="font-display text-[24px] font-bold tracking-tight text-navy-950">
          {tr(preview.title)}
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-ink-500">
          {tr(preview.description)}
        </p>
      </div>

      {preview.demoSupported ? (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <PreviewList title={t.products} items={preview.products.map(tr)} />
          {preview.ingredients && (
            <PreviewList title={t.ingredients} items={preview.ingredients.map(tr)} />
          )}
          <PreviewList title={t.features} items={preview.features.map(tr)} wide />
        </div>
      ) : (
        <p className="mt-5 rounded-xl border border-signal-warning/30 bg-signal-warningSoft px-4 py-3 text-[13.5px] leading-relaxed text-signal-warning">
          {preview.unavailableMessage && tr(preview.unavailableMessage)}
        </p>
      )}

      <p className="mt-5 rounded-xl border border-teal-500/20 bg-teal-100 px-4 py-3 text-[13.5px] font-medium text-navy-950">
        {t.separate}
      </p>

      {error && (
        <p className="mt-4 rounded-xl border border-signal-warning/30 bg-signal-warningSoft px-4 py-3 text-[13.5px] leading-relaxed text-signal-warning">
          {error}
          {" "}<Link href={localeHref(locale, "/signup")} className="font-semibold underline">{dictionary.editAccount}</Link>
        </p>
      )}

      <OnboardingNavigation backHref="/onboarding/experience">
        <button
          type="button"
          onClick={createDemo}
          disabled={!preview.demoSupported || loading}
          className="rounded-full bg-navy-950 px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:bg-ink-300"
        >
          {loading ? t.creating : tr(preview.createLabel)}
        </button>
      </OnboardingNavigation>
    </div>
  );
}

function PreviewList({
  title,
  items,
  wide = false,
}: {
  title: string;
  items: string[];
  wide?: boolean;
}) {
  return (
    <section
      className={`rounded-xl border border-surface-line bg-white p-4 ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      <h3 className="text-[14px] font-semibold text-navy-950">{title}</h3>
      <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-[13.5px] text-ink-700">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-500" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
