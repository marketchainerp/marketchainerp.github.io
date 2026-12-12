import type { ReactNode } from "react";
import Navbar from "../Navbar";
import OnboardingProgress from "./OnboardingProgress";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

type OnboardingLayoutProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  currentStep: number;
  locale?: Locale;
  children: ReactNode;
};

export default function OnboardingLayout({
  eyebrow,
  title,
  subtitle,
  currentStep,
  locale = "en",
  children,
}: OnboardingLayoutProps) {
  const t = getDictionary(locale).onboarding;
  return (
    <main className="min-h-screen bg-surface-soft">
      <Navbar onboarding locale={locale} allowLanguageSwitch={currentStep === 1} />
      <div className="mx-auto flex min-h-[calc(100vh-56px)] max-w-content flex-col section-pad py-6 sm:py-8">
        <div className="flex flex-1 items-center py-10">
          <section className="mx-auto w-full max-w-[760px]">
            <OnboardingProgress currentStep={currentStep} steps={t.steps} />
            <div className="mt-8 rounded-xl2 border border-surface-line bg-white p-6 shadow-card sm:p-8">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">
                {eyebrow ?? t.eyebrow}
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
