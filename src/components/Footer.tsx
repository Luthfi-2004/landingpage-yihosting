import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Send } from "lucide-react";
import { PAYMENT_METHODS } from "@/data/yihosting";
import { BrandMark } from "./BrandMark";
import { RevealOnScroll } from "./RevealOnScroll";

interface FooterProps {
  onOpenDeploy: () => void;
}

export function Footer({ onOpenDeploy }: FooterProps) {
  return (
    <footer
      id="kontak"
      className="relative bg-[#050505] text-white pt-12 sm:pt-16 md:pt-20 pb-gutter-lg overflow-hidden scroll-mt-20"
    >
      {/* Ambient Silver Glow behind Footer payment glass tiles & chrome wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/5 top-12 w-[420px] h-[220px] rounded-full bg-zinc-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[720px] h-[160px] rounded-full bg-zinc-400/[0.07] blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg flex flex-col gap-10 md:gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter-xl">
          {/* Brand & Direct Contact */}
          <RevealOnScroll delay={0} className="md:col-span-5">
            <div className="flex flex-col gap-gutter-md">
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 self-start min-h-[44px] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <BrandMark />
                <span className="font-headline text-title-lg text-white">
                  YiHosting
                </span>
              </a>
              <p className="font-body text-body-sm text-[#A1A1AA] max-w-xs">
                Cloud Hosting &amp; VPS NVMe tanpa biaya lisensi cPanel.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenDeploy}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-DEFAULT btn-liquid-primary px-4 py-2 font-label text-label-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>WhatsApp Support</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenDeploy}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-DEFAULT btn-liquid-glass px-4 py-2 font-label text-label-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Send className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Telegram Support</span>
                </button>
              </div>
            </div>
          </RevealOnScroll>

          {/* Essential Links */}
          <RevealOnScroll delay={90} className="md:col-span-3">
            <div className="flex flex-col gap-2">
              <h3 className="font-title text-title-md text-white">Navigasi</h3>
              <ul className="flex flex-col gap-1 font-body text-body-sm text-[#A1A1AA]">
                <li>
                  <a
                    href="#harga"
                    className="inline-flex items-center min-h-[44px] hover:text-white hover:translate-x-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    Paket Harga
                  </a>
                </li>
                <li>
                  <a
                    href="#jasa-deploy"
                    className="inline-flex items-center min-h-[44px] hover:text-white hover:translate-x-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    Jasa Bantu Deploy
                  </a>
                </li>
                <li>
                  <a
                    href="#fitur"
                    className="inline-flex items-center min-h-[44px] hover:text-white hover:translate-x-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    Fitur Utama
                  </a>
                </li>
              </ul>
            </div>
          </RevealOnScroll>

          {/* Monochrome Payment Brand SVGs */}
          <RevealOnScroll delay={180} className="md:col-span-4">
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-title-md text-white">
                Metode Pembayaran
              </h3>
              <ul
                aria-label="Metode pembayaran yang didukung"
                className="grid grid-cols-3 sm:grid-cols-4 gap-2"
              >
                {PAYMENT_METHODS.map((method) => (
                  <li
                    key={method.id}
                    title={method.name}
                    className="group h-11 rounded-lg bg-white/[0.03] backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] hover:-translate-y-0.5 hover:bg-white/[0.06] hover:border-white/30 transition-all duration-200 ease-out px-2.5 py-2 flex items-center justify-center"
                  >
                    <Image
                      src={method.src}
                      alt={method.name}
                      width={method.width}
                      height={method.height}
                      unoptimized
                      className={`${method.heightClass} w-auto max-w-full object-contain grayscale invert brightness-110 opacity-85 transition-all duration-200 group-hover:opacity-100 group-hover:scale-105`}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="border-t border-white/10 pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-body text-body-sm text-[#A1A1AA]">
          <span>© 2026 YiHosting Indonesia. Seluruh hak cipta dilindungi.</span>
          <div className="flex items-center gap-gutter-lg">
            <Link
              href="/syarat-ketentuan"
              className="inline-flex items-center min-h-[44px] hover:text-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
            >
              Syarat &amp; Ketentuan
            </Link>
            <Link
              href="/kebijakan-privasi"
              className="inline-flex items-center min-h-[44px] hover:text-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
            >
              Kebijakan Privasi
            </Link>
          </div>
        </div>

        {/* Oversized Liquid Chrome Metallic Gradient Brand Wordmark */}
        <div className="pt-gutter-sm select-none" aria-hidden="true">
          <svg viewBox="0 0 1200 180" className="w-full h-auto">
            <defs>
              <linearGradient
                id="metallic-wordmark"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="28%" stopColor="#F4F4F5" stopOpacity="0.82" />
                <stop offset="52%" stopColor="#71717A" stopOpacity="0.48" />
                <stop offset="76%" stopColor="#D4D4D8" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#18181B" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient
                id="metallic-wordmark-stroke"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
                <stop offset="50%" stopColor="#A1A1AA" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.28" />
              </linearGradient>
            </defs>
            <text
              x="600"
              y="150"
              textAnchor="middle"
              fill="url(#metallic-wordmark)"
              stroke="url(#metallic-wordmark-stroke)"
              strokeWidth="1"
              fontFamily="var(--font-space-grotesk), sans-serif"
              fontWeight="700"
              fontSize="172"
              letterSpacing="12"
            >
              YIHOSTING
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
