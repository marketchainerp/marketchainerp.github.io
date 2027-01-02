import type { CSSProperties } from "react";
import { clock, conditions, DRIVE_TICKS, RESTOCK_TICKS, stockCartons } from "../../lib/cafe-simulation";
import type { CafeState } from "../../lib/cafe-simulation";
import type { Dictionary } from "../../i18n/dictionaries";

type Point = readonly [x: number, y: number];

/** Wholesaler → down the hill → café. */
const deliveryRoad: Point[] = [[510, 203], [612, 203], [612, 427], [400, 427]];
const supplyRoad: Point[] = [[110, 203], [310, 203], [490, 203]];
const shirts = ["#e2725b", "#3b6ed6", "#f0b23e", "#4f9d69", "#8d6cc9"];

function along(road: Point[], fraction: number) {
  const lengths = road.slice(1).map(([x, y], i) => Math.hypot(x - road[i][0], y - road[i][1]));
  let left = Math.min(Math.max(fraction, 0), 1) * lengths.reduce((sum, length) => sum + length, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i]) {
      const [x1, y1] = road[i];
      const [x2, y2] = road[i + 1];
      const part = left / lengths[i];
      return { x: x1 + (x2 - x1) * part, y: y1 + (y2 - y1) * part, facingLeft: x2 < x1 };
    }
    left -= lengths[i];
  }
  const [x, y] = road[road.length - 1];
  return { x, y, facingLeft: false };
}

/**
 * The town as a picture. Decorative (aria-hidden): the panels and messages
 * around it carry the same information as text. Colours are fixed because it
 * is an illustration, the same in light and dark mode.
 */
