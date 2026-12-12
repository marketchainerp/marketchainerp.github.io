import type { ReactNode } from "react";
import { Kantumruy_Pro } from "next/font/google";
import RootDocument, { rootMetadata, rootViewport } from "../../components/RootDocument";
import "../../index.css";

// Khmer needs its own font: the Latin display fonts have no Khmer glyphs.
// next/font downloads it at build time and serves it from this site.
const khmerFont = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  display: "swap",
  variable: "--font-khmer",
});

export const metadata = rootMetadata("km");
export const viewport = rootViewport;

export default function KhmerRootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <RootDocument locale="km" className={khmerFont.variable}>
      {children}
    </RootDocument>
  );
}
