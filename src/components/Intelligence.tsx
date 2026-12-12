// Sample signals use one consistent fictional mini-mart so the numbers on
// every card agree with each other (e.g. Instant Noodles: 25 packs/day ->
// ~9,100 packs/yr; 120 in stock / 25 per day -> ~5 days left).
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import type { Dictionary } from "../i18n/dictionaries";
import { fmt } from "../i18n/format";

type Copy = Dictionary["intelligence"];

export default function Intelligence({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).intelligence;

  return (
    <section id="intelligence" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[52ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            {t.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-500">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <ReorderRecommendation t={t} />
          <PriceIncrease t={t} />
          <PurchaseVsSales t={t} />
          <OverstockRisk t={t} />
          <StockAge t={t} />
          <SupplierIntelligence t={t} />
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
  priorityLabel,
  children,
  insight,
}: {
  label: string;
  title: string;
  priority?: Priority;
  priorityLabel?: string;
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
            {priorityLabel}
          </span>
        )}
      </div>
      <p className="mt-2 text-[15px] font-semibold leading-snug text-navy-950">{title}</p>
      <div className="mt-5 flex-1">{children}</div>
      {insight && (
        <p className="mt-5 border-t border-surface-line pt-4 text-[12.5px] leading-relaxed text-ink-500">
          {insight}
        </p>
      )}
    </div>
  );
}

function LabelValueRows({
  rows,
  bordered = false,
}: {
  rows: { key: string; label: string; value: string }[];
  bordered?: boolean;
}) {
  return (
    <div className={bordered ? "space-y-2.5" : "space-y-2"}>
      {rows.map(({ key, label, value }) => (
        <div
          key={key}
          className={`flex items-center justify-between gap-3 text-[12.5px] ${
            bordered ? "border-b border-surface-line pb-2 last:border-0 last:pb-0" : ""
          }`}
        >
          <span className="text-ink-500">{label}</span>
          <span className="text-right font-medium text-navy-950">{value}</span>
        </div>
      ))}
    </div>
  );
}

function ReorderRecommendation({ t }: { t: Copy }) {
  const c = t.reorder;
  const keys = ["inStock", "perDay", "delivery"] as const;
  return (
    <CardShell label={c.label} priority="HIGH" priorityLabel={t.priority.HIGH} title={c.title} insight={c.insight}>
      <LabelValueRows rows={keys.map((key) => ({ key, label: c.rows[key], value: c.values[key] }))} />
      <div className="mt-4 rounded-lg bg-teal-100 px-3.5 py-2.5">
        <p className="text-[11px] font-medium text-teal-500">{c.suggested}</p>
        <p className="font-display text-[19px] font-bold text-navy-950">{c.suggestedValue}</p>
      </div>
    </CardShell>
  );
}

function PriceIncrease({ t }: { t: Copy }) {
  const c = t.price;
  return (
    <CardShell label={c.label} priority="MEDIUM" priorityLabel={t.priority.MEDIUM} title={c.title} insight={c.insight}>
      <div className="flex items-end gap-5">
        <div>
          <p className="text-[11.5px] text-ink-500">{c.before}</p>
          <p className="text-[17px] font-semibold text-ink-500 line-through decoration-1">$1.80</p>
        </div>
        <div>
          <p className="text-[11.5px] text-ink-500">{c.now}</p>
          <p className="font-display text-[22px] font-bold text-navy-950">$2.00</p>
        </div>
      </div>
      <div className="mt-4 inline-flex items-center rounded-full bg-signal-riskSoft px-2.5 py-1 text-[12px] font-medium text-signal-risk">
        {c.change}
      </div>
    </CardShell>
  );
}

function PurchaseVsSales({ t }: { t: Copy }) {
  const c = t.purchaseVsSales;
  return (
    <CardShell label={c.label} priority="MEDIUM" priorityLabel={t.priority.MEDIUM} title={c.title} insight={c.insight}>
      <div className="space-y-3">
        <BarRow label={c.spent} value="$30,000" width="100%" color="bg-navy-700" />
        <BarRow label={c.sales} value="$28,000" width="93%" color="bg-teal-500" />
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

function OverstockRisk({ t }: { t: Copy }) {
  const c = t.overstock;
  return (
    <CardShell label={c.label} priority="MEDIUM" priorityLabel={t.priority.MEDIUM} title={c.title} insight={c.insight}>
      <div className="flex items-center gap-6">
        <ArcGauge value={94} target={60} max={120} ariaLabel={fmt(c.gaugeAria, { value: 94, target: 60 })} />
        <div className="space-y-2.5">
          <div>
            <p className="text-[11.5px] text-ink-500">{c.lasts}</p>
            <p className="text-[15px] font-semibold text-navy-950">{fmt(c.days, { count: 94 })}</p>
          </div>
          <div>
            <p className="text-[11.5px] text-ink-500">{c.target}</p>
            <p className="text-[15px] font-semibold text-navy-950">{fmt(c.days, { count: 60 })}</p>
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
  ariaLabel,
}: {
  value: number;
  target: number;
  max: number;
  ariaLabel: string;
}) {
  const cx = 44;
  const cy = 46;
  const radius = 38;
  const arcLength = Math.PI * radius;
  const pct = Math.min(value / max, 1);
  const targetAngle = Math.PI - Math.min(target / max, 1) * Math.PI;
  const arc = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;

  return (
    <svg width="88" height="52" viewBox="0 0 88 52" role="img" aria-label={ariaLabel}>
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

function StockAge({ t }: { t: Copy }) {
  const c = t.stockAge;
  return (
    <CardShell label={c.label} priority="LOW" priorityLabel={t.priority.LOW} title={c.title} insight={c.insight}>
      <p className="font-display text-[34px] font-bold leading-none text-navy-950">
        72<span className="text-[16px] font-medium text-ink-500"> {c.unit}</span>
      </p>
      <p className="mt-1.5 text-[12px] text-ink-500">{c.caption}</p>
    </CardShell>
  );
}

function SupplierIntelligence({ t }: { t: Copy }) {
  const c = t.supplier;
  const keys = ["main", "delivery", "minimum", "cost", "yearly"] as const;
  return (
    <CardShell label={c.label} title={c.title}>
      <LabelValueRows bordered rows={keys.map((key) => ({ key, label: c.rows[key], value: c.values[key] }))} />
    </CardShell>
  );
}
