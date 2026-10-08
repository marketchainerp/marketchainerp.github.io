import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Features from "./components/Features";
import Differentiator from "./components/Differentiator";
import Intelligence from "./components/Intelligence";
import Reports from "./components/Reports";
import FinancialIntelligence from "./components/FinancialIntelligence";
import Workflow from "./components/Workflow";
import SMESection from "./components/SMESection";
import Benefits from "./components/Benefits";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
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
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
