"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  CreditCard,
  FolderUp,
  Globe,
  PackageCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/yihosting";

const HowItWorksStepper = dynamic(() => import("./HowItWorksStepper"), {
  ssr: false,
});

const STEP_ICONS = [
  PackageCheck,
  ShoppingBag,
  CreditCard,
  Sparkles,
  FolderUp,
  Globe,
] as const;

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mountStepper, setMountStepper] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMountStepper(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="cara-kerja"
      ref={sectionRef}
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-[#050505] text-white scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/2 -translate-y-1/2 w-[540px] h-[280px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(161,161,170,0.07)_0%,transparent_70%)]"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-2 max-w-2xl">
          <p className="font-label text-label-md text-[#A1A1AA]">
            Cara Kerja
          </p>
            <h2
              id="how-it-works-heading"
              className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5"
            >
              Dari Pilih Paket ke Online Tanpa Ribet
            </h2>
            <p className="font-body text-body-md text-[#A1A1AA]">
              Enam langkah jelas dari memilih paket, bayar QRIS harga asli,
              hingga verifikasi aktivasi akun Yipanel oleh admin.
            </p>
        </div>

        <div>
          {mountStepper ? (
            <HowItWorksStepper />
          ) : (
            <div className="rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {HOW_IT_WORKS_STEPS.map((item, index) => {
                const Icon = STEP_ICONS[index] ?? Globe;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 flex flex-col gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-white/[0.08] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[11px] font-medium tabular-nums text-[#A1A1AA]">
                          LANGKAH {item.step}
                        </span>
                        <h3 className="font-headline text-base font-semibold text-white">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <p className="font-body text-sm text-[#A1A1AA] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
