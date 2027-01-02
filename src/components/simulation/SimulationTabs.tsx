"use client";

import { useState } from "react";
import type { Dictionary } from "../../i18n/dictionaries";
import CafeWeek from "./CafeWeek";
import SupplyChainSimulation from "./SupplyChainSimulation";

const tabs = ["live", "story"] as const;

/** Receives only the simulation copy so the full dictionaries stay out of the bundle. */
export default function SimulationTabs({ t }: { t: Dictionary["simulation"] }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("live");
  return (
    <div>
      <div role="group" aria-label={t.tabs.label} className="inline-flex flex-wrap gap-1 rounded-full border border-surface-line bg-surface-soft p-1">
        {tabs.map((code) => (
          <button
            key={code}
            type="button"
            aria-pressed={tab === code}
            onClick={() => setTab(code)}
            className={`min-h-[44px] rounded-full px-5 py-2 text-[15px] font-semibold transition-colors ${
              tab === code ? "bg-teal-500 text-white" : "text-ink-700 hover:text-navy-950"
            }`}
          >
            {t.tabs[code]}
          </button>
        ))}
      </div>
      <div className="mt-6">{tab === "live" ? <CafeWeek t={t} /> : <SupplyChainSimulation t={t} />}</div>
    </div>
  );
}
