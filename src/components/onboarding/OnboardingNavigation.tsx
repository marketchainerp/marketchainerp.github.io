import Link from "next/link";
import type { ReactNode } from "react";

type OnboardingNavigationProps = {
  backHref: string;
  children?: ReactNode;
  continueLabel?: string;
  disabled?: boolean;
  loading?: boolean;
};

export default function OnboardingNavigation({
  backHref,
  children,
  continueLabel = "Continue",
  disabled = false,
  loading = false,
}: OnboardingNavigationProps) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-3 border-t border-surface-line pt-6 sm:flex-row sm:items-center sm:justify-between">
      <Link
        href={backHref}
        className="rounded-full border border-surface-line px-5 py-2.5 text-center text-[14.5px] font-semibold text-ink-700 transition-colors hover:bg-surface-soft"
      >
        Back
      </Link>
      {children ?? (
        <button
          type="submit"
          disabled={disabled || loading}
          className="rounded-full bg-navy-950 px-5 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:bg-ink-300"
        >
          {loading ? "Working..." : continueLabel}
        </button>
      )}
    </div>
  );
}
