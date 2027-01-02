import { ArrowDown, ArrowRight, CircleCheck, ScanBarcode, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";
import { localeHref } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import type { Dictionary } from "../i18n/dictionaries";
import { fmt, Rich } from "../i18n/format";

type Copy = Dictionary["workflow"];

type Stage = {
  icon: LucideIcon;
  step: number;
  title: string;
  description: string;
  inputs: string[];
  exampleLabel: string;
  example: ReactNode;
  highlight?: boolean;
};

// The example follows the same Instant Noodles story used in the
// "Turn business data into signals" section so the numbers stay consistent.
function buildStages(t: Copy): Stage[] {
  const { record, connect, decide } = t.stages;
  const recordRows = ["sold", "left", "delivery"] as const;
  return [
    {
      icon: ScanBarcode,
      step: 1,
      title: record.title,
      description: record.description,
      inputs: record.inputs,
      exampleLabel: record.exampleLabel,
      example: (
        <ul className="space-y-1.5">
          {recordRows.map((key) => (
            <li key={key} className="flex justify-between gap-3">
              <span>{record.rows[key]}</span>
              <span className="shrink-0 font-medium text-navy-950">{record.values[key]}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      icon: Sparkles,
      step: 2,
      title: connect.title,
      description: connect.description,
      inputs: connect.inputs,
      exampleLabel: connect.exampleLabel,
      example: (
        <p>
          <Rich text={connect.example} />
        </p>
      ),
      highlight: true,
    },
    {
      icon: CircleCheck,
      step: 3,
      title: decide.title,
      description: decide.description,
      inputs: decide.inputs,
      exampleLabel: decide.exampleLabel,
      example: (
        <p>
          <Rich text={decide.example} />
        </p>
      ),
    },
  ];
}

export default function Workflow({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).workflow;
  const stages = buildStages(t);

  return (
    <section id="workflow" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[52ch]">
          <h2 className="font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            {t.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-500">{t.subtitle}</p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
          {stages.map((stage, i) => (
            <li key={stage.step} className="contents">
              <StageCard stage={stage} stepLabel={fmt(t.step, { number: stage.step })} />
              {i < stages.length - 1 && (
                <div aria-hidden="true" className="flex items-center justify-center text-ink-300">
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block" />
                </div>
              )}
            </li>
          ))}
        </ol>

        <Link
          href={localeHref(locale, "/simulation")}
          className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-navy-950 transition-colors hover:text-teal-500"
        >
          {t.simulationLink}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

function StageCard({ stage, stepLabel }: { stage: Stage; stepLabel: string }) {
  const { icon: Icon, title, description, inputs, exampleLabel, example, highlight } = stage;

  return (
    <div
      className={`flex flex-col rounded-xl2 p-6 ${
        highlight ? "border-2 border-teal-500 bg-teal-100" : "border border-surface-line bg-surface-soft"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            highlight ? "bg-teal-500 text-white" : "bg-white text-navy-950"
          }`}
        >
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
        <span className="text-[12px] font-medium text-ink-500">{stepLabel}</span>
      </div>

      <h3 className="mt-4 text-[16px] font-semibold leading-snug text-navy-950">{title}</h3>
      <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {inputs.map((input) => (
          <li
            key={input}
            className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium ${
              highlight ? "bg-white text-navy-950" : "bg-white text-ink-700"
            }`}
          >
            {input}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex-1 rounded-lg border border-surface-line bg-white p-4 text-[12.5px] leading-relaxed text-ink-500">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-500">{exampleLabel}</p>
        {example}
      </div>
    </div>
  );
}
