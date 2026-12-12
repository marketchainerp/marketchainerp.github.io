import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";

// Sample month for the same fictional mini-mart used in the "signals" and
// "transaction to decision" sections. All figures reconcile:
//   Sales 28,000 − product cost 21,840 = gross profit 6,160 (22.0%)
//   Gross profit 6,160 − running costs 4,900 = net profit 1,260 (4.5%)
//   Purchases 30,000 − product cost 21,840 = +8,160 stock (16,600 → 24,760)
//   Cash 16,300 + 28,000 − 30,000 − 4,900 = 9,400
//   Last month: sales 26,500, margin 23.5% → gross profit 6,228, net 1,328

// The section background is navy in both themes, so signal colors use the
// bright variants that stay readable on dark surfaces.
const TONE = {
  good: "text-[#4CCD91]",
  watch: "text-[#F1B149]",
  bad: "text-[#EF6F68]",
  neutral: "text-white/60",
} as const;

type Tone = keyof typeof TONE;

const metrics: {
  label: string;
  value: string;
  change: string;
  direction: "up" | "down" | "flat";
  tone: Tone;
}[] = [
  { label: "Sales", value: "$28,000", change: "+5.7%", direction: "up", tone: "good" },
  { label: "Gross profit", value: "$6,160", change: "−1.1%", direction: "down", tone: "watch" },
  { label: "Net profit", value: "$1,260", change: "−5.1%", direction: "down", tone: "watch" },
  { label: "Running costs", value: "$4,900", change: "No change", direction: "flat", tone: "neutral" },
  { label: "Stock value", value: "$24,760", change: "+49%", direction: "up", tone: "watch" },
  { label: "Cash in hand", value: "$9,400", change: "−42%", direction: "down", tone: "bad" },
];

const breakdown = [
  { label: "Product cost", detail: "What you paid suppliers for what you sold", value: "$21,840", pct: 78, color: "bg-[#3B6ED6]" },
  { label: "Running costs", detail: "Rent, staff, electricity", value: "$4,900", pct: 17.5, color: "bg-teal-300" },
  { label: "Profit you keep", detail: "What's left for the business", value: "$1,260", pct: 4.5, color: "bg-[#4CCD91]" },
];

const insights: { priority: "MEDIUM" | "GOOD"; title: string; text: string }[] = [
  {
    priority: "MEDIUM",
    title: "Your cash is turning into stock",
    text: "Cash fell from $16,300 to $9,400 while stock on the shelf grew by $8,160. Slow down purchasing until it sells.",
  },
  {
    priority: "MEDIUM",
    title: "You keep less from each sale",
    text: "Gross margin slipped from 23.5% to 22.0%, mostly because supplier prices went up, like Fresh Milk at +11%.",
  },
  {
    priority: "GOOD",
    title: "Your running costs are covered",
    text: "Gross profit of $6,160 covers this month's $4,900 in rent, staff and bills, leaving $1,260 profit.",
  },
];

const PRIORITY_STYLES = {
  MEDIUM: "bg-[#F1B149]/15 text-[#F1B149]",
  GOOD: "bg-[#4CCD91]/15 text-[#4CCD91]",
} as const;

export default function FinancialIntelligence() {
  return (
    <section className="bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[52ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-white sm:text-[38px]">
            Understand the financial health of your business.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/70">
            See whether you&apos;re really making money, where every dollar goes and
            what to watch, without reading an accounting report.
          </p>
        </div>

        <HealthSummary />

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-6">
            <MoneyBreakdown />
            <MetricsGrid />
          </div>
          <Insights />
        </div>
      </div>
    </section>
  );
}

function HealthSummary() {
  const stats = [
    { label: "Kept from each sale", value: "22.0%" },
    { label: "Running costs covered", value: "126%" },
    { label: "Cash in hand", value: "$9,400" },
  ];
  return (
    <div className="mt-12 flex flex-col gap-6 rounded-xl2 border border-white/10 bg-navy-900 p-6 md:flex-row md:items-center md:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="text-[16px] font-semibold text-white">How is the business doing this month?</p>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${PRIORITY_STYLES.MEDIUM}`}>
            Needs attention
          </span>
        </div>
        <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">
          Profitable, but cash is getting tight because stock is building up.
        </p>
      </div>
      <dl className="grid grid-cols-3 gap-4 md:flex md:gap-8">
        {stats.map((s) => (
          <div key={s.label} className="md:border-l md:border-white/10 md:pl-8 md:first:border-0 md:first:pl-0">
            <dt className="text-[11.5px] text-white/60">{s.label}</dt>
            <dd className="mt-1 font-display text-[19px] font-bold text-white">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function MoneyBreakdown() {
  return (
    <div className="rounded-xl2 border border-white/10 bg-navy-900 p-6">
      <p className="text-[13px] font-semibold text-white">Where your $28,000 in sales went</p>

      <div
        className="mt-5 flex h-3 overflow-hidden rounded-full bg-white/10"
        role="img"
        aria-label="Product cost 78%, running costs 17.5%, profit 4.5%"
      >
        {breakdown.map((b) => (
          <div key={b.label} className={b.color} style={{ width: `${b.pct}%` }} />
        ))}
      </div>

      <ul className="mt-5 space-y-3">
        {breakdown.map((b) => (
          <li key={b.label} className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${b.color}`} />
              <div>
                <p className="text-[13px] font-medium text-white">{b.label}</p>
                <p className="text-[12px] text-white/60">{b.detail}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[13px] font-semibold text-white">{b.value}</p>
              <p className="text-[12px] text-white/60">{b.pct}%</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MetricsGrid() {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl2 border border-white/10 bg-white/10 sm:grid-cols-3">
      {metrics.map((m) => {
        const Icon = m.direction === "up" ? ArrowUpRight : m.direction === "down" ? ArrowDownRight : Minus;
        return (
          <div key={m.label} className="bg-navy-900 p-5">
            <p className="text-[11.5px] font-medium text-white/60">{m.label}</p>
            <p className="mt-2 font-display text-[19px] font-bold text-white">{m.value}</p>
            <p className={`mt-1.5 flex items-center gap-1 text-[11.5px] font-medium ${TONE[m.tone]}`}>
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {m.change}
              {m.direction !== "flat" && <span className="font-normal text-white/50">vs last month</span>}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function Insights() {
  return (
    <div className="rounded-xl2 border border-white/10 bg-navy-900 p-6">
      <p className="text-[13px] font-semibold text-white">What MarketChain tells you</p>
      <div className="mt-4 space-y-4">
        {insights.map((item) => (
          <div key={item.title} className="border-t border-white/10 pt-4 first:border-0 first:pt-0">
            <span
              className={`inline-block rounded-full px-2 py-0.5 text-[10.5px] font-semibold tracking-wide ${PRIORITY_STYLES[item.priority]}`}
            >
              {item.priority}
            </span>
            <p className="mt-2 text-[14px] font-semibold text-white">{item.title}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-white/70">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
