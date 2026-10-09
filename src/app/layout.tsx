import type { Metadata } from "next";
import type { ReactNode } from "react";
import ThemeScript from "../components/ThemeScript";
import { OnboardingCredentialsProvider } from "../components/onboarding/OnboardingCredentialsProvider";
import "../index.css";

export const metadata: Metadata = {
  title: "MarketChain ERP",
  description:
    "ERP and Business Intelligence for Growing Businesses.",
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
