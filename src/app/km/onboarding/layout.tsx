import type { ReactNode } from "react";
import { onboardingMetadata } from "../../../components/pages/OnboardingPages";

export const metadata = onboardingMetadata("km");

export default function OnboardingRouteLayout({ children }: { children: ReactNode }) {
  return children;
}
