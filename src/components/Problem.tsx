import { ArrowRight, Plus } from "lucide-react";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

type OutputType = "Trend" | "Insight" | "Risk" | "Recommendation";
type Source = "Purchases" | "Sales" | "Inventory" | "Suppliers";

const OUTPUT_STYLES: Record<OutputType, string> = {
  Trend: "bg-signal-warningSoft text-signal-warning",
  Insight: "bg-teal-100 text-teal-500",
  Risk: "bg-signal-riskSoft text-signal-risk",
  Recommendation: "bg-signal-positiveSoft text-signal-positive",
};

// Each owner question is answered by combining records that most systems keep
// in separate screens. Sample answers use the same fictional mini-mart as the
// rest of the landing page so the numbers agree across sections.
const questions = [
  { key: "buying", sources: ["Purchases", "Sales"], type: "Trend" },
  { key: "moving", sources: ["Sales", "Inventory"], type: "Insight" },
  { key: "tiedUp", sources: ["Inventory", "Purchases"], type: "Risk" },
  { key: "reorder", sources: ["Sales", "Inventory", "Suppliers"], type: "Recommendation" },
] as const satisfies readonly { key: string; sources: readonly Source[]; type: OutputType }[];

export default function Problem({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).problem;

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[38ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            {t.title}
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-500">{t.subtitle}</p>
        </div>

        <div className="mt-12 rounded-xl2 border border-surface-line">
          <div className="hidden grid-cols-[1fr_1fr_1.3fr] gap-6 border-b border-surface-line bg-surface-soft px-6 py-3 text-[11.5px] font-medium uppercase tracking-wide text-ink-500 lg:grid lg:rounded-t-xl2">
            <span>{t.columns.asks}</span>
            <span>{t.columns.combines}</span>
            <span>{t.columns.answers}</span>
          </div>

          <ul>
            {questions.map((q) => {
              const text = t.rows[q.key];
              return (
                <li
                  key={q.key}
                  className="grid grid-cols-1 gap-4 border-b border-surface-line px-6 py-5 last:border-0 lg:grid-cols-[1fr_1fr_1.3fr] lg:items-center lg:gap-6"
                >
                  <p className="text-[15px] font-semibold text-navy-950">&ldquo;{text.question}&rdquo;</p>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="sr-only">{t.combinesSr} </span>
                    {q.sources.map((s, i) => (
                      <span key={s} className="flex items-center gap-1.5">
                        {i > 0 && <Plus className="h-3 w-3 text-ink-300" aria-hidden="true" />}
                        <span className="rounded-full border border-surface-line bg-surface-soft px-2.5 py-1 text-[12px] font-medium text-ink-700">
                          {t.sources[s]}
                        </span>
                      </span>
                    ))}
                    <ArrowRight className="ml-1 hidden h-4 w-4 text-ink-300 lg:block" aria-hidden="true" />
                  </div>

                  <div>
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 text-[10.5px] font-semibold tracking-wide ${OUTPUT_STYLES[q.type]}`}
                    >
                      {t.types[q.type]}
                    </span>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-700">{text.answer}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="mt-6 text-[13.5px] font-medium text-ink-500">{t.footnote}</p>
      </div>
    </section>
  );
}
