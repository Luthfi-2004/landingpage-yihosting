"use client";

import { useEffect, useMemo, useState } from "react";
import {
  HelpCircle,
  Home,
  Layers,
  LayoutGrid,
  ShoppingBag,
} from "lucide-react";
import { NAV_LINKS } from "@/data/yihosting";
import { BrandMark } from "./BrandMark";
import GooeyNav, { type GooeyNavItem } from "./GooeyNav";

const NAV_ICONS: Record<string, typeof Home> = {
  "#top": Home,
  "#hosting": Layers,
  "#fitur": LayoutGrid,
  "#faq": HelpCircle,
};

const GOOEY_CHROME_COLORS = ["#ffffff", "#e4e4e7", "#d4d4d8"];

export function FloatingSideRail() {
  const [activeHref, setActiveHref] = useState<string>(
    NAV_LINKS[0]?.href ?? "#top"
  );

  const navItems = useMemo<GooeyNavItem[]>(
    () =>
      NAV_LINKS.map((link) => {
        const Icon = NAV_ICONS[link.href] ?? LayoutGrid;
        return {
          href: link.href,
          ariaLabel: link.label,
          tooltip: link.label,
          icon: <Icon className="w-4 h-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />,
        };
      }),
    []
  );

  const activeIndex = Math.max(
    0,
    NAV_LINKS.findIndex((link) => link.href === activeHref)
  );

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.65] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Navigasi samping"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 lg:bottom-auto lg:left-5 lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2 z-50 flex pointer-events-none"
    >
      <div className="pointer-events-auto flex flex-row lg:flex-col items-center gap-1.5 lg:gap-2 rounded-full bg-white/[0.045] backdrop-blur-2xl shadow-[inset_0_0_24px_0_rgba(255,255,255,0.04),0_20px_44px_-18px_rgba(0,0,0,0.92)] p-1.5 lg:p-2">
        {/* Brand */}
        <a
          href="#top"
          aria-label="YiHosting Beranda"
          onClick={() => setActiveHref("#top")}
          className="group relative w-11 h-11 rounded-full inline-flex items-center justify-center transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <BrandMark />
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute left-full ml-3 px-3 py-1.5 rounded-full bg-[#09090B]/92 backdrop-blur-xl shadow-[0_12px_28px_-10px_rgba(0,0,0,0.92)] font-headline text-label-md text-white whitespace-nowrap opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200"
          >
            YiHosting
          </span>
        </a>

        {/* GooeyNav Navigation Links */}
        <div className="px-0.5 lg:px-0 lg:py-1">
          <GooeyNav
            items={navItems}
            activeIndex={activeIndex}
            onChange={(index) => {
              const next = NAV_LINKS[index];
              if (next) setActiveHref(next.href);
            }}
            theme="dark"
            color="#ffffff"
            activeTextColor="#050505"
            colors={GOOEY_CHROME_COLORS}
            frame={false}
            particleCount={12}
            spread={44}
            animationTime={550}
            timeVariance={240}
            gooeyness={0.55}
            wobble={0.45}
            hoverEffect={true}
            className="gooey-nav--rail"
          />
        </div>

        {/* Primary CTA */}
        <a
          href="#hosting"
          aria-label="Pesan Sekarang"
          onClick={() => setActiveHref("#hosting")}
          className="group relative w-11 h-11 rounded-full btn-liquid-primary inline-flex items-center justify-center active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute left-full ml-3 px-3 py-1.5 rounded-full bg-white text-[#050505] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.92)] font-label text-label-md whitespace-nowrap opacity-0 -translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200"
          >
            Pesan Sekarang
          </span>
        </a>
      </div>
    </aside>
  );
}
