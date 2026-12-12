import Benefits from "./Benefits";
import CTA from "./CTA";
import Differentiator from "./Differentiator";
import Features from "./Features";
import FinancialIntelligence from "./FinancialIntelligence";
import Footer from "./Footer";
import Hero from "./Hero";
import Intelligence from "./Intelligence";
import JsonLd from "./JsonLd";
import Navbar from "./Navbar";
import Pricing from "./Pricing";
import Problem from "./Problem";
import Reports from "./Reports";
import RunYourWay from "./RunYourWay";
import SMESection from "./SMESection";
import Workflow from "./Workflow";
import { faqJsonLd, organizationJsonLd, softwareJsonLd } from "../config/structuredData";
import type { Locale } from "../i18n/config";

/** The marketing home page, shared by "/" (English) and "/km/" (Khmer). */
export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={[organizationJsonLd, softwareJsonLd, faqJsonLd(locale)]} />
      <Navbar locale={locale} />
      <main>
        <Hero locale={locale} />
        <Problem locale={locale} />
        <Features locale={locale} />
        <Differentiator locale={locale} />
        <Intelligence locale={locale} />
        <Reports locale={locale} />
        <FinancialIntelligence locale={locale} />
        <Workflow locale={locale} />
        <SMESection locale={locale} />
        <Benefits locale={locale} />
        <RunYourWay locale={locale} />
        <Pricing locale={locale} />
        <CTA locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
