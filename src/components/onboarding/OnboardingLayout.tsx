import Link from "next/link";
import type { ReactNode } from "react";
import ThemeToggle from "../ThemeToggle";
import OnboardingProgress from "./OnboardingProgress";

type OnboardingLayoutProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  currentStep: number;
  children: ReactNode;
};

export default function OnboardingLayout({
  eyebrow = "MarketChain onboarding",
  title,
  subtitle,
  currentStep,
  children,
}: OnboardingLayoutProps) {
  return (
    <main className="min-h-screen bg-surface-soft">
      <div className="mx-auto flex min-h-screen max-w-content flex-col section-pad py-6 sm:py-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-[19px] font-bold tracking-tight text-navy-950">
              MarketChain
            </span>
            <span className="font-body text-xs font-medium text-teal-500">ERP</span>
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/"
              className="text-[14px] font-medium text-ink-500 transition-colors hover:text-navy-950"
            >
              Back to site
            </Link>
          </div>
        </header>

        <div className="flex flex-1 items-center py-10">
          <section className="mx-auto w-full max-w-[760px]">
            <OnboardingProgress currentStep={currentStep} />
            <div className="mt-8 rounded-xl2 border border-surface-line bg-white p-6 shadow-card sm:p-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">
                {eyebrow}
              </p>
              <h1 className="mt-3 font-display text-[31px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
                {title}
              </h1>
              <p className="mt-3 max-w-[58ch] text-[15.5px] leading-relaxed text-ink-500">
                {subtitle}
              </p>
              <div className="mt-8">{children}</div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
