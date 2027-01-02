/**
 * Setup guides (/docs/). Each guide is written once per locale with the same sections and screenshots, so the
 * English and Khmer pages always match; `checkGuides` in ./index.ts fails the build when they drift apart.
 *
 * Text may use **bold**. Menu names are kept in English in every locale because the app shows them in English.
 */

/** Which MarketChain app a section applies to. Untagged sections apply to both. */
export type DocEdition = "desktop" | "cloud";

/** The offline plan a desktop feature starts at. No plan means it works on Free. Must match the desktop app's locks. */
export type DocPlan = "STARTER" | "STANDARD";

export type DocBlock =
  /** A paragraph. */
  | { type: "p"; text: string }
  /** Numbered steps to follow in order. */
  | { type: "steps"; items: string[] }
  /** Bullet points. */
  | { type: "list"; items: string[] }
  /** Where to click in the app, e.g. "System Setting › General". */
  | { type: "path"; text: string }
  /**
   * A screenshot. The file is public/docs/images/<id>.(webp|png|jpg) (or <id>.km.* for a Khmer-only image);
   * until it exists a placeholder shows what to capture.
   */
  | { type: "image"; id: string; alt: string; capture: string }
  | { type: "tip"; text: string }
  | { type: "warning"; text: string }
  /** Which plan part of the section needs, when `plan` does not cover the whole section. */
  | { type: "plan"; text: string }
  /** A small table, e.g. example items. */
  | { type: "table"; head: string[]; rows: string[][] };

export type DocSection = {
  /** Anchor on the page; the same in every locale. */
  id: string;
  title: string;
  edition?: DocEdition;
  /** Set when the whole section needs this plan. */
  plan?: DocPlan;
  blocks: DocBlock[];
};

export type DocGuideCopy = {
  title: string;
  /** One line under the title and on the guide card. */
  summary: string;
  /** Search result description. */
  description: string;
  /** Business types this guide is for, as shown on the card. */
  audience: string;
  sections: DocSection[];
};

export type DocGuide = {
  slug: string;
  /** Lucide icon name, mapped in components/docs/guideIcons.ts. */
  icon: "rocket" | "coffee" | "smartphone" | "shirt" | "shopping-basket";
  /** Shown first on the docs home, before the business playbooks. */
  start?: boolean;
  minutes: number;
  en: DocGuideCopy;
  km: DocGuideCopy;
};
