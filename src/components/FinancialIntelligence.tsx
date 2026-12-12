const metrics = [
  { label: "Revenue", value: "$128,450" },
  { label: "Gross profit", value: "$38,920" },
  { label: "Operating expenses", value: "$21,340" },
  { label: "Inventory investment", value: "$64,280" },
  { label: "Cash position", value: "$42,650" },
  { label: "Profit margin", value: "17.6%" },
];

const insights = [
  "Revenue is growing, but inventory investment is increasing faster.",
  "Gross margin decreased compared with the previous period.",
  "Current sales performance may not support the current expense level.",
];

export default function FinancialIntelligence() {
  return (
    <section className="bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[42ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-white sm:text-[38px]">
            Understand the financial health of your business.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl2 border border-white/10 bg-white/10 sm:grid-cols-3">
            {metrics.map((m) => (
              <div key={m.label} className="bg-navy-900 p-5">
                <p className="text-[11.5px] font-medium text-ink-500">
                  {m.label}
                </p>
                <p className="mt-2 font-display text-[19px] font-bold text-white">
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-xl2 border border-white/10 bg-navy-900 p-6">
            <p className="text-[13px] font-semibold text-white">
              Sample dashboard insights
            </p>
            <div className="mt-4 space-y-4">
              {insights.map((text) => (
                <div key={text} className="flex gap-3 border-t border-white/10 pt-4 first:border-0 first:pt-0">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />
                  <p className="text-[13.5px] leading-relaxed text-ink-300">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
