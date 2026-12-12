import { SignupPage, signupMetadata } from "../../../components/pages/OnboardingPages";

export const metadata = signupMetadata("km");

export default function SignupPageRoute() {
  return <SignupPage locale="km" />;
}
