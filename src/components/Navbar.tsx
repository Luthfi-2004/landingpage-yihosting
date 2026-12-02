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
    <header className="fixed top-4 inset-x-0 z-50 flex flex-col items-center pointer-events-none">
      <nav
        aria-label="Navigasi utama"
        className="glass-nav backdrop-blur-xl w-[calc(100%-2rem)] max-w-5xl rounded-full px-gutter-md md:px-gutter-lg py-2 flex items-center justify-between gap-gutter-sm md:gap-gutter-md pointer-events-auto"
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 min-h-[44px] pr-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <BrandMark withGlow />
          <span className="font-headline text-title-lg text-on-surface tracking-tight">
            YiHosting
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-md text-on-surface-variant hover:text-on-surface py-2 px-1 rounded-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenLogin}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full font-label text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-on-surface/5 active:scale-[0.98] transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            Masuk
          </button>

          <a
            href="#harga"
            className="glow-blue-btn hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full bg-primary text-on-primary border border-primary-bright/40 hover:bg-primary-bright active:scale-[0.98] font-label text-label-md transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary whitespace-nowrap"
          >
            Mulai Sekarang
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 rounded-full bg-on-surface/5 border border-on-surface/10 text-on-surface hover:bg-on-surface/10 active:scale-[0.98] transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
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
          className="lg:hidden glass-nav backdrop-blur-xl w-[calc(100%-2rem)] max-w-5xl mt-2 rounded-xl p-gutter-md flex flex-col gap-1 pointer-events-auto"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[44px] px-4 rounded-DEFAULT font-label text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-on-surface/5 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              {link.label}
            </a>
          ))}

          <div className="pt-2 mt-2 border-t border-on-surface/10 flex flex-col sm:hidden gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLogin();
              }}
              className="w-full min-h-[44px] px-4 rounded-full bg-on-surface/5 border border-on-surface/10 font-label text-label-lg text-on-surface hover:bg-on-surface/10 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              Masuk ke yipanel
            </button>
            <a
              href="#harga"
              onClick={() => setMobileOpen(false)}
              className="glow-blue-btn w-full min-h-[44px] inline-flex items-center justify-center px-4 rounded-full bg-primary text-on-primary border border-primary-bright/40 hover:bg-primary-bright active:scale-[0.98] font-label text-label-lg transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              Mulai Sekarang
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
