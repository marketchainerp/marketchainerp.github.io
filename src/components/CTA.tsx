import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localeHref } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

export default function CTA({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).cta;
  return (
    <section id="get-started" className="relative overflow-hidden bg-navy-950 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-teal-500/15 blur-[160px]"
      />
      <div className="relative mx-auto max-w-content section-pad text-center">
        <h2 className="mx-auto max-w-[24ch] font-display text-[34px] font-bold leading-[1.15] tracking-tight text-white sm:text-[42px]">
          {t.title}
        </h2>
        <p className="mx-auto mt-5 max-w-[42ch] text-[16px] leading-relaxed text-ink-300">
          {t.subtitle}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={localeHref(locale, "/signup")}
            data-cta="cta_section"
            className="group flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-teal-400"
          >
            {t.startFree}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href={localeHref(locale, "/request-demo")}
            data-cta="cta_section"
            className="rounded-full border border-white/15 px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-white/5"
          >
            {t.guidedDemo}
          </Link>
        </div>
        <a
          href="#product"
          className="mt-5 inline-block text-[14px] font-medium text-ink-300 transition-colors hover:text-white"
        >
          {t.explore}
        </a>
      </div>
    </section>
  );
}
