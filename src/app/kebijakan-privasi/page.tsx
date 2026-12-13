import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi pengelolaan data akun dan website pelanggan YiHosting.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white px-gutter-md md:px-page-margin py-12 md:py-16">
      <div className="max-w-3xl mx-auto flex flex-col gap-gutter-lg">
        <header className="flex items-center justify-between gap-4 pb-gutter-md">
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

        <main className="rounded-2xl liquid-glass-card bg-white/[0.03] backdrop-blur-xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
          <h1 className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5">
            Kebijakan Privasi YiHosting
          </h1>
          <p className="font-body text-body-md text-[#A1A1AA]">
            YiHosting menjaga privasi data akun, file website, dan database setiap pengguna layanan Web Hosting.
          </p>

          <section className="flex flex-col gap-2 pt-2">
            <h2 className="font-title tracking-tight text-title-lg text-white">
              1. Data yang Dikumpulkan
            </h2>
            <p className="font-body text-body-md text-[#A1A1AA]">
              Kami hanya mengumpulkan informasi yang dibutuhkan untuk aktivasi akun hosting, administrasi tagihan, dan komunikasi layanan, termasuk nama lengkap, alamat email aktif, nomor WhatsApp, nama website, username hosting, serta informasi domain yang didaftarkan.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-title tracking-tight text-title-lg text-white">
              2. Kerahasiaan File &amp; Database
            </h2>
            <p className="font-body text-body-md text-[#A1A1AA]">
              File website, database MySQL/MariaDB, dan email pengguna tidak dibagikan kepada pihak ketiga. Akses teknis hanya dilakukan apabila diperlukan untuk pemeliharaan layanan atau penanganan bantuan atas izin pengguna.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-title tracking-tight text-title-lg text-white">
              3. Penghapusan Data
            </h2>
            <p className="font-body text-body-md text-[#A1A1AA]">
              Pengguna dapat mengajukan permintaan penghapusan akun dan data hosting terkait setelah layanan dihentikan sesuai ketentuan yang berlaku.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
