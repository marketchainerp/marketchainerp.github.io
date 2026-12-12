import { Suspense } from "react";
import SignupContent, { SignupView } from "../../components/onboarding/SignupContent";

export default function SignupPage() {
  return (
    <Suspense fallback={<SignupView demoIntent={false} />}>
      <SignupContent />
    </Suspense>
  );
}
