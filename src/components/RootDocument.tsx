import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import ThemeScript from "./ThemeScript";
import GoogleAnalytics from "./GoogleAnalytics";
import { OnboardingCredentialsProvider } from "./onboarding/OnboardingCredentialsProvider";
import { site, siteUrl } from "../config/site";
import { localeMeta } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

/**
 * Site-wide metadata for one locale. Each locale has its own root layout
 * (app/(en)/layout.tsx and app/km/layout.tsx) so <html lang> is correct in
 * the static HTML that search engines and screen readers receive.
 */
export function rootMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).meta;
  return {
    metadataBase: siteUrl,
    title: {
      default: t.homeTitle,
      template: "%s | MarketChain ERP",
    },
    description: t.homeDescription,
    applicationName: site.name,
    keywords: site.keywords,
    category: "business software",
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    openGraph: {
      type: "website",
      locale: localeMeta[locale].ogLocale,
      siteName: site.name,
      url: locale === "km" ? "/km/" : "/",
      title: t.homeTitle,
      description: t.homeDescription,
      images: [site.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: t.homeTitle,
      description: t.homeDescription,
      images: [site.ogImage.url],
    },
    formatDetection: { telephone: false, email: false, address: false },
    ...(googleVerification && { verification: { google: googleVerification } }),
  };
}

export const rootViewport: Viewport = {
  themeColor: "#0d41a9",
};

export default function RootDocument({
  locale,
  className,
  children,
}: {
  locale: Locale;
  className?: string;
  children: ReactNode;
}) {
  return (
    <html lang={localeMeta[locale].htmlLang} className={className} suppressHydrationWarning>
      <body>
        <ThemeScript />
        <OnboardingCredentialsProvider>{children}</OnboardingCredentialsProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
