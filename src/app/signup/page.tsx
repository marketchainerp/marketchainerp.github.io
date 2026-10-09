import OnboardingLayout from "../../components/onboarding/OnboardingLayout";
import SignupForm from "../../components/onboarding/SignupForm";

export default function SignupPage({
  searchParams,
}: {
  searchParams?: { experience?: string };
}) {
  const demoIntent = searchParams?.experience === "DEMO";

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
