import {
  ShoppingCart,
  Truck,
  Boxes,
  Building2,
  FileBarChart,
  BrainCircuit,
} from "lucide-react";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

const features = [
  { key: "sales", icon: ShoppingCart },
  { key: "purchasing", icon: Truck },
  { key: "inventory", icon: Boxes },
  { key: "suppliers", icon: Building2 },
  { key: "financial", icon: FileBarChart },
  { key: "intelligence", icon: BrainCircuit },
] as const;

export default function Features({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).features;
  return (
    <section id="product" className="bg-surface-soft py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[40ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            {t.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl2 border border-surface-line bg-surface-line sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ key, icon: Icon }) => (
            <div key={key} className="bg-white p-7 transition-colors hover:bg-teal-100/30">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-950">
                <Icon className="h-5 w-5 text-teal-300" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 text-[16px] font-semibold text-navy-950">
                {t.items[key].title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-500">
                {t.items[key].description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
