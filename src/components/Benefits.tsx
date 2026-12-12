import {
  ShoppingCart,
  PackageCheck,
  ClipboardList,
  Receipt,
  Truck,
  Wallet,
  TrendingUp,
  PiggyBank,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

type Item = { key: string; icon: LucideIcon; title: string; description: string };

// Left: the daily tasks staff do. Right: what the owner gets from that same
// work. Examples reuse the sample mini-mart from the rest of the landing page.
const everydayIcons = { sale: ShoppingCart, delivery: PackageCheck, count: ClipboardList, expense: Receipt } as const;
const decisionIcons = { reorder: Truck, cash: Wallet, cost: TrendingUp, profit: PiggyBank } as const;

function toItems<K extends string>(
  icons: Record<K, LucideIcon>,
  text: Record<K, { title: string; description: string }>,
): Item[] {
  return (Object.keys(icons) as K[]).map((key) => ({ key, icon: icons[key], ...text[key] }));
}

export default function Benefits({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).benefits;
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[46ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            {t.title}
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-500">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Column
            eyebrow={t.everyday.eyebrow}
            title={t.everyday.title}
            items={toItems(everydayIcons, t.everyday.items)}
          />
          <Column
            eyebrow={t.decisions.eyebrow}
            title={t.decisions.title}
            items={toItems(decisionIcons, t.decisions.items)}
            highlight
          />
        </div>
      </div>
    </section>
  );
}

function Column({
  eyebrow,
  title,
  items,
  highlight,
}: {
  eyebrow: string;
  title: string;
  items: Item[];
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl2 p-6 sm:p-7 ${
        highlight ? "border-2 border-teal-500 bg-teal-100" : "border border-surface-line bg-surface-soft"
      }`}
    >
      <p className="text-[12.5px] font-medium uppercase tracking-wide text-ink-500">{eyebrow}</p>
      <h3 className="mt-1.5 font-display text-[20px] font-bold text-navy-950">{title}</h3>

      <ul className="mt-6 space-y-5">
        {items.map(({ key, icon: Icon, title: itemTitle, description }) => (
          <li key={key} className="flex items-start gap-3.5">
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                highlight ? "bg-teal-500 text-white" : "bg-white text-teal-500"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <p className="text-[14.5px] font-semibold text-navy-950">{itemTitle}</p>
              <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-500">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
