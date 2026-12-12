import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import type { Dictionary } from "../i18n/dictionaries";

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
type Copy = Dictionary["financial"];

const metrics = [
  { key: "sales", value: "$28,000", change: "+5.7%", direction: "up", tone: "good" },
  { key: "grossProfit", value: "$6,160", change: "−1.1%", direction: "down", tone: "watch" },
  { key: "netProfit", value: "$1,260", change: "−5.1%", direction: "down", tone: "watch" },
  { key: "runningCosts", value: "$4,900", change: null, direction: "flat", tone: "neutral" },
  { key: "stockValue", value: "$24,760", change: "+49%", direction: "up", tone: "watch" },
  { key: "cash", value: "$9,400", change: "−42%", direction: "down", tone: "bad" },
] as const satisfies readonly {
  key: keyof Copy["metrics"];
  value: string;
  change: string | null;
  direction: "up" | "down" | "flat";
  tone: Tone;
}[];

const breakdown = [
  { key: "cost", value: "$21,840", pct: 78, color: "bg-[#3B6ED6]" },
  { key: "running", value: "$4,900", pct: 17.5, color: "bg-teal-300" },
  { key: "profit", value: "$1,260", pct: 4.5, color: "bg-[#4CCD91]" },
] as const;

const insights = [
  { key: "cash", priority: "MEDIUM" },
  { key: "margin", priority: "MEDIUM" },
  { key: "covered", priority: "GOOD" },
] as const;

const PRIORITY_STYLES = {
  MEDIUM: "bg-[#F1B149]/15 text-[#F1B149]",
  GOOD: "bg-[#4CCD91]/15 text-[#4CCD91]",
} as const;

export default function FinancialIntelligence({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).financial;

  return (
    <section className="bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[52ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-white sm:text-[38px]">
            {t.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/70">{t.subtitle}</p>
        </div>

        <HealthSummary t={t} />

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-6">
            <MoneyBreakdown t={t} />
            <MetricsGrid t={t} />
          </div>
          <Insights t={t} />
        </div>
      </div>
    </section>
  );
}

function HealthSummary({ t }: { t: Copy }) {
  const stats = [
    { key: "kept", value: "22.0%" },
    { key: "covered", value: "126%" },
    { key: "cash", value: "$9,400" },
  ] as const;
  return (
    <div className="mt-12 flex flex-col gap-6 rounded-xl2 border border-white/10 bg-navy-900 p-6 md:flex-row md:items-center md:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="text-[16px] font-semibold text-white">{t.healthTitle}</p>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${PRIORITY_STYLES.MEDIUM}`}>
            {t.needsAttention}
          </span>
        </div>
        <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">{t.healthSummary}</p>
      </div>
      <dl className="grid grid-cols-3 gap-4 md:flex md:gap-8">
        {stats.map((s) => (
          <div key={s.key} className="md:border-l md:border-white/10 md:pl-8 md:first:border-0 md:first:pl-0">
            <dt className="text-[11.5px] text-white/60">{t.healthStats[s.key]}</dt>
            <dd className="mt-1 font-display text-[19px] font-bold text-white">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function MoneyBreakdown({ t }: { t: Copy }) {
  return (
    <div className="rounded-xl2 border border-white/10 bg-navy-900 p-6">
      <p className="text-[13px] font-semibold text-white">{t.breakdownTitle}</p>

      <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-white/10" role="img" aria-label={t.breakdownAria}>
        {breakdown.map((b) => (
          <div key={b.key} className={b.color} style={{ width: `${b.pct}%` }} />
        ))}
      </div>

      <ul className="mt-5 space-y-3">
        {breakdown.map((b) => (
          <li key={b.key} className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${b.color}`} />
              <div>
                <p className="text-[13px] font-medium text-white">{t.breakdown[b.key].label}</p>
                <p className="text-[12px] text-white/60">{t.breakdown[b.key].detail}</p>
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

function MetricsGrid({ t }: { t: Copy }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl2 border border-white/10 bg-white/10 sm:grid-cols-3">
      {metrics.map((m) => {
        const Icon = m.direction === "up" ? ArrowUpRight : m.direction === "down" ? ArrowDownRight : Minus;
        return (
          <div key={m.key} className="bg-navy-900 p-5">
            <p className="text-[11.5px] font-medium text-white/60">{t.metrics[m.key]}</p>
            <p className="mt-2 font-display text-[19px] font-bold text-white">{m.value}</p>
            <p className={`mt-1.5 flex flex-wrap items-center gap-1 text-[11.5px] font-medium ${TONE[m.tone]}`}>
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {m.change ?? t.noChange}
              {m.change && <span className="font-normal text-white/50">{t.vsLastMonth}</span>}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function Insights({ t }: { t: Copy }) {
  return (
    <div className="rounded-xl2 border border-white/10 bg-navy-900 p-6">
      <p className="text-[13px] font-semibold text-white">{t.insightsTitle}</p>
      <div className="mt-4 space-y-4">
        {insights.map((item) => (
          <div key={item.key} className="border-t border-white/10 pt-4 first:border-0 first:pt-0">
            <span
              className={`inline-block rounded-full px-2 py-0.5 text-[10.5px] font-semibold tracking-wide ${PRIORITY_STYLES[item.priority]}`}
            >
              {t.priority[item.priority]}
            </span>
            <p className="mt-2 text-[14px] font-semibold text-white">{t.insights[item.key].title}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-white/70">{t.insights[item.key].text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
