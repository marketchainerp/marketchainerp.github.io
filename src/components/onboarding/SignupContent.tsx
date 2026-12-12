"use client";

import { useSearchParams } from "next/navigation";
import OnboardingLayout from "./OnboardingLayout";
import SignupForm from "./SignupForm";

/** Reads ?experience=DEMO in the browser, so /signup works as a static page. */
export default function SignupContent() {
  return <SignupView demoIntent={useSearchParams().get("experience") === "DEMO"} />;
}

/** Also rendered into the static HTML (as the standard sign-up) until the browser reads the URL. */
export function SignupView({ demoIntent }: { demoIntent: boolean }) {
  return (
    <OnboardingLayout
      currentStep={1}
      title={demoIntent ? "Try MarketChain with demo data" : "Create your MarketChain account"}
      subtitle={demoIntent
        ? "Enter your account details, then choose your business type. Your account will be created when you confirm the demo."
        : "Enter your account details. We will create your account when you confirm your business setup."}
    >
      <SignupForm demoIntent={demoIntent} />
    </OnboardingLayout>
  );
}
