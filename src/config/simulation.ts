/**
 * Sample supply chain for the /simulation page: milk travels from a farm to a
 * café's customers. All numbers on the page come from simulate(), so the story,
 * the counters and the scenarios always agree. Words live in the dictionaries.
 */

export const actors = ["farm", "factory", "wholesaler", "delivery", "cafe", "customers"] as const;
export type ActorCode = (typeof actors)[number];

export type FlowKind = "goods" | "information" | "money";
export type Flow = { from: ActorCode; to: ActorCode; kind: FlowKind };

export const scenarios = ["normal", "busy", "late"] as const;
export type ScenarioCode = (typeof scenarios)[number];

export const steps = [
  { code: "sell", active: ["customers", "cafe"], flows: [{ from: "customers", to: "cafe", kind: "money" }] },
  { code: "signal", active: ["cafe"], flows: [] },
  { code: "order", active: ["cafe", "wholesaler"], flows: [{ from: "cafe", to: "wholesaler", kind: "information" }] },
  {
    code: "upstream",
    active: ["wholesaler", "factory", "farm"],
    flows: [
      { from: "wholesaler", to: "factory", kind: "information" },
      { from: "factory", to: "farm", kind: "information" },
    ],
  },
  {
    code: "supply",
    active: ["farm", "factory", "wholesaler"],
    flows: [
      { from: "farm", to: "factory", kind: "goods" },
      { from: "factory", to: "wholesaler", kind: "goods" },
    ],
  },
  {
    code: "deliver",
    active: ["wholesaler", "delivery", "cafe"],
    flows: [
      { from: "wholesaler", to: "delivery", kind: "goods" },
      { from: "delivery", to: "cafe", kind: "goods" },
    ],
  },
  {
    code: "pay",
    active: ["cafe", "wholesaler", "factory", "farm"],
    flows: [
      { from: "cafe", to: "wholesaler", kind: "money" },
      { from: "wholesaler", to: "factory", kind: "money" },
      { from: "factory", to: "farm", kind: "money" },
    ],
  },
  { code: "learn", active: ["cafe"], flows: [] },
] as const satisfies readonly { code: string; active: readonly ActorCode[]; flows: readonly Flow[] }[];

export type StepCode = (typeof steps)[number]["code"];

const START_STOCK = 80; // 1 L cartons
const COFFEES_PER_CARTON = 5;
const COFFEE_PRICE = 2;
const EXPECTED_LEAD_DAYS = 2;
const COVER_DAYS = 7; // each order covers one week of sales
const CARTON_PRICE = { cafe: 1.5, wholesaler: 1.2, factory: 0.8 };

const scenarioInputs: Record<ScenarioCode, { coffeesPerDay: number; leadDays: number }> = {
  normal: { coffeesPerDay: 100, leadDays: EXPECTED_LEAD_DAYS },
  busy: { coffeesPerDay: 150, leadDays: EXPECTED_LEAD_DAYS },
  late: { coffeesPerDay: 100, leadDays: 4 },
};

/** The café's position after `day` days of selling, before any delivery. */
function sellThrough(coffeesPerDay: number, day: number) {
  const wanted = coffeesPerDay * day;
  const sold = Math.min(wanted, START_STOCK * COFFEES_PER_CARTON);
  return { sold, missed: wanted - sold, stock: START_STOCK - sold / COFFEES_PER_CARTON };
}

export function simulate(scenario: ScenarioCode, stepIndex: number) {
  const { coffeesPerDay, leadDays } = scenarioInputs[scenario];
  const cartonsPerDay = coffeesPerDay / COFFEES_PER_CARTON;
  const order = cartonsPerDay * COVER_DAYS;
  const arrivalDay = 1 + leadDays;

  const supplyStep = steps.findIndex((step) => step.code === "supply");
  const deliverStep = steps.findIndex((step) => step.code === "deliver");
  const payStep = steps.findIndex((step) => step.code === "pay");
  const day = stepIndex < supplyStep ? 1 : stepIndex < deliverStep ? 2 : arrivalDay;

  const now = sellThrough(coffeesPerDay, day);
  const dayOne = sellThrough(coffeesPerDay, 1);
  const atArrival = sellThrough(coffeesPerDay, arrivalDay);

  return {
    /** Counters shown beside the map. */
    day,
    stock: now.stock + (stepIndex >= deliverStep ? order : 0),
    sales: now.sold * COFFEE_PRICE,
    missed: now.missed,
    paid: stepIndex >= payStep ? order * CARTON_PRICE.cafe : 0,
    /** Values for the {placeholders} in the step copy. */
    values: {
      coffees: coffeesPerDay,
      daySales: coffeesPerDay * COFFEE_PRICE,
      used: cartonsPerDay,
      left: dayOne.stock,
      daysLeft: Math.round((dayOne.stock / cartonsPerDay) * 10) / 10,
      leadDays: EXPECTED_LEAD_DAYS,
      order,
      arrivalDay,
      beforeArrival: atArrival.stock,
      afterArrival: atArrival.stock + order,
      missed: atArrival.missed,
      missedSales: atArrival.missed * COFFEE_PRICE,
      totalSales: atArrival.sold * COFFEE_PRICE,
      payCafe: order * CARTON_PRICE.cafe,
      payWholesaler: order * CARTON_PRICE.wholesaler,
      payFactory: order * CARTON_PRICE.factory,
    },
  };
}
