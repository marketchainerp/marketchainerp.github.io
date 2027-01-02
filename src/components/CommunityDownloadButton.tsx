"use client";

import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { downloadFor } from "../config/downloads";
import { usePlatform } from "../hooks/usePlatform";
import { localeHref } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";
import { fmt } from "../i18n/format";

/**
 * Primary "Free Community Edition" button.
 * Links straight to the installer for the visitor's OS when one is published,
 * otherwise to /download (other platforms, coming-soon sign-up).
 */
export default function CommunityDownloadButton({ locale = "en" }: { locale?: Locale }) {
  const platform = usePlatform();
  const download = platform ? downloadFor(platform) : null;
  const t = getDictionary(locale).downloadButton;

  let detail = t.allPlatforms;
  if (download) {
    const values = { name: download.name, fileType: download.fileType };
    detail = download.url ? fmt(t.forPlatform, values) : fmt(t.comingSoon, values);
  } else if (platform === "MOBILE") {
    detail = t.mobile;
  }

  const className =
    "group flex items-center gap-3 rounded-full bg-teal-500 py-2.5 pl-5 pr-6 text-white transition-colors hover:bg-teal-400";
  const content = (
    <>
      {download?.url ? (
        <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
      ) : null}
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[15px] font-semibold">{t.title}</span>
        <span className="text-[12px] font-medium text-white/80" aria-live="polite">
          {detail}
        </span>
      </span>
      {!download?.url && (
        <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      )}
    </>
  );

  if (download?.url) {
    return (
      <a
        href={download.url}
        download
        data-download={download.platform.toLowerCase()}
        data-cta="hero"
        rel="noopener"
        aria-label={fmt(t.ariaLabel, {
          name: download.name,
          description: download.fileDescription,
          fileType: download.fileType,
        })}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={localeHref(locale, "/download")} data-cta="hero" data-cta-name="community_download" className={className}>
      {content}
    </Link>
  );
}
