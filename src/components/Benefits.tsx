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

type Item = { icon: LucideIcon; title: string; description: string };

// Left: the daily tasks staff do. Right: what the owner gets from that same
// work. Examples reuse the sample mini-mart from the rest of the landing page.
const everyday: Item[] = [
  {
    icon: ShoppingCart,
    title: "Ring up a sale",
    description: "Sell at the counter and stock updates by itself.",
  },
  {
    icon: PackageCheck,
    title: "Receive a delivery",
    description: "Check in what the supplier brought, along with the cost you paid.",
  },
  {
    icon: ClipboardList,
    title: "Count your stock",
    description: "Compare what's on the shelf with what the system expects.",
  },
  {
    icon: Receipt,
    title: "Record an expense",
    description: "Log rent, staff and bills so profit is always up to date.",
  },
];

const decisions: Item[] = [
  {
    icon: Truck,
    title: "Know what to reorder",
    description: "Instant Noodles run out in 5 days. Order 230 packs today.",
  },
  {
    icon: Wallet,
    title: "See where cash is stuck",
    description: "Cooking Oil has 94 days of stock against a 60-day target.",
  },
  {
    icon: TrendingUp,
    title: "Catch cost increases",
    description: "Fresh Milk costs 11% more. Review your selling price.",
  },
  {
    icon: PiggyBank,
    title: "Know if you're making money",
    description: "$6,160 gross profit covers $4,900 in running costs, leaving $1,260.",
  },
];

export default function Benefits() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[46ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            Simple enough for everyday operations. Powerful enough for
            better decisions.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-500">
            Your team records the daily work. MarketChain turns that same work
            into answers for the owner, with nothing extra to enter.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Column
            eyebrow="For your team, every day"
            title="Simple to run"
            items={everyday}
          />
          <Column
            eyebrow="For you, the owner"
            title="Clear answers"
            items={decisions}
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
        {items.map(({ icon: Icon, title: itemTitle, description }) => (
          <li key={itemTitle} className="flex items-start gap-3.5">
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
