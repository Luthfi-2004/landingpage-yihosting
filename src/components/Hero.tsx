"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

const LiquidChrome = dynamic(() => import("./LiquidChrome"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="w-full h-full bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(255,255,255,0.08)_0%,rgba(5,5,5,0)_72%)]"
    />
  ),
});

const HERO_METRICS = [
  { value: "Rp 100rb", label: "Promo 3 Bln" },
  { value: "~3.500 MB/s", label: "NVMe Gen4 I/O" },
  { value: "YiPanel Rp 0", label: "Lisensi Panel" },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const liquidLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const liquidLayer = liquidLayerRef.current;
    if (!section || !liquidLayer) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let rafId = 0;

    const syncScrollFade = () => {
      rafId = 0;
      const height = Math.max(section.offsetHeight, 500);
      const progress = Math.min(1, Math.max(0, window.scrollY / (height * 0.85)));
      const opacity = 1 - progress * 0.86;
      liquidLayer.style.opacity = opacity.toFixed(3);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScrollFade);
      }
    };

    syncScrollFade();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[540px] md:min-h-[640px] flex items-center bg-[#050505] overflow-hidden"
    >
      {/* Interactive React Bits LiquidChrome WebGL Stage (fades smoothly on scroll) */}
      <div
        ref={liquidLayerRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 flex items-center justify-center transition-opacity duration-150 ease-out will-change-[opacity]"
      >
        <div className="relative w-full h-[500px] md:h-[600px]">
          <LiquidChrome
            color="#ffffff"
            speed={0.2}
            amplitude={0.3}
            detail={4}
            thickness={1}
            interactive
            frequencyX={3}
            frequencyY={3}
            depth={1}
            roughness={0.3}
            exposure={1}
            rippleStrength={1}
            rippleSize={1}
            tilt={1}
            intro
            lightMode={false}
          />
        </div>
      </div>

      {/* Seamless #050505 Edge Vignette, Side Fades & Tall Bottom Melt (pointer-events-none) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_62%_58%_at_50%_44%,rgba(5,5,5,0.74)_0%,rgba(5,5,5,0.42)_52%,rgba(5,5,5,0.96)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-32 md:w-44 z-[1] bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-32 md:w-44 z-[1] bg-gradient-to-l from-[#050505] via-[#050505]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 z-[1] bg-gradient-to-b from-[#050505] via-[#050505]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-56 z-[1] bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505]"
      />

      {/* Foreground Hero Content (Always Crisp on z-10) */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-gutter-lg pt-16 pb-24 sm:pt-20 sm:pb-28 md:pt-24 md:pb-32 flex flex-col items-center text-center gap-gutter-lg">
        <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-liquid-chrome text-balance max-w-3xl pb-1 drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]">
          Cloud Hosting &amp; VPS NVMe.
        </h1>

        <p className="font-body text-body-md sm:text-body-lg text-[#E4E4E7] max-w-xl text-pretty drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]">
          Cepat, murah, tanpa biaya lisensi cPanel. Node Jakarta IIX dan Singapore dengan isolasi Cgroup v2.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs w-full sm:w-auto">
          <a
            href="#harga"
            className="group min-h-[48px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-DEFAULT btn-liquid-primary px-gutter-lg py-3 font-label text-label-lg active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
          >
            <span>Lihat Harga</span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>

          <a
            href="#kontak"
            className="min-h-[48px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-DEFAULT btn-liquid-glass px-gutter-lg py-3 font-label text-label-lg active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
          >
            <span>Chat WhatsApp</span>
          </a>
        </div>

        <SpotlightCard
          as="div"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-gutter-md rounded-2xl liquid-glass-card bg-[#050505]/55 backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25),0_20px_48px_-20px_rgba(0,0,0,0.9)] p-4 sm:px-6 sm:py-4 mt-2 w-full max-w-xl"
        >
          {HERO_METRICS.map((item, index) => (
            <div
              key={item.label}
              className={`relative z-10 flex flex-col items-center gap-0.5 ${
                index > 0
                  ? "border-t border-white/10 pt-3 sm:border-t-0 sm:pt-0 sm:border-l sm:pl-gutter-md"
                  : ""
              }`}
            >
              <span className="font-headline text-title-md sm:text-title-lg text-white tabular-nums">
                {item.value}
              </span>
              <span className="font-body text-body-sm text-[#A1A1AA]">
                {item.label}
              </span>
            </div>
          ))}
        </SpotlightCard>
      </div>
    </section>
  );
}
