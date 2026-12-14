import type { PaymentStatus } from "@prisma/client";
import { CheckCircle2 } from "lucide-react";

interface InvoiceStatusHeaderProps {
  orderCode: string;
  paymentStatus: PaymentStatus;
}

export function InvoiceStatusHeader({
  orderCode,
  paymentStatus,
}: InvoiceStatusHeaderProps) {
  return (
    <div className="rounded-2xl border border-[#262626] bg-[#111111] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        <span className="font-sans text-xs font-medium text-[#A1A1AA]">
          Invoice
        </span>
        <h1 className="font-mono tracking-tight tabular-nums text-xl sm:text-2xl font-semibold text-white">
          {orderCode}
        </h1>
      </div>

      {paymentStatus === "UNPAID" && (
        <div className="flex flex-col items-start sm:items-end gap-1.5">
          <span className="self-start sm:self-auto inline-flex items-center gap-2 rounded-md border border-[#524322] bg-[#18140C] px-3 py-1 font-mono tabular-nums text-xs font-semibold text-[#FDE68A]">
            <span
              className="size-1.5 rounded-full bg-amber-400 shrink-0"
              aria-hidden="true"
            />
            <span>MENUNGGU PEMBAYARAN</span>
          </span>
          <p
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]"
          >
            <span
              className="size-2 rounded-full bg-emerald-400 animate-pulse shrink-0"
              aria-hidden="true"
            />
            <span>Memeriksa status otomatis...</span>
          </p>
        </div>
      )}

      {paymentStatus === "PAID" && (
        <span className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-md border border-emerald-400/45 bg-[#0B1F16] px-3 py-1 font-mono tabular-nums text-xs font-semibold text-emerald-200">
          <CheckCircle2
            className="w-3.5 h-3.5 text-emerald-300"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>LUNAS</span>
        </span>
      )}
    </div>
  );
}
