/**
 * MarketChain POS packages: hardware bundles sold with MarketChain software.
 *
 * Structure and prices live here; names and descriptions live in the
 * dictionaries (`posPackages.packages[code]`), so both languages stay in step.
 *
 * TODO before launch: the "from" prices below are placeholder estimates, not
 * supplier quotes. Replace them with confirmed prices in USD.
 */

export type PosPackageCode = "STARTER_KIT" | "SHOP" | "MART";

export type HardwareItem =
  | "touchPos"
  | "dualScreenPos"
  | "receiptPrinter"
  | "cashDrawer"
  | "barcodeScanner"
  | "qrScanner"
  | "labelPrinter";

export type PosPackage = {
  code: PosPackageCode;
  /** Lowest hardware price in USD. Software is priced separately (see pricing.ts). */
  hardwarePriceFrom: number;
  hardware: HardwareItem[];
  /** Temporary photo under /public; packages without one show an icon. */
  image?: string;
  featured?: boolean;
};

export const posPackages: PosPackage[] = [
  {
    code: "STARTER_KIT",
    hardwarePriceFrom: 109,
    hardware: ["receiptPrinter", "cashDrawer", "barcodeScanner"],
    image: "/pos-packages/macbook-pos-screen.webp",
  },
  {
    code: "SHOP",
    hardwarePriceFrom: 429,
    hardware: ["touchPos", "receiptPrinter", "cashDrawer", "barcodeScanner"],
    image: "/pos-packages/pos-single-screen-pos.webp",
    featured: true,
  },
  {
    code: "MART",
    hardwarePriceFrom: 749,
    hardware: ["dualScreenPos", "qrScanner", "receiptPrinter", "cashDrawer", "labelPrinter"],
    image: "/pos-packages/pos-mart-set-pos.webp",
  },
];

/** Photo shown beside the page heading. */
export const posPackagesHeroImage = "/pos-packages/H094d14a4f2bd4ecb8ecdcd01f1a9cdabJ.jpg_960x960q80.avif";
