import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, KeyRound, Monitor } from "lucide-react";
import Footer from "../Footer";
import JsonLd from "../JsonLd";
import Navbar from "../Navbar";
import DocBlocks from "../docs/DocBlocks";
import { guideIcons } from "../docs/guideIcons";
import { guidePath } from "./DocsHomePage";
import type { DocPlan } from "../../content/docs/types";
import { checkGuides, docGuides, getGuide, guideCopy } from "../../content/docs";
import { pageMetadata } from "../../config/site";
import { breadcrumbJsonLd } from "../../config/structuredData";
import { localeHref } from "../../i18n/config";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { Rich, fmt } from "../../i18n/format";

export function docsGuideMetadata(locale: Locale, slug: string): Metadata {
  const guide = getGuide(slug);
  if (!guide) return {};
  const copy = guideCopy(guide, locale);
  return pageMetadata({ title: `${copy.title} | ${getDictionary(locale).breadcrumbs.docs}`, description: copy.description, path: guidePath(slug), locale });
}

/** Static params for app/(en)/docs/[slug] and app/km/docs/[slug]. */
export const docsGuideParams = () => docGuides.map((guide) => ({ slug: guide.slug }));

function EditionBadge({ locale }: { locale: Locale }) {
  return (
    <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-surface-line bg-surface-soft px-2.5 py-0.5 align-middle text-[12px] font-medium text-ink-500">
      <Monitor className="h-3 w-3" aria-hidden="true" />
      {getDictionary(locale).docs.edition.desktop}
    </span>
  );
}

const planNames = { STARTER: "Starter", STANDARD: "Standard" } as const;

function PlanBadge({ plan, locale }: { plan: DocPlan; locale: Locale }) {
  return (
    <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-teal-300 bg-teal-100 px-2.5 py-0.5 align-middle text-[12px] font-medium text-navy-950">
      <KeyRound className="h-3 w-3 text-teal-500" aria-hidden="true" />
      <span className="sr-only">{getDictionary(locale).docs.plan}: </span>
      {planNames[plan]}
    </span>
  );
}

export default function DocsGuidePage({ locale, slug }: { locale: Locale; slug: string }) {
  checkGuides();
  const guide = getGuide(slug);
  if (!guide) notFound();
  const dictionary = getDictionary(locale);
  const t = dictionary.docs;
  const copy = guideCopy(guide, locale);
  const Icon = guideIcons[guide.icon];
  const next = docGuides[(docGuides.indexOf(guide) + 1) % docGuides.length];
  const hasDesktopSections = copy.sections.some((section) => section.edition === "desktop");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: dictionary.breadcrumbs.home, path: localeHref(locale, "/") },
          { name: dictionary.breadcrumbs.docs, path: localeHref(locale, "/docs/") },
          { name: copy.title, path: localeHref(locale, guidePath(slug)) },
        ])}
      />
      <Navbar locale={locale} isHome={false} current="docs" />
      <main className="bg-surface-soft">
        <header className="bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-content section-pad">
            <Link href={localeHref(locale, "/docs/")} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-500 hover:text-navy-950">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t.allGuides}
            </Link>
            <div className="mt-6 flex items-start gap-4">
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-500 sm:flex">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h1 className="font-display text-[30px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">{copy.title}</h1>
                <p className="mt-3 max-w-[64ch] text-[16px] leading-relaxed text-ink-500">{copy.summary}</p>
                <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-ink-500">
                  <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" aria-hidden="true" />{fmt(t.minutes, { minutes: guide.minutes })}</span>
                  <span><span className="font-semibold text-ink-700">{t.forLabel}:</span> {copy.audience}</span>
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-content grid-cols-1 gap-10 py-10 section-pad lg:grid-cols-[250px_minmax(0,1fr)] lg:py-14">
          <nav aria-label={t.onThisPage} className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-[14px] font-semibold uppercase tracking-[0.08em] text-ink-500">{t.onThisPage}</p>
              <ol className="mt-4 space-y-1 border-l border-surface-line">
                {copy.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[15px] leading-relaxed text-ink-500 hover:border-teal-500 hover:text-navy-950">
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="min-w-0 space-y-6">
            <div className="rounded-xl2 border border-surface-line bg-white px-5 py-4 text-[14px] leading-relaxed text-ink-500 shadow-card">
              {hasDesktopSections && <p><Rich text={t.editionNote} strongClassName="font-semibold text-ink-700" /></p>}
              {t.menuNote && <p className={hasDesktopSections ? "mt-1" : ""}>{t.menuNote}</p>}
              <p className={hasDesktopSections || t.menuNote ? "mt-1" : ""}>
                <Rich text={t.planNote} strongClassName="font-semibold text-ink-700" />{" "}
                <Link href={localeHref(locale, "/#pricing")} className="font-semibold text-teal-500">{t.planLink}</Link>
              </p>
            </div>

            {copy.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 rounded-xl2 border border-surface-line bg-white p-6 shadow-card sm:p-8">
                <h2 className="font-display text-[21px] font-bold leading-snug text-navy-950 sm:text-[23px]">
                  {section.title}
                  {section.edition === "desktop" && <EditionBadge locale={locale} />}
                  {section.plan && <PlanBadge plan={section.plan} locale={locale} />}
                </h2>
                <DocBlocks blocks={section.blocks} locale={locale} />
              </section>
            ))}

            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href={localeHref(locale, guidePath(next.slug))}
                className="group rounded-xl2 border border-surface-line bg-white p-6 shadow-card transition-colors hover:border-teal-300"
              >
                <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">{t.nextGuide}</p>
                <p className="mt-2 inline-flex items-center gap-1 text-[17px] font-semibold text-navy-950">
                  {guideCopy(next, locale).title}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </p>
              </Link>
              <div className="rounded-xl2 border border-surface-line bg-white p-6 shadow-card">
                <p className="text-[16px] font-semibold text-navy-950">{t.helpTitle}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-ink-500">{t.helpText}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[14px] font-semibold">
                  <Link href={localeHref(locale, "/request-demo")} className="text-teal-500">{t.helpCta}</Link>
                  <Link href={localeHref(locale, "/download")} className="text-teal-500">{t.downloadCta}</Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
