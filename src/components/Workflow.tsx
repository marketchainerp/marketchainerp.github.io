import { ArrowDown, ArrowRight, CircleCheck, ScanBarcode, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Stage = {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
  inputs: string[];
  exampleLabel: string;
  example: React.ReactNode;
  highlight?: boolean;
};

// The example follows the same Instant Noodles story used in the
// "Turn business data into signals" section so the numbers stay consistent.
const stages: Stage[] = [
  {
    icon: ScanBarcode,
    step: "1",
    title: "You run your store as usual",
    description:
      "Every sale at the counter, delivery from a supplier and stock count is recorded once.",
    inputs: ["Sales", "Purchases", "Stock", "Expenses"],
    exampleLabel: "Today",
    example: (
      <ul className="space-y-1.5">
        <li className="flex justify-between gap-3">
          <span>Instant Noodles sold</span>
          <span className="font-medium text-navy-950">25 packs</span>
        </li>
        <li className="flex justify-between gap-3">
          <span>Left on the shelf</span>
          <span className="font-medium text-navy-950">120 packs</span>
        </li>
        <li className="flex justify-between gap-3">
          <span>Supplier delivery time</span>
          <span className="font-medium text-navy-950">7 days</span>
        </li>
      </ul>
    ),
  },
  {
    icon: Sparkles,
    step: "2",
    title: "MarketChain connects the dots",
    description:
      "Sales, stock, supplier and cost data are linked automatically, so you don't have to do the math.",
    inputs: ["Sales pace", "Days of stock", "Lead time", "Cost changes"],
    exampleLabel: "MarketChain notices",
    example: (
      <p>
        120 packs ÷ 25 a day ≈{" "}
        <span className="font-semibold text-navy-950">5 days left</span>, but
        the next delivery takes{" "}
        <span className="font-semibold text-navy-950">7 days</span>.
      </p>
    ),
    highlight: true,
  },
  {
    icon: CircleCheck,
    step: "3",
    title: "You make the call",
    description:
      "You get a clear signal and a suggested action, and you decide what to do.",
    inputs: ["Reorder", "Adjust prices", "Run a promotion", "Hold purchases"],
    exampleLabel: "Your decision",
    example: (
      <p>
        <span className="font-semibold text-navy-950">Order 230 packs today</span>{" "}
        and avoid 2 days of empty shelves.
      </p>
    ),
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[52ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            From transaction to decision.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-500">
            Every sale and purchase you record adds to a bigger picture.
            MarketChain turns that picture into clear next steps.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
          {stages.map((stage, i) => (
            <li key={stage.step} className="contents">
              <StageCard stage={stage} />
              {i < stages.length - 1 && (
                <div aria-hidden="true" className="flex items-center justify-center text-ink-300">
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block" />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StageCard({ stage }: { stage: Stage }) {
  const { icon: Icon, step, title, description, inputs, exampleLabel, example, highlight } = stage;

  return (
    <div
      className={`flex flex-col rounded-xl2 p-6 ${
        highlight
          ? "border-2 border-teal-500 bg-teal-100"
          : "border border-surface-line bg-surface-soft"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            highlight ? "bg-teal-500 text-white" : "bg-white text-navy-950"
          }`}
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <span className="text-[12px] font-medium text-ink-500">Step {step}</span>
      </div>

      <h3 className="mt-4 text-[16px] font-semibold leading-snug text-navy-950">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {inputs.map((input) => (
          <li
            key={input}
            className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium ${
              highlight ? "bg-white text-navy-950" : "bg-white text-ink-700"
            }`}
          >
            {input}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex-1 rounded-lg border border-surface-line bg-white p-4 text-[12.5px] leading-relaxed text-ink-500">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-500">
          {exampleLabel}
        </p>
        {example}
      </div>
    </div>
  );
}
