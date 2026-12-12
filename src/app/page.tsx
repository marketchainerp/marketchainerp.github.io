import type { Metadata } from "next";
import Benefits from "../components/Benefits";
import CTA from "../components/CTA";
import Differentiator from "../components/Differentiator";
import Features from "../components/Features";
import FinancialIntelligence from "../components/FinancialIntelligence";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Intelligence from "../components/Intelligence";
import Navbar from "../components/Navbar";
import Pricing from "../components/Pricing";
import Problem from "../components/Problem";
import RunYourWay from "../components/RunYourWay";
import Reports from "../components/Reports";
import SMESection from "../components/SMESection";
import Workflow from "../components/Workflow";
import JsonLd from "../components/JsonLd";
import { pageMetadata, site } from "../config/site";
import { faqJsonLd, organizationJsonLd, softwareJsonLd } from "../config/structuredData";

export const metadata: Metadata = {
  ...pageMetadata({ title: site.title, description: site.description, path: "/" }),
  title: { absolute: site.title },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={[organizationJsonLd, softwareJsonLd, faqJsonLd]} />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Features />
        <Differentiator />
        <Intelligence />
        <Reports />
        <FinancialIntelligence />
        <Workflow />
        <SMESection />
        <Benefits />
        <RunYourWay />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