export default function StreetScene({
  state,
  playing,
  tickMs,
  t,
}: {
  state: CafeState;
  playing: boolean;
  tickMs: number;
  t: Dictionary["simulation"];
}) {
  const { step, isOpen } = clock(state.tick);
  const { raining, festival } = conditions(state);
  const night = state.phase === "running" && !isOpen;
  const latest = state.recent[state.recent.length - 1];
  const milk = Math.min(stockCartons(state) / 80, 1);
  const glide: CSSProperties = { transition: `transform ${tickMs}ms linear` };

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl"
      style={{ "--tick": `${tickMs}ms`, "--play": playing ? "running" : "paused" } as CSSProperties}
    >
      <svg viewBox="0 0 640 480" className="block w-full select-none">
        {/* Sky */}
        <rect width="640" height="110" fill={raining ? "#a9b8c6" : "#bfe3f5"} />
        {!raining && (
          <circle r="17" cy="36" fill="#ffd45e" style={{ ...glide, transform: `translateX(${50 + Math.min(step, 12) * 45}px)` }} />
        )}
        <path d="M0 92 Q90 48 190 88 T400 80 T640 86 V130 H0 Z" fill="#8fbf8a" />
        <rect y="104" width="640" height="376" fill="#a9d18e" />

        {/* Rice fields */}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={24 + i * 110} y="256" width="100" height="30" rx="4" fill={i % 2 ? "#8cc26f" : "#c5d86d"} />
        ))}

        {/* Roads */}
        <path d="M0 203 H594 Q612 203 612 221 V409 Q612 427 594 427 H0" fill="none" stroke="#6f7680" strokeWidth="26" />
        <path d="M0 203 H594 Q612 203 612 221 V409 Q612 427 594 427 H0" fill="none" stroke="#f3f4f6" strokeWidth="1.5" strokeDasharray="10 10" />

        {/* Farm */}
        <path d="M66 186 V138 L102 110 L138 138 V186 Z" fill="#c8553d" />
        <path d="M60 141 L102 107 L144 141" fill="none" stroke="#7d3325" strokeWidth="6" strokeLinejoin="round" />
        <rect x="90" y="152" width="24" height="34" fill="#f6e7d2" />
        <Cow x={20} y={168} />
        <Cow x={154} y={164} />

        {/* Factory */}
        <rect x="348" y="96" width="14" height="60" fill="#8b95a5" />
        {state.restock &&
          [0, 1, 2].map((i) => (
            <circle key={i} cx="355" cy="90" r="8" fill="#ffffff" className="scene-smoke" style={{ animationDelay: `${i * 0.7}s` }} />
          ))}
        <path d="M252 186 V142 L280 124 V142 L308 124 V142 L336 124 V142 H372 V186 Z" fill="#dfe5ec" />
        <rect x="252" y="150" width="120" height="8" fill="#0d41a9" />
        {[264, 292, 320, 348].map((x) => <rect key={x} x={x} y="165" width="14" height="12" fill="#7fa6d6" />)}

        {/* Wholesaler: the boxes outside follow its real stock */}
        <path d="M446 186 V136 L510 112 L574 136 V186 Z" fill="#f0c27b" />
        <path d="M440 139 L510 111 L580 139" fill="none" stroke="#8a5a2b" strokeWidth="6" strokeLinejoin="round" />
        <rect x="484" y="150" width="52" height="36" fill="#8a5a2b" />
        {Array.from({ length: Math.ceil(Math.min(state.wholesaler, 240) / 40) }, (_, i) => (
          <rect key={i} x={487 + (i % 3) * 16} y={i < 3 ? 172 : 158} width="14" height="13" fill="#ffffff" stroke="#0d41a9" strokeWidth="1.5" />
        ))}

        {/* Homes */}
        <House x={24} wall="#f7d9c4" roof="#b5533c" />
        <House x={98} wall="#d9e4f5" roof="#46618c" />

        {/* Office */}
        <rect x="492" y="318" width="80" height="90" fill="#cfd8e6" />
        {[0, 1, 2].flatMap((row) =>
          [0, 1, 2].map((col) => (
            <rect key={`${row}${col}`} x={502 + col * 23} y={328 + row * 24} width="14" height="15" fill={night ? "#ffe08a" : "#5d86bd"} />
          )),
        )}

        {/* Café: the milk bar in the window is the real stock */}
        <rect x="288" y="326" width="112" height="82" fill="#fff4e3" />
        <rect x="288" y="316" width="112" height="14" fill="#5b3a29" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M${288 + i * 16} 330 h16 v12 a8 8 0 0 1 -16 0 Z`} fill={i % 2 ? "#ffffff" : "#0d41a9"} />
        ))}
        <rect x="298" y="362" width="30" height="46" fill="#5b3a29" />
        <rect x="340" y="360" width="50" height="32" fill={night ? "#4a5568" : "#bfe3f5"} stroke="#5b3a29" strokeWidth="2" />
        {state.withSystem && (
          <>
            <rect x="344" y="381" width="42" height="7" fill="#ffffff" />
            <rect x="344" y="381" width={42 * milk} height="7" fill={milk < 0.25 ? "#c23b34" : "#1a9e6b"} />
          </>
        )}
        <path d="M333 296 h20 v9 a10 9 0 0 1 -20 0 Z M353 298 h4 a4 4 0 0 1 0 8 h-4" fill="#ffffff" stroke="#5b3a29" strokeWidth="2" />
        {festival && (
          <g>
            <path d="M180 300 Q235 330 288 318" fill="none" stroke="#5b3a29" strokeWidth="1.5" />
            {["#e2725b", "#f0b23e", "#3b6ed6", "#4f9d69", "#8d6cc9"].map((color, i) => (
              <path key={color} d={`M${190 + i * 20} ${306 + Math.min(i, 3) * 4} h12 l-6 12 Z`} fill={color} />
            ))}
          </g>
        )}

        {/* People walking to the café: more people when it is busy */}
        {state.recent.flatMap(({ tick, sold, missed }) => {
          const people = Math.min(Math.ceil((sold + missed) / 5), 5);
          return Array.from({ length: people }, (_, i) => (
            <g key={`${tick}-${i}`} className="scene-walk" style={{ animationDelay: `calc(var(--tick) * ${i / people})` }}>
              <Person x={120} y={410 + (i % 2) * 3} shirt={shirts[(tick + i) % shirts.length]} umbrella={raining} />
            </g>
          ));
        })}

        {/* Milk going to the factory, then to the wholesaler */}
        {state.restock && (
          <Truck {...along(supplyRoad, state.restock.progress / RESTOCK_TICKS)} glide={glide} colour="#4f9d69" />
        )}
        {/* Deliveries to the café */}
        {state.orders.map((order) => (
          <Truck
            key={order.id}
            {...along(deliveryRoad, order.stage === "driving" ? order.progress / DRIVE_TICKS : 0)}
            glide={glide}
            colour="#0d41a9"
          />
        ))}

        {raining && (
          <g stroke="#e8f1fa" strokeWidth="2" strokeLinecap="round" className="scene-rain">
            {Array.from({ length: 60 }, (_, i) => (
              <line key={i} x1={(i * 83) % 660} y1={((i * 47) % 520) - 40} x2={((i * 83) % 660) - 5} y2={((i * 47) % 520) - 24} />
            ))}
          </g>
        )}

        <rect
          width="640"
          height="480"
          fill="#0b1a3a"
          style={{ opacity: night ? 0.5 : raining ? 0.12 : 0, transition: `opacity ${tickMs}ms linear` }}
        />

        {/* What just happened at the counter */}
        {latest && latest.sold > 0 && (
          <Bubble key={`s${latest.tick}`} x={latest.missed ? 318 : 344} text={`+$${latest.sold * 2}`} colour="#1a9e6b" />
        )}
        {latest && latest.missed > 0 && (
          <Bubble key={`m${latest.tick}`} x={latest.sold ? 392 : 344} text={`✕ ${latest.missed}`} colour="#c23b34" />
        )}
      </svg>

      {(
        [
          ["farm", 16, 49.5],
          ["factory", 48.7, 49.5],
          ["wholesaler", 79.7, 49.5],
          ["customers", 15.6, 95.5],
          ["cafe", 53.7, 95.5],
        ] as const
      ).map(([actor, left, top]) => (
        <span
          key={actor}
          style={{ left: `${left}%`, top: `${top}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#ffffff] px-2 py-0.5 text-[12px] font-semibold leading-snug text-[#0e1a2e] sm:px-2.5 sm:text-[14px]"
        >
          {t.actors[actor]}
        </span>
      ))}
    </div>
  );
}

