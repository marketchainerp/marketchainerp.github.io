import type { Metadata } from "next";
import JsonLd from "../../components/JsonLd";
import { breadcrumbJsonLd, softwareJsonLd } from "../../config/structuredData";
import { pageMetadata } from "../../config/site";
import Link from "next/link";
import { ArrowRight, HardDrive, KeyRound, ShieldCheck, WifiOff } from "lucide-react";
import NotifyForm from "../../components/NotifyForm";
import PlatformDownloads from "../../components/PlatformDownloads";
import StandalonePage, { SectionCard } from "../../components/StandalonePage";
import { platformDownloads, releasesUrl } from "../../config/downloads";

export const metadata: Metadata = pageMetadata({
  title: "Download Free POS Software for Windows & macOS",
  socialTitle: "Download MarketChain Community Edition — free offline POS",
  description:
    "Download MarketChain Community Edition: free POS and inventory software that runs offline on your own Windows or Mac computer. No card, no time limit.",
  path: "/download/",
});

const benefits = [
  { icon: WifiOff, title: "Works offline", text: "Keep selling during internet outages. Everything runs on your computer." },
  { icon: HardDrive, title: "Your data, your device", text: "Products, sales and inventory stay on your own machine." },
  { icon: KeyRound, title: "Upgrade without reinstalling", text: "Enter a Pro License key later to unlock every feature. Your data stays." },
];

const steps = [
  "Download the installer for your computer.",
  "Run the installer and open MarketChain.",
  "Enter your business name and choose your business type.",
  "Add your products and start selling.",
];

export default function DownloadPage() {
  const anyPublished = platformDownloads.some((item) => item.url);

  return (
    <StandalonePage>
      <JsonLd data={[softwareJsonLd, breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Download", path: "/download/" }])]} />
      <div className="mx-auto max-w-[760px] space-y-6">
        <SectionCard>
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-teal-500">Community Edition</p>
          <h1 className="mt-3 font-display text-[31px] font-bold leading-[1.15] tracking-tight text-navy-950 sm:text-[38px]">
            Install MarketChain free on your computer
          </h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-ink-500">
            Run POS, sales, inventory and basic reports for one shop. Free forever, no account and no card required.
          </p>

          <div className="mt-8 space-y-5">
            <PlatformDownloads />
            {anyPublished ? (
              <p className="flex items-center gap-2 text-[13px] text-ink-500">
                <ShieldCheck className="h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                {releasesUrl ? (
                  <span>
                    Verify the SHA-256 checksum on the{" "}
                    <a href={releasesUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-500 underline">
                      releases page
                    </a>{" "}
                    before installing.
                  </span>
                ) : (
                  "Only download MarketChain from this page."
                )}
              </p>
            ) : (
              <div className="space-y-4 border-t border-surface-line pt-5">
                <p className="text-[14px] leading-relaxed text-ink-700">
                  <span className="font-semibold text-navy-950">Installers are coming soon.</span> Leave your email and we
                  will tell you when they are ready.
                </p>
                <NotifyForm topic="COMMUNITY_DOWNLOAD" />
                <p className="text-[13.5px] text-ink-500">
                  Want to try MarketChain today?{" "}
                  <Link href="/signup?experience=DEMO" className="font-semibold text-teal-500 underline">
                    Explore the online demo
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>
        </SectionCard>

        <div className="grid gap-4 sm:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl2 border border-surface-line bg-white p-5 shadow-card">
              <Icon className="h-5 w-5 text-teal-500" aria-hidden="true" />
              <p className="mt-3 text-[14.5px] font-semibold text-navy-950">{title}</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-500">{text}</p>
            </div>
          ))}
        </div>

        <SectionCard>
          <h2 className="font-display text-[20px] font-bold text-navy-950">How it works</h2>
          <ol className="mt-5 space-y-3">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-3 text-[14.5px] text-ink-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-[12.5px] font-semibold text-navy-950">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[13.5px] leading-relaxed text-ink-500">
            System requirements will be published with the first release.
          </p>
        </SectionCard>

        <SectionCard className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-[18px] font-bold text-navy-950">Need every feature offline?</h2>
            <p className="mt-1 text-[14px] text-ink-500">
              A Pro License unlocks full intelligence, financial reports and multiple terminals.
            </p>
          </div>
          <Link
            href="/license/buy"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-surface-line px-5 py-2.5 text-[14px] font-semibold text-navy-950 transition-colors hover:border-teal-500"
          >
            See Pro License
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </SectionCard>
      </div>
    </StandalonePage>
  );
}
