/**
 * Engine for the live "run the café" week on /simulation. Pure and deterministic:
 * the same seed and the same decisions always give the same week, so visitors can
 * replay one week with and without MarketChain and compare fairly.
 *
 * One tick is one hour. Milk is counted in cups; one carton makes five coffees.
 */

export const OPEN_HOURS = 12;
export const HOURS_PER_DAY = 14; // 12 open hours + 2 short night steps
export const DAYS = 7;
export const TOTAL_TICKS = DAYS * HOURS_PER_DAY;
export const CUPS_PER_CARTON = 5;
export const COFFEE_PRICE = 2;
export const CARTON_PRICE = 1.5;
export const LEAD_DAYS = 2;
export const ORDER_SIZES = [40, 80, 140] as const;
export const OFFICE_CUPS = 40;

const PREPARE_TICKS = HOURS_PER_DAY;
export const DRIVE_TICKS = HOURS_PER_DAY;
export const RESTOCK_TICKS = HOURS_PER_DAY;
const RAIN_SPEED = 0.4;
const SHELF_LIFE_TICKS = 4 * HOURS_PER_DAY;
const START_CARTONS = 60;
const START_CASH = 150;
const USUAL_COFFEES_PER_DAY = 100;
const WHOLESALER_FULL = 240;
const WHOLESALER_LOW = 150;
const HOURLY_DEMAND = [10, 14, 14, 9, 6, 8, 9, 6, 6, 7, 7, 4]; // adds up to 100
const MAX_MESSAGES = 40;

const OFFICE_ASKS_AT = 2 * HOURS_PER_DAY + 2; // day 3, 08:00
const OFFICE_DUE_AT = 3 * HOURS_PER_DAY + 3; // day 4, 09:00

export type Sender =
  | "you" | "wholesaler" | "factory" | "farm" | "driver" | "customer" | "neighbour" | "office" | "staff";

export type MessageCode =
  | "welcome" | "order" | "orderAccepted" | "restock" | "milkNeeded" | "restocked" | "waiting" | "driving"
  | "rain" | "delivered" | "paid" | "noCoffee" | "spoiled" | "festival" | "officeAsk" | "officeYes" | "officeNo"
  | "officeThanks" | "officeSad";

export type Message = { id: number; tick: number; from: Sender; code: MessageCode; values: Record<string, number> };
export type MilkOrder = { id: number; cartons: number; stage: "preparing" | "waiting" | "driving"; progress: number };

export type CafeState = {
  phase: "ready" | "running" | "finished";
  seed: number;
  withSystem: boolean;
  tick: number;
  batches: { cups: number; expires: number }[];
  cash: number;
  orders: MilkOrder[];
  wholesaler: number;
  restock: { cartons: number; progress: number } | null;
  office: "none" | "offered" | "accepted" | "closed";
  sold: number;
  missed: number;
  wastedCartons: number;
  milkCost: number;
  /** The latest hours, newest last, for the people on the street. */
  recent: { tick: number; sold: number; missed: number }[];
  missedMessageDay: number;
  messages: Message[];
  nextId: number;
};

export type CafeAction =
  | { type: "start"; seed: number; withSystem: boolean }
  | { type: "tick" }
  | { type: "order"; cartons: number }
  | { type: "office"; accept: boolean };

