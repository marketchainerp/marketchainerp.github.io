"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { Bell } from "lucide-react";
import { notifyEndpoint, postForm } from "../config/forms";
import { trackEvent } from "../lib/analytics";
import { getDictionary } from "../i18n/dictionaries";
import { useLocale } from "../i18n/useLocale";

type NotifyTopic = "COMMUNITY_DOWNLOAD" | "PRO_LICENSE";

export default function NotifyForm({
  topic,
  buttonLabel,
}: {
  topic: NotifyTopic;
  buttonLabel?: string;
}) {
  const t = getDictionary(useLocale()).notify;
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);

  if (!notifyEndpoint) {
    return (
      <p role="status" className="rounded-xl border border-surface-line bg-surface-soft p-4 text-[14px] leading-relaxed text-ink-700">
        {t.notConfigured}
      </p>
    );
  }

  if (submitted) {
    return (
      <p role="status" className="rounded-xl border border-signal-positive/30 bg-signal-positiveSoft p-4 text-[14px] text-signal-positive">
        {t.thanks}
      </p>
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || !notifyEndpoint) return;

    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      setError(t.invalidEmail);
      return;
    }
    submitting.current = true;
    setLoading(true);
    setError("");

    try {
      await postForm(notifyEndpoint, { email, topic }, t.saveFailed);
      trackEvent("notify_signup", { topic: topic.toLowerCase() });
      setSubmitted(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : t.saveFailed);
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  const inputId = `notify-email-${topic}`;

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <label htmlFor={inputId} className="text-[13.5px] font-semibold text-navy-950">
        {t.email}
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          placeholder={t.placeholder}
          className="w-full rounded-full border border-surface-line px-4 py-3 text-[15px] text-navy-950 outline-none transition-colors focus:border-teal-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Bell className="h-4 w-4" aria-hidden="true" />
          {loading ? t.saving : buttonLabel ?? t.notifyMe}
        </button>
      </div>
      {error && (
        <p role="alert" className="rounded-xl border border-signal-warning/30 bg-signal-warningSoft px-4 py-3 text-[13.5px] text-signal-warning">
          {error}
        </p>
      )}
    </form>
  );
}
