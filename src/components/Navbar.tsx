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

  return (
    <header className="fixed top-0 inset-x-0 z-50 pt-3 sm:pt-4 px-gutter-md sm:px-gutter-lg pointer-events-none">
      <div className="pointer-events-auto max-w-5xl mx-auto rounded-full bg-white/[0.03] backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25),0_18px_40px_-18px_rgba(0,0,0,0.9)] px-4 sm:px-6 py-2 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 min-h-[44px] rounded-full px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <BrandMark />
          <span className="font-headline text-title-lg text-white tracking-tight">
            YiHosting
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-body-sm text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition-all duration-200 py-2 px-3.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onOpenLogin}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] rounded-full btn-liquid-primary px-5 py-2 font-label text-label-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
          >
            Client Area
          </button>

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
          className="animate-drawer-fluid pointer-events-auto md:hidden max-w-5xl mx-auto mt-2 rounded-2xl bg-[#09090B]/90 backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25),0_20px_44px_-16px_rgba(0,0,0,0.95)] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[44px] px-3.5 rounded-xl font-label text-label-lg text-[#A1A1AA] hover:text-white hover:bg-white/[0.06] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {link.label}
            </a>
          ))}

          <div className="pt-2 mt-1 border-t border-white/10 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="w-full min-h-[44px] rounded-full btn-liquid-primary px-gutter-md py-2.5 font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Client Area
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
