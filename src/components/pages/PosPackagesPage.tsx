import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  GraduationCap,
  Headphones,
  Laptop,
  Package,
  Truck,
  Wrench,
} from "lucide-react";
import Footer from "../Footer";
import JsonLd from "../JsonLd";
import Navbar from "../Navbar";
import { posPackages, posPackagesHeroImage } from "../../config/posPackages";
import type { PosPackage } from "../../config/posPackages";
import { pricingPlans } from "../../config/pricing";
import type { PlanCode } from "../../config/pricing";
import { pageMetadata } from "../../config/site";
import { breadcrumbJsonLd } from "../../config/structuredData";
import { localeHref } from "../../i18n/config";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import type { Dictionary } from "../../i18n/dictionaries";
import { fmt } from "../../i18n/format";

type Copy = Dictionary["posPackages"];

export function posPackagesMetadata(locale: Locale): Metadata {
  return pageMetadata({ ...getDictionary(locale).pages.posPackages, path: "/pos-packages/", locale });
}

const planPrice = (code: PlanCode) => `$${pricingPlans.find((plan) => plan.code === code)?.price.oneTime ?? 0}`;

const serviceIcons = {
  delivery: Truck,
  setup: Wrench,
  training: GraduationCap,
  support: Headphones,
} as const;

/** Product photos have white backgrounds, so they sit on a white tile in both themes. */
const photoTile = "flex items-center justify-center rounded-xl bg-[#ffffff]";

