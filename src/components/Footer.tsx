import Image from "next/image";
import Link from "next/link";
import { PAYMENT_METHODS } from "@/data/yihosting";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="bg-[#F8FAFC] text-[#0F172A] border-t border-[#E2E8F0] py-12 md:py-16 px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-gutter-md">
            <a
              href="#top"
              className="flex items-center gap-2.5 self-start rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <BrandMark />
              <span className="font-headline text-title-lg text-[#0F172A]">
                YiHosting
              </span>
            </a>
            <p className="font-body text-body-sm text-[#475569] max-w-sm text-pretty">
              Cloud Hosting &amp; VPS NVMe berperforma tinggi dengan harga ramah mahasiswa dan developer Indonesia.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-[#0F172A]">Layanan</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#harga"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-[#475569] hover:text-[#0F172A] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                >
                  Paket Mahasiswa
                </a>
              </li>
              <li>
                <a
                  href="#harga"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-[#475569] hover:text-[#0F172A] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                >
                  Paket Developer
                </a>
              </li>
              <li>
                <a
                  href="#harga"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-[#475569] hover:text-[#0F172A] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                >
                  Paket Pro / Startup
                </a>
              </li>
              <li>
                <a
                  href="#jasa-deploy"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-[#475569] hover:text-[#0F172A] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                >
                  Jasa Bantu Deploy
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-[#0F172A]">Platform</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="#fitur-server"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-[#475569] hover:text-[#0F172A] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                >
                  Fitur Server
                </a>
              </li>
              <li>
                <a
                  href="#perbandingan"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-[#475569] hover:text-[#0F172A] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                >
                  Perbandingan Layanan
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="inline-flex items-center min-h-[36px] font-body text-body-sm text-[#475569] hover:text-[#0F172A] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
                >
                  FAQ &amp; Bantuan
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h3 className="font-label text-label-md text-[#0F172A]">
                Metode Pembayaran
              </h3>
              <p className="font-body text-body-sm text-[#475569]">
                QRIS, Virtual Account bank, e-wallet, hingga kartu internasional.
              </p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-4 gap-2">
              {PAYMENT_METHODS.map((method) => (
                <div
                  key={method.id}
                  title={method.name}
                  className="bg-white border border-[#E2E8F0] rounded-xl h-10 px-2.5 flex items-center justify-center shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                >
                  <Image
                    src={method.logoSrc}
                    alt={method.name}
                    width={method.width}
                    height={method.height}
                    unoptimized
                    className="max-h-[20px] max-w-[56px] w-auto h-auto object-contain select-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-[#475569] text-center sm:text-left">
            © 2026 YiHosting Indonesia. Seluruh hak cipta dilindungi.
          </p>

          <div className="flex items-center gap-gutter-md">
            <Link
              href="/syarat-ketentuan"
              className="inline-flex items-center min-h-[44px] px-2 font-body text-body-sm text-[#475569] hover:text-[#0F172A] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
            >
              Syarat &amp; Ketentuan
            </Link>
            <Link
              href="/kebijakan-privasi"
              className="inline-flex items-center min-h-[44px] px-2 font-body text-body-sm text-[#475569] hover:text-[#0F172A] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
            >
              Kebijakan Privasi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
