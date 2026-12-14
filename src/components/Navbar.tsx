"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import {
  LogOut,
  Menu,
  Plus,
  ReceiptText,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NAV_LINKS } from "@/data/yihosting";
import { BrandMark } from "./BrandMark";
import type { GooeyNavItem } from "./GooeyNav";

const GooeyNav = dynamic(() => import("./GooeyNav"), { ssr: false });

const GOOEY_CHROME_COLORS = ["#ffffff", "#e4e4e7", "#d4d4d8"];

export function Navbar() {
  const { data: session, status } = useSession();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    NAV_LINKS[0]?.href ?? "#top"
  );
  const scrollLockUntilRef = useRef<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const selectHref = (href: string) => {
    scrollLockUntilRef.current = Date.now() + 900;
    setActiveHref(href);
  };

  const navItems = useMemo<GooeyNavItem[]>(
    () =>
      NAV_LINKS.map((link) => ({
        label: link.label,
        href: link.href,
      })),
    []
  );

  const activeIndex = Math.max(
    0,
    NAV_LINKS.findIndex((link) => link.href === activeHref)
  );

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 48;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((link) => link.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < scrollLockUntilRef.current) return;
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
    <header
      className={`fixed inset-x-0 top-0 z-50 flex flex-col items-center pointer-events-none transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled ? "px-4 pt-3 sm:pt-4" : "px-4 sm:px-6 pt-3 sm:pt-5"
        }`}
    >
      <div
        className={`pointer-events-auto w-full flex items-center justify-between gap-2 transition-[max-width,padding,background-color,box-shadow,border-radius] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled
          ? "max-w-[920px] rounded-full bg-[#09090B]/35 backdrop-blur-2xl shadow-[inset_0_0_24px_0_rgba(255,255,255,0.06),0_20px_48px_-16px_rgba(0,0,0,0.85)] px-3.5 py-1.5"
          : "max-w-[1680px] rounded-full bg-transparent px-0 sm:px-2 lg:px-6 xl:px-10 py-2"
          }`}
      >
        <a
          href="#top"
          aria-label="YiHosting Beranda"
          onClick={() => {
            selectHref("#top");
            setMobileOpen(false);
          }}
          className="group inline-flex items-center gap-2.5 min-h-[44px] pl-1 pr-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
        >
          <span className="transition-transform duration-300 group-hover:scale-105">
            <BrandMark />
          </span>
          <span
            className={`font-headline font-semibold text-white transition-[font-size,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${scrolled ? "text-sm sm:text-[15px]" : "text-base sm:text-lg"
              }`}
          >
            YiHosting
          </span>
        </a>

        <div className="hidden md:flex items-center">
          {isDesktop ? (
            <GooeyNav
              items={navItems}
              activeIndex={activeIndex}
              onChange={(index) => {
                const next = NAV_LINKS[index];
                if (next) selectHref(next.href);
              }}
              theme="dark"
              size="sm"
              color="#ffffff"
              activeTextColor="#050505"
              colors={GOOEY_CHROME_COLORS}
              frame={false}
              particleCount={15}
              spread={56}
              animationTime={600}
              timeVariance={300}
              gooeyness={0.5}
              wobble={0.5}
              hoverEffect={true}
            />
          ) : (
            <nav aria-label="Navigasi utama" className="flex items-center gap-0.5">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-[13px] py-[7px] rounded-full text-[13px] font-medium leading-[1.2] ${index === activeIndex
                    ? "bg-white text-[#050505]"
                    : "text-[#f4f4f5]/65"
                    }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {status === "loading" ? (
            <span
              aria-hidden="true"
              className="h-10 w-24 rounded-full bg-white/[0.06] animate-pulse"
            />
          ) : session?.user ? (
            <div className="flex items-center gap-1.5 shrink-0">
              <Link
                href="/pesanan-saya"
                className="min-h-[40px] px-3.5 rounded-full bg-white text-[#050505] hover:bg-[#E4E4E7] font-label text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ReceiptText className="size-3.5 shrink-0" aria-hidden="true" />
                <span>Pesanan</span>
              </Link>

              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Menu akun Google"
                    className="size-10 rounded-full border border-white/15 bg-white/[0.08] hover:bg-white/[0.15] inline-flex items-center justify-center overflow-hidden transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
                  >
                    {session.user.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={session.user.image}
                        alt={session.user.name || "Avatar Google"}
                        referrerPolicy="no-referrer"
                        className="size-full object-cover"
                      />
                    ) : (
                      <span className="font-mono text-xs font-bold text-white">
                        {(session.user.name || session.user.email || "U")
                          .charAt(0)
                          .toUpperCase()}
                      </span>
                    )}
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  className="w-56 rounded-xl border-[#262626] bg-[#111111] p-1.5 text-white shadow-2xl"
                >
                  <DropdownMenuLabel className="px-2.5 py-2 font-normal">
                    <p className="text-xs font-semibold text-white truncate">
                      {session.user.name || "Pelanggan Yihosting"}
                    </p>
                    <p className="font-mono text-[11px] text-[#A1A1AA] truncate">
                      {session.user.email}
                    </p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-[#242428]" />
                  <DropdownMenuItem
                    asChild
                    className="min-h-[38px] rounded-lg px-2.5 text-xs sm:text-sm text-[#E4E4E7] focus:bg-[#1E1E24] focus:text-white cursor-pointer"
                  >
                    <Link href="/order">
                      <Plus className="size-4 shrink-0" aria-hidden="true" />
                      <span>Pesan Hosting</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-[#242428]" />
                  <DropdownMenuItem
                    onClick={() => void signOut({ callbackUrl: "/" })}
                    className="min-h-[38px] rounded-lg px-2.5 text-xs sm:text-sm text-red-200 focus:bg-[#1C1012] focus:text-red-100 cursor-pointer"
                  >
                    <LogOut className="size-4 shrink-0" aria-hidden="true" />
                    <span>Keluar</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <Link
              href="/login"
              className="min-h-[40px] px-4 rounded-full bg-white text-[#050505] hover:bg-[#E4E4E7] font-label text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Masuk
            </Link>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden min-h-[44px] px-3 rounded-full inline-flex items-center justify-center gap-1.5 text-[#E4E4E7] hover:text-white hover:bg-white/[0.08] active:scale-[0.97] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
          >
            <span className="font-label text-label-md">
              {mobileOpen ? "Tutup" : "Menu"}
            </span>
            {mobileOpen ? (
              <X className="w-4 h-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4 shrink-0" strokeWidth={1.85} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-drawer"
        aria-label="Navigasi mobile"
        className={`md:hidden pointer-events-auto w-full max-w-[740px] mt-2 overflow-y-auto rounded-3xl bg-[#09090B]/55 backdrop-blur-2xl shadow-[inset_0_0_24px_0_rgba(255,255,255,0.06),0_24px_56px_-18px_rgba(0,0,0,0.9)] transition-[max-height,opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${mobileOpen
          ? "max-h-[calc(100dvh-5.5rem)] opacity-100 translate-y-0"
          : "max-h-0 opacity-0 -translate-y-2 pointer-events-none overflow-hidden"
          }`}
      >
        <ul className="flex flex-col gap-1 p-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    selectHref(link.href);
                    setMobileOpen(false);
                  }}
                  className={`min-h-[44px] px-4 rounded-2xl flex items-center font-label text-label-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${isActive
                    ? "bg-white text-[#050505] font-semibold"
                    : "text-[#A1A1AA] hover:text-white hover:bg-white/[0.06]"
                    }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
