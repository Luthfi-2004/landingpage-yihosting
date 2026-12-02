import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-surface text-on-surface px-gutter-md md:px-page-margin py-12 md:py-16">
      <div className="max-w-3xl mx-auto flex flex-col gap-gutter-lg">
        <header className="flex items-center justify-between gap-4 pb-gutter-md border-b border-on-surface/10">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
          >
            <BrandMark withGlow />
            <span className="font-headline text-title-lg text-on-surface">
              YiHosting
            </span>
          </Link>

          <Link
            href="/"
            className="glass-surface inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full font-label text-label-md text-on-surface hover:bg-on-surface/10 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>
        </header>

        <main className="glass-surface rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Syarat &amp; Ketentuan Layanan YiHosting
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Ketentuan ini mengatur penggunaan layanan Cloud Hosting, VPS, dan panel kontrol yipanel di lingkungan YiHosting Indonesia.
          </p>

          <section className="flex flex-col gap-2 pt-2">
            <h2 className="font-title text-title-lg text-on-surface">
              1. Penggunaan yang Diizinkan
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Layanan YiHosting ditujukan untuk aplikasi web, tugas kuliah, proyek portofolio, API, bot resmi, dan bisnis UMKM sesuai peraturan hukum yang berlaku di Indonesia. Aktivitas penambangan kripto, phishing, distribusi malware, dan serangan jaringan tidak diperbolehkan.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-title text-title-lg text-on-surface">
              2. Paket Promo 3 Bulan &amp; Perpanjangan
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Harga paket promo 3 bulan berlaku sesuai siklus penagihan yang dipilih saat pemesanan. Notifikasi perpanjangan dikirimkan sebelum masa aktif berakhir agar pengguna dapat memelihara layanan tanpa gangguan.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-title text-title-lg text-on-surface">
              3. Jasa Bantu Deploy
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Layanan Jasa Bantu Deploy mencakup instalasi environment, konfigurasi database, file konfigurasi, DNS, dan SSL agar aplikasi berjalan online. Kerahasiaan kredensial dan source code proyek pengguna tetap dijaga selama proses bantuan berlangsung.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
