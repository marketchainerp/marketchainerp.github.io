import Link from "next/link";
import { ArrowRight, Check, Cloud, HardDrive, KeyRound, ShieldCheck, Wallet, WifiOff } from "lucide-react";

import { localeHref } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

const offlineReasons = [
  { key: "offline", icon: WifiOff },
  { key: "data", icon: ShieldCheck },
  { key: "fee", icon: Wallet },
  { key: "upgrade", icon: KeyRound },
] as const;

const options = [
  { key: "local", icon: HardDrive, href: "/download", featured: true },
  { key: "cloud", icon: Cloud, href: "/signup", featured: false },
] as const;

export default function RunYourWay({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).runYourWay;
  return (
    <section id="run-your-way" className="bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto max-w-content section-pad">
        <div className="max-w-[44ch]">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-300">{t.eyebrow}</p>
          <h2 className="mt-3 font-display text-[32px] font-bold leading-[1.15] tracking-tight text-white sm:text-[38px]">
            {t.title}
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink-300">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl2 border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {offlineReasons.map(({ key, icon: Icon }) => (
            <div key={key} className="bg-navy-950 p-6">
              <Icon className="h-5 w-5 text-teal-300" aria-hidden="true" />
              <p className="mt-4 text-[15px] font-semibold text-white">{t.reasons[key].title}</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-300">{t.reasons[key].text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {options.map(({ key, icon: Icon, href, featured }) => {
            const { eyebrow, title, text, points, cta } = t.options[key];
            return (
            <div
              key={key}
              className={`flex flex-col rounded-xl2 p-7 ${
                featured ? "border-2 border-teal-500 bg-navy-900" : "border border-white/10 bg-navy-900/60"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
                  <Icon className="h-5 w-5 text-teal-300" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12.5px] font-medium uppercase tracking-wide text-ink-500">{eyebrow}</p>
                  <p className="font-display text-[19px] font-bold text-white">{title}</p>
                </div>
              </div>
              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-300">{text}</p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {points.map((point) => (
                  <li key={point} className="flex gap-3 text-[14px] text-ink-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={localeHref(locale, href)}
                  className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14.5px] font-semibold transition-colors ${
                    featured
                      ? "bg-teal-500 text-white hover:bg-teal-400"
                      : "border border-white/20 text-white hover:bg-white/5"
                  }`}
                >
                  {cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <a href="#pricing" className="text-[14px] font-medium text-ink-300 transition-colors hover:text-white">
                  {t.seePricing}
                </a>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
