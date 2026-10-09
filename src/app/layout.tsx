import type { Metadata } from "next";
import type { ReactNode } from "react";
import ThemeScript from "../components/ThemeScript";
import { OnboardingCredentialsProvider } from "../components/onboarding/OnboardingCredentialsProvider";
import "../index.css";

export const metadata: Metadata = {
  title: {
    default: "MarketChain ERP for Small Business | Sales & Inventory",
    template: "%s | MarketChain ERP",
  },
  description:
    "Manage sales, inventory, purchasing, and expenses in one ERP platform. MarketChain turns business data into clear insights for small and growing businesses.",
  applicationName: "MarketChain ERP",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "MarketChain ERP",
    title: "MarketChain ERP for Small Business | Sales & Inventory",
    description:
      "Manage sales, inventory, purchasing, and expenses in one ERP platform. Get clear business insights to make better decisions.",
  },
  twitter: {
    card: "summary",
    title: "MarketChain ERP for Small Business | Sales & Inventory",
    description:
      "Manage sales, inventory, purchasing, and expenses in one ERP platform. Get clear business insights to make better decisions.",
  },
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
