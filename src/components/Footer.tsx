import Link from "next/link";
import { PACKAGE_LIST } from "@/config/packages";
import AnimatedContent from "./AnimatedContent";
import { BrandMark } from "./BrandMark";

const FOOTER_LINKS = [
  { label: "Paket Hosting", href: "#hosting" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "FAQ", href: "#faq" },
];

export function Footer() {
  return (
    <footer
      id="kontak"
      className="relative bg-[#050505] text-white pt-12 sm:pt-16 md:pt-20 pb-gutter-lg overflow-hidden scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/5 top-12 w-[420px] h-[220px] rounded-full bg-zinc-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 w-[720px] h-[160px] rounded-full bg-zinc-400/[0.07] blur-3xl"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex flex-col gap-10 md:gap-gutter-xl">
        <AnimatedContent
          distance={48}
          direction="vertical"
          duration={0.7}
          threshold={0.1}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter-xl"
        >
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 self-start min-h-[44px] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <BrandMark />
              <span className="font-headline text-title-lg text-white">
                YiHosting
              </span>
            </a>
            <p className="font-body text-body-sm text-[#A1A1AA] max-w-sm">
              Web Hosting berbasis akun yang mudah dikelola melalui browser untuk mahasiswa, developer, freelancer, dan pemilik bisnis.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <h3 className="font-title text-title-md text-white">Navigasi</h3>
            <ul className="flex flex-col gap-0.5 font-body text-body-sm text-[#A1A1AA]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] hover:text-white hover:translate-x-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/pesanan-saya"
                  className="inline-flex items-center min-h-[44px] hover:text-white hover:translate-x-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                >
                  Pesanan Saya
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2">
            <h3 className="font-title text-title-md text-white">
              Layanan Hosting
            </h3>
            <ul className="flex flex-col gap-0.5 font-body text-body-sm text-[#A1A1AA]">
              {PACKAGE_LIST.map((pkg) => (
                <li key={pkg.slug}>
                  <Link
                    href={`/order?paket=${pkg.slug}`}
                    className="inline-flex items-center justify-between gap-4 min-h-[44px] w-full max-w-xs hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
                  >
                    <span>{pkg.name}</span>
                    <span className="font-mono text-mono-sm text-[#E4E4E7] tabular-nums">
                      {pkg.shortMonthlyLabel}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedContent>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-center sm:text-left font-body text-body-sm text-[#A1A1AA]">
          <span>© 2026 YiHosting. Seluruh hak cipta dilindungi.</span>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-gutter-lg gap-y-1">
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
              fontFamily="var(--font-schibsted), ui-sans-serif, system-ui, sans-serif"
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
