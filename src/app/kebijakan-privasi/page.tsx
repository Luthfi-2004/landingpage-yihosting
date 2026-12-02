import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";

export default function PrivacyPage() {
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
            Kebijakan Privasi YiHosting
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            YiHosting menghormati privasi data akun, konfigurasi server, dan file aplikasi milik setiap mahasiswa maupun developer yang menggunakan layanan kami.
          </p>

          <section className="flex flex-col gap-2 pt-2">
            <h2 className="font-title text-title-lg text-on-surface">
              1. Data yang Kami Kumpulkan
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Kami hanya mengumpulkan informasi yang dibutuhkan untuk aktivasi akun dan tagihan, seperti nama lengkap, alamat email atau kontak WhatsApp aktif, serta catatan teknis yang Anda kirim saat memesan layanan.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-title text-title-lg text-on-surface">
              2. Keamanan Data Aplikasi &amp; Panel
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              File proyek, database MySQL, dan variabel lingkungan pada yipanel tidak dibagikan kepada pihak ketiga. Akses teknis oleh tim support hanya dilakukan atas izin pengguna saat menangani tiket bantuan atau Jasa Bantu Deploy.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-title text-title-lg text-on-surface">
              3. Penghapusan Data
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Pengguna dapat meminta penghapusan akun beserta data server terkait setelah layanan berhenti digunakan.
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
