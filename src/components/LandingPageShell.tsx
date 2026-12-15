import dynamic from "next/dynamic";
import { DetailedFeatures } from "./DetailedFeatures";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { TechStackStrip } from "./TechStackStrip";

const PricingSection = dynamic(() =>
  import("./PricingSection").then((m) => m.PricingSection)
);
const BentoFeatures = dynamic(() =>
  import("./BentoFeatures").then((m) => m.BentoFeatures)
);
const HowItWorks = dynamic(() =>
  import("./HowItWorks").then((m) => m.HowItWorks)
);

function SectionBridge() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full h-10 sm:h-14 bg-gradient-to-b from-[#050505] via-zinc-500/[0.025] to-[#050505] overflow-hidden"
    >
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-24 bg-[radial-gradient(ellipse_48%_100%_at_50%_50%,rgba(255,255,255,0.032)_0%,transparent_72%)]" />
    </div>
  );
}

export function LandingPageShell() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip flex flex-col bg-[#050505] text-white">
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        <Hero />
        <TechStackStrip />
        <SectionBridge />
        <PricingSection />
        <SectionBridge />
        <BentoFeatures />
        <SectionBridge />
        <DetailedFeatures />
        <SectionBridge />
        <HowItWorks />
        <SectionBridge />
        <FaqSection />
        <SectionBridge />
      </main>

      <Footer />
    </div>
  );
}