export default function PosPackagesPage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.posPackages;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dictionary.breadcrumbs.home, path: localeHref(locale, "/") },
          { name: dictionary.breadcrumbs.posPackages, path: localeHref(locale, "/pos-packages/") },
        ])}
      />
      <Navbar locale={locale} isHome={false} current="posPackages" />
      <main>
        {/* Hero */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-content items-center gap-10 section-pad lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">{t.eyebrow}</p>
              <h1 className="mt-3 font-display text-[34px] font-bold leading-[1.1] tracking-tight text-navy-950 sm:text-[46px]">
                {t.title}
              </h1>
              <p className="mt-4 max-w-[52ch] text-[16.5px] leading-relaxed text-ink-500">{t.subtitle}</p>
              <a
                href="#packages"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-navy-950 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800"
              >
                {t.choose}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
            <div className={`${photoTile} aspect-[4/3] p-6 shadow-card`}>
              <Image
                src={posPackagesHeroImage}
                alt={t.heroImageAlt}
                width={960}
                height={960}
                priority
                className="h-full w-auto object-contain"
              />
            </div>
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className="scroll-mt-20 bg-surface-soft py-16 sm:py-20">
          <div className="mx-auto max-w-content section-pad">
            <div className="mx-auto grid max-w-[1040px] gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posPackages.map((item) => (
                <PackageCard key={item.code} item={item} t={t} locale={locale} />
              ))}
            </div>
            <p className="mt-6 text-center text-[13px] text-ink-500">{t.priceNote}</p>

            {/* Starting with your own computer needs no package. */}
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl2 border border-surface-line bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal-100">
                  <Laptop className="h-5 w-5 text-navy-950" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-[18px] font-bold text-navy-950">{t.ownDevice.title}</h2>
                  <p className="mt-1 max-w-[60ch] text-[14px] leading-relaxed text-ink-500">{t.ownDevice.text}</p>
                </div>
              </div>
              <Link
                href={localeHref(locale, "/download")}
                data-cta="pos_packages"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-surface-line px-5 py-2.5 text-[14px] font-semibold text-navy-950 transition-colors hover:border-teal-500"
              >
                {t.ownDevice.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Software */}
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-content section-pad">
            <div className="mx-auto max-w-[52ch] text-center">
              <h2 className="font-display text-[28px] font-bold leading-[1.2] tracking-tight text-navy-950 sm:text-[34px]">
                {t.software.title}
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-500">{t.software.subtitle}</p>
            </div>
            <div className="mx-auto mt-10 grid max-w-[1120px] gap-6 md:grid-cols-3">
              <SoftwareCard copy={t.software.free} price={t.software.free.price} href={localeHref(locale, "/download")} />
              <SoftwareCard
                copy={t.software.starter}
                price={fmt(t.software.starter.price, { price: planPrice("STARTER") })}
                href={localeHref(locale, "/license/buy")}
              />
              <SoftwareCard
                copy={t.software.standard}
                price={fmt(t.software.standard.price, { price: planPrice("STANDARD") })}
                href={localeHref(locale, "/license/buy")}
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-surface-soft py-16 sm:py-20">
          <div className="mx-auto max-w-content section-pad">
            <h2 className="text-center font-display text-[28px] font-bold leading-[1.2] tracking-tight text-navy-950 sm:text-[34px]">
              {t.services.title}
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {(Object.keys(serviceIcons) as (keyof typeof serviceIcons)[]).map((key) => {
                const Icon = serviceIcons[key];
                return (
                  <div key={key} className="rounded-xl2 border border-surface-line bg-white p-6 shadow-card">
                    <Icon className="h-5 w-5 text-teal-500" aria-hidden="true" />
                    <p className="mt-3 text-[15px] font-semibold text-navy-950">{t.services.items[key].title}</p>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-ink-500">{t.services.items[key].text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-navy-950 py-16 sm:py-20">
          <div className="mx-auto max-w-content section-pad text-center">
            <h2 className="font-display text-[28px] font-bold leading-[1.2] tracking-tight text-white sm:text-[34px]">
              {t.cta.title}
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-[15.5px] leading-relaxed text-ink-300">{t.cta.text}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={localeHref(locale, "/request-demo")}
                data-cta="pos_packages"
                className="group inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-teal-400"
              >
                {t.cta.contact}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link
                href={localeHref(locale, "/#pricing")}
                data-cta="pos_packages"
                className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:border-white/50"
              >
                {t.cta.pricing}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}

function PackageCard({ item, t, locale }: { item: PosPackage; t: Copy; locale: Locale }) {
  const copy = t.packages[item.code];

  return (
    <article
      className={`relative flex flex-col rounded-xl2 border bg-white p-6 ${
        item.featured ? "border-teal-500 shadow-panel" : "border-surface-line shadow-card"
      }`}
    >
      {item.featured && (
        <span className="absolute -top-3 left-6 z-10 rounded-full bg-teal-500 px-3 py-1 text-[12px] font-semibold text-white">
          {t.recommended}
        </span>
      )}

      <div className={`${photoTile} aspect-[4/3] overflow-hidden`}>
        {item.image ? (
          <Image src={item.image} alt={copy.name} width={960} height={960} className="h-full w-auto object-contain" />
        ) : (
          <Package className="h-14 w-14 text-ink-300" strokeWidth={1.25} aria-hidden="true" />
        )}
      </div>

      <h2 className="mt-5 font-display text-[20px] font-bold text-navy-950">{copy.name}</h2>
      <p className="mt-1 text-[13px] font-medium text-teal-500">{copy.fit}</p>
      <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{copy.description}</p>

      <div className="mt-5">
        <p className="text-[12.5px] font-medium text-ink-500">{t.hardwareFrom}</p>
        <p className="font-display text-[34px] font-bold leading-tight text-navy-950">${item.hardwarePriceFrom}</p>
      </div>

      <p className="mt-5 text-[12.5px] font-semibold text-navy-950">{t.included}</p>
      <ul className="mt-2 flex-1 space-y-2">
        {item.hardware.map((hardware) => (
          <li key={hardware} className="flex gap-2.5 text-[14px] leading-snug text-ink-700">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
            {t.hardware[hardware]}
          </li>
        ))}
      </ul>

      <p className="mt-5 border-t border-surface-line pt-4 text-[13px] leading-relaxed text-ink-500">
        <span className="font-semibold text-navy-950">{t.softwareLabel}:</span>{" "}
        {fmt(t.softwareValue, { starter: planPrice("STARTER"), standard: planPrice("STANDARD") })}
      </p>

      <div className="mt-5">
        <Link
            href={localeHref(locale, "/request-demo")}
            data-cta="pos_packages"
            className={`group flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[14.5px] font-semibold transition-colors ${
              item.featured ? "bg-teal-500 text-white hover:bg-teal-400" : "bg-navy-950 text-white hover:bg-navy-800"
            }`}
          >
            {t.ask}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function SoftwareCard({
  copy,
  price,
  href,
}: {
  copy: { name: string; text: string; cta: string };
  price: string;
  href: string;
}) {
  return (
    <div className="flex flex-col rounded-xl2 border border-surface-line bg-white p-6 shadow-card sm:p-8">
      <h3 className="font-display text-[20px] font-bold text-navy-950">{copy.name}</h3>
      <p className="mt-2 font-display text-[24px] font-bold text-teal-500">{price}</p>
      <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-500">{copy.text}</p>
      <Link
        href={href}
        data-cta="pos_packages"
        className="group mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy-950 hover:text-teal-500"
      >
        {copy.cta}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  );
}
