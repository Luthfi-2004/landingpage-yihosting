"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import {
  PACKAGE_LIST,
  type BillingCycleKey,
} from "@/config/packages";
import { formatRupiah } from "@/lib/utils";
import AnimatedContent from "./AnimatedContent";
import Magnet from "./Magnet";
import PixelCard from "./PixelCard";

const PIXEL_CARD_PRESETS = {
  standard: {
    colors: "#ffffff,#d4d4d8,#a1a1aa",
    glowColor: "#e4e4e7",
    gap: 8,
    speed: 26,
    pixelSize: 2,
    spotlight: 0.35,
    glow: 0.28,
    opacity: 0.28,
    fade: 0.35,
  },
  featured: {
    colors: "#ffffff,#f4f4f5,#d4d4d8",
    glowColor: "#ffffff",
    gap: 7,
    speed: 30,
    pixelSize: 2,
    spotlight: 0.42,
    glow: 0.34,
    opacity: 0.34,
    fade: 0.3,
  },
} as const;

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycleKey>("monthly");

  return (
    <section
      id="hosting"
      className="relative z-10 overflow-hidden bg-[#050505] text-white scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[380px] rounded-full bg-zinc-400/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-1/4 w-[380px] h-[160px] rounded-full bg-zinc-300/[0.07] blur-3xl"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
        <AnimatedContent
          distance={48}
          direction="vertical"
          duration={0.7}
          threshold={0.1}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-2 max-w-2xl">
              <p className="font-label text-label-md text-[#A1A1AA]">
                Paket Web Hosting &amp; Yipanel
              </p>
              <h2 className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5">
                Pilih Paket Sesuai Kebutuhan Website-mu
              </h2>
              <p className="font-body text-body-md text-[#A1A1AA]">
                Harga transparan tanpa biaya tersembunyi. Bayar bulanan atau
                hemat 2 bulan dengan paket tahunan.
              </p>
            </div>

            <div
              role="group"
              aria-label="Pilih siklus penagihan"
              className="inline-flex self-start md:self-auto items-center gap-1 rounded-full bg-white/[0.04] p-1"
            >
              <button
                type="button"
                aria-pressed={billingCycle === "monthly"}
                onClick={() => setBillingCycle("monthly")}
                className={`min-h-[40px] px-4 rounded-full font-label text-label-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  billingCycle === "monthly"
                    ? "bg-white text-[#050505] font-semibold"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                Bulanan
              </button>
              <button
                type="button"
                aria-pressed={billingCycle === "yearly"}
                onClick={() => setBillingCycle("yearly")}
                className={`min-h-[40px] px-4 rounded-full font-label text-label-md transition-all inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  billingCycle === "yearly"
                    ? "bg-white text-[#050505] font-semibold"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                <span>Tahunan</span>
                <span
                  className={`text-[11px] font-mono ${
                    billingCycle === "yearly"
                      ? "text-[#050505]/70"
                      : "text-[#E4E4E7]"
                  }`}
                >
                  Hemat 2 Bln
                </span>
              </button>
            </div>
          </div>
        </AnimatedContent>

        <AnimatedContent
          distance={48}
          direction="vertical"
          duration={0.7}
          threshold={0.1}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
        >
          {PACKAGE_LIST.map((pkg, index) => {
            const isRecommended = Boolean(pkg.recommended);
            const isThirdCard = index === 2;
            const pixelConfig = isRecommended
              ? PIXEL_CARD_PRESETS.featured
              : PIXEL_CARD_PRESETS.standard;
            const displayShortPrice =
              billingCycle === "yearly"
                ? pkg.shortYearlyLabel
                : pkg.shortMonthlyLabel;
            const exactPrice = pkg.prices[billingCycle];

            return (
              <div
                key={pkg.slug}
                className={`h-full ${isThirdCard ? "md:col-span-2 lg:col-span-1" : ""}`}
              >
                <PixelCard
                  theme="dark"
                  shape="square"
                  origin="pointer"
                  trigger="hover"
                  clickPulse={false}
                  intro
                  introDelay={index * 140}
                  noFocus
                  radius={16}
                  colors={pixelConfig.colors}
                  glowColor={pixelConfig.glowColor}
                  gap={pixelConfig.gap}
                  speed={pixelConfig.speed}
                  pixelSize={pixelConfig.pixelSize}
                  spotlight={pixelConfig.spotlight}
                  glow={pixelConfig.glow}
                  opacity={pixelConfig.opacity}
                  fade={pixelConfig.fade}
                  className={`pixel-card--pricing ${
                    isRecommended ? "pixel-card--pricing-featured" : ""
                  }`}
                >
                  <article className="h-full w-full flex flex-col justify-between gap-gutter-lg p-gutter-lg sm:p-gutter-xl text-white">
                    <div className="flex flex-col gap-gutter-lg">
                      <div className="flex items-start justify-between gap-gutter-sm">
                        <div className="flex flex-col gap-1">
                          <span className="font-label text-label-md text-[#A1A1AA]">
                            {pkg.audience}
                          </span>
                          <h3 className="font-headline text-title-lg text-white">
                            {pkg.name}
                          </h3>
                          <p className="font-body text-body-sm text-[#A1A1AA]">
                            {pkg.description}
                          </p>
                        </div>

                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-label text-label-md shrink-0 ${
                            isRecommended
                              ? "bg-white text-black shadow-[0_6px_18px_-6px_rgba(255,255,255,0.35)]"
                              : "bg-white/[0.08] text-[#E4E4E7]"
                          }`}
                        >
                          {pkg.tag}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1 py-gutter-sm">
                        <span
                          className={`font-headline text-headline-lg-mobile md:text-headline-lg tabular-nums ${
                            isRecommended ? "text-liquid-chrome" : "text-white"
                          }`}
                        >
                          {displayShortPrice}
                        </span>
                        <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                          {formatRupiah(exactPrice)} /{" "}
                          {billingCycle === "yearly" ? "tahun" : "bulan"}
                        </span>
                      </div>

                      <div className="flex flex-col gap-3">
                        <p className="font-label text-label-md text-[#E4E4E7]">
                          Spesifikasi paket:
                        </p>
                        <ul className="flex flex-col gap-2.5">
                          {pkg.specs.map((spec) => (
                            <li
                              key={spec}
                              className="flex items-start gap-2.5 text-body-sm text-[#F4F4F5]"
                            >
                              <Check
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isRecommended
                                    ? "text-white"
                                    : "text-[#A1A1AA]"
                                }`}
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <Magnet
                      padding={36}
                      magnetStrength={5}
                      maxOffset={8}
                      wrapperClassName="w-full"
                      innerClassName="w-full"
                    >
                      <Link
                        href={`/order?paket=${pkg.slug}`}
                        className={`w-full min-h-[48px] rounded-DEFAULT px-gutter-md py-3 font-label text-label-lg inline-flex items-center justify-center active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          isRecommended
                            ? "btn-liquid-primary"
                            : "btn-liquid-glass"
                        }`}
                      >
                        Pesan {pkg.name}
                      </Link>
                    </Magnet>
                  </article>
                </PixelCard>
              </div>
            );
          })}
        </AnimatedContent>

        <p className="font-body text-body-sm text-[#A1A1AA] text-center max-w-3xl mx-auto">
          Aktivasi akun Yipanel diproses manual oleh admin setelah konfirmasi
          pembayaran QRIS beserta kode unik pada tagihan Anda.
        </p>
      </div>
    </section>
  );
}
