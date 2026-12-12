import { defaultLocale, isLocalized, localeHref, localeMeta, locales } from "../i18n/config";
import type { Locale } from "../i18n/config";

/**
 * Public site identity used for SEO (canonical links, sitemap, social cards, structured data).
 * The production origin comes from NEXT_PUBLIC_SITE_URL; it is never hardcoded.
 */
function siteOrigin(value: string | undefined): URL {
  if (value) {
    try {
      const url = new URL(value);
      if (url.protocol === "https:" || url.hostname === "localhost" || url.hostname === "127.0.0.1") {
        return new URL(url.origin);
      }
    } catch {
      // fall through to the local default
    }
  }
  return new URL("http://localhost:3000");
}

export const siteUrl = siteOrigin(process.env.NEXT_PUBLIC_SITE_URL);

export const absoluteUrl = (path = "/") => new URL(path, siteUrl).toString();

export const site = {
  name: "MarketChain ERP",
  shortName: "MarketChain",
  title: "MarketChain POS & ERP for Small Business | Free Offline Community Edition",
  description:
    "Free POS and ERP software for shops, cafés and restaurants. Manage sales, inventory, purchasing and reports. Works offline on your own computer, or in the cloud.",
  keywords: [
    "POS software",
    "ERP for small business",
    "inventory management software",
    "offline POS",
    "free POS software",
    "point of sale",
    "retail POS",
    "café POS",
    "restaurant POS",
    "mini mart POS",
    "sales and inventory system",
    "POS Cambodia",
    "ERP Cambodia",
    "MarketChain",
  ],
  ogImage: { url: "/og-image.png", width: 1200, height: 630, alt: "MarketChain POS & ERP for small businesses" },
  locale: "en_US",
};

type PageSeo = {
  title: string;
  description: string;
  /** Path without a locale prefix, e.g. "/" or "/download/". */
  path: string;
  socialTitle?: string;
  locale?: Locale;
};

/**
 * hreflang links for a page that exists in every locale; undefined otherwise,
 * so search engines are never pointed at a missing translation.
 */
export function languageAlternates(path: string) {
  if (!isLocalized(path)) return undefined;
  return {
    en: path,
    km: localeHref("km", path),
    "x-default": path,
  };
}

/**
 * Per-page metadata with its own canonical URL and complete social cards.
 * Next.js replaces (does not merge) openGraph/twitter objects from the root layout,
 * so every page repeats the shared fields here.
 */
export function pageMetadata({ title, description, path, socialTitle, locale = defaultLocale }: PageSeo) {
  const shareTitle = socialTitle ?? title;
  const url = localeHref(locale, path);
  const languages = languageAlternates(path);
  return {
    title,
    description,
    alternates: { canonical: url, ...(languages && { languages }) },
    openGraph: {
      type: "website" as const,
      locale: localeMeta[locale].ogLocale,
      ...(languages && {
        alternateLocale: locales.filter((item) => item !== locale).map((item) => localeMeta[item].ogLocale),
      }),
      siteName: site.name,
      url,
      title: shareTitle,
      description,
      images: [site.ogImage],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: shareTitle,
      description,
      images: [site.ogImage.url],
    },
  };
}
