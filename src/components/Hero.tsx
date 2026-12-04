"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import BlurText from "./BlurText";
import RotatingText from "./RotatingText";
import ShinyText from "./ShinyText";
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

const HERO_PILLARS = [
  { value: "Berbasis Akun", label: "Kelola lewat browser" },
  { value: "SSL Gratis", label: "Aktif otomatis" },
  { value: "Backup Mingguan", label: "Otomatis & terjadwal" },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const liquidLayerRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const liquidLayer = liquidLayerRef.current;
    const contentLayer = contentLayerRef.current;
    if (!section || !liquidLayer || !contentLayer) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let rafId = 0;

    const syncScrollParallax = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const height = Math.max(section.offsetHeight, 620);
      const progress = Math.min(1, Math.max(0, scrollY / (height * 0.85)));

      const liquidOpacity = 1 - progress * 0.86;
      const liquidShift = Math.min(scrollY * 0.2, 120);
      const liquidScale = 1 + progress * 0.04;
      liquidLayer.style.opacity = liquidOpacity.toFixed(3);
      liquidLayer.style.transform = `translate3d(0, ${liquidShift.toFixed(1)}px, 0) scale(${liquidScale.toFixed(3)})`;

      const contentOpacity = 1 - progress * 0.78;
      const contentShift = Math.min(scrollY * 0.1, 64);
      contentLayer.style.opacity = contentOpacity.toFixed(3);
      contentLayer.style.transform = `translate3d(0, ${contentShift.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScrollParallax);
      }
    };

    syncScrollParallax();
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
      className="relative min-h-[640px] md:min-h-[760px] flex items-center bg-[#050505] overflow-hidden"
    >
      {/* Full-Bleed LiquidChrome extending all the way to top-0 behind the floating z-50 Navbar */}
      <div
        ref={liquidLayerRef}
        aria-hidden="true"
        className="pointer-events-auto absolute inset-0 -top-24 z-0 w-full h-[115%] will-change-transform"
      >
        <div className="relative w-full h-full">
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

      {/* Top left open for Navbar refraction; subtle side fades, center contrast scrim & tall bottom melt */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_58%_52%_at_50%_54%,rgba(5,5,5,0.74)_0%,rgba(5,5,5,0.36)_52%,rgba(5,5,5,0.78)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 md:w-40 z-[1] bg-gradient-to-r from-[#050505] via-[#050505]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 md:w-40 z-[1] bg-gradient-to-l from-[#050505] via-[#050505]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-52 sm:h-64 z-[1] bg-gradient-to-b from-transparent via-[#050505]/75 to-[#050505]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] rounded-full bg-zinc-400/[0.08] blur-3xl z-[2]"
      />

      {/* Foreground Hero Content */}
      <div
        ref={contentLayerRef}
        className="relative z-10 max-w-5xl mx-auto w-full px-gutter-lg pt-28 pb-24 sm:pt-32 sm:pb-28 md:pt-36 md:pb-32 flex flex-col items-center text-center gap-gutter-lg will-change-transform"
      >
        <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-balance max-w-4xl pb-1 flex flex-col items-center gap-1 drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]">
          <ShinyText
            text="Your Website Deserves"
            color="#d4d4d8"
            shineColor="#ffffff"
            speed={3.2}
            delay={1.4}
            shineWidth={36}
            glow={0.22}
          />
          <span className="inline-flex items-center justify-center min-h-[1.18em] w-full">
            <RotatingText
              texts={[
                "Better Hosting.",
                "Simple Control.",
                "Free Auto SSL.",
                "Weekly Backup.",
              ]}
              effect="blur"
              blur={6}
              rotationInterval={3000}
              staggerDuration={0.025}
              staggerFrom="first"
              splitBy="characters"
              mainClassName="justify-center overflow-hidden py-0.5"
              splitLevelClassName="overflow-hidden"
              elementLevelClassName="text-liquid-chrome"
            />
          </span>
        </h1>

        <BlurText
          text="Web hosting yang mudah dikelola untuk mahasiswa, developer, dan bisnis. Jalankan website-mu tanpa harus repot mengurus server."
          animateBy="words"
          direction="bottom"
          delay={40}
          blur={6}
          distance={14}
          stepDuration={0.32}
          trigger="load"
          className="font-body text-body-md sm:text-body-lg text-[#E4E4E7] max-w-2xl justify-center text-center drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)]"
        />

        <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs w-full sm:w-auto">
          <a
            href="#hosting"
            className="group min-h-[48px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-DEFAULT btn-liquid-primary px-gutter-lg py-3 font-label text-label-lg active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
          >
            <span>Lihat Paket Hosting</span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </a>

          <a
            href="#fitur"
            className="min-h-[48px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-DEFAULT btn-liquid-glass px-gutter-lg py-3 font-label text-label-lg active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
          >
            <span>Pelajari Fitur</span>
          </a>
        </div>

        <SpotlightCard
          as="div"
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-gutter-lg rounded-2xl liquid-glass-card bg-[#050505]/55 backdrop-blur-2xl shadow-[inset_0_0_28px_0_rgba(255,255,255,0.04),0_22px_52px_-20px_rgba(0,0,0,0.92)] p-5 sm:px-7 sm:py-5 mt-2 w-full max-w-2xl"
        >
          {HERO_PILLARS.map((item) => (
            <div
              key={item.label}
              className="relative z-10 flex flex-col items-center gap-0.5"
            >
              <span className="font-headline text-title-md text-white">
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
