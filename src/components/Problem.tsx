import { ArrowRight, Plus } from "lucide-react";

type OutputType = "Trend" | "Insight" | "Risk" | "Recommendation";

const OUTPUT_STYLES: Record<OutputType, string> = {
  Trend: "bg-signal-warningSoft text-signal-warning",
  Insight: "bg-teal-100 text-teal-500",
  Risk: "bg-signal-riskSoft text-signal-risk",
  Recommendation: "bg-signal-positiveSoft text-signal-positive",
};

// Each owner question is answered by combining records that most systems keep
// in separate screens. Sample answers use the same fictional mini-mart as the
// rest of the landing page so the numbers agree across sections.
const questions: {
  question: string;
  sources: string[];
  type: OutputType;
  answer: string;
}[] = [
  {
    question: "Are we buying too much?",
    sources: ["Purchases", "Sales"],
    type: "Trend",
    answer: "This month you spent $30,000 on stock but sold $28,000.",
  },
  {
    question: "Which products are actually moving?",
    sources: ["Sales", "Inventory"],
    type: "Insight",
    answer: "Fresh Milk sells about 30 a day. Shampoo 400ml has sat on the shelf for 72 days.",
  },
  {
    question: "Where is our money tied up?",
    sources: ["Inventory", "Purchases"],
    type: "Risk",
    answer: "Cooking Oil has 94 days of stock against a 60-day target.",
  },
  {
    question: "What should we order next?",
    sources: ["Sales", "Inventory", "Suppliers"],
    type: "Recommendation",
    answer: "Order 230 packs of Instant Noodles today. They run out in 5 days and delivery takes 7.",
  },
];

export default function Problem() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[38ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            Most businesses have the data. The problem is knowing what it
            means.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-500">
            Sales records, purchase orders, inventory, supplier information,
            expenses, financial transactions — it&apos;s usually all there. The
            owner still ends up asking questions that no single report answers.
          </p>
        </div>

        <div className="mt-12 rounded-xl2 border border-surface-line">
          <div className="hidden grid-cols-[1fr_1fr_1.3fr] gap-6 border-b border-surface-line bg-surface-soft px-6 py-3 text-[11.5px] font-medium uppercase tracking-wide text-ink-500 lg:grid lg:rounded-t-xl2">
            <span>The owner asks</span>
            <span>MarketChain combines</span>
            <span>And answers</span>
          </div>

          <ul>
            {questions.map((q) => (
              <li
                key={q.question}
                className="grid grid-cols-1 gap-4 border-b border-surface-line px-6 py-5 last:border-0 lg:grid-cols-[1fr_1fr_1.3fr] lg:items-center lg:gap-6"
              >
                <p className="text-[15px] font-semibold text-navy-950">
                  &ldquo;{q.question}&rdquo;
                </p>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="sr-only">MarketChain combines </span>
                  {q.sources.map((s, i) => (
                    <span key={s} className="flex items-center gap-1.5">
                      {i > 0 && <Plus className="h-3 w-3 text-ink-300" aria-hidden="true" />}
                      <span className="rounded-full border border-surface-line bg-surface-soft px-2.5 py-1 text-[12px] font-medium text-ink-700">
                        {s}
                      </span>
                    </span>
                  ))}
                  <ArrowRight className="ml-1 hidden h-4 w-4 text-ink-300 lg:block" aria-hidden="true" />
                </div>

                <div>
                  <span
                    className={`inline-block rounded-full px-2 py-0.5 text-[10.5px] font-semibold tracking-wide ${OUTPUT_STYLES[q.type]}`}
                  >
                    {q.type}
                  </span>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-700">{q.answer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-[13.5px] font-medium text-ink-500">
          Every record is analyzed together, not stored in isolation.
        </p>
      </div>
    </section>
  );
}
