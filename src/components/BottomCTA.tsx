"use client";

import { ArrowRight, Rocket } from "lucide-react";
import { ImageSlot } from "./ImageSlot";

interface BottomCTAProps {
  onSelectDeployAddon: () => void;
  ctaImageAvailable: boolean;
}

export function BottomCTA({ onSelectDeployAddon, ctaImageAvailable }: BottomCTAProps) {
  return (
    <section className="bg-[#09090B] text-white py-16 md:py-section px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto">
        <div className="apple-glass-dark rounded-3xl p-gutter-lg sm:p-gutter-xl md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md text-left">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
                Siap Bawa Proyekmu Online Hari Ini?
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] max-w-xl text-pretty">
                Mulai dari{" "}
                <span className="text-white font-mono tabular-nums">Rp 50.000/bulan</span>{" "}
                atau ambil paket hemat 3 bulan{" "}
                <span className="text-white font-mono tabular-nums">Rp 100.000</span>.
                Gak sempat setup? Tim kami bantu deploy sampai beres.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-2 w-full sm:w-auto">
                <a
                  href="#harga"
                  className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <span className="font-label text-label-lg">Pilih Paket Sekarang</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onSelectDeployAddon}
                  className="apple-glass-dark min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white hover:bg-white/[0.08] hover:border-white/20 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <Rocket className="w-[18px] h-[18px] text-[#38BDF8]" aria-hidden="true" />
                  <span className="font-label text-label-lg">Pesan Jasa Deploy</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 max-w-sm w-full mx-auto lg:ml-auto">
              <ImageSlot
                filename="cta-rocket-3d.png"
                available={ctaImageAvailable}
                alt="Ilustrasi 3D roket deploy cepat YiHosting"
                width={600}
                height={600}
                ratioLabel="1:1"
                aspectClass="aspect-square"
                variant="dark"
                title="CTA 3D Rocket Asset Slot"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
