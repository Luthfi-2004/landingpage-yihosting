"use client";

import { useState } from "react";
import type { BillingCycle, PricingTier } from "@/data/yihosting";
import type { AvailableImagesMap } from "@/lib/imageSlots";
import { BentoFeatures } from "./BentoFeatures";
import { BottomCTA } from "./BottomCTA";
import { ComparisonTable } from "./ComparisonTable";
import { FAQ } from "./FAQ";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { LoginModal } from "./LoginModal";
import { Navbar } from "./Navbar";
import { OrderModal, type OrderTarget } from "./OrderModal";
import { PricingSection } from "./PricingSection";
import { SecurityShowcase } from "./SecurityShowcase";
import { TechStackStrip } from "./TechStackStrip";
import { Testimonials } from "./Testimonials";
import { UseCases } from "./UseCases";
import { WhyYipanel } from "./WhyYipanel";

interface LandingPageShellProps {
  availableImages: AvailableImagesMap;
}

export function LandingPageShell({ availableImages }: LandingPageShellProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("quarterly");
  const [selectedDomain, setSelectedDomain] = useState<string>("");
  const [orderTarget, setOrderTarget] = useState<OrderTarget | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);

  const handleSelectPlan = (tier: PricingTier, cycle: BillingCycle) => {
    setOrderTarget({ kind: "plan", tier, cycle, domain: selectedDomain || undefined });
  };

  const handleSelectDeployAddon = () => {
    setOrderTarget({ kind: "deploy", domain: selectedDomain || undefined });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip flex flex-col">
      <Navbar onOpenLogin={() => setLoginOpen(true)} />

      <main id="main-content" className="flex-1">
        <Hero
          onSelectDomain={(domain) => setSelectedDomain(domain)}
          heroImageAvailable={availableImages["hero-3d-server.png"]}
        />
        <PricingSection
          billingCycle={billingCycle}
          onBillingCycleChange={setBillingCycle}
          onSelectPlan={handleSelectPlan}
          onSelectDeployAddon={handleSelectDeployAddon}
        />
        <TechStackStrip />
        <SecurityShowcase
          securityImageAvailable={availableImages["security-3d.png"]}
        />
        <BentoFeatures images={availableImages} />
        <WhyYipanel />
        <ComparisonTable />
        <UseCases />
        <Testimonials />
        <FAQ />
        <BottomCTA
          onSelectDeployAddon={handleSelectDeployAddon}
          ctaImageAvailable={availableImages["cta-rocket-3d.png"]}
        />
      </main>

      <Footer />

      {orderTarget && (
        <OrderModal
          key={
            orderTarget.kind === "plan"
              ? `${orderTarget.tier.id}-${orderTarget.cycle}-${orderTarget.domain ?? ""}`
              : `deploy-${orderTarget.domain ?? ""}`
          }
          target={orderTarget}
          onClose={() => setOrderTarget(null)}
        />
      )}
      {loginOpen && (
        <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      )}
    </div>
  );
}
