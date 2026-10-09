import OnboardingLayout from "../../components/onboarding/OnboardingLayout";
import SignupForm from "../../components/onboarding/SignupForm";

export default function SignupPage() {
  return (
    <OnboardingLayout
      currentStep={1}
      title="Create your MarketChain account"
      subtitle="Enter your account details. We will create your account when you confirm your business setup."
    >
      <SignupForm />
    </OnboardingLayout>
  );
}
