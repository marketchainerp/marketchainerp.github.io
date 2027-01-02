import Script from "next/script";
import AnalyticsClickTracker from "./AnalyticsClickTracker";

/**
 * Google Analytics 4 (gtag.js). Rendered only when NEXT_PUBLIC_GA_MEASUREMENT_ID
 * holds a valid GA4 ID (G-XXXXXXXXXX), so local and preview builds send nothing.
 *
 * Page views on client-side navigation are recorded by GA4 Enhanced Measurement
 * ("Page changes based on browser history events", on by default in the GA4 data stream).
 */
const rawId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const measurementId = rawId && /^G-[A-Z0-9]+$/.test(rawId) ? rawId : undefined;

export default function GoogleAnalytics() {
  if (!measurementId) return null;

  return (
    <>
      <AnalyticsClickTracker />
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}');
        `}
      </Script>
    </>
  );
}
