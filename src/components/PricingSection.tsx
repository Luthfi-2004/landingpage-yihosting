"use client";

import type { KeyboardEvent } from "react";
import { CheckCircle2, Rocket, Star, Wrench } from "lucide-react";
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
      className="py-16 md:py-section px-gutter-md md:px-page-margin relative scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Pilih Paket Sesuai Kebutuhanmu
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Harga transparan ramah mahasiswa &amp; developer. Tanpa biaya tersembunyi.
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
            className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              billingCycle === "monthly"
                ? "bg-primary text-on-primary shadow-[0_0_20px_rgba(37,99,235,0.45)]"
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
            className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full inline-flex items-center gap-2 font-label text-label-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
              billingCycle === "quarterly"
                ? "bg-primary text-on-primary shadow-[0_0_20px_rgba(37,99,235,0.45)]"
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
              <article
                key={tier.id}
                className={`${
                  isPopular ? "glass-popular" : "glass-surface"
                } rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full relative`}
              >
                <div className="flex flex-col gap-gutter-md">
                  {isPopular && tier.popularBadge && (
                    <div className="inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-on-primary border border-primary-bright/50">
                      <Star className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="font-label text-label-sm">
                        {tier.popularBadge}
                      </span>
                    </div>
                  )}

                  <header className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {tier.name}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {tier.tagline}
                    </p>
                  </header>

                  <div className="flex flex-col gap-1 pt-2">
                    {billingCycle === "quarterly" && tier.quarterly.strikePrice && (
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

                  <ul className="flex flex-col gap-3 pt-4 border-t border-on-surface/10">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <CheckCircle2
                          className="w-[18px] h-[18px] text-secondary shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-body text-body-md text-on-surface">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer>
                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier, billingCycle)}
                    className={`w-full min-h-[48px] py-3 px-6 rounded-full font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                      isPopular
                        ? "glow-blue-btn bg-primary text-on-primary border border-primary-bright/40 hover:bg-primary-bright"
                        : "glass-surface text-on-surface hover:bg-on-surface/10"
                    }`}
                  >
                    {activePricing.ctaLabel}
                  </button>
                </footer>
              </article>
            );
          })}
        </div>

        <div
          id="jasa-deploy"
          className="w-full glass-surface rounded-xl border-secondary/30 p-gutter-lg sm:p-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-lg relative overflow-hidden scroll-mt-24"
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
              className="glow-blue-btn w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-primary text-on-primary border border-primary-bright/40 hover:bg-primary-bright font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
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
