import Link from "next/link";
import type { ReactNode } from "react";
import BrandLogo from "./BrandLogo";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { localeHref } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

/** Focused page shell (logo, language, theme toggle, back link) shared by non-landing pages. */
export default function StandalonePage({ children, locale = "en" }: { children: ReactNode; locale?: Locale }) {
  const t = getDictionary(locale);
  return (
    <main className="min-h-screen bg-surface-soft">
      <div className="mx-auto flex min-h-screen max-w-content flex-col section-pad py-6 sm:py-8">
        <header className="flex items-center justify-between">
          <Link href={localeHref(locale, "/")} className="flex shrink-0 items-center" aria-label={t.common.homeAria}>
            <BrandLogo className="h-9 w-auto sm:h-10" priority />
          </Link>
          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} />
            <ThemeToggle labels={{ light: t.theme.switchToLight, dark: t.theme.switchToDark }} />
            <Link
              href={localeHref(locale, "/#pricing")}
              className="hidden text-[14px] font-medium text-ink-500 transition-colors hover:text-navy-950 sm:inline"
            >
              {t.standalone.backToPricing}
            </Link>
          </div>
        </header>
        <div className="flex-1 py-10 sm:py-14">{children}</div>
      </div>
    </main>
  );
}

export function SectionCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-xl2 border border-surface-line bg-white p-6 shadow-card sm:p-8 ${className}`}>
      {children}
    </section>
  );
}
