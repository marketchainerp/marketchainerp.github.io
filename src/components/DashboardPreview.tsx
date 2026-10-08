"use client";

import { TrendingUp, TrendingDown, Minus, ChevronRight } from "lucide-react";
import { useInView } from "../hooks/useInView";
import CountUp from "./CountUp";

const kpis = [
  { label: "Revenue", value: 128450, change: "+12.4%", trend: "up" as const, prefix: "$" },
  { label: "Gross profit", value: 38920, change: "+8.7%", trend: "up" as const, prefix: "$" },
  { label: "Inventory value", value: 64280, change: "+5.2%", trend: "up" as const, prefix: "$" },
  { label: "Cash position", value: 42650, change: "Stable", trend: "flat" as const, prefix: "$" },
];

const insights = [
  {
    tone: "warning" as const,
    text: "Purchase activity is 18% higher than sales activity this month.",
  },
  {
    tone: "risk" as const,
    text: "12 products have inventory coverage above 90 days.",
  },
  {
    tone: "positive" as const,
    text: "Coffee 500g is selling 24% faster than last month.",
  },
];

const inventory = [
  { product: "Coffee 500g", stock: "1,240", age: "18 days", status: "Healthy" as const },
  { product: "Milk 1L", stock: "860", age: "74 days", status: "Slow moving" as const },
  { product: "Sugar 1kg", stock: "320", age: "96 days", status: "Overstock risk" as const },
];

const chartPoints = [18, 24, 21, 30, 27, 38];

export default function DashboardPreview() {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);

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
            Overview · Last 30 days
          </span>
        </div>

        <div className="space-y-5 p-5">
          {/* KPI grid */}
          <div className="grid grid-cols-2 gap-3">
            {kpis.map((kpi, i) => (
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
                    prefix={kpi.prefix}
                    start={inView}
                    duration={1100 + i * 120}
                  />
                </p>
                <div
                  className={`mt-1 flex items-center gap-1 text-[11.5px] font-medium ${
                    kpi.trend === "up" ? "text-signal-positive" : "text-ink-500"
                  }`}
                >
                  {kpi.trend === "up" ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <Minus className="h-3 w-3" />
                  )}
                  {kpi.change}
                </div>
              </div>
            ))}
          </div>

          {/* Revenue chart */}
          <div className="rounded-xl border border-surface-line p-4">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-semibold text-navy-950">
                Revenue overview
              </p>
              <span className="text-[11.5px] text-ink-500">6 months</span>
            </div>
            <RevenueChart animate={inView} />
          </div>

          {/* Business insights */}
          <div className="rounded-xl border border-surface-line p-4">
            <p className="text-[13px] font-semibold text-navy-950">
              Business insights
            </p>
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
                    <th className="pb-2 font-medium">Stock age</th>
                    <th className="pb-2 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((row) => (
                    <tr key={row.product} className="border-t border-surface-line">
                      <td className="py-2.5 font-medium text-navy-950">
                        {row.product}
                      </td>
                      <td className="py-2.5 text-ink-700">{row.stock}</td>
                      <td className="py-2.5 text-ink-700">{row.age}</td>
                      <td className="py-2.5">
                        <StatusPill status={row.status} />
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
  status: "Healthy" | "Slow moving" | "Overstock risk";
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

function RevenueChart({ animate }: { animate: boolean }) {
  const width = 320;
  const height = 96;
  const max = Math.max(...chartPoints);
  const min = Math.min(...chartPoints);
  const stepX = width / (chartPoints.length - 1);

  const coords = chartPoints.map((v, i) => {
    const x = i * stepX;
    const y = height - ((v - min) / (max - min || 1)) * (height - 16) - 8;
    return [x, y];
  });

  const linePath = coords
    .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`)
    .join(" ");

  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="mt-3 w-full"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0EA5A0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0EA5A0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#revenueFill)" />
      <path
        d={linePath}
        fill="none"
        stroke="#0EA5A0"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animate ? "animate-draw" : ""}
        style={{ ["--line-length" as string]: 480 }}
      />
      {coords.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.5" fill="#0EA5A0" />
      ))}
    </svg>
  );
}
