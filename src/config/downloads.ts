/**
 * Desktop app installers, one per desktop platform.
 *
 * Installer URLs come from environment configuration so release hosting
 * (GitHub Releases, CDN, ...) can change without code changes. Only https URLs
 * are used; anything else is treated as "not published yet".
 * NEXT_PUBLIC_ values are inlined at build time: rebuild after changing them.
 */

export type DesktopPlatform = "WINDOWS" | "MACOS" | "LINUX";
export type DetectedPlatform = DesktopPlatform | "MOBILE" | "UNKNOWN";

export type PlatformDownload = {
  platform: DesktopPlatform;
  name: string;
  fileType: string;
  fileDescription: string;
  url: string | null;
};

function httpsUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

// process.env.NEXT_PUBLIC_* must be referenced literally for Next.js to inline them.
export const platformDownloads: PlatformDownload[] = [
  {
    platform: "WINDOWS",
    name: "Windows",
    fileType: ".exe",
    fileDescription: "Windows installer",
    url: httpsUrl(process.env.NEXT_PUBLIC_MARKETCHAIN_DOWNLOAD_WINDOWS_URL),
  },
  {
    platform: "MACOS",
    name: "macOS",
    fileType: ".dmg",
    fileDescription: "macOS disk image",
    url: httpsUrl(process.env.NEXT_PUBLIC_MARKETCHAIN_DOWNLOAD_MACOS_URL),
  },
  {
    platform: "LINUX",
    name: "Linux",
    fileType: ".AppImage",
    fileDescription: "Linux AppImage",
    url: httpsUrl(process.env.NEXT_PUBLIC_MARKETCHAIN_DOWNLOAD_LINUX_URL),
  },
];

export function downloadFor(platform: DetectedPlatform) {
  return platformDownloads.find((item) => item.platform === platform) ?? null;
}

/** MC Shop, the phone app. Phones keep their shop data under this address, so it must never change. */
export const phoneAppUrl = "https://marketchain-shop.pages.dev";

/** Releases page with every version, release notes and checksums. */
export const releasesUrl = httpsUrl(process.env.NEXT_PUBLIC_MARKETCHAIN_RELEASES_URL);
