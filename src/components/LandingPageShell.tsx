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

function SectionBridge() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full bg-gradient-to-b from-[#050505] via-zinc-500/[0.04] to-[#050505] py-3 flex items-center justify-center overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-16 bg-[radial-gradient(ellipse_50%_100%_at_50%_50%,rgba(255,255,255,0.045)_0%,transparent_75%)]" />
      <div className="h-px w-full max-w-5xl mx-auto bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </div>
  );
}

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
        <SectionBridge />
        <TechStackStrip />
        <SectionBridge />
        <BentoFeatures />
        <SectionBridge />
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
