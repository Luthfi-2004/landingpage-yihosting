"use client";

import type { KeyboardEvent } from "react";
import { CheckCircle2, Rocket, ShieldCheck, Star, Wrench } from "lucide-react";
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
      className="py-16 md:py-section px-gutter-md md:px-page-margin relative scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Pilih Paket Sesuai Kebutuhan Proyekmu
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Harga jujur buat mahasiswa dan developer. Yang tertera di sini itu yang kamu bayar.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Siklus penagihan"
          className="glass-surface p-1.5 rounded-full inline-flex items-center gap-1 max-w-full"
        >
          <button
            id="btn-billing-monthly"
            type="button"
            role="tab"
            aria-selected={billingCycle === "monthly"}
            onClick={() => onBillingCycleChange("monthly")}
            onKeyDown={handleTabKeyDown}
            className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full font-label text-label-md active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              billingCycle === "monthly"
                ? "bg-primary text-on-primary shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                : "text-on-surface-variant hover:text-on-surface"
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
            className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full inline-flex items-center gap-2 font-label text-label-md active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              billingCycle === "quarterly"
                ? "bg-primary text-on-primary shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <span>3 Bulan</span>
            <span className="font-label text-label-sm px-2.5 py-0.5 rounded-full bg-surface text-secondary border border-secondary/40 whitespace-nowrap">
              Hemat Rp 50rb!
            </span>
          </button>
        </div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {PRICING_TIERS.map((tier) => {
            const activePricing =
              billingCycle === "monthly" ? tier.monthly : tier.quarterly;
            const isPopular = Boolean(tier.popular);

            return (
              <div key={tier.id} className="relative h-full">
                {isPopular && (
                  <div
                    className="ambient-cta-glow absolute -inset-3 rounded-3xl pointer-events-none opacity-80"
                    aria-hidden="true"
                  />
                )}

                <article
                  className={`${
                    isPopular ? "glass-popular" : "glass-surface"
                  } glass-card-hover rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full relative`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    {/* Top row: optional popular tag on left + honest savings badge at top right */}
                    <div className="flex items-start justify-between gap-2 min-h-[28px]">
                      {isPopular && tier.popularBadge ? (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-on-primary border border-primary-bright/50">
                          <Star className="w-3.5 h-3.5" aria-hidden="true" />
                          <span className="font-label text-label-sm">
                            {tier.popularBadge}
                          </span>
                        </div>
                      ) : (
                        <span aria-hidden="true" />
                      )}

                      {billingCycle === "quarterly" && (
                        <span className="font-mono text-mono-sm px-2.5 py-1 rounded-full bg-secondary/15 border border-secondary/35 text-secondary shrink-0">
                          {tier.quarterly.savingsBadge}
                        </span>
                      )}
                    </div>

                    <header className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        {tier.name}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {tier.tagline}
                      </p>
                    </header>

                    {/* Price summary block */}
                    <div className="flex flex-col gap-1.5">
                      {billingCycle === "quarterly" && (
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-mono-sm text-on-surface-variant line-through tabular-nums">
                            {tier.quarterly.strikePrice}
                          </span>
                        </div>
                      )}

                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-mono text-mono-lg-mobile md:text-mono-lg text-on-surface tabular-nums">
                          {activePricing.price}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          {activePricing.period}
                        </span>
                      </div>

                      <p className="font-body text-body-sm text-secondary">
                        {activePricing.sublabel}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPlan(tier, billingCycle)}
                      className={`w-full min-h-[48px] py-3 px-6 rounded-full font-label text-label-lg active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                        isPopular
                          ? "glow-blue-btn bg-primary text-on-primary border border-primary-bright/40 hover:bg-primary-bright"
                          : "glass-surface text-on-surface hover:bg-white/[0.08] hover:border-blue-500/40"
                      }`}
                    >
                      {activePricing.ctaLabel}
                    </button>

                    {/* Thin divider separating price/CTA from technical specs */}
                    <div className="border-t border-white/[0.08] pt-4 flex flex-col gap-4">
                      <div className="flex flex-col gap-2.5">
                        <span className="font-label text-label-sm text-on-surface-variant">
                          Spesifikasi Server
                        </span>
                        <ul className="flex flex-col gap-2.5">
                          {tier.serverSpecs.map((spec) => (
                            <li key={spec} className="flex items-center gap-2.5">
                              <CheckCircle2
                                className="w-[18px] h-[18px] text-secondary shrink-0"
                                aria-hidden="true"
                              />
                              <span className="font-body text-body-md text-on-surface">
                                {spec}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="border-t border-white/[0.06] pt-3 flex flex-col gap-2.5">
                        <span className="font-label text-label-sm text-success">
                          Bonus Termasuk (Gratis yipanel &amp; SSL)
                        </span>
                        <ul className="flex flex-col gap-2">
                          {tier.includedBonuses.map((bonus) => (
                            <li key={bonus} className="flex items-center gap-2.5">
                              <ShieldCheck
                                className="w-[18px] h-[18px] text-success shrink-0"
                                aria-hidden="true"
                              />
                              <span className="font-body text-body-sm text-on-surface">
                                {bonus}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        <div
          id="jasa-deploy"
          className="w-full glass-surface glass-card-hover rounded-3xl border-secondary/30 p-gutter-lg sm:p-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg relative overflow-hidden scroll-mt-24"
        >
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <div className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary">
              <Wrench className="w-[15px] h-[15px]" aria-hidden="true" />
              <span className="font-label text-label-sm">Layanan Tambahan</span>
            </div>

            <h3 className="font-headline text-headline-md text-on-surface">
              {DEPLOY_ADDON.title}
            </h3>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {DEPLOY_ADDON.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-gutter-md shrink-0 w-full lg:w-auto">
            <div className="flex items-baseline gap-1.5">
              <span className="font-body text-body-sm text-on-surface-variant">
                Mulai
              </span>
              <span className="font-mono text-headline-sm text-secondary tabular-nums">
                {DEPLOY_ADDON.price}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {DEPLOY_ADDON.unit}
              </span>
            </div>

            <button
              type="button"
              onClick={onSelectDeployAddon}
              className="glow-blue-btn w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-primary text-on-primary border border-primary-bright/40 hover:bg-primary-bright active:scale-[0.98] font-label text-label-lg transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <Rocket className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>{DEPLOY_ADDON.ctaLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
