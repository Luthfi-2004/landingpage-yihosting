"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { Check, Terminal } from "lucide-react";
import {
  DEPLOY_ADDON,
  PRICING_TIERS,
  type BillingCycle,
  type PricingTier,
} from "@/data/yihosting";
import AnimatedContent from "./AnimatedContent";
import { SpotlightCard } from "./SpotlightCard";

interface PricingSectionProps {
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  onSelectPlan: (tier: PricingTier, cycle: BillingCycle) => void;
  onSelectDeployAddon: () => void;
}

export function PricingSection({
  billingCycle,
  onBillingCycleChange,
  onSelectPlan,
  onSelectDeployAddon,
}: PricingSectionProps) {
  const monthlyBtnRef = useRef<HTMLButtonElement>(null);
  const quarterlyBtnRef = useRef<HTMLButtonElement>(null);
  const pillIndicatorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const syncPill = () => {
      const activeBtn =
        billingCycle === "monthly"
          ? monthlyBtnRef.current
          : quarterlyBtnRef.current;
      const pill = pillIndicatorRef.current;
      if (!activeBtn || !pill) return;
      pill.style.width = `${activeBtn.offsetWidth}px`;
      pill.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
      pill.style.opacity = "1";
    };

    syncPill();

    if (typeof ResizeObserver === "undefined") return;
    const resizeObserver = new ResizeObserver(syncPill);
    if (monthlyBtnRef.current) resizeObserver.observe(monthlyBtnRef.current);
    if (quarterlyBtnRef.current) resizeObserver.observe(quarterlyBtnRef.current);
    return () => resizeObserver.disconnect();
  }, [billingCycle]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      onBillingCycleChange(billingCycle === "monthly" ? "quarterly" : "monthly");
    }
  };

  return (
    <section
      id="harga"
      className="relative z-10 -mt-12 md:-mt-16 overflow-hidden bg-gradient-to-b from-transparent via-[#050505]/95 via-12% to-[#050505] text-white scroll-mt-24"
    >
      {/* Strategic Ambient Silver Glow behind Dark Liquid Glass pricing cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[380px] rounded-full bg-zinc-400/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-1/4 w-[380px] h-[160px] rounded-full bg-zinc-300/[0.07] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
        <AnimatedContent
          distance={60}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5">
                Paket Server NVMe
              </h2>
              <p className="font-body text-body-md text-[#A1A1AA]">
                Tarif renewal flat tanpa biaya lisensi.
              </p>
            </div>

            {/* Fluid Sliding Pill Switcher */}
            <div
              role="tablist"
              aria-label="Siklus penagihan"
              className="relative inline-flex items-center gap-1 self-start rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_12px_28px_-14px_rgba(0,0,0,0.85)] p-1"
            >
              <span
                ref={pillIndicatorRef}
                aria-hidden="true"
                style={{ opacity: 0 }}
                className="pointer-events-none absolute left-0 top-1 bottom-1 rounded-full bg-gradient-to-b from-white via-[#F4F4F5] to-[#D4D4D8] shadow-[inset_0_1px_0_0_rgba(255,255,255,1),0_6px_18px_-4px_rgba(255,255,255,0.35)] transition-[transform,width,opacity] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              />

              <button
                ref={monthlyBtnRef}
                id="btn-billing-monthly"
                type="button"
                role="tab"
                aria-selected={billingCycle === "monthly"}
                onClick={() => onBillingCycleChange("monthly")}
                onKeyDown={handleTabKeyDown}
                className={`relative z-10 min-h-[44px] rounded-full px-gutter-md py-2 font-label text-label-lg transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  billingCycle === "monthly"
                    ? "text-black"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                Bulanan
              </button>
              <button
                ref={quarterlyBtnRef}
                id="btn-billing-quarterly"
                type="button"
                role="tab"
                aria-selected={billingCycle === "quarterly"}
                onClick={() => onBillingCycleChange("quarterly")}
                onKeyDown={handleTabKeyDown}
                className={`relative z-10 min-h-[44px] rounded-full px-gutter-md py-2 font-label text-label-lg transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  billingCycle === "quarterly"
                    ? "text-black"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                3 Bulan (Hemat 55%)
              </button>
            </div>
          </div>
        </AnimatedContent>

        <AnimatedContent
          distance={60}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
        >
          {PRICING_TIERS.map((tier, index) => {
            const activePricing =
              billingCycle === "monthly" ? tier.monthly : tier.quarterly;
            const isPopular = Boolean(tier.popular);
            const isThirdCard = index === 2;

            return (
              <div
                key={tier.id}
                className={`h-full ${isThirdCard ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <SpotlightCard
                  as="article"
                  variant={isPopular ? "chrome" : "glass"}
                  className={`h-full flex flex-col justify-between gap-gutter-lg rounded-2xl p-gutter-lg sm:p-gutter-xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 ${
                    isPopular
                      ? "card-chrome-featured text-black"
                      : "liquid-glass-card bg-white/[0.03] backdrop-blur-xl text-white border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]"
                  }`}
                >
                  <div className="relative z-10 flex flex-col gap-gutter-lg">
                    <div className="flex items-start justify-between gap-gutter-sm">
                      <div className="flex flex-col gap-1">
                        {isPopular && tier.popularBadge && (
                          <span className="inline-flex items-center self-start rounded-full bg-[#09090B] border border-[#262626] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] px-2.5 py-0.5 font-label text-label-md text-white mb-1">
                            {tier.popularBadge}
                          </span>
                        )}
                        <h3
                          className={`font-headline text-title-lg ${
                            isPopular ? "text-black" : "text-white"
                          }`}
                        >
                          {tier.name}
                        </h3>
                        <p
                          className={`font-body text-body-sm ${
                            isPopular ? "text-[#3F3F46]" : "text-[#A1A1AA]"
                          }`}
                        >
                          {tier.tagline}
                        </p>
                      </div>

                      {billingCycle === "quarterly" && (
                        <span
                          className={`animate-price-fluid rounded-full px-2.5 py-0.5 font-mono text-mono-sm shrink-0 ${
                            isPopular
                              ? "border border-[#262626] bg-[#09090B] text-white"
                              : "border border-white/20 bg-white/[0.06] text-[#E4E4E7]"
                          }`}
                        >
                          {tier.quarterly.savingsBadge}
                        </span>
                      )}
                    </div>

                    <div
                      className={`flex flex-col gap-1 border-y py-gutter-md ${
                        isPopular ? "border-[#D4D4D8]" : "border-white/10"
                      }`}
                    >
                      <div
                        key={billingCycle}
                        className="animate-price-fluid flex flex-col gap-1"
                      >
                        {billingCycle === "quarterly" && (
                          <span
                            className={`font-mono text-mono-sm line-through tabular-nums ${
                              isPopular ? "text-[#52525B]" : "text-[#A1A1AA]"
                            }`}
                          >
                            {tier.quarterly.strikePrice}
                          </span>
                        )}
                        <div className="flex items-baseline gap-1.5">
                          <span
                            className={`font-headline text-headline-lg-mobile md:text-headline-lg tabular-nums ${
                              isPopular ? "text-black" : "text-white"
                            }`}
                          >
                            {activePricing.price}
                          </span>
                          <span
                            className={`font-body text-body-sm ${
                              isPopular ? "text-[#3F3F46]" : "text-[#A1A1AA]"
                            }`}
                          >
                            {activePricing.period}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ul className="flex flex-col gap-2.5">
                      {tier.specs.map((spec) => (
                        <li
                          key={spec}
                          className={`flex items-center gap-2.5 text-body-sm ${
                            isPopular ? "text-black" : "text-white"
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 ${
                              isPopular ? "text-black" : "text-[#A1A1AA]"
                            }`}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier, billingCycle)}
                    className={`relative z-10 w-full min-h-[48px] rounded-DEFAULT px-gutter-md py-3 font-label text-label-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 ${
                      isPopular
                        ? "btn-obsidian-chrome focus-visible:ring-[#050505]"
                        : "btn-liquid-glass focus-visible:ring-white"
                    }`}
                  >
                    {activePricing.ctaLabel}
                  </button>
                </SpotlightCard>
              </div>
            );
          })}
        </AnimatedContent>

        {/* Glossy Dark Liquid Glass capsule add-on bar with spotlight & AnimatedContent */}
        <AnimatedContent
          distance={60}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
        >
          <SpotlightCard
            as="div"
            id="jasa-deploy"
            className="liquid-glass-card rounded-2xl md:rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_18px_44px_-22px_rgba(255,255,255,0.12)] px-gutter-lg md:px-7 py-gutter-md flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md scroll-mt-24"
          >
            <div className="relative z-10 flex items-center gap-gutter-md">
              <span className="w-10 h-10 rounded-full border border-white/20 bg-white/[0.05] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] text-white flex items-center justify-center shrink-0">
                <Terminal className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <h3 className="font-headline text-title-md text-white">
                  {DEPLOY_ADDON.title} · {DEPLOY_ADDON.price}
                </h3>
                <p className="font-body text-body-sm text-[#A1A1AA]">
                  {DEPLOY_ADDON.description}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onSelectDeployAddon}
              className="relative z-10 min-h-[44px] w-full md:w-auto inline-flex items-center justify-center rounded-full btn-liquid-primary px-6 py-2.5 font-label text-label-lg active:scale-[0.98] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {DEPLOY_ADDON.ctaLabel}
            </button>
          </SpotlightCard>
        </AnimatedContent>
      </div>
    </section>
  );
}
