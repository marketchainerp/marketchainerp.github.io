import DemoPreview from "../../../components/onboarding/DemoPreview";
import OnboardingLayout from "../../../components/onboarding/OnboardingLayout";

export default function DemoPreviewPage() {
  return (
    <OnboardingLayout
      currentStep={4}
      title="Preview your demo workspace"
      subtitle="Review the sample data MarketChain will request from the backend for your selected business type."
    >
      <DemoPreview />
    </OnboardingLayout>
  );
}
