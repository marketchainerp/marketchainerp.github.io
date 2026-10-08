import {
  ShoppingCart,
  Truck,
  Boxes,
  Building2,
  FileBarChart,
  BrainCircuit,
} from "lucide-react";

const features = [
  {
    icon: ShoppingCart,
    title: "Sales management",
    description:
      "Track transactions, customers, revenue, discounts, taxes, and sales performance.",
  },
  {
    icon: Truck,
    title: "Purchasing",
    description:
      "Manage purchase orders, suppliers, costs, receiving, and purchasing activity.",
  },
  {
    icon: Boxes,
    title: "Inventory",
    description:
      "Understand stock levels, stock age, inventory movement, and slow-moving products.",
  },
  {
    icon: Building2,
    title: "Supplier management",
    description:
      "Track supplier relationships, purchasing costs, lead times, MOQs, and preferred suppliers.",
  },
  {
    icon: FileBarChart,
    title: "Financial reports",
    description:
      "Understand revenue, costs, gross profit, cash position, and business sustainability.",
  },
  {
    icon: BrainCircuit,
    title: "Business intelligence",
    description:
      "Turn operational data into insights, risks, and actionable business information.",
  },
];

export default function Features() {
  return (
    <section id="product" className="bg-surface-soft py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[40ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            Everything your business needs. Connected.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl2 border border-surface-line bg-surface-line sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="bg-white p-7 transition-colors hover:bg-teal-100/30">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-950">
                <Icon className="h-5 w-5 text-teal-300" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 text-[16px] font-semibold text-navy-950">
                {title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-500">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
