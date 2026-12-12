// Sample signals use one consistent fictional mini-mart so the numbers on
// every card agree with each other (e.g. Instant Noodles: 25 packs/day ->
// ~9,100 packs/yr; 120 in stock / 25 per day -> ~5 days left).

export default function Intelligence() {
  return (
    <section id="intelligence" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[52ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            Turn business data into signals.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-500">
            MarketChain watches your sales, stock and purchases, then tells you
            in plain language what needs your attention.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <ReorderRecommendation />
          <PriceIncrease />
          <PurchaseVsSales />
          <OverstockRisk />
          <StockAge />
          <SupplierIntelligence />
        </div>
      </div>
    </section>
  );
}

type Priority = "HIGH" | "MEDIUM" | "LOW";

const PRIORITY_STYLES: Record<Priority, string> = {
  HIGH: "bg-signal-riskSoft text-signal-risk",
  MEDIUM: "bg-signal-warningSoft text-signal-warning",
  LOW: "bg-surface-soft text-ink-500",
};

function CardShell({
  label,
  title,
  priority,
  children,
  insight,
}: {
  label: string;
  title: string;
  priority?: Priority;
  children: React.ReactNode;
  insight?: string;
}) {
  return (
    <div className="flex flex-col rounded-xl2 border border-surface-line p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] font-medium text-ink-500">{label}</p>
        {priority && (
          <span
            className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold tracking-wide ${PRIORITY_STYLES[priority]}`}
          >
            {priority}
          </span>
        )}
      </div>
      <p className="mt-2 text-[15px] font-semibold leading-snug text-navy-950">
        {title}
      </p>
      <div className="mt-5 flex-1">{children}</div>
      {insight && (
        <p className="mt-5 border-t border-surface-line pt-4 text-[12.5px] leading-relaxed text-ink-500">
          {insight}
        </p>
      )}
    </div>
  );
}

function ReorderRecommendation() {
  const rows = [
    ["In stock", "120 packs"],
    ["Selling per day", "25 packs"],
    ["Supplier delivery time", "7 days"],
  ];
  return (
    <CardShell
      label="Reorder"
      priority="HIGH"
      title="Instant Noodles will run out in about 5 days"
      insight="Delivery takes 7 days, so ordering today avoids 2 days of empty shelves."
    >
      <div className="space-y-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between text-[12.5px]">
            <span className="text-ink-500">{label}</span>
            <span className="font-medium text-navy-950">{value}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-teal-100 px-3.5 py-2.5">
        <p className="text-[11px] font-medium text-teal-500">
          Suggested order (covers the next 14 days)
        </p>
        <p className="font-display text-[19px] font-bold text-navy-950">
          230 packs
        </p>
      </div>
    </CardShell>
  );
}

function PriceIncrease() {
  return (
    <CardShell
      label="Purchase price"
      priority="MEDIUM"
      title="Fresh Milk 1L costs 11% more"
      insight="Your latest supplier invoice is higher than last time. Check your selling price to protect your margin."
    >
      <div className="flex items-end gap-5">
        <div>
          <p className="text-[11.5px] text-ink-500">Before</p>
          <p className="text-[17px] font-semibold text-ink-500 line-through decoration-1">
            $1.80
          </p>
        </div>
        <div>
          <p className="text-[11.5px] text-ink-500">Now</p>
          <p className="font-display text-[22px] font-bold text-navy-950">
            $2.00
          </p>
        </div>
      </div>
      <div className="mt-4 inline-flex items-center rounded-full bg-signal-riskSoft px-2.5 py-1 text-[12px] font-medium text-signal-risk">
        +$0.20 per bottle (+11.1%)
      </div>
    </CardShell>
  );
}

function PurchaseVsSales() {
  return (
    <CardShell
      label="This month"
      priority="MEDIUM"
      title="You bought more stock than you sold"
      insight="You spent $2,000 more on stock than you earned from sales. Hold back on new orders until sales catch up."
    >
      <div className="space-y-3">
        <BarRow label="Spent on stock" value="$30,000" width="100%" color="bg-navy-700" />
        <BarRow label="Sales" value="$28,000" width="93%" color="bg-teal-500" />
      </div>
    </CardShell>
  );
}

function BarRow({
  label,
  value,
  width,
  color,
}: {
  label: string;
  value: string;
  width: string;
  color: string;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[12px]">
        <span className="text-ink-500">{label}</span>
        <span className="font-medium text-navy-950">{value}</span>
      </div>
      <div className="h-2 rounded-full bg-surface-soft">
        <div className={`h-2 rounded-full ${color}`} style={{ width }} />
      </div>
    </div>
  );
}

function OverstockRisk() {
  return (
    <CardShell
      label="Overstock"
      priority="MEDIUM"
      title="Cooking Oil 1L: too much on the shelf"
      insight="At the current pace this stock lasts 94 days, well past your 60-day target. That money could be used elsewhere."
    >
      <div className="flex items-center gap-6">
        <ArcGauge value={94} target={60} max={120} />
        <div className="space-y-2.5">
          <div>
            <p className="text-[11.5px] text-ink-500">Stock lasts</p>
            <p className="text-[15px] font-semibold text-navy-950">94 days</p>
          </div>
          <div>
            <p className="text-[11.5px] text-ink-500">Your target</p>
            <p className="text-[15px] font-semibold text-navy-950">60 days</p>
          </div>
        </div>
      </div>
    </CardShell>
  );
}

function ArcGauge({
  value,
  target,
  max,
}: {
  value: number;
  target: number;
  max: number;
}) {
  const cx = 44;
  const cy = 46;
  const radius = 38;
  const arcLength = Math.PI * radius;
  const pct = Math.min(value / max, 1);
  const targetAngle = Math.PI - Math.min(target / max, 1) * Math.PI;
  const arc = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;

  return (
    <svg
      width="88"
      height="52"
      viewBox="0 0 88 52"
      role="img"
      aria-label={`Stock lasts ${value} days against a ${target}-day target`}
    >
      <path d={arc} fill="none" stroke="#E3E8EF" strokeWidth="7" strokeLinecap="round" />
      <path
        d={arc}
        fill="none"
        stroke="#C23B34"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${arcLength * pct} ${arcLength}`}
      />
      {/* Target marker crosses the arc so it reads as a threshold */}
      <line
        x1={cx + (radius + 6) * Math.cos(targetAngle)}
        y1={cy - (radius + 6) * Math.sin(targetAngle)}
        x2={cx + (radius - 6) * Math.cos(targetAngle)}
        y2={cy - (radius - 6) * Math.sin(targetAngle)}
        className="text-navy-950"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function StockAge() {
  return (
    <CardShell
      label="Slow-moving stock"
      priority="LOW"
      title="Shampoo 400ml has barely sold"
      insight="Consider a promotion or bundle to free up shelf space."
    >
      <p className="font-display text-[34px] font-bold leading-none text-navy-950">
        72<span className="text-[16px] font-medium text-ink-500"> days</span>
      </p>
      <p className="mt-1.5 text-[12px] text-ink-500">on the shelf since the last delivery</p>
    </CardShell>
  );
}

function SupplierIntelligence() {
  const rows = [
    ["Main supplier", "Sunrise Distribution"],
    ["Delivery time", "7 days"],
    ["Minimum order", "150 packs"],
    ["Cost", "$0.42 / pack"],
    ["Bought per year", "~9,100 packs"],
  ];
  return (
    <CardShell label="Supplier" title="Instant Noodles supplier at a glance">
      <div className="space-y-2.5">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between border-b border-surface-line pb-2 text-[12.5px] last:border-0 last:pb-0"
          >
            <span className="text-ink-500">{label}</span>
            <span className="font-medium text-navy-950">{value}</span>
          </div>
        ))}
      </div>
    </CardShell>
  );
}
