"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import type { HostingPlan } from "@/data/yihosting";
import { BentoFeatures } from "./BentoFeatures";
import { DetailedFeatures } from "./DetailedFeatures";
import { FaqSection } from "./FaqSection";
import { FloatingSideRail } from "./FloatingSideRail";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { PricingSection } from "./PricingSection";
import { TechStackStrip } from "./TechStackStrip";

const OrderModal = dynamic(
  () => import("./OrderModal").then((mod) => mod.OrderModal),
  { ssr: false }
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
  const [selectedPlan, setSelectedPlan] = useState<HostingPlan | null>(null);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip flex flex-col bg-[#050505] text-white">
      <FloatingSideRail />

      <main id="main-content" className="flex-1 flex flex-col">
        <Hero />
        <TechStackStrip />
        <SectionBridge />
        <PricingSection onSelectPlan={setSelectedPlan} />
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

      {selectedPlan && (
        <OrderModal
          key={selectedPlan.id}
          plan={selectedPlan}
          onClose={() => setSelectedPlan(null)}
        />
      )}
    </div>
  );
}
