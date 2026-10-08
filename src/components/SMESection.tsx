const comparisons = [
  {
    technical: "Inventory turnover ratio: 4.2",
    plain: "Your inventory is moving at a healthy pace.",
  },
  {
    technical: "Stock = 1,200 units",
    plain:
      "You have approximately 72 days of inventory based on recent sales velocity.",
  },
];

export default function SMESection() {
  return (
    <section className="bg-surface-soft py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
              Built for the people running the business.
            </h2>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-relaxed text-ink-500">
              MarketChain is designed for business owners who don't
              necessarily have financial analysts, data analysts, inventory
              specialists, procurement teams, or a large IT department.
              MarketChain makes business information understandable.
            </p>
          </div>

          <div className="space-y-4">
            {comparisons.map((c) => (
              <div
                key={c.technical}
                className="rounded-xl2 border border-surface-line bg-white p-6"
              >
                <p className="text-[12.5px] font-mono text-ink-500">
                  {c.technical}
                </p>
                <div className="my-3 h-px bg-surface-line" />
                <p className="text-[16px] font-semibold text-navy-950">
                  {c.plain}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
