"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/yihosting";
import { BrandMark } from "./BrandMark";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("#top");

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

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
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 pt-3 sm:pt-4 px-gutter-md sm:px-gutter-lg pointer-events-none">
      <div className="pointer-events-auto max-w-5xl mx-auto rounded-full bg-white/[0.045] backdrop-blur-2xl shadow-[inset_0_0_24px_0_rgba(255,255,255,0.04),0_20px_44px_-18px_rgba(0,0,0,0.92)] px-4 sm:px-6 py-2 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          onClick={() => setActiveHref("#top")}
          className="inline-flex items-center gap-2.5 min-h-[44px] rounded-full px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <BrandMark />
          <span className="font-headline text-title-lg text-white tracking-tight">
            YiHosting
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                aria-current={isActive ? "page" : undefined}
                className={`relative inline-flex items-center font-body text-body-sm transition-all duration-200 py-2 px-3.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isActive
                    ? "text-white bg-white/[0.08] shadow-[inset_0_0_16px_rgba(255,255,255,0.12)]"
                    : "text-[#A1A1AA] hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href="#hosting"
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] rounded-full btn-liquid-primary px-5 py-2 font-label text-label-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
          >
            Pesan Sekarang
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 rounded-full btn-liquid-glass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {mobileOpen ? (
              <X className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            )}
            <span className="font-label text-label-md">
              {mobileOpen ? "Tutup" : "Menu"}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="animate-drawer-fluid pointer-events-auto md:hidden max-w-5xl mx-auto mt-2 rounded-2xl bg-[#09090B]/92 backdrop-blur-2xl shadow-[inset_0_0_24px_0_rgba(255,255,255,0.03),0_22px_48px_-16px_rgba(0,0,0,0.96)] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveHref(link.href);
                  setMobileOpen(false);
                }}
                className={`flex items-center min-h-[44px] px-3.5 rounded-xl font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isActive
                    ? "text-white bg-white/[0.08]"
                    : "text-[#A1A1AA] hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                <span>{link.label}</span>
              </a>
            );
          })}

          <div className="pt-2 mt-1 sm:hidden">
            <a
              href="#hosting"
              onClick={() => setMobileOpen(false)}
              className="w-full min-h-[44px] inline-flex items-center justify-center rounded-full btn-liquid-primary px-gutter-md py-2.5 font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Pesan Sekarang
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
