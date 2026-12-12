import Link from "next/link";
import { Cloud, PlayCircle } from "lucide-react";
import CommunityDownloadButton from "./CommunityDownloadButton";
import DashboardPreview from "./DashboardPreview";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-950 to-navy-900"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-teal-500/20 blur-[140px]"
      />

      <div className="relative mx-auto max-w-content section-pad pb-20 pt-16 sm:pt-20 lg:pt-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10">
          <div className="flex flex-col justify-center">
            <p className="text-[13.5px] font-medium text-teal-300">
              ERP &amp; Business Intelligence for Growing Businesses
            </p>

            <h1 className="mt-5 font-display text-[42px] font-bold leading-[1.08] tracking-tight text-white sm:text-[52px] lg:text-[56px]">
              Run your business with clarity.
            </h1>

            <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-ink-300">
              MarketChain ERP turns your sales, purchasing, inventory, and
              financial data into insights that help you make better business
              decisions.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <CommunityDownloadButton />
              <Link
                href="/signup?experience=DEMO"
                className="rounded-full border border-white/40 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Try a demo
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href="#workflow"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-white/85 transition-colors hover:text-white"
              >
                <PlayCircle className="h-5 w-5" />
                See how it works
              </a>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 text-[14px] font-medium text-white/85 transition-colors hover:text-white"
              >
                <Cloud className="h-5 w-5" />
                Prefer the cloud? Start a free trial
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-ink-300">
              <span>Sales</span>
              <Dot />
              <span>Purchasing</span>
              <Dot />
              <span>Inventory</span>
              <Dot />
              <span>Financial intelligence</span>
            </div>
          </div>

          <div className="relative">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="h-1 w-1 rounded-full bg-ink-500" />;
}
