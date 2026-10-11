import OnboardingLayout from "../../../components/onboarding/OnboardingLayout";

export default function BusinessTypeLoading() {
  return (
    <OnboardingLayout
      currentStep={3}
      title="What type of business do you run?"
      subtitle="Choose the option that best describes your business."
    >
      <div role="status" aria-busy="true" aria-label="Loading business types">
        <span className="sr-only">Loading business types...</span>
        <div aria-hidden="true" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="min-h-[148px] animate-pulse rounded-xl border border-surface-line bg-white p-4"
            >
              <div className="h-10 w-10 rounded-lg bg-surface-soft" />
              <div className="mt-4 h-4 w-3/4 rounded bg-surface-soft" />
              <div className="mt-2 h-3 w-full rounded bg-surface-soft" />
              <div className="mt-1.5 h-3 w-4/5 rounded bg-surface-soft" />
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="mt-8 flex flex-col-reverse gap-3 border-t border-surface-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="h-10 w-full animate-pulse rounded-full bg-surface-soft sm:w-24" />
          <div className="h-10 w-full animate-pulse rounded-full bg-surface-soft sm:w-32" />
        </div>
      </div>
    </OnboardingLayout>
  );
}
