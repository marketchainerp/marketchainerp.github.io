"use client";

import { useSearchParams } from "next/navigation";
import OnboardingLayout from "./OnboardingLayout";
import SignupForm from "./SignupForm";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

/** Reads ?experience=DEMO in the browser, so /signup works as a static page. */
export default function SignupContent({ locale = "en" }: { locale?: Locale }) {
  return <SignupView locale={locale} demoIntent={useSearchParams().get("experience") === "DEMO"} />;
}

/** Also rendered into the static HTML (as the standard sign-up) until the browser reads the URL. */
export function SignupView({ demoIntent, locale = "en" }: { demoIntent: boolean; locale?: Locale }) {
  const t = getDictionary(locale).onboarding.signup;
  return (
    <OnboardingLayout
      currentStep={1}
      locale={locale}
      title={demoIntent ? t.titleDemo : t.title}
      subtitle={demoIntent ? t.subtitleDemo : t.subtitle}
    >
      <SignupForm demoIntent={demoIntent} />
    </OnboardingLayout>
  );
}
