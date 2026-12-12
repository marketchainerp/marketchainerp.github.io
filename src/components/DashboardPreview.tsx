"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useInView } from "../hooks/useInView";
import CountUp from "./CountUp";

// One fixed sample month for the same fictional mini-mart used everywhere on
// the landing page, so the hero numbers match the sections below:
//   Sales 28,000 (last month 26,500) · gross profit 6,160 (22.0%)
//   Running costs 4,900 · net profit 1,260 · goal 30,000 (93%)
//   Gross profit covers 126% of running costs
// The layout mirrors the MarketChain App's Business Dashboard.

type Priority = "HIGH" | "MEDIUM";
type InventoryStatus = "Low stock" | "Overstock" | "Slow moving" | "Healthy";

const kpis = [
  { label: "Sales", value: 28000, previous: 26500, favorableWhen: "up" },
  { label: "Gross profit", value: 6160, previous: 6228, favorableWhen: "up" },
  { label: "Running costs", value: 4900, previous: 4900, favorableWhen: "down" },
  { label: "Net profit", value: 1260, previous: 1328, favorableWhen: "up" },
] as const;

const healthStats = [
  { label: "Gross margin", value: "22.0%" },
  { label: "Costs covered", value: "126%" },
  { label: "Sales goal", value: "93%" },
];

const monthLabels = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthlySales = [22100, 23400, 24000, 23200, 25100, 25800, 26500, 28000];
const monthlyGoals = [22000, 23000, 24000, 25000, 26000, 27000, 28000, 30000];

const attention: { priority: Priority; title: string }[] = [
  { priority: "HIGH", title: "Instant Noodles will run out in about 5 days" },
  { priority: "MEDIUM", title: "Fresh Milk 1L costs 11% more from your supplier" },
  { priority: "MEDIUM", title: "Cooking Oil 1L has 94 days of stock (target 60)" },
];

const inventory: { product: string; stock: string; lasts: string; status: InventoryStatus }[] = [
  { product: "Instant Noodles", stock: "120 packs", lasts: "5 days", status: "Low stock" },
  { product: "Bottled Water 1.5L", stock: "540 bottles", lasts: "18 days", status: "Healthy" },
  { product: "Cooking Oil 1L", stock: "410 bottles", lasts: "94 days", status: "Overstock" },
  { product: "Shampoo 400ml", stock: "38 bottles", lasts: "No sales in 72 days", status: "Slow moving" },
];

const PRIORITY_STYLES: Record<Priority, string> = {
  HIGH: "bg-signal-riskSoft text-signal-risk",
  MEDIUM: "bg-signal-warningSoft text-signal-warning",
};

const STATUS_STYLES: Record<InventoryStatus, string> = {
  "Low stock": "bg-signal-riskSoft text-signal-risk",
  Overstock: "bg-signal-warningSoft text-signal-warning",
  "Slow moving": "bg-signal-warningSoft text-signal-warning",
  Healthy: "bg-signal-positiveSoft text-signal-positive",
};

