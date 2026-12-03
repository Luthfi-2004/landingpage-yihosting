import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A] px-gutter-md md:px-page-margin py-12 md:py-16">
      <div className="max-w-3xl mx-auto flex flex-col gap-gutter-lg">
        <header className="flex items-center justify-between gap-4 pb-gutter-md border-b border-[#E2E8F0]">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-sm"
          >
            <BrandMark />
            <span className="font-headline text-title-lg text-[#0F172A]">
              YiHosting
            </span>
          </Link>

          <Link
            href="/"
            className="bg-[#F8FAFC] border border-[#E2E8F0] inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full font-label text-label-md text-[#0F172A] hover:bg-[#F1F5F9] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>
        </header>

        <main className="apple-card-slate rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#0F172A]">
            Syarat &amp; Ketentuan Layanan YiHosting
          </h1>
          <p className="font-body text-body-md text-[#475569]">
            Ketentuan ini mengatur penggunaan layanan Cloud Hosting, VPS NVMe Gen4, dan layanan dukungan di lingkungan YiHosting Indonesia.
          </p>

          <section className="flex flex-col gap-2 pt-2">
            <h2 className="font-title text-title-lg text-[#0F172A]">
              1. Penggunaan yang Diizinkan
            </h2>
            <p className="font-body text-body-md text-[#475569]">
              Layanan YiHosting ditujukan untuk aplikasi web, tugas kuliah, proyek portofolio, API, bot resmi, dan bisnis UMKM sesuai peraturan hukum yang berlaku di Indonesia. Aktivitas penambangan kripto, phishing, distribusi malware, dan serangan jaringan tidak diperbolehkan.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-title text-title-lg text-[#0F172A]">
              2. Paket Promo 3 Bulan &amp; Perpanjangan
            </h2>
            <p className="font-body text-body-md text-[#475569]">
              Harga paket promo 3 bulan berlaku sesuai siklus penagihan yang dipilih saat pemesanan. Notifikasi perpanjangan dikirimkan sebelum masa aktif berakhir agar pengguna dapat memelihara layanan tanpa gangguan.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-title text-title-lg text-[#0F172A]">
              3. Jasa Bantu Deploy
            </h2>
            <p className="font-body text-body-md text-[#475569]">
              Layanan Jasa Bantu Deploy mencakup instalasi environment, konfigurasi database, file konfigurasi, DNS, dan SSL agar aplikasi berjalan online. Kerahasiaan kredensial dan source code proyek pengguna tetap dijaga selama proses bantuan berlangsung.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
