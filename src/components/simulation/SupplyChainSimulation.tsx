"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, MonitorSmartphone, RotateCcw, Users } from "lucide-react";
import { scenarios, simulate, steps } from "../../config/simulation";
import type { FlowKind, ScenarioCode } from "../../config/simulation";
import type { Dictionary } from "../../i18n/dictionaries";
import { fmt } from "../../i18n/format";
import ChainMap, { flowStyles } from "./ChainMap";

const flowKinds: FlowKind[] = ["goods", "information", "money"];

/** The step-by-step story. */
export default function SupplyChainSimulation({ t }: { t: Dictionary["simulation"] }) {
  const [scenario, setScenario] = useState<ScenarioCode>("normal");
  const [index, setIndex] = useState(0);

  const step = steps[index];
  const copy = t.steps[step.code];
  const state = simulate(scenario, index);
  const isLast = index === steps.length - 1;
  const map = { active: step.active, flows: step.flows, names: t.actors };

  const counters = [
    { label: t.counters.stock, value: fmt(t.counters.cartons, { count: state.stock }), alert: state.stock === 0 },
    { label: t.counters.sales, value: `$${state.sales}`, alert: false },
    { label: t.counters.missed, value: String(state.missed), alert: state.missed > 0 },
    { label: t.counters.paid, value: `$${state.paid}`, alert: false },
  ];

  return (
    <div>
      <fieldset>
        <legend className="text-[14px] font-semibold text-navy-950">{t.scenarioLabel}</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {scenarios.map((code) => (
            <label
              key={code}
              className={`cursor-pointer rounded-xl border bg-white p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal-500 ${
                scenario === code ? "border-teal-500 ring-1 ring-teal-500" : "border-surface-line hover:border-ink-300"
              }`}
            >
              <input
                type="radio"
                name="scenario"
                value={code}
                checked={scenario === code}
                onChange={() => {
                  setScenario(code);
                  setIndex(0);
                }}
                className="sr-only"
              />
              <span className="block text-[15px] font-semibold text-navy-950">{t.scenarios[code].name}</span>
              <span className="mt-1 block text-[14px] leading-relaxed text-ink-500">{t.scenarios[code].text}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid overflow-hidden rounded-xl2 border border-surface-line bg-white shadow-panel lg:grid-cols-[1.75fr_1fr]">
        <div className="min-w-0 border-surface-line bg-surface-soft p-4 sm:p-6 lg:border-r">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="rounded-full bg-navy-950 px-3 py-1 text-[14px] font-semibold text-white">
              {fmt(t.day, { day: state.day })}
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {flowKinds.map((kind) => {
                const { icon: Icon, badge } = flowStyles[kind];
                return (
                  <li key={kind} className="flex items-center gap-1.5 text-[14px] text-ink-700">
                    <Icon className={`h-4 w-4 ${badge}`} aria-hidden="true" />
                    {t.flows[kind]}
                  </li>
                );
              })}
            </ul>
          </div>

          <ChainMap layout="wide" {...map} className="hidden h-[340px] sm:block" />
          <ChainMap layout="narrow" {...map} className="h-[430px] sm:hidden" />

          <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {counters.map(({ label, value, alert }) => (
              <div
                key={label}
                className={`rounded-lg border p-3 ${
                  alert ? "border-signal-risk bg-signal-riskSoft" : "border-surface-line bg-white"
                }`}
              >
                <dt className="text-[12.5px] leading-snug text-ink-500">{label}</dt>
                <dd className={`mt-1 text-[18px] font-bold tabular-nums ${alert ? "text-signal-risk" : "text-navy-950"}`}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* On small screens the story and its buttons come first, so the map stays in view while stepping. */}
        <div className="order-first flex flex-col border-b border-surface-line p-5 sm:p-6 lg:order-none lg:border-b-0">
          <div aria-live="polite" className="flex-1 lg:min-h-[350px]">
            <p className="text-[14px] font-medium text-ink-500">
              {fmt(t.stepOf, { step: index + 1, total: steps.length })}
            </p>
            <h2 className="mt-1 font-display text-[22px] font-bold leading-snug text-navy-950">{copy.title}</h2>

            <h3 className="mt-5 flex items-center gap-2 text-[14px] font-semibold text-navy-950">
              <Users className="h-4 w-4 text-ink-500" aria-hidden="true" />
              {t.realLife}
            </h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-700">{fmt(copy.realLife[scenario], state.values)}</p>

            <div className="mt-5 rounded-xl bg-teal-100 p-4">
              <h3 className="flex items-center gap-2 text-[14px] font-semibold text-navy-950">
                <MonitorSmartphone className="h-4 w-4 text-teal-500" aria-hidden="true" />
                {t.inMarketChain}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-700">{fmt(copy.system[scenario], state.values)}</p>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setIndex(index - 1)}
              disabled={index === 0}
              className="inline-flex items-center gap-2 rounded-full border border-surface-line px-4 py-3 text-[14.5px] font-semibold text-navy-950 transition-colors hover:border-teal-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t.back}
            </button>
            <button
              type="button"
              onClick={() => setIndex(isLast ? 0 : index + 1)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-teal-500 px-4 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-teal-400"
            >
              {isLast ? t.restart : t.next}
              {isLast ? (
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      <ol className="mt-5 grid grid-cols-4 gap-2 lg:grid-cols-8">
        {steps.map(({ code }, i) => (
          <li key={code}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-current={i === index ? "step" : undefined}
              className={`h-full w-full border-t-4 px-1 py-2 text-left text-[12.5px] font-medium leading-snug transition-colors hover:text-navy-950 ${
                i <= index ? "border-teal-500" : "border-surface-line"
              } ${i === index ? "text-navy-950" : "text-ink-500"}`}
            >
              {i + 1}. {t.steps[code].short}
            </button>
          </li>
        ))}
      </ol>

      <p className="mt-5 text-[14px] leading-relaxed text-ink-500">{t.note}</p>
    </div>
  );
}
