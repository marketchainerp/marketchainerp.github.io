"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Facebook, Mail, MessageCircle, Send } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export type DemoContactMethod = {
  kind: "messenger" | "telegram" | "whatsapp" | "email";
  href?: string;
  detail?: string;
};

const contactDetails = {
  messenger: { label: "Messenger", icon: Facebook },
  telegram: { label: "Telegram", icon: Send },
  whatsapp: { label: "WhatsApp", icon: MessageCircle },
  email: { label: "Email", icon: Mail },
};

export default function GuidedDemoRequestForm({ available, contacts }: { available: boolean; contacts: DemoContactMethod[] }) {
  const hasActiveContact = contacts.some((contact) => Boolean(contact.href));
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      businessName: String(data.get("businessName") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    submitting.current = true;
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.error || "We could not send your request. Please try again.");
      }
      setSubmitted(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not send your request. Please try again.");
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-surface-soft">
      <div className="mx-auto flex min-h-screen max-w-content flex-col section-pad py-6 sm:py-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-[19px] font-bold tracking-tight text-navy-950">MarketChain</span>
            <span className="font-body text-xs font-medium text-teal-500">ERP</span>
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/" className="text-[14px] font-medium text-ink-500 transition-colors hover:text-navy-950">
              Back to site
            </Link>
          </div>
        </header>

        <div className="flex flex-1 items-center py-10">
          <section className="mx-auto w-full max-w-[640px] rounded-xl2 border border-surface-line bg-white p-6 shadow-card sm:p-8">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">MarketChain demo</p>
            <h1 className="mt-3 font-display text-[31px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
              Request a guided demo
            </h1>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink-500">
              {available
                ? "Tell us about your business and what you would like to see. We will follow up to arrange a walkthrough."
                : hasActiveContact
                  ? "Choose a contact option below to arrange a walkthrough."
                  : "Guided demo requests are being set up. You can still explore MarketChain with demo data."}
            </p>

            {!available ? (
              <div role="status" className="mt-8 rounded-xl border border-surface-line bg-surface-soft p-5 text-[14px] leading-relaxed text-ink-700">
                {hasActiveContact ? "The online request form is not available yet. You can use a contact option below or " : "Guided demo requests are not available yet. You can still "}
                <Link href="/signup?experience=DEMO" className="font-semibold text-teal-500 underline">try a demo yourself</Link>.
              </div>
            ) : submitted ? (
              <div role="status" className="mt-8 rounded-xl border border-signal-positive/30 bg-signal-positiveSoft p-5 text-[14px] text-signal-positive">
                Your request was sent. We will contact you by email.
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Your name" name="name" autoComplete="name" maxLength={100} />
                  <Field label="Business name" name="businessName" autoComplete="organization" maxLength={120} />
                </div>
                <Field label="Email" name="email" type="email" autoComplete="email" maxLength={254} />
                <div>
                  <label htmlFor="message" className="text-[13.5px] font-semibold text-navy-950">What would you like to see? <span className="font-normal text-ink-500">(optional)</span></label>
                  <textarea id="message" name="message" rows={4} maxLength={1000} className="mt-2 w-full rounded-xl border border-surface-line px-4 py-3 text-[15px] text-navy-950 outline-none transition-colors focus:border-teal-500" />
                </div>
                {error && <p role="alert" className="rounded-xl border border-signal-warning/30 bg-signal-warningSoft px-4 py-3 text-[13.5px] text-signal-warning">{error}</p>}
                <button type="submit" disabled={loading} className="group flex w-full items-center justify-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60">
                  {loading ? "Sending request..." : "Request demo"}
                  {!loading && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
                </button>
              </form>
            )}
            {!submitted && (
              <div className="mt-8 border-t border-surface-line pt-6">
                <p className="text-[14px] font-semibold text-navy-950">Contact options</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-500">Available channels can help you arrange a demo. Other chat options are coming soon.</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {contacts.map(({ kind, href, detail }) => {
                    const { label, icon: Icon } = contactDetails[kind];
                    const content = (
                      <>
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span className="min-w-0 text-center">
                          <span className="block">{label}</span>
                          <span className="block break-all text-[11px] font-normal text-ink-500">{detail ?? (href ? "Chat with us" : "Coming soon")}</span>
                        </span>
                      </>
                    );
                    return href ? (
                      <a key={kind} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-surface-line px-3 py-3 text-[13px] font-medium text-navy-950 transition-colors hover:border-teal-500 hover:bg-teal-100">
                        {content}
                      </a>
                    ) : (
                      <span key={kind} aria-disabled="true" className="inline-flex items-center justify-center gap-2 rounded-xl border border-surface-line bg-surface-soft px-3 py-3 text-[13px] font-medium text-ink-500">
                        {content}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

function Field({ label, name, type = "text", autoComplete, maxLength }: {
  label: string;
  name: string;
  type?: string;
  autoComplete: string;
  maxLength: number;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-[13.5px] font-semibold text-navy-950">{label}</label>
      <input id={name} name={name} type={type} autoComplete={autoComplete} maxLength={maxLength} required className="mt-2 w-full rounded-xl border border-surface-line px-4 py-3 text-[15px] text-navy-950 outline-none transition-colors focus:border-teal-500" />
    </div>
  );
}