function random(seed: number, n: number) {
  let x = Math.imul(seed ^ (n * 0x9e3779b1), 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}

/** Zero-based days on which things happen this week. */
function weekEvents(seed: number) {
  const festivalStart = 3 + Math.floor(random(seed, 1001) * 2);
  return { festival: [festivalStart, festivalStart + 1], rainDay: 2 + Math.floor(random(seed, 1002) * 4) };
}

export function clock(tick: number) {
  const day = Math.min(Math.floor(tick / HOURS_PER_DAY), DAYS - 1);
  const step = tick >= TOTAL_TICKS ? HOURS_PER_DAY - 1 : tick % HOURS_PER_DAY;
  const isOpen = step < OPEN_HOURS;
  return { day, step, isOpen, hour: isOpen ? 6 + step : step === OPEN_HOURS ? 20 : 23 };
}

export function conditions(state: CafeState) {
  const { day } = clock(state.tick);
  const events = weekEvents(state.seed);
  const active = state.phase === "running";
  return { raining: active && day === events.rainDay, festival: active && events.festival.includes(day) };
}

const cupsOf = (state: CafeState) => state.batches.reduce((sum, batch) => sum + batch.cups, 0);
export const stockCartons = (state: CafeState) => Math.floor(cupsOf(state) / CUPS_PER_CARTON);
export const incomingCartons = (state: CafeState) => state.orders.reduce((sum, order) => sum + order.cartons, 0);

/** Cash left after paying for milk already ordered (paid on delivery). */
export const freeCash = (state: CafeState) => state.cash - incomingCartons(state) * CARTON_PRICE;

/** What the café's own records say: sales pace, days of milk left, and whether to order. */
export function insight(state: CafeState) {
  const { day, step } = clock(state.tick);
  const openHours = day * OPEN_HOURS + Math.min(step, OPEN_HOURS);
  // Last week's average stands in until there is a day of sales to go on.
  const pace = (USUAL_COFFEES_PER_DAY + state.sold + state.missed) / (1 + openHours / OPEN_HOURS);
  const cups = cupsOf(state);
  const available = cups + incomingCartons(state) * CUPS_PER_CARTON;
  const daysLeft = Math.round((cups / pace) * 10) / 10;
  const isLastDays = day >= DAYS - LEAD_DAYS;
  let suggestion = 0;
  if (!isLastDays && available / pace < LEAD_DAYS + 1.2) {
    const needed = (pace * (LEAD_DAYS + 2.5) - available) / CUPS_PER_CARTON;
    suggestion = ORDER_SIZES.find((size) => size >= needed) ?? ORDER_SIZES[ORDER_SIZES.length - 1];
  }
  return { pace: Math.round(pace), daysLeft, suggestion };
}

function say(state: CafeState, from: Sender, code: MessageCode, values: Record<string, number> = {}): CafeState {
  const message = { id: state.nextId, tick: state.tick, from, code, values };
  return { ...state, nextId: state.nextId + 1, messages: [message, ...state.messages].slice(0, MAX_MESSAGES) };
}

export function initialState(seed = 1, withSystem = true): CafeState {
  return {
    phase: "ready",
    seed,
    withSystem,
    tick: 0,
    batches: [{ cups: START_CARTONS * CUPS_PER_CARTON, expires: SHELF_LIFE_TICKS }],
    cash: START_CASH,
    orders: [],
    wholesaler: WHOLESALER_FULL,
    restock: null,
    office: "none",
    sold: 0,
    missed: 0,
    wastedCartons: 0,
    milkCost: 0,
    recent: [],
    missedMessageDay: -1,
    messages: [],
    nextId: 1,
  };
}

/** Uses the oldest milk first. */
function useMilk(batches: CafeState["batches"], cups: number) {
  let left = cups;
  return batches
    .map((batch) => {
      const used = Math.min(batch.cups, left);
      left -= used;
      return { ...batch, cups: batch.cups - used };
    })
    .filter((batch) => batch.cups > 0);
}

function sell(state: CafeState): CafeState {
  const { day, step, isOpen } = clock(state.tick);
  if (!isOpen) return { ...state, recent: [...state.recent, { tick: state.tick, sold: 0, missed: 0 }].slice(-3) };
  const { raining, festival } = conditions(state);
  const wanted = Math.round(
    HOURLY_DEMAND[step] * (0.75 + random(state.seed, state.tick) * 0.5) * (festival ? 1.5 : 1) * (raining ? 0.8 : 1),
  );
  const sold = Math.min(wanted, cupsOf(state));
  const missed = wanted - sold;
  const next: CafeState = {
    ...state,
    batches: useMilk(state.batches, sold),
    cash: state.cash + sold * COFFEE_PRICE,
    sold: state.sold + sold,
    missed: state.missed + missed,
    recent: [...state.recent, { tick: state.tick, sold, missed }].slice(-3),
  };
  return missed > 0 && state.missedMessageDay !== day
    ? say({ ...next, missedMessageDay: day }, "customer", "noCoffee")
    : next;
}

function throwAwayOldMilk(state: CafeState): CafeState {
  const old = state.batches.filter((batch) => batch.expires <= state.tick);
  if (old.length === 0) return state;
  const cartons = Math.ceil(old.reduce((sum, batch) => sum + batch.cups, 0) / CUPS_PER_CARTON);
  const next = {
    ...state,
    batches: state.batches.filter((batch) => batch.expires > state.tick),
    wastedCartons: state.wastedCartons + cartons,
  };
  return say(next, "staff", "spoiled", { cartons });
}

function runWholesaler(state: CafeState): CafeState {
  let next = state;
  if (next.restock) {
    const progress = next.restock.progress + 1;
    if (progress >= RESTOCK_TICKS) {
      next = { ...next, wholesaler: next.wholesaler + next.restock.cartons, restock: null };
      next = say(next, "factory", "restocked");
    } else {
      next = { ...next, restock: { ...next.restock, progress } };
    }
  } else if (next.wholesaler < WHOLESALER_LOW) {
    const cartons = WHOLESALER_FULL - next.wholesaler;
    next = say({ ...next, restock: { cartons, progress: 0 } }, "wholesaler", "restock", { cartons });
    next = say(next, "factory", "milkNeeded");
  }
  return next;
}

function moveOrders(state: CafeState): CafeState {
  const { raining } = conditions(state);
  let next = state;
  for (const order of state.orders) {
    let updated: MilkOrder | null = order;
    if (order.stage === "driving") {
      const progress = order.progress + (raining ? RAIN_SPEED : 1);
      if (progress >= DRIVE_TICKS) {
        const cost = order.cartons * CARTON_PRICE;
        updated = null;
        next = {
          ...next,
          batches: [
            ...next.batches,
            { cups: order.cartons * CUPS_PER_CARTON, expires: next.tick + SHELF_LIFE_TICKS },
          ],
          cash: next.cash - cost,
          milkCost: next.milkCost + cost,
        };
        next = say(next, "driver", "delivered", { cartons: order.cartons });
        next = say(next, "wholesaler", "paid", { cost });
      } else {
        updated = { ...order, progress };
      }
    } else if (order.stage === "preparing" && order.progress + 1 < PREPARE_TICKS) {
      updated = { ...order, progress: order.progress + 1 };
    } else if (next.wholesaler >= order.cartons) {
      updated = { ...order, stage: "driving", progress: 0 };
      next = say({ ...next, wholesaler: next.wholesaler - order.cartons }, "driver", "driving", { cartons: order.cartons });
    } else if (order.stage === "preparing") {
      updated = { ...order, stage: "waiting" };
      next = say(next, "wholesaler", "waiting");
    }
    next = {
      ...next,
      orders: next.orders.flatMap((item) => (item.id !== order.id ? [item] : updated ? [updated] : [])),
    };
  }
  return next;
}

function runEvents(state: CafeState): CafeState {
  const { day, step } = clock(state.tick);
  const { festival, rainDay } = weekEvents(state.seed);
  let next = state;
  if (day === festival[0] - 2 && step === 4) next = say(next, "neighbour", "festival", { day: festival[0] + 1 });
  if (day === rainDay && step === 0) next = say(next, "driver", "rain");
  if (state.tick === OFFICE_ASKS_AT) next = say({ ...next, office: "offered" }, "office", "officeAsk", { cups: OFFICE_CUPS });
  if (state.tick === OFFICE_DUE_AT) {
    if (next.office === "accepted") {
      const ready = cupsOf(next) >= OFFICE_CUPS;
      next = ready
        ? {
            ...next,
            batches: useMilk(next.batches, OFFICE_CUPS),
            cash: next.cash + OFFICE_CUPS * COFFEE_PRICE,
            sold: next.sold + OFFICE_CUPS,
          }
        : { ...next, missed: next.missed + OFFICE_CUPS };
      next = say(next, "office", ready ? "officeThanks" : "officeSad", { cups: OFFICE_CUPS });
    }
    next = { ...next, office: "closed" };
  }
  return next;
}

export function cafeReducer(state: CafeState, action: CafeAction): CafeState {
  if (action.type === "start") {
    return say({ ...initialState(action.seed, action.withSystem), phase: "running" }, "staff", "welcome", {
      cartons: START_CARTONS,
    });
  }
  if (state.phase !== "running") return state;

  switch (action.type) {
    case "order": {
      const cost = action.cartons * CARTON_PRICE;
      if (freeCash(state) < cost) return state;
      const order: MilkOrder = { id: state.nextId, cartons: action.cartons, stage: "preparing", progress: 0 };
      const next = { ...state, nextId: state.nextId + 1, orders: [...state.orders, order] };
      return say(say(next, "you", "order", { cartons: action.cartons }), "wholesaler", "orderAccepted", {
        cost,
        days: LEAD_DAYS,
      });
    }
    case "office":
      if (state.office !== "offered") return state;
      return say({ ...state, office: action.accept ? "accepted" : "closed" }, "you", action.accept ? "officeYes" : "officeNo");
    case "tick": {
      const next = sell(runEvents(moveOrders(runWholesaler(throwAwayOldMilk(state)))));
      const tick = state.tick + 1;
      return { ...next, tick, phase: tick >= TOTAL_TICKS ? "finished" : "running" };
    }
  }
}
