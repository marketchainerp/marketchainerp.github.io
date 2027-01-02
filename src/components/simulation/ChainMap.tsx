import { Coffee, Factory, FileText, Milk, Tractor, Truck, Users, Wallet, Warehouse } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { CSSProperties } from "react";
import { actors } from "../../config/simulation";
import type { ActorCode, Flow, FlowKind } from "../../config/simulation";

type Point = readonly [x: number, y: number];

/** Node centres in percent of the map. Phones get a two-column path instead of a wide row. */
const layouts: Record<"wide" | "narrow", Record<ActorCode, Point>> = {
  wide: {
    farm: [9, 72],
    factory: [25.4, 26],
    wholesaler: [41.8, 72],
    delivery: [58.2, 26],
    cafe: [74.6, 72],
    customers: [91, 26],
  },
  narrow: {
    farm: [24, 14],
    factory: [76, 14],
    wholesaler: [76, 50],
    delivery: [24, 50],
    cafe: [24, 86],
    customers: [76, 86],
  },
};

const links: readonly (readonly [ActorCode, ActorCode])[] = [
  ["farm", "factory"],
  ["factory", "wholesaler"],
  ["wholesaler", "delivery"],
  ["delivery", "cafe"],
  ["cafe", "wholesaler"],
  ["cafe", "customers"],
];

const actorIcons: Record<ActorCode, LucideIcon> = {
  farm: Tractor,
  factory: Factory,
  wholesaler: Warehouse,
  delivery: Truck,
  cafe: Coffee,
  customers: Users,
};

export const flowStyles: Record<FlowKind, { icon: LucideIcon; stroke: string; badge: string }> = {
  goods: { icon: Milk, stroke: "stroke-teal-500", badge: "border-teal-500 text-teal-500" },
  information: { icon: FileText, stroke: "stroke-signal-warning", badge: "border-signal-warning text-signal-warning" },
  money: { icon: Wallet, stroke: "stroke-signal-positive", badge: "border-signal-positive text-signal-positive" },
};

/** Decorative: the step text beside the map says the same thing in words. */
export default function ChainMap({
  layout,
  active,
  flows,
  names,
  className,
}: {
  layout: keyof typeof layouts;
  active: readonly ActorCode[];
  flows: readonly Flow[];
  names: Record<ActorCode, string>;
  className: string;
}) {
  const points = layouts[layout];

  return (
    <div aria-hidden="true" className={`relative w-full ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {links.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={points[from][0]}
            y1={points[from][1]}
            x2={points[to][0]}
            y2={points[to][1]}
            vectorEffect="non-scaling-stroke"
            strokeWidth={1.5}
            strokeDasharray="4 5"
            className="stroke-ink-300"
          />
        ))}
        {flows.map(({ from, to, kind }) => (
          <line
            key={`${from}-${to}-${kind}`}
            x1={points[from][0]}
            y1={points[from][1]}
            x2={points[to][0]}
            y2={points[to][1]}
            vectorEffect="non-scaling-stroke"
            strokeWidth={2.5}
            className={flowStyles[kind].stroke}
          />
        ))}
      </svg>

      {actors.map((actor) => {
        const Icon = actorIcons[actor];
        const isActive = active.includes(actor);
        return (
          <div
            key={actor}
            style={{ left: `${points[actor][0]}%`, top: `${points[actor][1]}%` }}
            className={`absolute z-10 flex w-[96px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-xl border bg-white px-1.5 py-3 text-center transition-colors duration-300 ${
              isActive ? "border-teal-500 shadow-panel" : "border-surface-line"
            }`}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors duration-300 ${
                isActive ? "bg-teal-500 text-white" : "bg-surface-soft text-ink-500"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <span className={`text-[12.5px] font-semibold leading-snug ${isActive ? "text-navy-950" : "text-ink-500"}`}>
              {names[actor]}
            </span>
          </div>
        );
      })}

      {flows.map(({ from, to, kind }) => {
        const { icon: Icon, badge } = flowStyles[kind];
        const path = {
          "--from-x": `${points[from][0]}%`,
          "--from-y": `${points[from][1]}%`,
          "--to-x": `${points[to][0]}%`,
          "--to-y": `${points[to][1]}%`,
          // Resting place when motion is reduced: halfway along the line.
          left: `${(points[from][0] + points[to][0]) / 2}%`,
          top: `${(points[from][1] + points[to][1]) / 2}%`,
        } as CSSProperties;
        return (
          <span
            key={`${from}-${to}-${kind}`}
            style={path}
            className={`animate-travel absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-white ${badge}`}
          >
            <Icon className="h-4 w-4" />
          </span>
        );
      })}
    </div>
  );
}
