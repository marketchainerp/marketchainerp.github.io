import { ArrowRight } from "lucide-react";

const rawData = ["Sales", "Purchases", "Inventory", "Suppliers", "Transactions"];
const outputs = ["Insights", "Risks", "Trends", "Recommendations"];

const questions = [
  "Are we buying too much?",
  "Which products are actually moving?",
  "Where is our money tied up?",
  "Are sales keeping up with purchasing?",
];

export default function Problem() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[38ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            Most businesses have the data. The problem is knowing what it
            means.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-500">
            Sales records, purchase orders, inventory, supplier information,
            expenses, financial transactions — it's usually all there. The
            owner still ends up asking:
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {questions.map((q) => (
            <div
              key={q}
              className="rounded-xl border border-surface-line bg-surface-soft px-5 py-4"
            >
              <p className="text-[15px] font-medium text-navy-950">"{q}"</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 items-center gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-3">
          <div className="rounded-xl2 border border-surface-line p-6">
            <p className="text-[12.5px] font-medium uppercase tracking-wide text-ink-500">
              Raw data
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {rawData.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-surface-line bg-white px-3 py-1 text-[12.5px] font-medium text-ink-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <FlowArrow />

          <div className="rounded-xl2 border-2 border-teal-500 bg-navy-950 p-6">
            <p className="text-[12.5px] font-medium uppercase tracking-wide text-teal-300">
              MarketChain
            </p>
            <p className="mt-4 font-display text-[19px] font-bold text-white">
              Intelligence
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-ink-300">
              Every record is analyzed together, not stored in isolation.
            </p>
          </div>

          <FlowArrow />

          <div className="rounded-xl2 border border-surface-line p-6">
            <p className="text-[12.5px] font-medium uppercase tracking-wide text-ink-500">
              What you get
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {outputs.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-teal-100 px-3 py-1 text-[12.5px] font-medium text-teal-500"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowArrow() {
  return (
    <div className="flex justify-center py-1 lg:py-0">
      <ArrowRight className="h-5 w-5 rotate-90 text-ink-300 lg:rotate-0" />
    </div>
  );
}
