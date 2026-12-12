"use client";

import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { localeMeta, switchLocaleHref } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { fmt } from "../i18n/format";

/**
 * Links to the same page in the other language. A plain <a> (not next/link)
 * because each language has its own root layout, which needs a full page load.
 */
export default function LanguageSwitcher({ locale, className = "" }: { locale: Locale; className?: string }) {
  const pathname = usePathname() ?? "/";
  const target: Locale = locale === "en" ? "km" : "en";
  const t = getDictionary(locale).language;
  const targetLabel = localeMeta[target].label;

  return (
    <a
      href={switchLocaleHref(pathname, target)}
      hrefLang={localeMeta[target].htmlLang}
      lang={localeMeta[target].htmlLang}
      aria-label={fmt(t.switchTo, { language: targetLabel })}
      title={fmt(t.switchTo, { language: targetLabel })}
      className={`flex h-9 items-center gap-1.5 rounded-full border border-surface-line bg-surface px-3 text-[13.5px] font-medium text-ink-700 transition-colors hover:bg-surface-soft hover:text-navy-950 ${className}`}
    >
      <Languages className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
      {target === "en" ? "EN" : targetLabel}
    </a>
  );
}
