import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import ThemeScript from "../components/ThemeScript";
import { OnboardingCredentialsProvider } from "../components/onboarding/OnboardingCredentialsProvider";
import { site, siteUrl } from "../config/site";
import "../index.css";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: site.title,
    template: "%s | MarketChain ERP",
  },
  description: site.description,
  applicationName: site.name,
  keywords: site.keywords,
  category: "business software",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    url: "/",
    title: site.title,
    description: site.description,
    images: [site.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [site.ogImage.url],
  },
  formatDetection: { telephone: false, email: false, address: false },
  ...(googleVerification && { verification: { google: googleVerification } }),
};

export const viewport: Viewport = {
  themeColor: "#0d41a9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeScript />
        <OnboardingCredentialsProvider>{children}</OnboardingCredentialsProvider>
      </body>
    </html>
  );
}
