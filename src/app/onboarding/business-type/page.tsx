import BusinessTypeStep from "../../../components/onboarding/BusinessTypeStep";
import OnboardingLayout from "../../../components/onboarding/OnboardingLayout";

export default function BusinessTypePage() {
  return (
    <OnboardingLayout
      currentStep={3}
      title="What type of business do you run?"
      subtitle="Choose the option that best describes your business."
    >
      <BusinessTypeStep />
    </OnboardingLayout>
  );
}