function percentChange(current: number, previous: number) {
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export default function DashboardPreview() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const sales = monthlySales[monthlySales.length - 1];
  const goal = monthlyGoals[monthlyGoals.length - 1];
  const goalMet = sales >= goal;

  return (
    <div ref={ref} className="animate-rise" style={{ animationDelay: "120ms" }}>
      <div className="relative rounded-xl2 border border-white/10 bg-white shadow-panel">
        {/* window chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-surface-line px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E2665C]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8B94B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#59B37D]" />
          </div>
          <span className="truncate text-[12.5px] font-medium text-ink-500">
            Business Dashboard · This month
          </span>
        </div>

        <div className="space-y-4 p-5">
          {/* Health summary */}
          <div className="rounded-xl border border-surface-line p-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[13px] font-semibold text-navy-950">How is your business doing?</p>
              <span className="rounded-full bg-signal-warningSoft px-2 py-0.5 text-[11px] font-semibold text-signal-warning">
                Needs attention
              </span>
            </div>
            <dl className="mt-3 grid grid-cols-3 divide-x divide-surface-line">
              {healthStats.map((s) => (
                <div key={s.label} className="px-3 first:pl-0">
                  <dt className="text-[11px] text-ink-500">{s.label}</dt>
                  <dd className="mt-0.5 font-display text-[16px] font-bold text-navy-950">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* KPI grid */}
          <div className="grid grid-cols-2 gap-3">
            {kpis.map((kpi, i) => {
              const change = percentChange(kpi.value, kpi.previous);
              const favorable = change !== 0 && (kpi.favorableWhen === "up" ? change > 0 : change < 0);
              return (
                <div key={kpi.label} className="rounded-xl border border-surface-line bg-surface-soft/60 p-3.5">
                  <p className="text-[11.5px] font-medium text-ink-500">{kpi.label}</p>
                  <p className="mt-1.5 font-display text-[19px] font-bold text-navy-950">
                    <CountUp value={kpi.value} prefix="$" start={inView} duration={1100 + i * 120} />
                  </p>
                  <div
                    className={`mt-1 flex items-center gap-1 text-[11.5px] font-medium ${
                      favorable ? "text-signal-positive" : change !== 0 ? "text-signal-risk" : "text-ink-500"
                    }`}
                  >
                    {change > 0 ? (
                      <TrendingUp className="h-3 w-3" aria-hidden="true" />
                    ) : change < 0 ? (
                      <TrendingDown className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Minus className="h-3 w-3" aria-hidden="true" />
                    )}
                    {change === 0 ? "No change" : `${change > 0 ? "+" : "−"}${Math.abs(change)}%`}
                    <span className="font-normal text-ink-500">vs last month</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sales chart */}
          <div className="rounded-xl border border-surface-line p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] font-semibold text-navy-950">Sales compared with goal</p>
              <span
                className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${
                  goalMet ? "bg-signal-positiveSoft text-signal-positive" : "bg-signal-warningSoft text-signal-warning"
                }`}
              >
                {goalMet ? "Goal met" : `$${(goal - sales).toLocaleString("en-US")} to goal`}
              </span>
            </div>
            <SalesChart animate={inView} />
          </div>

          {/* What needs attention */}
          <div className="rounded-xl border border-surface-line p-4">
            <p className="text-[13px] font-semibold text-navy-950">What needs your attention?</p>
            <ul className="mt-3 space-y-2.5">
              {attention.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 w-[54px] shrink-0 rounded-full py-0.5 text-center text-[10px] font-semibold tracking-wide ${PRIORITY_STYLES[item.priority]}`}
                  >
                    {item.priority}
                  </span>
                  <p className="flex-1 text-[12.5px] leading-relaxed text-ink-700">{item.title}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Inventory table */}
          <div className="rounded-xl border border-surface-line p-4">
            <p className="text-[13px] font-semibold text-navy-950">Inventory</p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-[12px]">
                <thead>
                  <tr className="text-ink-500">
                    <th className="pb-2 font-medium">Product</th>
                    <th className="pb-2 font-medium">In stock</th>
                    <th className="pb-2 font-medium">Stock lasts</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((row) => (
                    <tr key={row.product} className="border-t border-surface-line">
                      <td className="py-2.5 font-medium text-navy-950">{row.product}</td>
                      <td className="py-2.5 text-ink-700">{row.stock}</td>
                      <td className="py-2.5 text-ink-700">{row.lasts}</td>
                      <td className="py-2.5">
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLES[row.status]}`}>
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SalesChart({ animate }: { animate: boolean }) {
  const width = 320;
  const height = 96;
  const min = 20000;
  const max = 31000;
  const stepX = width / (monthlySales.length - 1);
  const yFor = (value: number) => height - ((value - min) / (max - min)) * (height - 16) - 8;
  const toPath = (coords: number[][]) =>
    coords.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");

  const salesCoords = monthlySales.map((v, i) => [i * stepX, yFor(v)]);
  const goalCoords = monthlyGoals.map((v, i) => [i * stepX, yFor(v)]);
  const linePath = toPath(salesCoords);
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <div className="mt-3">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        preserveAspectRatio="none"
        role="img"
        aria-label="Sample monthly sales from May to December, rising from $22,100 to $28,000, compared with a goal that rises to $30,000"
      >
        <defs>
          <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "rgb(var(--color-teal-500))" }} stopOpacity="0.22" />
            <stop offset="100%" style={{ stopColor: "rgb(var(--color-teal-500))" }} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#revenueFill)" />
        <path
          d={toPath(goalCoords)}
          fill="none"
          stroke="#C88C22"
          strokeWidth="1.5"
          strokeDasharray="5 4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {goalCoords.map(([x, y], i) => (
          <circle key={`goal-${monthLabels[i]}`} cx={x} cy={y} r="2.5" fill="#C88C22">
            <title>{`${monthLabels[i]} goal: $${monthlyGoals[i].toLocaleString("en-US")}`}</title>
          </circle>
        ))}
        <path
          d={linePath}
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`stroke-teal-500 ${animate ? "animate-draw" : ""}`}
          style={{ ["--line-length" as string]: 480 }}
        />
        {salesCoords.map(([x, y], i) => (
          <circle key={`sales-${monthLabels[i]}`} cx={x} cy={y} r="2.5" className="fill-teal-500">
            <title>{`${monthLabels[i]} sales: $${monthlySales[i].toLocaleString("en-US")}`}</title>
          </circle>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px] font-medium text-ink-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-4 bg-teal-500" /> Sales made
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-4 border-t-2 border-dashed border-[#C88C22]" />
          Monthly goal
        </span>
      </div>
      <div className="mt-2 grid grid-cols-8 gap-1 text-center text-[10.5px] font-medium text-ink-500">
        {monthLabels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}
