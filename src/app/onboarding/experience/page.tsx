import OnboardingLayout from "../../../components/onboarding/OnboardingLayout";
import StartingExperienceSelector from "../../../components/onboarding/StartingExperienceSelector";

export default function StartingExperiencePage() {
  return (
    <OnboardingLayout
      currentStep={4}
      title="How would you like to get started?"
      subtitle="Choose the easiest way to start using MarketChain."
    >
      <StartingExperienceSelector />
    </OnboardingLayout>
  );
}
