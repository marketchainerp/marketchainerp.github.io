import { ExternalLink, Smartphone } from "lucide-react";
import { phoneAppUrl } from "../config/downloads";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

/** MC Shop, the app that runs a shop on one phone. Computers show a QR code to scan; phones only need the button. */
export default function PhoneAppCard({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).phoneApp;

  return (
    <div
      id="phone"
      className="flex scroll-mt-28 flex-col gap-5 rounded-xl border border-surface-line p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <div className="flex items-center gap-3">
          <Smartphone className="h-5 w-5 shrink-0 text-teal-500" aria-hidden="true" />
          <div>
            <h2 className="text-[15px] font-semibold text-navy-950">{t.title}</h2>
            <p className="text-[13px] text-ink-500">{t.text}</p>
          </div>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-ink-500">{t.needs}</p>
        <a
          href={phoneAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-surface-line px-5 py-2.5 text-[14px] font-semibold text-navy-950 transition-colors hover:border-teal-500 sm:w-auto"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          {t.open}
        </a>
      </div>
      <figure className="hidden shrink-0 text-center sm:block">
        {/* Made for phoneAppUrl. Make a new picture if that address ever changes. */}
        <img
          src="/mc-shop-qr.svg"
          alt={t.qrAlt}
          width={148}
          height={148}
          className="rounded-lg border border-surface-line bg-white"
        />
        <figcaption className="mt-2 text-[12.5px] text-ink-500">{t.scan}</figcaption>
      </figure>
    </div>
  );
}
