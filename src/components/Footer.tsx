import Link from "next/link";
import { PAYMENT_BADGES } from "@/data/yihosting";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-on-surface/10 bg-surface-container-low/80 py-12 md:py-14 px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <a
              href="#top"
              className="flex items-center gap-2.5 self-start rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              <BrandMark />
              <span className="font-headline text-title-lg text-on-surface">
                YiHosting
              </span>
            </a>
            <p className="font-body text-body-sm text-on-surface-variant">
              Cloud Hosting &amp; VPS harga mahasiswa dan developer Indonesia, lengkap dengan panel kontrol ringan yipanel.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-md text-on-surface">Layanan</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#harga"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
                >
                  Paket Mahasiswa
                </a>
              </li>
              <li>
                <a
                  href="#harga"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
                >
                  Paket Developer
                </a>
              </li>
              <li>
                <a
                  href="#harga"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
                >
                  Paket Pro / Startup
                </a>
              </li>
              <li>
                <a
                  href="#jasa-deploy"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
                >
                  Jasa Bantu Deploy
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-md text-on-surface">Platform</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#fitur-yipanel"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
                >
                  Kontrol Panel yipanel
                </a>
              </li>
              <li>
                <a
                  href="#perbandingan"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
                >
                  Perbandingan cPanel
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
                >
                  FAQ &amp; Bantuan
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-label text-label-md text-on-surface">
              Metode Pembayaran
            </h3>
            <div className="flex flex-wrap gap-2">
              {PAYMENT_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="font-mono text-mono-sm px-2.5 py-1 rounded-sm glass-surface text-on-surface"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-on-surface/10 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-on-surface-variant text-center sm:text-left">
            © 2026 YiHosting Indonesia. Seluruh hak cipta dilindungi.
          </p>

          <div className="flex items-center gap-gutter-md">
            <Link
              href="/syarat-ketentuan"
              className="inline-flex items-center min-h-[44px] px-2 font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
            >
              Syarat &amp; Ketentuan
            </Link>
            <Link
              href="/kebijakan-privasi"
              className="inline-flex items-center min-h-[44px] px-2 font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
            >
              Kebijakan Privasi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
