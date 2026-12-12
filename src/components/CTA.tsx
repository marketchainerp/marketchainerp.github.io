import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="get-started" className="relative overflow-hidden bg-navy-950 py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-teal-500/15 blur-[160px]"
      />
      <div className="relative mx-auto max-w-content section-pad text-center">
        <h2 className="mx-auto max-w-[24ch] font-display text-[34px] font-bold leading-[1.15] tracking-tight text-white sm:text-[42px]">
          Know your business. Decide with confidence.
        </h2>
        <p className="mx-auto mt-5 max-w-[42ch] text-[16px] leading-relaxed text-ink-300">
          Bring sales, purchasing, inventory, and financial information
          together with MarketChain ERP.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/signup"
            className="group flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-teal-400"
          >
            Start free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/request-demo"
            className="rounded-full border border-white/15 px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-white/5"
          >
            Request a guided demo
          </Link>
        </div>
        <a
          href="#product"
          className="mt-5 inline-block text-[14px] font-medium text-ink-300 transition-colors hover:text-white"
        >
          Explore MarketChain
        </a>
      </div>
    </section>
  );
}
