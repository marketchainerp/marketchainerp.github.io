import { DOC_SLUGS } from "../content/docs/slugs";

/**
 * Locale configuration for the landing site.
 *
 * English lives at the site root (/, /download/, ...) so existing URLs never
 * change. Khmer lives under /km/. The site is a static export, so there is no
 * server-side language detection: the language comes from the URL.
 */

export const locales = ["en", "km"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeMeta: Record<Locale, { label: string; htmlLang: string; ogLocale: string }> = {
  en: { label: "English", htmlLang: "en", ogLocale: "en_US" },
  km: { label: "ខ្មែរ", htmlLang: "km", ogLocale: "km_KH" },
};

/**
 * Paths that have a Khmer version. Grows as more pages are translated; links
 * to any other path stay on the English page instead of a missing /km/ page.
 */
export const localizedPaths = new Set<string>([
  "/",
  "/docs",
  ...DOC_SLUGS.map((slug) => `/docs/${slug}`),
  "/download",
  "/license/buy",
  "/request-demo",
  "/pos-packages",
  "/simulation",
  "/signup",
  "/onboarding/business",
  "/onboarding/business-type",
  "/onboarding/experience",
  "/onboarding/demo-preview",
]);

function splitHref(href: string) {
  const match = href.match(/^([^?#]*)(.*)$/);
  return { path: match?.[1] ?? href, rest: match?.[2] ?? "" };
}

function normalizePath(path: string) {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

/** Path without its locale prefix: "/km/download/" -> "/download". */
export function stripLocale(pathname: string): string {
  const path = normalizePath(pathname);
  if (path === "/km") return "/";
  return path.startsWith("/km/") ? path.slice(3) : path;
}

export function isLocalized(path: string) {
  return localizedPaths.has(normalizePath(path));
}

/**
 * Internal link for a locale. Hash-only ("#pricing") and external links are
 * returned unchanged. Khmer links get the /km prefix only when that page
 * exists in Khmer.
 */
export function localeHref(locale: Locale, href: string): string {
  if (locale === defaultLocale || !href.startsWith("/") || href.startsWith("//")) return href;
  const { path, rest } = splitHref(href);
  if (!isLocalized(path)) return href;
  const normalized = normalizePath(path);
  return normalized === "/" ? `/km/${rest}` : `/km${normalized}/${rest}`;
}

/** Same page in another locale, falling back to that locale's home page. */
export function switchLocaleHref(pathname: string, target: Locale): string {
  const path = stripLocale(pathname);
  if (target === defaultLocale) return path === "/" ? "/" : `${path}/`;
  return isLocalized(path) ? localeHref(target, path) : "/km/";
}
