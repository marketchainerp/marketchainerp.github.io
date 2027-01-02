import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "../Footer";
import JsonLd from "../JsonLd";
import Navbar from "../Navbar";
import SimulationTabs from "../simulation/SimulationTabs";
import { pageMetadata } from "../../config/site";
import { breadcrumbJsonLd } from "../../config/structuredData";
import { localeHref } from "../../i18n/config";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export function simulationMetadata(locale: Locale): Metadata {
  return pageMetadata({ ...getDictionary(locale).pages.simulation, path: "/simulation/", locale });
}

export default function SimulationPage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.simulation;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dictionary.breadcrumbs.home, path: localeHref(locale, "/") },
          { name: dictionary.breadcrumbs.simulation, path: localeHref(locale, "/simulation/") },
        ])}
      />
      <Navbar locale={locale} isHome={false} />
      <main>
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-content section-pad">
            <h1 className="max-w-[24ch] font-display text-[34px] font-bold leading-[1.1] tracking-tight text-navy-950 sm:text-[46px]">
              {t.title}
            </h1>
            <p className="mt-4 max-w-[64ch] text-[16.5px] leading-relaxed text-ink-500">{t.subtitle}</p>
            <div className="mt-8">
              <SimulationTabs t={t} />
            </div>
          </div>
        </section>

        <section className="bg-navy-950 py-16 sm:py-20">
          <div className="mx-auto max-w-content section-pad text-center">
            <h2 className="font-display text-[28px] font-bold leading-[1.2] tracking-tight text-white sm:text-[34px]">
              {t.cta.title}
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-[15.5px] leading-relaxed text-ink-300">{t.cta.text}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={localeHref(locale, "/signup")}
                data-cta="simulation"
                className="group inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-teal-400"
              >
                {t.cta.start}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href={localeHref(locale, "/request-demo")}
                data-cta="simulation"
                className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white/50"
              >
                {t.cta.demo}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
