"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import BrandLogo from "./BrandLogo";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { localeHref } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

const links = [
  { key: "product", href: "#product" },
  { key: "intelligence", href: "#intelligence" },
  { key: "features", href: "#features" },
  { key: "pricing", href: "#pricing" },
  { key: "posPackages", href: "/pos-packages" },
  { key: "docs", href: "/docs" },
] as const;

export default function Navbar({
  onboarding = false,
  locale = "en",
  allowLanguageSwitch = !onboarding,
  isHome = !onboarding,
  current,
}: {
  onboarding?: boolean;
  /** False on pages other than the home page: section links then lead back to the home page. */
  isHome?: boolean;
  /** Link to mark as the current page. */
  current?: (typeof links)[number]["key"];
  locale?: Locale;
  /** Off on onboarding steps after signup: switching reloads the page and drops the in-memory password. */
  allowLanguageSwitch?: boolean;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const t = getDictionary(locale);
  const home = localeHref(locale, "/");
  const navHref = (href: string) =>
    !isHome && href.startsWith("#") ? `${home}${href}` : localeHref(locale, href);
  const themeLabels = { light: t.theme.switchToLight, dark: t.theme.switchToDark };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-surface-line bg-surface/90 backdrop-blur-md"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-content items-center justify-between section-pad py-4">
        <a href={isHome ? "#top" : home} className="flex shrink-0 items-center" aria-label={t.common.homeAria}>
          <BrandLogo className="h-9 w-auto sm:h-10" priority />
        </a>

        <div className="hidden items-center gap-5 md:flex lg:gap-8">
          {links.map((link) => (
            <a
              key={link.key}
              href={navHref(link.href)}
              aria-current={current === link.key ? "page" : undefined}
              className={`text-[14.5px] font-medium transition-colors hover:text-navy-950 ${
                current === link.key ? "text-navy-950" : "text-ink-700"
              }`}
            >
              {t.nav.links[link.key]}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {allowLanguageSwitch && <LanguageSwitcher locale={locale} />}
          <ThemeToggle labels={themeLabels} />
          {onboarding ? (
            <Link
              href={home}
              className="rounded-full border border-surface-line px-4 py-2 text-[14.5px] font-medium text-ink-700 transition-colors hover:bg-surface-soft"
            >
              {t.nav.backToSite}
            </Link>
          ) : (
            <>
              <Link
                href={localeHref(locale, "/signup")}
                data-cta="navbar" data-cta-name="sign_in"
                className="text-[14.5px] font-medium text-ink-700 transition-colors hover:text-navy-950"
              >
                {t.nav.signIn}
              </Link>
              <Link
                href={localeHref(locale, "/signup")}
                data-cta="navbar" data-cta-name="start_free"
                className="group flex items-center gap-1.5 rounded-full bg-navy-950 px-4 py-2 text-[14.5px] font-medium text-white transition-colors hover:bg-navy-800"
              >
                {t.nav.startFree}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </>
          )}
        </div>

        <button
          className="p-2 text-navy-950 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={t.nav.toggleMenu}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-surface-line bg-surface px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.key}
                href={navHref(link.href)}
                aria-current={current === link.key ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="text-[15px] font-medium text-ink-700"
              >
                {t.nav.links[link.key]}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3 border-t border-surface-line pt-4">
              {allowLanguageSwitch && (
                <div className="flex items-center justify-between">
                  <span className="text-[15px] font-medium text-ink-700">{t.language.label}</span>
                  <LanguageSwitcher locale={locale} />
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-ink-700">{t.theme.label}</span>
                <ThemeToggle labels={themeLabels} />
              </div>
              {onboarding ? (
                <Link href={home} className="text-[15px] font-medium text-ink-700">
                  {t.nav.backToSite}
                </Link>
              ) : (
                <>
                  <Link href={localeHref(locale, "/signup")} data-cta="navbar" data-cta-name="sign_in" className="text-[15px] font-medium text-ink-700">
                    {t.nav.signIn}
                  </Link>
                  <Link
                    href={localeHref(locale, "/signup")}
                    data-cta="navbar" data-cta-name="start_free"
                    className="rounded-full bg-navy-950 px-4 py-2.5 text-center text-[15px] font-medium text-white"
                  >
                    {t.nav.startFree}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
