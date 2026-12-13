import { Linkedin, Twitter, Facebook } from "lucide-react";

import { localeHref } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import type { Dictionary } from "../i18n/dictionaries";
import { fmt } from "../i18n/format";

type LinkKey = keyof Dictionary["footer"]["links"];
type ColumnKey = keyof Dictionary["footer"]["columns"];

const columns: { key: ColumnKey; links: { key: LinkKey; href: string }[] }[] = [
  {
    key: "product",
    links: [
      { key: "product", href: "/#product" },
      { key: "intelligence", href: "/#intelligence" },
      { key: "reports", href: "/#reports" },
      { key: "features", href: "/#features" },
      { key: "pricing", href: "/#pricing" },
      { key: "posPackages", href: "/pos-packages" },
      { key: "download", href: "/download" },
      { key: "proLicense", href: "/license/buy" },
    ],
  },
  {
    key: "company",
    links: [
      { key: "company", href: "#" },
      { key: "contact", href: "/request-demo" },
    ],
  },
  {
    key: "legal",
    links: [
      { key: "privacy", href: "#" },
      { key: "terms", href: "#" },
    ],
  },
];

export default function Footer({ locale = "en" }: { locale?: Locale }) {
  const t = getDictionary(locale).footer;
  return (
    <footer className="bg-navy-950 pt-16">
      <div className="mx-auto max-w-content section-pad">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[18px] font-bold text-white">
                MarketChain
              </span>
              <span className="text-xs font-medium text-teal-300">ERP</span>
            </div>
            <p className="mt-3 max-w-[30ch] text-[13.5px] leading-relaxed text-ink-500">
              {t.tagline}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <Twitter className="h-4 w-4 text-ink-500 transition-colors hover:text-white" />
              <Linkedin className="h-4 w-4 text-ink-500 transition-colors hover:text-white" />
              <Facebook className="h-4 w-4 text-ink-500 transition-colors hover:text-white" />
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.key}>
              <p className="text-[12.5px] font-medium text-ink-500">
                {t.columns[col.key]}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.key}>
                    <a
                      href={localeHref(locale, link.href)}
                      className="text-[13.5px] text-ink-300 transition-colors hover:text-white"
                    >
                      {t.links[link.key]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="py-6 text-center text-[12.5px] text-ink-500">
          {fmt(t.rights, { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}
