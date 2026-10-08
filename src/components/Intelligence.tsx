export default function Intelligence() {
  return (
    <section id="intelligence" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[40ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            Turn business data into signals.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <PurchaseVsSales />
          <OverstockRisk />
          <StockAge />
          <PriceIncrease />
          <ReorderRecommendation />
          <SupplierIntelligence />
        </div>
      </div>
    </section>
  );
}

function CardShell({
  title,
  children,
  insight,
}: {
  title: string;
  children: React.ReactNode;
  insight?: string;
}) {
  return (
    <div className="flex flex-col rounded-xl2 border border-surface-line p-6">
      <p className="text-[13px] font-semibold text-navy-950">{title}</p>
      <div className="mt-5 flex-1">{children}</div>
      {insight && (
        <p className="mt-5 border-t border-surface-line pt-4 text-[12.5px] leading-relaxed text-ink-500">
          {insight}
        </p>
      )}
    </div>
  );
}

function PurchaseVsSales() {
  return (
    <CardShell
      title="Purchase vs sales"
      insight="Purchasing activity is currently ahead of sales revenue. Review inventory buildup and purchasing activity."
    >
      <div className="space-y-3">
        <BarRow label="Purchases" value="$30,000" width="100%" color="bg-navy-700" />
        <BarRow label="Sales" value="$28,000" width="88%" color="bg-teal-500" />
      </div>
      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="font-display text-[22px] font-bold text-navy-950">
          107%
        </span>
        <span className="text-[12px] text-ink-500">purchase / sales</span>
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
    <CardShell title="Overstock risk">
      <div className="flex items-center gap-6">
        <ArcGauge value={94} target={60} max={120} />
        <div className="space-y-2.5">
          <div>
            <p className="text-[11.5px] text-ink-500">Stock coverage</p>
            <p className="text-[15px] font-semibold text-navy-950">94 days</p>
          </div>
          <div>
            <p className="text-[11.5px] text-ink-500">Target</p>
            <p className="text-[15px] font-semibold text-navy-950">60 days</p>
          </div>
          <div>
            <p className="text-[11.5px] text-ink-500">Risk</p>
            <p className="text-[13.5px] font-semibold text-signal-risk">High</p>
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
  const radius = 34;
  const circumference = Math.PI * radius;
  const pct = Math.min(value / max, 1);
  const targetPct = Math.min(target / max, 1);

  return (
    <svg width="88" height="52" viewBox="0 0 88 52">
      <path
        d="M 6 46 A 38 38 0 0 1 82 46"
        fill="none"
        stroke="#E3E8EF"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M 6 46 A 38 38 0 0 1 82 46"
        fill="none"
        stroke="#C23B34"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={`${circumference * pct} ${circumference}`}
      />
      <line
        x1={44 + 34 * Math.cos(Math.PI - targetPct * Math.PI)}
        y1={46 - 34 * Math.sin(Math.PI - targetPct * Math.PI)}
        x2={44 + 26 * Math.cos(Math.PI - targetPct * Math.PI)}
        y2={46 - 26 * Math.sin(Math.PI - targetPct * Math.PI)}
        stroke="#0B1220"
        strokeWidth="2"
      />
    </svg>
  );
}

function StockAge() {
  return (
    <CardShell title="Stock age">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11.5px] text-ink-500">Product</p>
          <p className="text-[15px] font-semibold text-navy-950">
            Coffee 500g
          </p>
        </div>
        <span className="rounded-full bg-signal-warningSoft px-2.5 py-1 text-[11.5px] font-medium text-signal-warning">
          Slow moving
        </span>
      </div>
      <div className="mt-6">
        <p className="font-display text-[34px] font-bold leading-none text-navy-950">
          72<span className="text-[16px] font-medium text-ink-500"> days</span>
        </p>
        <p className="mt-1.5 text-[12px] text-ink-500">time in inventory</p>
      </div>
    </CardShell>
  );
}

function PriceIncrease() {
  return (
    <CardShell title="Purchase price increase">
      <div className="flex items-end gap-5">
        <div>
          <p className="text-[11.5px] text-ink-500">Previous cost</p>
          <p className="text-[17px] font-semibold text-ink-500 line-through decoration-1">
            $8.20
          </p>
        </div>
        <div>
          <p className="text-[11.5px] text-ink-500">Current cost</p>
          <p className="font-display text-[22px] font-bold text-navy-950">
            $9.10
          </p>
        </div>
      </div>
      <div className="mt-4 inline-flex items-center rounded-full bg-signal-riskSoft px-2.5 py-1 text-[12px] font-medium text-signal-risk">
        +10.98%
      </div>
    </CardShell>
  );
}

function ReorderRecommendation() {
  const rows = [
    ["Average daily sales", "25 units"],
    ["Current stock", "120 units"],
    ["Supplier lead time", "7 days"],
  ];
  return (
    <CardShell title="Reorder recommendation">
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
          Recommended order
        </p>
        <p className="font-display text-[19px] font-bold text-navy-950">
          200 units
        </p>
      </div>
    </CardShell>
  );
}

function SupplierIntelligence() {
  const rows = [
    ["Preferred supplier", "Delta Foods Co."],
    ["Lead time", "7 days"],
    ["MOQ", "150 units"],
    ["Purchase cost", "$9.10 / unit"],
    ["Purchase volume", "4,200 units / yr"],
  ];
  return (
    <CardShell title="Supplier intelligence">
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
