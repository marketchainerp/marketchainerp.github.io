import { ArrowUpRight } from "lucide-react";

const reports = [
  {
    question: "Are my sales performing?",
    report: "Financial & Sales Reports",
  },
  {
    question: "Am I purchasing too much?",
    report: "Purchase vs Sales",
  },
  {
    question: "Which products are sitting too long?",
    report: "Stock Age",
  },
  {
    question: "Where is my inventory at risk?",
    report: "Overstock Risk",
  },
  {
    question: "Are my suppliers increasing prices?",
    report: "Purchase Price Increase",
  },
  {
    question: "When should I reorder?",
    report: "Reorder Recommendation",
  },
  {
    question: "Can my business sustain its current operation?",
    report: "Financial Intelligence",
  },
];

export default function Reports() {
  return (
    <section id="reports" className="bg-surface-soft py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[40ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            Reports that answer business questions.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-surface-line rounded-xl2 border border-surface-line bg-white">
          {reports.map((r) => (
            <div
              key={r.question}
              className="group flex flex-col gap-2 px-6 py-5 transition-colors hover:bg-teal-100/25 sm:flex-row sm:items-center sm:justify-between sm:py-4"
            >
              <p className="text-[15px] font-medium text-navy-950">
                "{r.question}"
              </p>
              <div className="flex items-center gap-1.5 text-[13.5px] font-medium text-teal-500">
                {r.report}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
