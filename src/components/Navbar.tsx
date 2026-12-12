"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import BrandLogo from "./BrandLogo";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Product", href: "#product" },
  { label: "Intelligence", href: "#intelligence" },
  { label: "Reports", href: "#reports" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Download", href: "/download" },
];

export default function Navbar({ onboarding = false }: { onboarding?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navHref = (href: string) => (onboarding && href.startsWith("#") ? `/${href}` : href);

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
        <a href={onboarding ? "/" : "#top"} className="flex shrink-0 items-center" aria-label="MarketChain home">
          <BrandLogo className="h-9 w-auto sm:h-10" priority />
        </a>

        <div className="hidden items-center gap-5 md:flex lg:gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={navHref(link.href)}
              className="text-[14.5px] font-medium text-ink-700 transition-colors hover:text-navy-950"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {onboarding ? (
            <Link
              href="/"
              className="rounded-full border border-surface-line px-4 py-2 text-[14.5px] font-medium text-ink-700 transition-colors hover:bg-surface-soft"
            >
              Back to site
            </Link>
          ) : (
            <>
              <Link
                href="/signup"
                className="text-[14.5px] font-medium text-ink-700 transition-colors hover:text-navy-950"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="group flex items-center gap-1.5 rounded-full bg-navy-950 px-4 py-2 text-[14.5px] font-medium text-white transition-colors hover:bg-navy-800"
              >
                Start free
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </>
          )}
        </div>

        <button
          className="p-2 text-navy-950 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-surface-line bg-surface px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={navHref(link.href)}
                onClick={() => setOpen(false)}
                className="text-[15px] font-medium text-ink-700"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3 border-t border-surface-line pt-4">
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium text-ink-700">
                  Theme
                </span>
                <ThemeToggle />
              </div>
              {onboarding ? (
                <Link href="/" className="text-[15px] font-medium text-ink-700">
                  Back to site
                </Link>
              ) : (
                <>
                  <Link href="/signup" className="text-[15px] font-medium text-ink-700">
                    Sign in
                  </Link>
                  <Link
                    href="/signup"
                    className="rounded-full bg-navy-950 px-4 py-2.5 text-center text-[15px] font-medium text-white"
                  >
                    Start free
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
