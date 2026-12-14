import Link from "next/link";
import { AlertTriangle, Plus, XCircle } from "lucide-react";

interface InvoiceClosedCardProps {
  orderCode: string;
  paymentStatus: "CANCELLED" | "EXPIRED";
  packageName: string;
  packageSlug: string;
  domainName: string;
}

export function InvoiceClosedCard({
  orderCode,
  paymentStatus,
  packageName,
  packageSlug,
  domainName,
}: InvoiceClosedCardProps) {
  const isCancelled = paymentStatus === "CANCELLED";

  return (
    <main className="w-full py-4 sm:py-8">
      <section
        aria-labelledby="closed-invoice-heading"
        className="max-w-lg mx-auto rounded-2xl border border-[#262626] bg-[#111111] p-6 sm:p-8 flex flex-col items-center text-center gap-5"
      >
        {isCancelled ? (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-red-400/40 bg-[#1C1012] px-3 py-1 font-mono tabular-nums text-xs font-semibold text-[#FCA5A5]">
            <XCircle className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            <span>DIBATALKAN</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#38383E] bg-[#18181B] px-3 py-1 font-mono tabular-nums text-xs font-semibold text-[#D4D4D8]">
            <AlertTriangle
              className="w-3.5 h-3.5"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>KEDALUWARSA</span>
          </span>
        )}

        <h1
          id="closed-invoice-heading"
          className="font-headline tracking-tight text-xl sm:text-2xl font-semibold text-white"
        >
          {isCancelled ? "Pesanan Telah Dibatalkan" : "Tagihan Telah Kedaluwarsa"}
        </h1>

        <div className="w-full rounded-xl border border-[#262626] bg-[#161619] px-4 py-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:text-sm">
          <span className="font-mono tabular-nums font-semibold text-white">
            {orderCode}
          </span>
          <span className="text-[#71717A]" aria-hidden="true">
            /
          </span>
          <span className="font-sans text-[#E4E4E7]">{packageName}</span>
          <span className="text-[#71717A]" aria-hidden="true">
            /
          </span>
          <span className="font-mono text-[#D4D4D8] break-all">
            {domainName}
          </span>
        </div>

        <p className="font-body text-body-md text-[#A1A1AA]">
          {isCancelled
            ? "Pesanan dibatalkan admin. Silakan pesan ulang."
            : "Batas waktu 10 menit berakhir. Pesan ulang."}
        </p>

        <Link
          href={`/order?paket=${encodeURIComponent(packageSlug)}`}
          className="w-full min-h-[48px] px-6 py-3 rounded-full btn-liquid-primary font-label text-label-lg inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          <span>Buat Pesanan Baru</span>
        </Link>
      </section>
    </main>
  );
}
