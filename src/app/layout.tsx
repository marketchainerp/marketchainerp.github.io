import type { Metadata } from "next";
import "../index.css";

export const metadata: Metadata = {
  title: "MarketChain ERP",
  description:
    "ERP and business intelligence for growing businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
