import type { Metadata } from "next";
import { Suspense } from "react";
import SignupContent, { SignupView } from "../../components/onboarding/SignupContent";
import { pageMetadata } from "../../config/site";

export const metadata: Metadata = pageMetadata({
  title: "Start Your Free Cloud Trial",
  socialTitle: "Start a free MarketChain cloud trial",
  description:
    "Create your MarketChain account and set up your business in minutes. Try POS, inventory, purchasing and reports in the cloud, or explore with demo data.",
  path: "/signup/",
});

export default function SignupPage() {
  return (
    <Suspense fallback={<SignupView demoIntent={false} />}>
      <SignupContent />
    </Suspense>
  );
}
