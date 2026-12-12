"use client";

import { usePathname } from "next/navigation";
import { defaultLocale } from "./config";
import type { Locale } from "./config";

/** Locale of the current page, read from the URL (Khmer pages live under /km/). */
export function useLocale(): Locale {
  const pathname = usePathname() ?? "/";
  return pathname === "/km" || pathname.startsWith("/km/") ? "km" : defaultLocale;
}
