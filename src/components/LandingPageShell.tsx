"use client";

import { useState } from "react";
import type { BillingCycle, PricingTier } from "@/data/yihosting";
import { BentoFeatures } from "./BentoFeatures";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { LoginModal } from "./LoginModal";
import { Navbar } from "./Navbar";
import { OrderModal, type OrderTarget } from "./OrderModal";
import { PricingSection } from "./PricingSection";
import { TechStackStrip } from "./TechStackStrip";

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
    <div className="relative min-h-screen w-full overflow-x-clip flex flex-col bg-[#050505] text-white">
      <Navbar onOpenLogin={() => setLoginOpen(true)} />

      <main id="main-content" className="flex-1 flex flex-col">
        <Hero />
        <PricingSection
          billingCycle={billingCycle}
          onBillingCycleChange={setBillingCycle}
          onSelectPlan={handleSelectPlan}
          onSelectDeployAddon={handleSelectDeployAddon}
        />
        <TechStackStrip />
        <BentoFeatures />
      </main>

      <Footer onOpenDeploy={handleSelectDeployAddon} />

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
