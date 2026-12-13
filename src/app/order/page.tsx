import type { Metadata } from "next";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { OrderFormClient } from "@/components/OrderFormClient";
import { resolvePackageSlug } from "@/config/packages";

export const metadata: Metadata = {
  title: "Pesan Hosting Yipanel",
  description:
    "Formulir pemesanan hosting Yihosting dengan kontrol panel server Yipanel.",
};

interface OrderPageProps {
  searchParams: Promise<{ paket?: string }>;
}

export default async function OrderPage({ searchParams }: OrderPageProps) {
  const params = await searchParams;
  const initialPackageSlug = resolvePackageSlug(params.paket);

  return (
    <div className="min-h-screen bg-[#050505] text-white px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <BrandMark />
            <span className="font-headline text-title-lg text-white">
              Yihosting
            </span>
          </Link>

          <span className="font-sans text-xs text-[#E4E4E7] rounded-full bg-white/[0.04] px-3 py-1.5">
            Panel: Yipanel
          </span>
        </header>

        <div className="flex flex-col gap-2 max-w-2xl">
          <p className="font-label text-label-md text-[#A1A1AA]">
            Pemesanan Hosting
          </p>
          <h1 className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5">
            Buat Pesanan Hosting Yihosting
          </h1>
          <p className="font-body text-body-md text-[#A1A1AA]">
            Pilih subdomain gratis{" "}
            <span className="font-mono text-[#E4E4E7]">*.yipanel.my.id</span>{" "}
            atau gunakan domain milik Anda sendiri untuk menerima tagihan QRIS
            dan akses akun Yipanel setelah aktivasi.
          </p>
        </div>

        <OrderFormClient initialPackageSlug={initialPackageSlug} />
      </div>
    </div>
  );
}
