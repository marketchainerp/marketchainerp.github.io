"use client";

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Minus, ChevronRight } from "lucide-react";
import { useInView } from "../hooks/useInView";
import CountUp from "./CountUp";

type InventoryStatus = "Healthy" | "Slow moving" | "Overstock risk";
type PreviewScenario = {
  points: number[];
  grossMargin: number;
  operatingExpenses: number;
  previousOperatingExpenses: number;
  purchaseGap: number;
  agedProducts: number;
  featuredGrowth: number;
  inventory: { product: string; stock: number; coverageDays: number }[];
};

// Each rotation is one complete, illustrative dashboard snapshot.
const scenarios: PreviewScenario[] = [
  {
    points: [18, 24, 21, 30, 27, 38, 35, 42],
    grossMargin: 0.303,
    operatingExpenses: 24480,
    previousOperatingExpenses: 23100,
    purchaseGap: 18,
    agedProducts: 12,
    featuredGrowth: 24,
    inventory: [
      { product: "Bottled Water 500ml", stock: 1240, coverageDays: 18 },
      { product: "Cooking Oil 1L", stock: 860, coverageDays: 74 },
      { product: "Rice 5kg", stock: 320, coverageDays: 96 },
    ],
  },
  {
    points: [20, 23, 27, 25, 32, 37, 41, 47],
    grossMargin: 0.319,
    operatingExpenses: 26920,
    previousOperatingExpenses: 25500,
    purchaseGap: 8,
    agedProducts: 9,
    featuredGrowth: 31,
    inventory: [
      { product: "Bottled Water 500ml", stock: 980, coverageDays: 15 },
      { product: "Cooking Oil 1L", stock: 720, coverageDays: 62 },
      { product: "Rice 5kg", stock: 280, coverageDays: 91 },
    ],
  },
  {
    points: [29, 32, 35, 38, 34, 39, 36, 33],
    grossMargin: 0.287,
    operatingExpenses: 25840,
    previousOperatingExpenses: 25100,
    purchaseGap: 22,
    agedProducts: 15,
    featuredGrowth: -8,
    inventory: [
      { product: "Bottled Water 500ml", stock: 1380, coverageDays: 27 },
      { product: "Cooking Oil 1L", stock: 940, coverageDays: 82 },
      { product: "Rice 5kg", stock: 410, coverageDays: 105 },
    ],
  },
  {
    points: [22, 25, 28, 31, 36, 34, 40, 44],
    grossMargin: 0.311,
    operatingExpenses: 26420,
    previousOperatingExpenses: 27000,
    purchaseGap: 11,
    agedProducts: 10,
    featuredGrowth: 19,
    inventory: [
      { product: "Bottled Water 500ml", stock: 1100, coverageDays: 20 },
      { product: "Cooking Oil 1L", stock: 790, coverageDays: 68 },
      { product: "Rice 5kg", stock: 300, coverageDays: 94 },
    ],
  },
];

const monthLabels = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const revenuePerChartPoint = 128450 / 42;
const monthlySalesTargets = [65000, 72000, 80000, 90000, 100000, 112000, 124000, 135000];

function changeFrom(current: number, previous: number) {
  return Math.round(((current - previous) / previous) * 100);
}

function changeLabel(change: number) {
  return change === 0 ? "Stable" : `${change > 0 ? "+" : ""}${change}%`;
}

function inventoryStatus(coverageDays: number): InventoryStatus {
  return coverageDays >= 90 ? "Overstock risk" : coverageDays >= 60 ? "Slow moving" : "Healthy";
}

