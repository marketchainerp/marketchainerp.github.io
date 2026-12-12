"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useInView } from "../hooks/useInView";
import CountUp from "./CountUp";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { fmt } from "../i18n/format";

// One fixed sample month for the same fictional mini-mart used everywhere on
// the landing page, so the hero numbers match the sections below:
//   Sales 28,000 (last month 26,500) · gross profit 6,160 (22.0%)
//   Running costs 4,900 · net profit 1,260 · goal 30,000 (93%)
//   Gross profit covers 126% of running costs
// The layout mirrors the MarketChain App's Business Dashboard.

type Priority = "HIGH" | "MEDIUM";
type InventoryStatus = "lowStock" | "overstock" | "slowMoving" | "healthy";

const kpis = [
  { key: "sales", value: 28000, previous: 26500, favorableWhen: "up" },
  { key: "grossProfit", value: 6160, previous: 6228, favorableWhen: "up" },
  { key: "runningCosts", value: 4900, previous: 4900, favorableWhen: "down" },
  { key: "netProfit", value: 1260, previous: 1328, favorableWhen: "up" },
] as const;

const healthStats = [
  { key: "grossMargin", value: "22.0%" },
  { key: "costsCovered", value: "126%" },
  { key: "salesGoal", value: "93%" },
] as const;

const monthlySales = [22100, 23400, 24000, 23200, 25100, 25800, 26500, 28000];
const monthlyGoals = [22000, 23000, 24000, 25000, 26000, 27000, 28000, 30000];

const attention = [
  { key: "noodles", priority: "HIGH" },
  { key: "milk", priority: "MEDIUM" },
  { key: "oil", priority: "MEDIUM" },
] as const satisfies readonly { key: string; priority: Priority }[];

const inventory = [
  { key: "noodles", status: "lowStock" },
  { key: "water", status: "healthy" },
  { key: "oil", status: "overstock" },
  { key: "shampoo", status: "slowMoving" },
] as const satisfies readonly { key: string; status: InventoryStatus }[];

const PRIORITY_STYLES: Record<Priority, string> = {
  HIGH: "bg-signal-riskSoft text-signal-risk",
  MEDIUM: "bg-signal-warningSoft text-signal-warning",
};

const STATUS_STYLES: Record<InventoryStatus, string> = {
  lowStock: "bg-signal-riskSoft text-signal-risk",
  overstock: "bg-signal-warningSoft text-signal-warning",
  slowMoving: "bg-signal-warningSoft text-signal-warning",
  healthy: "bg-signal-positiveSoft text-signal-positive",
};

const usd = (amount: number) => `$${amount.toLocaleString("en-US")}`;

function percentChange(current: number, previous: number) {
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export default function DashboardPreview({ locale = "en" }: { locale?: Locale }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const t = getDictionary(locale).dashboard;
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
            {t.windowTitle}
          </span>
        </div>

        <div className="space-y-4 p-5">
          {/* Health summary */}
          <div className="rounded-xl border border-surface-line p-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[13px] font-semibold text-navy-950">{t.healthTitle}</p>
              <span className="rounded-full bg-signal-warningSoft px-2 py-0.5 text-[11px] font-semibold text-signal-warning">
                {t.needsAttention}
              </span>
            </div>
            <dl className="mt-3 grid grid-cols-3 divide-x divide-surface-line">
              {healthStats.map((s) => (
                <div key={s.key} className="px-3 first:pl-0">
                  <dt className="text-[11px] text-ink-500">{t.health[s.key]}</dt>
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
                <div key={kpi.key} className="rounded-xl border border-surface-line bg-surface-soft/60 p-3.5">
                  <p className="text-[11.5px] font-medium text-ink-500">{t.kpis[kpi.key]}</p>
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
                    {change === 0 ? t.noChange : `${change > 0 ? "+" : "−"}${Math.abs(change)}%`}
                    <span className="font-normal text-ink-500">{t.vsLastMonth}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sales chart */}
          <div className="rounded-xl border border-surface-line p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[13px] font-semibold text-navy-950">{t.chartTitle}</p>
              <span
                className={`rounded-full px-2 py-0.5 text-[11.5px] font-semibold ${
                  goalMet ? "bg-signal-positiveSoft text-signal-positive" : "bg-signal-warningSoft text-signal-warning"
                }`}
              >
                {goalMet ? t.goalMet : fmt(t.toGoal, { amount: usd(goal - sales) })}
              </span>
            </div>
            <SalesChart animate={inView} t={t} />
          </div>

          {/* What needs attention */}
          <div className="rounded-xl border border-surface-line p-4">
            <p className="text-[13px] font-semibold text-navy-950">{t.attentionTitle}</p>
            <ul className="mt-3 space-y-2.5">
              {attention.map((item) => (
                <li key={item.key} className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 w-[54px] shrink-0 rounded-full py-0.5 text-center text-[10px] font-semibold tracking-wide ${PRIORITY_STYLES[item.priority]}`}
                  >
                    {t.priority[item.priority]}
                  </span>
                  <p className="flex-1 text-[12.5px] leading-relaxed text-ink-700">{t.attention[item.key]}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Inventory table */}
          <div className="rounded-xl border border-surface-line p-4">
            <p className="text-[13px] font-semibold text-navy-950">{t.inventoryTitle}</p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-[12px]">
                <thead>
                  <tr className="text-ink-500">
                    <th className="pb-2 font-medium">{t.columns.product}</th>
                    <th className="pb-2 font-medium">{t.columns.inStock}</th>
                    <th className="pb-2 font-medium">{t.columns.lasts}</th>
                    <th className="pb-2 font-medium">{t.columns.status}</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((row) => {
                    const text = t.inventory[row.key];
                    return (
                    <tr key={row.key} className="border-t border-surface-line">
                      <td className="py-2.5 font-medium text-navy-950">{text.product}</td>
                      <td className="py-2.5 text-ink-700">{text.stock}</td>
                      <td className="py-2.5 text-ink-700">{text.lasts}</td>
                      <td className="py-2.5">
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLES[row.status]}`}>
                          {t.status[row.status]}
                        </span>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SalesChart({ animate, t }: { animate: boolean; t: ReturnType<typeof getDictionary>["dashboard"] }) {
  const monthLabels = t.months;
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
        aria-label={t.chartAria}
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
            <title>{fmt(t.goalPoint, { month: monthLabels[i], amount: usd(monthlyGoals[i]) })}</title>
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
            <title>{fmt(t.salesPoint, { month: monthLabels[i], amount: usd(monthlySales[i]) })}</title>
          </circle>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10.5px] font-medium text-ink-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-4 bg-teal-500" /> {t.salesMade}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-4 border-t-2 border-dashed border-[#C88C22]" />
          {t.monthlyGoal}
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
