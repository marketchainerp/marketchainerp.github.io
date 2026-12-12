import type { Metadata } from "next";
import { Suspense } from "react";
import BusinessProfileForm from "../onboarding/BusinessProfileForm";
import BusinessTypeStep from "../onboarding/BusinessTypeStep";
import DemoPreview from "../onboarding/DemoPreview";
import OnboardingLayout from "../onboarding/OnboardingLayout";
import SignupContent, { SignupView } from "../onboarding/SignupContent";
import StartingExperienceSelector from "../onboarding/StartingExperienceSelector";
import { pageMetadata } from "../../config/site";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export function signupMetadata(locale: Locale): Metadata {
  return pageMetadata({ ...getDictionary(locale).pages.signup, path: "/signup/", locale });
}

/** Onboarding steps are part of a signed-in flow, not landing content: keep them out of search results. */
export function onboardingMetadata(locale: Locale): Metadata {
  return { title: getDictionary(locale).pages.onboarding.title, robots: { index: false, follow: false } };
}

export function SignupPage({ locale }: { locale: Locale }) {
  return (
    <Suspense fallback={<SignupView demoIntent={false} locale={locale} />}>
      <SignupContent locale={locale} />
    </Suspense>
  );
}

export function BusinessProfilePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).onboarding.business;
  return (
    <OnboardingLayout currentStep={2} locale={locale} title={t.title} subtitle={t.subtitle}>
      <BusinessProfileForm />
    </OnboardingLayout>
  );
}

export function BusinessTypePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).onboarding.businessType;
  return (
    <OnboardingLayout currentStep={3} locale={locale} title={t.title} subtitle={t.subtitle}>
      <BusinessTypeStep />
    </OnboardingLayout>
  );
}

export function BusinessTypeLoading({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).onboarding.businessType;
  return (
    <OnboardingLayout currentStep={3} locale={locale} title={t.title} subtitle={t.subtitle}>
      <div role="status" aria-busy="true" aria-label={t.loadingAria}>
        <span className="sr-only">{t.loading}</span>
        <div aria-hidden="true" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="min-h-[148px] animate-pulse rounded-xl border border-surface-line bg-white p-4"
            >
              <div className="h-10 w-10 rounded-lg bg-surface-soft" />
              <div className="mt-4 h-4 w-3/4 rounded bg-surface-soft" />
              <div className="mt-2 h-3 w-full rounded bg-surface-soft" />
              <div className="mt-1.5 h-3 w-4/5 rounded bg-surface-soft" />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="mt-8 flex flex-col-reverse gap-3 border-t border-surface-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="h-10 w-full animate-pulse rounded-full bg-surface-soft sm:w-24" />
          <div className="h-10 w-full animate-pulse rounded-full bg-surface-soft sm:w-32" />
        </div>
      </div>
    </OnboardingLayout>
  );
}

export function StartingExperiencePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).onboarding.experience;
  return (
    <OnboardingLayout currentStep={4} locale={locale} title={t.title} subtitle={t.subtitle}>
      <StartingExperienceSelector />
    </OnboardingLayout>
  );
}

export function DemoPreviewPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).onboarding.demoPreview;
  return (
    <OnboardingLayout currentStep={4} locale={locale} title={t.title} subtitle={t.subtitle}>
      <DemoPreview />
    </OnboardingLayout>
  );
}
