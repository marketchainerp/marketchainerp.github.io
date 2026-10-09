const steps = ["Account", "Business", "Type", "Experience"];

export default function OnboardingProgress({ currentStep }: { currentStep: number }) {
  return (
    <ol className="grid grid-cols-4 overflow-hidden rounded-xl border border-surface-line bg-white">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const active = stepNumber <= currentStep;

        return (
          <li
            key={step}
            className={`border-r border-surface-line px-3 py-3 text-center text-[12.5px] font-semibold last:border-r-0 sm:text-[13.5px] ${
              active ? "bg-teal-100 text-navy-950" : "text-ink-500"
            }`}
          >
            {step}
          </li>
        );
      })}
    </ol>
  );
}
