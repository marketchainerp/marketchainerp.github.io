import { ArrowRight } from "lucide-react";

const steps = [
  "Sale",
  "Purchase",
  "Inventory",
  "Financial data",
  "MarketChain intelligence",
  "Business insight",
  "Owner decision",
];

export default function Workflow() {
  return (
    <section id="workflow" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[38ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            From transaction to decision.
          </h2>
          <p className="mt-4 text-[15px] text-ink-500">
            Every transaction contributes to a bigger picture.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-3 overflow-x-auto pb-2 lg:flex-row lg:items-stretch lg:gap-3">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-3 lg:flex-1">
              <div
                className={`flex min-w-[9.5rem] flex-1 items-center justify-center rounded-xl border px-4 py-4 text-center text-[13.5px] font-medium lg:min-w-0 ${
                  step === "MarketChain intelligence"
                    ? "border-2 border-teal-500 bg-teal-100 text-navy-950"
                    : "border-surface-line bg-surface-soft text-ink-700"
                }`}
              >
                {step}
              </div>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden h-4 w-4 shrink-0 text-ink-300 lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
