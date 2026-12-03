"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/yihosting";
import { BrandMark } from "./BrandMark";

interface NavbarProps {
  onOpenLogin: () => void;
}

export function Navbar({ onOpenLogin }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLightSurface, setIsLightSurface] = useState(false);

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
    let frameId = 0;

    const updateSurface = () => {
      frameId = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      const sections = document.querySelectorAll<HTMLElement>(
        "#main-content > section, footer"
      );
      const probeY = 48;
      let onDark = false;
      let matched = false;

      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          onDark = section.dataset.navTheme === "dark";
          matched = true;
          break;
        }
      }

      if (!matched) {
        onDark = scrollY < 320;
      }

      setIsLightSurface(!onDark);
    };

    const scheduleUpdate = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateSurface);
      }
    };

    updateSurface();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const capsuleGlassClass = isLightSurface
    ? "bg-white/55 border border-slate-900/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_8px_32px_rgba(0,0,0,0.12)]"
    : "bg-white/10 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(0,0,0,0.2)]";

  const drawerGlassClass = isLightSurface
    ? "bg-white/75 border border-slate-900/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_32px_rgba(0,0,0,0.14)]"
    : "bg-zinc-900/45 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(0,0,0,0.25)]";

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex flex-col items-center pointer-events-none">
      <nav
        aria-label="Navigasi utama"
        data-scrolled={isScrolled ? "true" : "false"}
        data-surface={isLightSurface ? "light" : "dark"}
        className={`backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 ease-out w-[calc(100%-2rem)] max-w-5xl rounded-full px-gutter-md md:px-gutter-lg py-2 flex items-center justify-between gap-gutter-sm md:gap-gutter-md pointer-events-auto ${capsuleGlassClass}`}
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 min-h-[44px] pr-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          <BrandMark />
          <span
            className={`font-headline text-title-lg tracking-tight transition-colors duration-300 ${
              isLightSurface ? "text-slate-900" : "text-white"
            }`}
          >
            YiHosting
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-label text-label-md py-2 px-1 rounded-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                isLightSurface
                  ? "text-slate-700 hover:text-slate-900"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenLogin}
            className={`hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full active:scale-[0.98] font-label text-label-md transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] whitespace-nowrap ${
              isLightSurface
                ? "bg-[#09090B] text-white hover:bg-[#27272A]"
                : "bg-white text-[#09090B] hover:bg-[#E4E4E7]"
            }`}
          >
            Client Area
          </button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 rounded-full border active:scale-[0.98] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
              isLightSurface
                ? "bg-slate-900/[0.06] border-slate-900/15 text-slate-900 hover:bg-slate-900/10"
                : "bg-white/10 border-white/20 text-white hover:bg-white/15"
            }`}
          >
            {mobileOpen ? (
              <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span className="font-label text-label-md">
              {mobileOpen ? "Tutup" : "Menu"}
            </span>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className={`lg:hidden backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300 w-[calc(100%-2rem)] max-w-5xl mt-2 rounded-3xl p-gutter-md flex flex-col gap-1 pointer-events-auto ${drawerGlassClass}`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center min-h-[44px] px-4 rounded-DEFAULT font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                isLightSurface
                  ? "text-slate-900 hover:bg-slate-900/[0.06]"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </a>
          ))}

          <div
            className={`pt-2 mt-2 border-t flex flex-col sm:hidden gap-2 ${
              isLightSurface ? "border-slate-900/10" : "border-white/15"
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className={`w-full min-h-[44px] px-4 rounded-full active:scale-[0.98] font-label text-label-lg transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                isLightSurface
                  ? "bg-[#09090B] text-white hover:bg-[#27272A]"
                  : "bg-white text-[#09090B] hover:bg-[#E4E4E7]"
              }`}
            >
              Client Area
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
