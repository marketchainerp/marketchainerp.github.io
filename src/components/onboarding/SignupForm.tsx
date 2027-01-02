"use client";

import { useState } from "react";
import type { ComponentType, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Facebook, MessageCircle } from "lucide-react";
import {
  getSocialSignupUrl,
  onboardingErrorMessage,
  type SignupProvider,
} from "../../services/onboarding-api";
import { trackEvent } from "../../lib/analytics";
import { localeHref } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";
import { useLocale } from "../../i18n/useLocale";

import { useOnboardingCredentials } from "./OnboardingCredentialsProvider";
import { saveOnboardingState } from "./useOnboardingState";

const socialProviders = [
  {
    id: "google",
    label: "Google",
    icon: GoogleIcon,
  },
  {
    id: "facebook",
    label: "Facebook",
    icon: Facebook,
  },
  {
    id: "telegram",
    label: "Telegram",
    icon: MessageCircle,
  },
] satisfies Array<{
  id: SignupProvider;
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: string | number }>;
}>;

const showSocialSignup = false;

export default function SignupForm({ demoIntent = false }: { demoIntent?: boolean }) {
  const router = useRouter();
  const locale = useLocale();
  const dictionary = getDictionary(locale).onboarding;
  const t = dictionary.signup;
  const { credentials, setCredentials } = useOnboardingCredentials();
  const [email, setEmail] = useState(credentials?.email ?? "");
  const [password, setPassword] = useState(credentials?.password ?? "");
  const [error, setError] = useState("");
  const [providerLoading, setProviderLoading] = useState<SignupProvider | null>(null);

  function startSocialSignup(provider: SignupProvider) {
    setError("");
    setProviderLoading(provider);

    try {
      window.location.assign(getSocialSignupUrl(provider));
    } catch (err) {
      setProviderLoading(null);
      setError(onboardingErrorMessage(err, dictionary.api, t.errors.social));
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedEmail = email.trim();

    if (!normalizedEmail) {
      setError(t.errors.email);
      return;
    }

    if (password.length < 8) {
      setError(t.errors.password);
      return;
    }

    setError("");
    setCredentials({ email: normalizedEmail, password });
    trackEvent("onboarding_step", { step: "account" });
    if (demoIntent) saveOnboardingState({ startingExperience: "DEMO" });
    router.push(localeHref(locale, "/onboarding/business"));
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {showSocialSignup && (
        <>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {socialProviders.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => startSocialSignup(id)}
                disabled={providerLoading !== null}
                className="flex items-center justify-center gap-2 rounded-full border border-surface-line bg-white px-4 py-3 text-[14px] font-semibold text-navy-950 transition-colors hover:bg-surface-soft disabled:cursor-not-allowed disabled:text-ink-300"
              >
                <Icon className="h-4 w-4" strokeWidth={1.9} />
                {providerLoading === id ? t.opening : label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-surface-line" />
            <span className="text-[12.5px] font-medium text-ink-500">
              {t.orEmail}
            </span>
            <span className="h-px flex-1 bg-surface-line" />
          </div>
        </>
      )}

      <div>
        <label htmlFor="email" className="text-[13.5px] font-semibold text-navy-950">
          {t.email}
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 w-full rounded-xl border border-surface-line px-4 py-3 text-[15px] text-navy-950 outline-none transition-colors focus:border-teal-500"
          placeholder={t.emailPlaceholder}
        />
      </div>
      <div>
        <label htmlFor="password" className="text-[13.5px] font-semibold text-navy-950">
          {t.password}
        </label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-xl border border-surface-line px-4 py-3 text-[15px] text-navy-950 outline-none transition-colors focus:border-teal-500"
          placeholder={t.passwordPlaceholder}
        />
      </div>
      {error && (
        <p className="rounded-xl border border-signal-warning/30 bg-signal-warningSoft px-4 py-3 text-[13.5px] leading-relaxed text-signal-warning">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="group flex w-full items-center justify-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:bg-ink-300"
      >
        {dictionary.continue}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
      <p className="text-center text-[13.5px] text-ink-500">
        {t.note}
      </p>
    </form>
  );
}

function GoogleIcon({
  className,
}: {
  className?: string;
  strokeWidth?: string | number;
}) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.74-.07-1.45-.19-2.13H12v4.03h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.32 2.98-7.43Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.96-.89 6.62-2.34l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.59A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.41 13.99a6 6 0 0 1 0-3.98V7.42H3.07a10 10 0 0 0 0 9.16l3.34-2.59Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.89c1.47 0 2.79.5 3.83 1.5l2.86-2.87C16.96 2.91 14.7 2 12 2a10 10 0 0 0-8.93 5.42l3.34 2.59C7.2 7.65 9.4 5.89 12 5.89Z"
      />
    </svg>
  );
}
