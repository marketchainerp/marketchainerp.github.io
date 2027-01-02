"use client";

import { Download, Laptop, Monitor, Terminal } from "lucide-react";
import type { DesktopPlatform } from "../config/downloads";
import { platformDownloads } from "../config/downloads";
import { usePlatform } from "../hooks/usePlatform";
import { getDictionary } from "../i18n/dictionaries";
import { fmt } from "../i18n/format";
import { useLocale } from "../i18n/useLocale";

const platformIcons: Record<DesktopPlatform, typeof Monitor> = {
  WINDOWS: Monitor,
  MACOS: Laptop,
  LINUX: Terminal,
};

/** Every desktop installer, with the visitor's own OS listed first and highlighted. */
export default function PlatformDownloads() {
  const platform = usePlatform();
  const t = getDictionary(useLocale()).platformDownloads;
  const ordered = [...platformDownloads].sort(
    (a, b) => Number(b.platform === platform) - Number(a.platform === platform)
  );

  return (
    <div className="space-y-3">
      {platform === "MOBILE" && (
        <p role="status" className="rounded-xl border border-surface-line bg-surface-soft p-4 text-[14px] text-ink-700">
          {t.mobileNote}
        </p>
      )}
      <ul className="space-y-3">
        {ordered.map((item) => {
          const Icon = platformIcons[item.platform];
          const current = item.platform === platform;
          return (
            <li
              key={item.platform}
              className={`flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                current ? "border-teal-500 bg-teal-100/40" : "border-surface-line"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 shrink-0 text-teal-500" aria-hidden="true" />
                <div>
                  <p className="text-[15px] font-semibold text-navy-950">
                    {item.name}
                    {current && (
                      <span className="ml-2 rounded-full bg-teal-500 px-2 py-0.5 text-[11px] font-semibold text-white">
                        {t.yourComputer}
                      </span>
                    )}
                  </p>
                  <p className="text-[13px] text-ink-500">
                    {t.fileDescriptions[item.platform]} · <span className="font-mono">{item.fileType}</span>
                  </p>
                </div>
              </div>
              {item.url ? (
                <a
                  href={item.url}
                  download
                  data-download={item.platform.toLowerCase()}
                  data-cta="download_page"
                  rel="noopener"
                  aria-label={fmt(t.downloadAria, { name: item.name, fileType: item.fileType })}
                  className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-colors ${
                    current
                      ? "bg-teal-500 text-white hover:bg-teal-400"
                      : "border border-surface-line text-navy-950 hover:border-teal-500"
                  }`}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {fmt(t.download, { fileType: item.fileType })}
                </a>
              ) : (
                <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-surface-soft px-5 py-2.5 text-[13.5px] font-medium text-ink-500">
                  {t.comingSoon}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
