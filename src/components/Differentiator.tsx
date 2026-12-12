import { ArrowDown, Check } from "lucide-react";

const records = ["Sales", "Purchases", "Inventory", "Customers", "Suppliers"];

const questions = [
  "What is changing?",
  "What is at risk?",
  "Where is money tied up?",
  "What should be investigated?",
  "What should happen next?",
];

export default function Differentiator() {
  return (
    <section className="bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[42ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-white sm:text-[38px]">
            Your ERP should tell you more than what happened.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-300">
            MarketChain analyzes your business activity to help you
            understand why it matters.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Traditional ERP */}
          <div className="rounded-xl2 border border-white/10 bg-navy-900/60 p-7">
            <p className="text-[12.5px] font-medium uppercase tracking-wide text-ink-500">
              Traditional ERP
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {records.map((r) => (
                <span
                  key={r}
                  className="rounded-full border border-white/10 px-3 py-1 text-[12.5px] text-ink-300"
                >
                  {r}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-ink-500">
              <ArrowDown className="h-4 w-4" />
              <span className="text-[13px]">Reports</span>
            </div>
          </div>

          {/* MarketChain */}
          <div className="rounded-xl2 border-2 border-teal-500 bg-navy-900 p-7">
            <p className="text-[12.5px] font-medium uppercase tracking-wide text-teal-300">
              MarketChain
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {records.map((r) => (
                <span
                  key={r}
                  className="rounded-full border border-white/10 px-3 py-1 text-[12.5px] text-ink-300"
                >
                  {r}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-teal-300">
              <ArrowDown className="h-4 w-4" />
              <span className="text-[13px] font-medium">Intelligence</span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-2 border-t border-white/10 pt-5 sm:grid-cols-2">
              {questions.map((q) => (
                <div key={q} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-300" />
                  <p className="text-[13px] leading-snug text-white/90">{q}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-10 text-[13.5px] font-medium text-ink-500">
          Decision support, not decision replacement.
        </p>
      </div>
    </section>
  );
}
