import { SignupPage, signupMetadata } from "../../../components/pages/OnboardingPages";

export const metadata = signupMetadata("en");

export default function SignupPageRoute() {
  return <SignupPage locale="en" />;
}
