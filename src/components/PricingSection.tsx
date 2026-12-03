"use client";

import type { KeyboardEvent } from "react";
import { CheckCircle2, Rocket, ShieldCheck, Star, Wrench } from "lucide-react";
import { Reveal } from "./Reveal";
import {
  DEPLOY_ADDON,
  PRICING_TIERS,
  type BillingCycle,
  type PricingTier,
} from "@/data/yihosting";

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
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      onBillingCycleChange(billingCycle === "monthly" ? "quarterly" : "monthly");
    }
  };

  return (
    <section
      id="harga"
      className="bg-white text-[#0F172A] py-16 md:py-section px-gutter-md md:px-page-margin relative scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-gutter-xl">
        <Reveal delay={0}>
          <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#0F172A] text-balance">
              Pilih Paket Sesuai Kebutuhan Proyekmu
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-[#475569] text-pretty">
              Harga jujur buat mahasiswa dan developer. Yang tertera di sini itu yang kamu bayar.
            </p>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div
            role="tablist"
            aria-label="Siklus penagihan"
            className="bg-[#F8FAFC] border border-[#E2E8F0] p-1.5 rounded-full inline-flex items-center gap-1 max-w-full shadow-[0_4px_16px_rgb(0,0,0,0.03)]"
          >
            <button
              id="btn-billing-monthly"
              type="button"
              role="tab"
              aria-selected={billingCycle === "monthly"}
              onClick={() => onBillingCycleChange("monthly")}
              onKeyDown={handleTabKeyDown}
              className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full font-label text-label-md active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                billingCycle === "monthly"
                  ? "bg-[#09090B] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              Bulanan
            </button>

            <button
              id="btn-billing-quarterly"
              type="button"
              role="tab"
              aria-selected={billingCycle === "quarterly"}
              onClick={() => onBillingCycleChange("quarterly")}
              onKeyDown={handleTabKeyDown}
              className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full inline-flex items-center gap-2 font-label text-label-md active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                billingCycle === "quarterly"
                  ? "bg-[#2563EB] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <span>3 Bulan</span>
              <span
                className={`font-label text-label-sm px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                  billingCycle === "quarterly"
                    ? "bg-white text-[#2563EB]"
                    : "bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]"
                }`}
              >
                Hemat Rp 50rb!
              </span>
            </button>
          </div>
        </Reveal>

        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {PRICING_TIERS.map((tier, index) => {
            const activePricing =
              billingCycle === "monthly" ? tier.monthly : tier.quarterly;
            const isPopular = Boolean(tier.popular);

            return (
              <Reveal key={tier.id} delay={index * 60} className="h-full">
                <article
                  className={`card-lift rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full relative bg-white ${
                    isPopular
                      ? "border-2 border-[#2563EB] shadow-[0_12px_36px_rgb(15,23,42,0.08)]"
                      : "apple-card-light hover:border-[#CBD5E1]"
                  }`}
                >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-start justify-between gap-2 min-h-[28px]">
                    {isPopular && tier.popularBadge ? (
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2563EB] text-white">
                        <Star className="w-3.5 h-3.5" aria-hidden="true" />
                        <span className="font-label text-label-sm">
                          {tier.popularBadge}
                        </span>
                      </div>
                    ) : (
                      <span aria-hidden="true" />
                    )}

                    {billingCycle === "quarterly" && (
                      <span className="font-mono text-mono-sm px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] shrink-0">
                        {tier.quarterly.savingsBadge}
                      </span>
                    )}
                  </div>

                  <header className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-headline-sm text-[#0F172A]">
                      {tier.name}
                    </h3>
                    <p className="font-body text-body-sm text-[#475569]">
                      {tier.tagline}
                    </p>
                  </header>

                  <div className="flex flex-col gap-1.5">
                    {billingCycle === "quarterly" && (
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-mono-sm text-[#64748B] line-through tabular-nums">
                          {tier.quarterly.strikePrice}
                        </span>
                      </div>
                    )}

                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-mono text-mono-lg-mobile md:text-mono-lg text-[#0F172A] tabular-nums">
                        {activePricing.price}
                      </span>
                      <span className="font-body text-body-sm text-[#475569]">
                        {activePricing.period}
                      </span>
                    </div>

                    <p className="font-body text-body-sm text-[#2563EB] font-medium">
                      {activePricing.sublabel}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier, billingCycle)}
                    className={`w-full min-h-[48px] py-3 px-6 rounded-full font-label text-label-lg active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isPopular
                        ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                        : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] hover:bg-[#F1F5F9] hover:border-[#CBD5E1]"
                    }`}
                  >
                    {activePricing.ctaLabel}
                  </button>

                  <div className="border-t border-[#E2E8F0] pt-4 flex flex-col gap-4">
                    <div className="flex flex-col gap-2.5">
                      <span className="font-label text-label-sm text-[#475569]">
                        Spesifikasi Server
                      </span>
                      <ul className="flex flex-col gap-2.5">
                        {tier.serverSpecs.map((spec) => (
                          <li key={spec} className="flex items-center gap-2.5">
                            <CheckCircle2
                              className="w-[18px] h-[18px] text-[#2563EB] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="font-body text-body-md text-[#0F172A]">
                              {spec}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-[#E2E8F0] pt-3 flex flex-col gap-2.5">
                      <span className="font-label text-label-sm text-[#047857]">
                        Bonus &amp; Jaminan Termasuk
                      </span>
                      <ul className="flex flex-col gap-2">
                        {tier.includedBonuses.map((bonus) => (
                          <li key={bonus} className="flex items-center gap-2.5">
                            <ShieldCheck
                              className="w-[18px] h-[18px] text-[#047857] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="font-body text-body-sm text-[#0F172A]">
                              {bonus}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="w-full">
        <div
          id="jasa-deploy"
          className="w-full apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg relative overflow-hidden scroll-mt-24"
        >
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <div className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#2563EB]">
              <Wrench className="w-[15px] h-[15px]" aria-hidden="true" />
              <span className="font-label text-label-sm">Layanan Tambahan</span>
            </div>

            <h3 className="font-headline text-headline-md text-[#0F172A]">
              {DEPLOY_ADDON.title}
            </h3>

            <p className="font-body text-body-md text-[#475569] text-pretty">
              {DEPLOY_ADDON.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-gutter-md shrink-0 w-full lg:w-auto">
            <div className="flex items-baseline gap-1.5">
              <span className="font-body text-body-sm text-[#475569]">
                Mulai
              </span>
              <span className="font-mono text-headline-sm text-[#2563EB] tabular-nums">
                {DEPLOY_ADDON.price}
              </span>
              <span className="font-body text-body-sm text-[#475569]">
                {DEPLOY_ADDON.unit}
              </span>
            </div>

            <button
              type="button"
              onClick={onSelectDeployAddon}
              className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] active:scale-[0.98] font-label text-label-lg transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <Rocket
                className="w-[18px] h-[18px] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
              <span>{DEPLOY_ADDON.ctaLabel}</span>
            </button>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