export default function DashboardPreview() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [scenarioIndex, setScenarioIndex] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const timer = window.setInterval(() => {
      setScenarioIndex((index) => {
        const offset = 1 + Math.floor(Math.random() * (scenarios.length - 1));
        return (index + offset) % scenarios.length;
      });
    }, 12000);

    return () => window.clearInterval(timer);
  }, [inView]);

  const scenario = scenarios[scenarioIndex];
  const chartPoints = scenario.points;
  const last = chartPoints[chartPoints.length - 1];
  const previous = chartPoints[chartPoints.length - 2];
  const revenue = Math.round(revenuePerChartPoint * last);
  const previousRevenue = Math.round(revenuePerChartPoint * previous);
  const latestGoal = monthlySalesTargets[monthlySalesTargets.length - 1];
  const goalMet = revenue >= latestGoal;
  const grossProfit = Math.round(revenue * scenario.grossMargin);
  const previousGrossProfit = Math.round(previousRevenue * scenario.grossMargin);
  const netProfit = grossProfit - scenario.operatingExpenses;
  const previousNetProfit = previousGrossProfit - scenario.previousOperatingExpenses;
  const businessHealth =
    netProfit <= 0 || revenue < latestGoal * 0.85
      ? "At risk"
      : goalMet && scenario.agedProducts < 10 && scenario.purchaseGap <= 10
        ? "Healthy"
        : "Needs attention";
  const kpis = [
    { label: "Total sales", value: revenue, previous: previousRevenue, favorableWhen: "up" },
    { label: "Gross profit", value: grossProfit, previous: previousGrossProfit, favorableWhen: "up" },
    { label: "Operating expenses", value: scenario.operatingExpenses, previous: scenario.previousOperatingExpenses, favorableWhen: "down" },
    { label: "Net profit", value: netProfit, previous: previousNetProfit, favorableWhen: "up" },
  ];
  const insights = [
    { tone: "warning" as const, text: `Purchase activity is ${scenario.purchaseGap}% higher than sales activity this month.` },
    { tone: "risk" as const, text: `${scenario.agedProducts} products have inventory coverage above 90 days.` },
    {
      tone: scenario.featuredGrowth >= 0 ? "positive" as const : "warning" as const,
      text: `Bottled Water 500ml is selling ${Math.abs(scenario.featuredGrowth)}% ${scenario.featuredGrowth >= 0 ? "faster" : "slower"} than last month.`,
    },
  ];

  return (
    <div ref={ref} className="animate-rise" style={{ animationDelay: "120ms" }}>
      <div className="relative rounded-xl2 border border-white/10 bg-white shadow-panel">
        {/* window chrome */}
        <div className="flex items-center justify-between border-b border-surface-line px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E2665C]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E8B94B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#59B37D]" />
          </div>
          <span className="text-[12.5px] font-medium text-ink-500">
            Overview · Sample business data
          </span>
        </div>

        <div className="space-y-5 p-5">
          {/* KPI grid */}
          <div className="grid grid-cols-2 gap-3">
            {kpis.map((kpi, i) => {
              const change = changeFrom(kpi.value, kpi.previous);
              const favorable = change !== 0 && (kpi.favorableWhen === "up" ? change > 0 : change < 0);
              return (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-surface-line bg-surface-soft/60 p-3.5"
                >
                  <p className="text-[11.5px] font-medium text-ink-500">
                    {kpi.label}
                  </p>
                  <p className="mt-1.5 font-display text-[19px] font-bold text-navy-950">
                    <CountUp
                      value={kpi.value}
                      prefix="$"
                      start={inView}
                      duration={1100 + i * 120}
                    />
                  </p>
                  <div
                    className={`mt-1 flex items-center gap-1 text-[11.5px] font-medium ${
                      favorable
                        ? "text-signal-positive"
                        : change !== 0
                        ? "text-signal-risk"
                        : "text-ink-500"
                    }`}
                  >
                    {change > 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : change < 0 ? (
                      <TrendingDown className="h-3 w-3" />
                    ) : (
                      <Minus className="h-3 w-3" />
                    )}
                    {changeLabel(change)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sales chart */}
          <div className="rounded-xl border border-surface-line p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] font-semibold text-navy-950">
                Sales compared with goal
              </p>
              <span
                className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${
                  goalMet
                    ? "bg-signal-positiveSoft text-signal-positive"
                    : "bg-signal-riskSoft text-signal-risk"
                }`}
              >
                {goalMet ? "Goal met" : "Below goal"}
              </span>
            </div>
            <RevenueChart animate={inView} points={chartPoints} />
          </div>

          {/* Business insights */}
          <div className="rounded-xl border border-surface-line p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] font-semibold text-navy-950">
                Business insights
              </p>
              <span
                className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${
                  businessHealth === "Healthy"
                    ? "bg-signal-positiveSoft text-signal-positive"
                    : businessHealth === "At risk"
                      ? "bg-signal-riskSoft text-signal-risk"
                      : "bg-signal-warningSoft text-signal-warning"
                }`}
              >
                {businessHealth}
              </span>
            </div>
            <div className="mt-3 space-y-2.5">
              {insights.map((insight) => (
                <div key={insight.text} className="flex items-start gap-2.5">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                      insight.tone === "positive"
                        ? "bg-signal-positive"
                        : insight.tone === "warning"
                        ? "bg-signal-warning"
                        : "bg-signal-risk"
                    }`}
                  />
                  <p className="flex-1 text-[12.5px] leading-relaxed text-ink-700">
                    {insight.text}
                  </p>
                  <button className="flex shrink-0 items-center gap-0.5 text-[11.5px] font-medium text-teal-500">
                    View
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Inventory table */}
          <div className="rounded-xl border border-surface-line p-4">
            <p className="text-[13px] font-semibold text-navy-950">Inventory</p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-[12px]">
                <thead>
                  <tr className="text-ink-500">
                    <th className="pb-2 font-medium">Product</th>
                    <th className="pb-2 font-medium">Stock</th>
                    <th className="pb-2 font-medium">Stock coverage</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {scenario.inventory.map((row) => (
                    <tr key={row.product} className="border-t border-surface-line">
                      <td className="py-2.5 font-medium text-navy-950">
                        {row.product}
                      </td>
                      <td className="py-2.5 text-ink-700">{row.stock.toLocaleString("en-US")}</td>
                      <td className="py-2.5 text-ink-700">{row.coverageDays} days</td>
                      <td className="py-2.5">
                        <StatusPill status={inventoryStatus(row.coverageDays)} />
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

function StatusPill({
  status,
}: {
  status: InventoryStatus;
}) {
  const styles = {
    Healthy: "bg-signal-positiveSoft text-signal-positive",
    "Slow moving": "bg-signal-warningSoft text-signal-warning",
    "Overstock risk": "bg-signal-riskSoft text-signal-risk",
  } as const;

  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function RevenueChart({
  animate,
  points,
}: {
  animate: boolean;
  points: number[];
}) {
  const width = 320;
  const height = 96;
  // A fixed axis keeps revenue and each monthly target comparable as scenarios rotate.
  const max = 55;
  const min = 10;
  const stepX = width / (points.length - 1);
  const yFor = (value: number) => height - ((value - min) / (max - min)) * (height - 16) - 8;
  const targetCoords = monthlySalesTargets.map((target, index) => [
    index * stepX,
    yFor(target / revenuePerChartPoint),
  ]);
  const targetPath = targetCoords
    .map(([x, y], index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");

  const coords = points.map((v, i) => {
    const x = i * stepX;
    const y = yFor(v);
    return [x, y];
  });

  const linePath = coords
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");

  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <div className="mt-3">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        preserveAspectRatio="none"
        role="img"
        aria-label="Sample monthly sales compared with changing monthly goals from May through December"
      >
        <defs>
          <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "rgb(var(--color-teal-500))" }} stopOpacity="0.22" />
            <stop offset="100%" style={{ stopColor: "rgb(var(--color-teal-500))" }} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={areaPath}
          fill="url(#revenueFill)"
          className="transition-all duration-700 ease-out"
        />
        <path
          d={targetPath}
          fill="none"
          stroke="#C88C22"
          strokeWidth="1.5"
          strokeDasharray="5 4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {targetCoords.map(([x, y], index) => (
          <circle key={monthLabels[index]} cx={x} cy={y} r="2.5" fill="#C88C22">
            <title>{`${monthLabels[index]} sales goal: $${monthlySalesTargets[index].toLocaleString("en-US")}`}</title>
          </circle>
        ))}
        <path
          d={linePath}
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`stroke-teal-500 transition-all duration-700 ease-out ${
            animate ? "animate-draw" : ""
          }`}
          style={{ ["--line-length" as string]: 480 }}
        />
        {coords.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="2.5"
            className="fill-teal-500 transition-all duration-700 ease-out"
          >
            <title>{`${monthLabels[i]} sales: $${Math.round(points[i] * revenuePerChartPoint).toLocaleString("en-US")}`}</title>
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
