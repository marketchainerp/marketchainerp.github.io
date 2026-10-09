import Link from "next/link";
import type { StartingExperience } from "../../types/onboarding";

export default function RegistrationComplete({
  experience,
  demoReady,
}: {
  experience: StartingExperience;
  demoReady?: boolean;
}) {
  const appUrl = process.env.NEXT_PUBLIC_MARKETCHAIN_APP_URL;
  const title = experience === "DEMO" && demoReady ? "Your demo is ready" : "Your account is ready";

  return (
    <div role="status" className="rounded-xl border border-teal-500/20 bg-teal-100 p-5">
      <h2 className="font-display text-[21px] font-bold text-navy-950">{title}</h2>
      <p className="mt-2 text-[14px] leading-relaxed text-ink-700">
        {experience === "DEMO" && !demoReady
          ? "Your account was created, but the demo is not confirmed ready. Sign in to the MarketChain App to check its status."
          : "Your business workspace was created. Sign in to the MarketChain App with the email and password you entered to continue."}
      </p>
      {appUrl ? (
        <a
          href={appUrl}
          className="mt-5 inline-flex rounded-full bg-navy-950 px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-navy-800"
        >
          Open MarketChain App
        </a>
      ) : (
        <Link href="/" className="mt-5 inline-block text-[14px] font-semibold text-teal-500">
          Back to MarketChain
        </Link>
      )}
    </div>
  );
}
