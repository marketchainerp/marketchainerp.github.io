"use client";

import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { downloadFor } from "../config/downloads";
import { usePlatform } from "../hooks/usePlatform";

/**
 * Primary "Free Community Edition" button.
 * Links straight to the installer for the visitor's OS when one is published,
 * otherwise to /download (other platforms, coming-soon sign-up).
 */
export default function CommunityDownloadButton() {
  const platform = usePlatform();
  const download = platform ? downloadFor(platform) : null;

  let detail = "Windows · macOS · Linux";
  if (download) {
    detail = download.url
      ? `For ${download.name} · ${download.fileType}`
      : `${download.name} ${download.fileType} · coming soon`;
  } else if (platform === "MOBILE") {
    detail = "Desktop app · open on your computer";
  }

  const className =
    "group flex items-center gap-3 rounded-full bg-teal-500 py-2.5 pl-5 pr-6 text-white transition-colors hover:bg-teal-400";
  const content = (
    <>
      {download?.url ? (
        <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
      ) : null}
      <span className="flex flex-col text-left leading-tight">
        <span className="text-[15px] font-semibold">Free Community Edition</span>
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
        rel="noopener"
        aria-label={`Download MarketChain Community Edition for ${download.name} (${download.fileDescription}, ${download.fileType})`}
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href="/download" className={className}>
      {content}
    </Link>
  );
}
