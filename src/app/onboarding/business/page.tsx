import BusinessProfileForm from "../../../components/onboarding/BusinessProfileForm";
import OnboardingLayout from "../../../components/onboarding/OnboardingLayout";

export default function BusinessProfilePage() {
  return (
    <OnboardingLayout
      currentStep={2}
      title="Tell us about your business"
      subtitle="We'll personalize MarketChain based on how your business works."
    >
      <BusinessProfileForm />
    </OnboardingLayout>
  );
}
