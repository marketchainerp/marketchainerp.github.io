"use client";

import { useEffect, useReducer, useState } from "react";
import {
  CloudRain, FastForward, MessageCircle, MonitorSmartphone, PartyPopper, Pause, Play, Refrigerator, RotateCcw, Shuffle,
} from "lucide-react";
import {
  cafeReducer, CARTON_PRICE, clock, conditions, COFFEE_PRICE, CUPS_PER_CARTON, freeCash, incomingCartons, initialState,
  insight, ORDER_SIZES, stockCartons,
} from "../../lib/cafe-simulation";
import type { CafeState } from "../../lib/cafe-simulation";
import type { Dictionary } from "../../i18n/dictionaries";
import { fmt } from "../../i18n/format";
import StreetScene from "./StreetScene";

type Copy = Dictionary["simulation"];
type Result = { seed: number; withSystem: boolean; sold: number; missed: number; wasted: number; earned: number };

const HOUR_MS = 900;

function resultOf(state: CafeState): Result {
  return {
    seed: state.seed,
    withSystem: state.withSystem,
    sold: state.sold,
    missed: state.missed,
    wasted: state.wastedCartons,
    earned: state.sold * COFFEE_PRICE - state.milkCost,
  };
}

export default function CafeWeek({ t }: { t: Copy }) {
  const live = t.live;
  const [state, dispatch] = useReducer(cafeReducer, undefined, () => initialState());
  const [playing, setPlaying] = useState(false);
  const [fast, setFast] = useState(false);
  const [withSystem, setWithSystem] = useState(true);
  const [previous, setPrevious] = useState<Result | null>(null);

  const running = state.phase === "running";
  const tickMs = fast ? HOUR_MS / 2.5 : HOUR_MS;

  useEffect(() => {
    if (!playing || !running) return;
    const timer = window.setInterval(() => dispatch({ type: "tick" }), tickMs);
    return () => window.clearInterval(timer);
  }, [playing, running, tickMs]);

  // Time should not pass while the visitor is in another tab.
  useEffect(() => {
    const onHide = () => document.hidden && setPlaying(false);
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  function start(seed: number, system: boolean) {
    if (state.phase === "finished") setPrevious(resultOf(state));
    setWithSystem(system);
    dispatch({ type: "start", seed, withSystem: system });
    setPlaying(true);
  }
  const newSeed = () => Math.floor(Math.random() * 1_000_000) + 1;

  const { day, hour } = clock(state.tick);
  const { raining, festival } = conditions(state);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
      <div className="min-w-0">
        <div className="mb-3 flex min-h-[44px] flex-wrap items-center gap-2">
          <p className="rounded-full bg-navy-950 px-4 py-2 text-[14px] font-semibold tabular-nums text-white">
            {fmt(live.clock, { day: day + 1, time: `${String(hour).padStart(2, "0")}:00` })}
          </p>
          {raining && (
            <p className="flex items-center gap-1.5 rounded-full bg-signal-warningSoft px-3 py-2 text-[14px] font-medium text-navy-950">
              <CloudRain className="h-4 w-4" aria-hidden="true" /> {live.rain}
            </p>
          )}
          {festival && (
            <p className="flex items-center gap-1.5 rounded-full bg-signal-positiveSoft px-3 py-2 text-[14px] font-medium text-navy-950">
              <PartyPopper className="h-4 w-4" aria-hidden="true" /> {live.festival}
            </p>
          )}
          {running && (
            <div className="ml-auto flex gap-2">
              <button type="button" onClick={() => setPlaying(!playing)} className={secondaryButton}>
                {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
                {playing ? live.pause : live.play}
              </button>
              <button
                type="button"
                aria-pressed={fast}
                onClick={() => setFast(!fast)}
                className={`${secondaryButton} ${fast ? "border-teal-500 bg-teal-100" : ""}`}
              >
                <FastForward className="h-4 w-4" aria-hidden="true" />
                {live.fast}
              </button>
            </div>
          )}
        </div>

        <StreetScene state={state} playing={playing && running} tickMs={tickMs} t={t} />

        <div className="mt-4">
          {state.phase === "ready" && (
            <StartPanel copy={live} withSystem={withSystem} onChange={setWithSystem} onStart={() => start(newSeed(), withSystem)} />
          )}
          {running && (
            <>
              {state.office === "offered" && (
                <div className="mb-4 rounded-xl border border-signal-warning bg-signal-warningSoft p-4">
                  <p className="text-[15px] font-medium text-navy-950">{live.office.question}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" onClick={() => dispatch({ type: "office", accept: true })} className={primaryButton}>
                      {live.office.accept}
                    </button>
                    <button type="button" onClick={() => dispatch({ type: "office", accept: false })} className={secondaryButton}>
                      {live.office.decline}
                    </button>
                  </div>
                </div>
              )}
              <OrderPanel copy={live} state={state} onOrder={(cartons) => dispatch({ type: "order", cartons })} />
            </>
          )}
          {state.phase === "finished" && (
            <ReportPanel
              copy={live}
              result={resultOf(state)}
              previous={previous}
              onSameWeek={() => start(state.seed, !state.withSystem)}
              onNewWeek={() => start(newSeed(), state.withSystem)}
            />
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <StatusPanel copy={live} state={state} withSystem={state.phase === "ready" ? withSystem : state.withSystem} />
        <Messages copy={live} state={state} />
      </div>
    </div>
  );
}

const primaryButton =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-teal-500 px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-teal-400";
const secondaryButton =
  "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-surface-line bg-white px-4 py-2 text-[14px] font-semibold text-navy-950 transition-colors hover:border-teal-500";

type LiveCopy = Copy["live"];

function StartPanel({
  copy,
  withSystem,
  onChange,
  onStart,
}: {
  copy: LiveCopy;
  withSystem: boolean;
  onChange: (value: boolean) => void;
  onStart: () => void;
}) {
  return (
    <div>
      <h2 className="font-display text-[22px] font-bold text-navy-950">{copy.start.title}</h2>
      <p className="mt-1.5 text-[15px] leading-relaxed text-ink-700">{copy.start.text}</p>
      <fieldset className="mt-4">
        <legend className="sr-only">{copy.start.choose}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {([true, false] as const).map((value) => {
            const option = value ? copy.start.withSystem : copy.start.without;
            return (
              <label
                key={String(value)}
                className={`cursor-pointer rounded-xl border bg-white p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal-500 ${
                  withSystem === value ? "border-teal-500 ring-1 ring-teal-500" : "border-surface-line hover:border-ink-300"
                }`}
              >
                <input type="radio" name="cafe-mode" checked={withSystem === value} onChange={() => onChange(value)} className="sr-only" />
                <span className="block text-[15px] font-semibold text-navy-950">{option.name}</span>
                <span className="mt-1 block text-[14px] leading-relaxed text-ink-500">{option.text}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <button type="button" onClick={onStart} className={`${primaryButton} mt-4 w-full sm:w-auto`}>
        <Play className="h-4 w-4" aria-hidden="true" />
        {copy.start.button}
      </button>
    </div>
  );
}

function OrderPanel({ copy, state, onOrder }: { copy: LiveCopy; state: CafeState; onOrder: (cartons: number) => void }) {
  const cash = freeCash(state);
  const suggestion = state.withSystem ? insight(state).suggestion : 0;
  return (
    <div className="rounded-xl border border-surface-line bg-surface-soft p-4">
      <h2 className="text-[16px] font-semibold text-navy-950">{copy.order.title}</h2>
      <p className="mt-1 text-[14px] leading-relaxed text-ink-500">{copy.order.text}</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {ORDER_SIZES.map((cartons) => {
          const cost = cartons * CARTON_PRICE;
          const affordable = cash >= cost;
          const suggested = suggestion === cartons;
          return (
            <button
              key={cartons}
              type="button"
              disabled={!affordable}
              onClick={() => onOrder(cartons)}
              className={`rounded-xl border px-2 py-3 text-center transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                suggested ? "border-teal-500 bg-teal-500 text-white hover:bg-teal-400" : "border-surface-line bg-white text-navy-950 hover:border-teal-500"
              }`}
            >
              <span className="block text-[15px] font-bold">{fmt(copy.cartons, { count: cartons })}</span>
              <span className={`block text-[14px] ${suggested ? "text-white" : "text-ink-500"}`}>
                {affordable ? `$${cost}` : copy.order.noCash}
              </span>
              {suggested && <span className="block text-[12.5px] font-semibold">{copy.order.suggested}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StatusPanel({ copy, state, withSystem }: { copy: LiveCopy; state: CafeState; withSystem: boolean }) {
  const stock = stockCartons(state);
  const { pace, daysLeft, suggestion } = insight(state);
  const incoming = incomingCartons(state);
  const look = stock === 0 ? "empty" : stock < 20 ? "low" : stock < 45 ? "half" : "full";
  const running = state.phase === "running";

  const rows: [string, string, boolean?][] = withSystem
    ? [
        [copy.status.stock, fmt(copy.cartons, { count: stock }), stock < 20],
        [copy.status.pace, fmt(copy.status.paceValue, { cups: pace, cartons: Math.ceil(pace / CUPS_PER_CARTON) })],
        [copy.status.lasts, fmt(copy.status.days, { days: daysLeft }), daysLeft < 2],
        [copy.status.incoming, fmt(copy.cartons, { count: incoming })],
      ]
    : [[copy.status.fridge, copy.status.looks[look], look === "empty"]];
  rows.push([copy.status.cash, `$${state.cash}`]);
  rows.push([copy.status.missed, String(state.missed), state.missed > 0]);

  const Icon = withSystem ? MonitorSmartphone : Refrigerator;
  return (
    <section className={`rounded-xl2 p-5 ${withSystem ? "bg-teal-100" : "border border-surface-line bg-surface-soft"}`}>
      <h2 className="flex items-center gap-2 text-[16px] font-semibold text-navy-950">
        <Icon className="h-5 w-5 text-teal-500" aria-hidden="true" />
        {withSystem ? copy.status.titleSystem : copy.status.titleGuess}
      </h2>
      <dl className="mt-3 space-y-2">
        {rows.map(([label, value, alert]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 text-[14.5px]">
            <dt className="text-ink-700">{label}</dt>
            <dd className={`text-right font-bold tabular-nums ${alert ? "text-signal-risk" : "text-navy-950"}`}>{value}</dd>
          </div>
        ))}
      </dl>
      <p role="status" className="mt-4 rounded-lg bg-white p-3 text-[14.5px] font-medium leading-relaxed text-navy-950">
        {!withSystem
          ? copy.status.guessNote
          : running && suggestion > 0
            ? fmt(copy.status.orderNow, { cartons: suggestion })
            : copy.status.fine}
      </p>
    </section>
  );
}

function Messages({ copy, state }: { copy: LiveCopy; state: CafeState }) {
  return (
    <section className="flex flex-1 flex-col rounded-xl2 border border-surface-line bg-white p-5">
      <h2 className="flex items-center gap-2 text-[16px] font-semibold text-navy-950">
        <MessageCircle className="h-5 w-5 text-teal-500" aria-hidden="true" />
        {copy.messagesTitle}
      </h2>
      {state.messages.length === 0 ? (
        <p className="mt-3 text-[14.5px] leading-relaxed text-ink-500">{copy.messagesEmpty}</p>
      ) : (
        <ol role="log" tabIndex={0} aria-label={copy.messagesTitle} className="mt-3 h-[340px] space-y-3 overflow-y-auto pr-1">
          {state.messages.map((message) => {
            const mine = message.from === "you";
            const at = clock(message.tick);
            return (
              <li key={message.id} className={`animate-rise flex flex-col ${mine ? "items-end" : "items-start"}`}>
                <p className="text-[12.5px] text-ink-500">
                  <span className="font-semibold text-ink-700">{copy.senders[message.from]}</span>
                  {" · "}
                  {fmt(copy.clock, { day: at.day + 1, time: `${String(at.hour).padStart(2, "0")}:00` })}
                </p>
                <p
                  className={`mt-1 max-w-[88%] rounded-2xl px-3.5 py-2 text-[14.5px] leading-relaxed ${
                    mine ? "bg-teal-500 text-white" : "bg-surface-soft text-navy-950"
                  }`}
                >
                  {fmt(copy.messages[message.code], message.values)}
                </p>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

function ReportPanel({
  copy,
  result,
  previous,
  onSameWeek,
  onNewWeek,
}: {
  copy: LiveCopy;
  result: Result;
  previous: Result | null;
  onSameWeek: () => void;
  onNewWeek: () => void;
}) {
  const r = copy.report;
  // Only the same week makes a fair comparison.
  const other = previous && previous.seed === result.seed && previous.withSystem !== result.withSystem ? previous : null;
  const columns = other ? [other, result] : [result];
  const rows: [string, (item: Result) => string][] = [
    [r.sold, (item) => String(item.sold)],
    [r.missed, (item) => String(item.missed)],
    [r.wasted, (item) => fmt(copy.cartons, { count: item.wasted })],
    [r.earned, (item) => `$${item.earned}`],
  ];
  const served = result.sold / Math.max(result.sold + result.missed, 1);
  const verdict = served >= 0.97 ? r.great : served >= 0.85 ? r.good : r.hard;

  return (
    <div>
      <h2 className="font-display text-[22px] font-bold text-navy-950">{r.title}</h2>
      <p className="mt-1.5 text-[15px] leading-relaxed text-ink-700">{verdict}</p>
      <table className="mt-4 w-full border-collapse text-[15px]">
        <thead>
          <tr className="border-b border-surface-line text-ink-500">
            <td />
            {columns.map((item) => (
              <th key={String(item.withSystem)} scope="col" className="py-2 pl-3 text-right text-[14px] font-medium">
                {item.withSystem ? copy.start.withSystem.name : copy.start.without.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className="border-b border-surface-line">
              <th scope="row" className="py-2.5 text-left font-normal text-ink-700">{label}</th>
              {columns.map((item) => (
                <td key={String(item.withSystem)} className="py-2.5 pl-3 text-right font-bold tabular-nums text-navy-950">
                  {value(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" onClick={onSameWeek} className={primaryButton}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {result.withSystem ? r.sameWithout : r.sameWith}
        </button>
        <button type="button" onClick={onNewWeek} className={secondaryButton}>
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          {r.newWeek}
        </button>
      </div>
    </div>
  );
}
