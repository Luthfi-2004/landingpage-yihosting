"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import RotatingText from "./RotatingText";

const LiquidChrome = dynamic(() => import("./LiquidChrome"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="w-full h-full bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(255,255,255,0.08)_0%,rgba(5,5,5,0)_72%)]"
    />
  ),
});

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const liquidLayerRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);
  const [mountChrome, setMountChrome] = useState(false);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) return undefined;

    let idleId: number | null = null;
    const timerId = window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setMountChrome(true), {
          timeout: 1200,
        });
      } else {
        setMountChrome(true);
      }
    }, 350);

    return () => {
      window.clearTimeout(timerId);
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const liquidLayer = liquidLayerRef.current;
    const contentLayer = contentLayerRef.current;
    if (!section || !liquidLayer || !contentLayer) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let rafId = 0;
    let cachedHeight = 620;

    const syncScrollParallax = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      if (scrollY <= 0) {
        liquidLayer.style.opacity = "1";
        liquidLayer.style.transform = "translate3d(0, 0, 0) scale(1)";
        contentLayer.style.opacity = "1";
        contentLayer.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const height = Math.max(cachedHeight, 620);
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

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver((entries) => {
            const entry = entries[0];
            if (entry) cachedHeight = entry.contentRect.height || 620;
          })
        : null;
    observer?.observe(section);

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScrollParallax);
      }
    };

    if (window.scrollY > 0) {
      syncScrollParallax();
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[540px] sm:min-h-[640px] md:min-h-[760px] flex items-center bg-[#050505] overflow-hidden"
    >
      <div
        ref={liquidLayerRef}
        aria-hidden="true"
        className="pointer-events-auto absolute inset-0 -top-24 z-0 w-full h-[115%] will-change-transform"
      >
        <div className="relative w-full h-full">
          {mountChrome ? (
            <LiquidChrome
              color="#ffffff"
              speed={0.14}
              amplitude={0.34}
              detail={4}
              thickness={1.15}
              interactive
              frequencyX={2.8}
              frequencyY={2.8}
              depth={1.2}
              roughness={0.18}
              exposure={1.08}
              rippleStrength={1.25}
              rippleSize={1.1}
              tilt={1.2}
              intro={false}
              lightMode={false}
              maxDevicePixelRatio={1.5}
            />
          ) : (
            <div
              aria-hidden="true"
              className="w-full h-full bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(255,255,255,0.08)_0%,rgba(5,5,5,0)_72%)]"
            />
          )}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_58%_52%_at_50%_54%,rgba(5,5,5,0.68)_0%,rgba(5,5,5,0.28)_52%,rgba(5,5,5,0.72)_100%)]"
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
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(161,161,170,0.08)_0%,transparent_70%)] z-[2]"
      />

      <div
        ref={contentLayerRef}
        className="relative z-10 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-20 sm:pt-32 sm:pb-28 md:pt-36 md:pb-32 flex flex-col items-center text-center gap-gutter-lg"
      >
        <h1 className="font-headline tracking-tight text-display-xl-mobile md:text-display-xl text-balance max-w-4xl pb-1 flex flex-col items-center gap-1">
          <span className="bg-gradient-to-r from-zinc-300 via-white to-zinc-300 bg-clip-text text-transparent">
            Your Website Deserves
          </span>
          <span className="inline-flex items-center justify-center min-h-[1.18em] w-full">
            <RotatingText
              texts={[
                "Better Hosting.",
                "Simple Control.",
                "Free Auto SSL.",
                "Weekly Backup.",
              ]}
              rotationInterval={3000}
              mainClassName="justify-center overflow-hidden py-1.5"
              elementLevelClassName="text-liquid-chrome"
            />
          </span>
        </h1>

        <p className="font-body text-body-md sm:text-body-lg text-[#E4E4E7] max-w-2xl text-center">
          Web hosting yang mudah dikelola untuk mahasiswa, developer, dan bisnis. Jalankan website-mu tanpa harus repot mengurus server.
        </p>

        <a
          href="#hosting"
          className="group min-h-[48px] px-7 py-3 rounded-full btn-liquid-primary font-label text-label-lg inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>Pilih Paket Hosting</span>
          <ArrowRight
            className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
