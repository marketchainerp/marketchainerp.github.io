import type { Metadata } from "next";
import type { ReactNode } from "react";

// Onboarding steps are part of a signed-in flow, not landing content: keep them out of search results.
export const metadata: Metadata = {
  title: "Set up your business",
  robots: { index: false, follow: false },
};

export default function OnboardingRouteLayout({ children }: { children: ReactNode }) {
  return children;
}
