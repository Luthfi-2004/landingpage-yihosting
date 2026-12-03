"use client";

import { useState } from "react";
import type { BillingCycle, PricingTier } from "@/data/yihosting";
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

export function LandingPageShell() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("quarterly");
  const [orderTarget, setOrderTarget] = useState<OrderTarget | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);

  const handleSelectPlan = (tier: PricingTier, cycle: BillingCycle) => {
    setOrderTarget({ kind: "plan", tier, cycle });
  };

  const handleSelectDeployAddon = () => {
    setOrderTarget({ kind: "deploy" });
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip flex flex-col">
      <Navbar onOpenLogin={() => setLoginOpen(true)} />

      <main id="main-content" className="flex-1">
        <Hero />
        <PricingSection
          billingCycle={billingCycle}
          onBillingCycleChange={setBillingCycle}
          onSelectPlan={handleSelectPlan}
          onSelectDeployAddon={handleSelectDeployAddon}
        />
        <TechStackStrip />
        <SecurityShowcase />
        <BentoFeatures />
        <WhyYipanel />
        <ComparisonTable />
        <UseCases />
        <Testimonials />
        <FAQ />
        <BottomCTA />
      </main>

      <Footer />

      {orderTarget && (
        <OrderModal
          key={
            orderTarget.kind === "plan"
              ? `${orderTarget.tier.id}-${orderTarget.cycle}`
              : "deploy"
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
