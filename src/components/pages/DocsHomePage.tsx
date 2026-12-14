import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, HelpCircle } from "lucide-react";
import Footer from "../Footer";
import JsonLd from "../JsonLd";
import Navbar from "../Navbar";
import { guideIcons } from "../docs/guideIcons";
import { checkGuides, docGuides, guideCopy } from "../../content/docs";
import type { DocGuide } from "../../content/docs/types";
import { pageMetadata } from "../../config/site";
import { breadcrumbJsonLd } from "../../config/structuredData";
import { localeHref } from "../../i18n/config";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { fmt } from "../../i18n/format";

export function docsHomeMetadata(locale: Locale): Metadata {
  return pageMetadata({ ...getDictionary(locale).pages.docs, path: "/docs/", locale });
}

export const guidePath = (slug: string) => `/docs/${slug}/`;

function GuideCard({ guide, locale, featured = false }: { guide: DocGuide; locale: Locale; featured?: boolean }) {
  const t = getDictionary(locale).docs;
  const copy = guideCopy(guide, locale);
  const Icon = guideIcons[guide.icon];
  return (
    <Link
      href={localeHref(locale, guidePath(guide.slug))}
      className={`group flex h-full flex-col rounded-xl2 border bg-white p-6 shadow-card transition-colors hover:border-teal-300 ${
        featured ? "border-teal-300/60 sm:flex-row sm:items-center sm:gap-6 sm:p-8" : "border-surface-line"
      }`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-500">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="mt-4 flex flex-1 flex-col sm:mt-0">
        {featured && <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">{t.startHere}</p>}
        <h3 className={`font-display font-bold text-navy-950 ${featured ? "mt-1 text-[22px]" : "mt-0 text-[18px]"}`}>{copy.title}</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-ink-500">{copy.summary}</p>
        <p className="mt-3 text-[13px] text-ink-500">
          <span className="font-semibold text-ink-700">{t.forLabel}:</span> {copy.audience}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4 text-[13px]">
          <span className="inline-flex items-center gap-1.5 text-ink-500">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {fmt(t.minutes, { minutes: guide.minutes })}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-teal-500">
            {t.readGuide}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function DocsHomePage({ locale }: { locale: Locale }) {
  checkGuides();
  const dictionary = getDictionary(locale);
  const t = dictionary.docs;
  const start = docGuides.filter((guide) => guide.start);
  const playbooks = docGuides.filter((guide) => !guide.start);
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dictionary.breadcrumbs.home, path: localeHref(locale, "/") },
          { name: dictionary.breadcrumbs.docs, path: localeHref(locale, "/docs/") },
        ])}
      />
      <Navbar locale={locale} isHome={false} current="docs" />
      <main className="bg-surface-soft">
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-content section-pad">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">{t.eyebrow}</p>
            <h1 className="mt-3 max-w-[22ch] font-display text-[32px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[42px]">{t.title}</h1>
            <p className="mt-4 max-w-[62ch] text-[16px] leading-relaxed text-ink-500">{t.subtitle}</p>
          </div>
        </section>

        <section className="py-12 sm:py-14">
          <div className="mx-auto max-w-content space-y-12 section-pad">
            <div className="space-y-4">
              {start.map((guide) => <GuideCard key={guide.slug} guide={guide} locale={locale} featured />)}
            </div>

            <div>
              <h2 className="font-display text-[24px] font-bold text-navy-950">{t.playbooksTitle}</h2>
              <p className="mt-2 text-[15px] text-ink-500">{t.playbooksSubtitle}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {playbooks.map((guide) => <GuideCard key={guide.slug} guide={guide} locale={locale} />)}
              </div>
            </div>

            <div className="flex gap-4 rounded-xl2 border border-surface-line bg-white p-6 shadow-card">
              <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" aria-hidden="true" />
              <div>
                <p className="text-[15px] font-semibold text-navy-950">{t.otherTypesTitle}</p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-ink-500">{t.otherTypesText}</p>
                <Link href={localeHref(locale, "/request-demo")} className="mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-teal-500">
                  {t.helpCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
