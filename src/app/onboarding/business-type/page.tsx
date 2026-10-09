import BusinessTypeSelector from "../../../components/onboarding/BusinessTypeSelector";
import OnboardingLayout from "../../../components/onboarding/OnboardingLayout";
import { getBusinessTypes } from "../../../services/onboarding-api";

export default async function BusinessTypePage() {
  let businessTypes: Awaited<ReturnType<typeof getBusinessTypes>> = [];
  let loadError = "";

  try {
    businessTypes = await getBusinessTypes();
  } catch (error) {
    loadError = error instanceof Error ? error.message : "Unable to load business types.";
  }

  return (
    <OnboardingLayout
      currentStep={3}
      title="What type of business do you run?"
      subtitle="Choose the option that best describes your business."
    >
      <BusinessTypeSelector businessTypes={businessTypes} loadError={loadError} />
    </OnboardingLayout>
  );
}
