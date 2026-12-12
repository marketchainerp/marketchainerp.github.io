import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

export default function SMESection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).sme;
  return (
    <section className="bg-surface-soft py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
              {t.title}
            </h2>
            <p className="mt-5 max-w-[42ch] text-[16px] leading-relaxed text-ink-500">
              {t.subtitle}
            </p>
          </div>

          <div className="space-y-4">
            {t.comparisons.map((c) => (
              <div
                key={c.technical}
                className="rounded-xl2 border border-surface-line bg-white p-6"
              >
                <p className="text-[12.5px] font-mono text-ink-500">
                  {c.technical}
                </p>
                <div className="my-3 h-px bg-surface-line" />
                <p className="text-[16px] font-semibold text-navy-950">
                  {c.plain}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