function Cow({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M5 12 v9 M10 12 v9 M20 12 v9 M25 12 v9" stroke="#3c3c3c" strokeWidth="2.5" />
      <rect x="2" y="2" width="26" height="13" rx="6" fill="#ffffff" />
      <circle cx="11" cy="7" r="3.5" fill="#3c3c3c" />
      <circle cx="21" cy="10" r="2.5" fill="#3c3c3c" />
      <rect x="26" y="-2" width="9" height="9" rx="3" fill="#ffffff" />
      <circle cx="32" cy="2" r="1" fill="#3c3c3c" />
    </g>
  );
}

function House({ x, wall, roof }: { x: number; wall: string; roof: string }) {
  return (
    <g transform={`translate(${x} 336)`}>
      <rect x="6" y="28" width="52" height="44" fill={wall} />
      <path d="M0 30 L32 2 L64 30 Z" fill={roof} />
      <rect x="14" y="46" width="14" height="26" fill="#5b3a29" />
      <rect x="36" y="42" width="14" height="13" fill="#ffe9a8" />
    </g>
  );
}

function Person({ x, y, shirt, umbrella }: { x: number; y: number; shirt: string; umbrella: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-3 -9 V0 M3 -9 V0" stroke="#2b3445" strokeWidth="3" strokeLinecap="round" />
      <rect x="-5.5" y="-22" width="11" height="14" rx="4" fill={shirt} />
      <circle cy="-27" r="5" fill="#c98f65" />
      <path d="M-5 -28 a5 5 0 0 1 10 0 Z" fill="#2b2320" />
      {umbrella && <path d="M-12 -34 a12 10 0 0 1 24 0 Z M0 -34 V-20" fill="#c23b34" stroke="#7d241f" />}
    </g>
  );
}

function Truck({
  x,
  y,
  facingLeft,
  glide,
  colour,
}: {
  x: number;
  y: number;
  facingLeft: boolean;
  glide: CSSProperties;
  colour: string;
}) {
  return (
    <g style={{ ...glide, transform: `translate(${x}px, ${y}px)` }}>
      <g transform={`translate(0 4) scale(${facingLeft ? -1 : 1} 1)`}>
        <rect x="-24" y="-26" width="32" height="22" rx="2" fill="#ffffff" stroke={colour} strokeWidth="2.5" />
        <rect x="-19" y="-18" width="22" height="6" fill={colour} />
        <path d="M8 -19 h9 l7 8 v7 H8 Z" fill={colour} />
        <path d="M12 -16 h4 l4 5 h-8 Z" fill="#d9ecfa" />
        <circle cx="-14" cy="-3" r="5" fill="#22262e" />
        <circle cx="14" cy="-3" r="5" fill="#22262e" />
      </g>
    </g>
  );
}

function Bubble({ x, text, colour }: { x: number; text: string; colour: string }) {
  return (
    <g className="scene-rise">
      <rect x={x - 31} y="258" width="62" height="28" rx="14" fill={colour} />
      <text x={x} y="278" textAnchor="middle" fontSize="18" fontWeight="700" fill="#ffffff">
        {text}
      </text>
    </g>
  );
}
