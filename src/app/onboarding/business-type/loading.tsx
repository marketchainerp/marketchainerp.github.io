import OnboardingLayout from "../../../components/onboarding/OnboardingLayout";

export default function BusinessTypeLoading() {
  return (
    <OnboardingLayout
      currentStep={3}
      title="What type of business do you run?"
      subtitle="Choose the option that best describes your business."
    >
      <p className="text-[13px] text-ink-500">Loading business types...</p>
    </OnboardingLayout>
  );
}
