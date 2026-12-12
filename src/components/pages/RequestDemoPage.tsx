import type { Metadata } from "next";
import GuidedDemoRequestForm from "../GuidedDemoRequestForm";
import type { DemoContactMethod } from "../GuidedDemoRequestForm";
import { pageMetadata } from "../../config/site";
import type { Locale } from "../../i18n/config";
import { getDictionary } from "../../i18n/dictionaries";

export function requestDemoMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale).pages.requestDemo;
  return pageMetadata({ ...t, path: "/request-demo/", locale });
}

function contactUrl(value: string | undefined, hostname: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === hostname ? url.toString() : null;
  } catch {
    return null;
  }
}

/** Contact channels come from build-time configuration; only https links to the expected hosts are used. */
export default function RequestDemoPage() {
  const messenger = contactUrl(process.env.MARKETCHAIN_MESSENGER_URL, "m.me");
  const telegram = contactUrl(process.env.MARKETCHAIN_TELEGRAM_URL, "t.me");
  const whatsapp = contactUrl(process.env.MARKETCHAIN_WHATSAPP_URL, "wa.me");
  const email = process.env.MARKETCHAIN_CONTACT_EMAIL?.trim();
  const contacts: DemoContactMethod[] = [
    { kind: "messenger", href: messenger ?? undefined },
    { kind: "telegram", href: telegram ?? undefined },
    { kind: "whatsapp", href: whatsapp ?? undefined },
  ];

  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    contacts.push({ kind: "email", href: `mailto:${email}?subject=Request%20a%20MarketChain%20guided%20demo`, detail: email });
  }

  return <GuidedDemoRequestForm contacts={contacts} />;
}
