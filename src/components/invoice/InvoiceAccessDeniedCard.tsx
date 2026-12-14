import Link from "next/link";
import { XCircle } from "lucide-react";

export function InvoiceAccessDeniedCard() {
  return (
    <div className="min-h-screen bg-[#050505] text-white px-4 sm:px-8 py-12 flex items-center justify-center">
      <div className="max-w-md w-full rounded-2xl border border-[#262626] bg-[#111111] p-6 sm:p-8 flex flex-col items-center text-center gap-4">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-red-400/40 bg-[#1C1012] px-3 py-1 font-mono text-xs font-semibold text-[#FCA5A5]">
          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>AKSES DITOLAK</span>
        </span>
        <h1 className="font-headline tracking-tight text-xl font-semibold text-white">
          Tagihan Milik Akun Lain
        </h1>
        <p className="text-xs sm:text-sm text-[#A1A1AA]">
          Invoice ini terdaftar pada akun Google lain.
        </p>
        <Link
          href="/pesanan-saya"
          className="w-full min-h-[44px] rounded-full btn-liquid-primary px-4 font-label text-xs sm:text-sm font-semibold inline-flex items-center justify-center"
        >
          Pesanan Saya
        </Link>
      </div>
    </div>
  );
}
