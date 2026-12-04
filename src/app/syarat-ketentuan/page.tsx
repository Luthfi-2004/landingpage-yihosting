import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description:
    "Syarat dan ketentuan layanan Web Hosting berbasis akun YiHosting.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white px-gutter-md md:px-page-margin py-12 md:py-16">
      <div className="max-w-3xl mx-auto flex flex-col gap-gutter-lg">
        <header className="flex items-center justify-between gap-4 pb-gutter-md border-b border-[#262626]">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
          >
            <BrandMark />
            <span className="font-headline text-title-lg text-white">
              YiHosting
            </span>
          </Link>

          <Link
            href="/"
            className="btn-liquid-glass inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full font-label text-label-md text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Kembali</span>
          </Link>
        </header>

        <main className="rounded-2xl liquid-glass-card bg-white/[0.03] backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5">
            Syarat &amp; Ketentuan Layanan YiHosting
          </h1>
          <p className="font-body text-body-md text-[#A1A1AA]">
            Ketentuan ini mengatur penggunaan layanan Web Hosting berbasis akun di YiHosting.
          </p>

          <section className="flex flex-col gap-2 pt-2">
            <h2 className="font-title text-title-lg text-white">
              1. Ruang Lingkup Layanan
            </h2>
            <p className="font-body text-body-md text-[#A1A1AA]">
              YiHosting menyediakan layanan Web Hosting berbasis akun yang dikelola melalui antarmuka browser. Infrastruktur hosting dikelola oleh YiHosting, dan akses SSH atau terminal server tidak tersedia untuk pelanggan.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-title text-title-lg text-white">
              2. Penggunaan yang Diizinkan
            </h2>
            <p className="font-body text-body-md text-[#A1A1AA]">
              Layanan ditujukan untuk website personal, portofolio, tugas kuliah, proyek akademik, website klien, dan website bisnis yang sah. Aktivitas ilegal, phishing, distribusi malware, spam, atau penyalahgunaan sistem dilarang.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-title text-title-lg text-white">
              3. Backup &amp; Tanggung Jawab Data
            </h2>
            <p className="font-body text-body-md text-[#A1A1AA]">
              YiHosting menyediakan backup otomatis mingguan sesuai ketentuan layanan. Pelanggan tetap disarankan menyimpan salinan cadangan data website secara mandiri sebelum melakukan pembaruan besar.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
