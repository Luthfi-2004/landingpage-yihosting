import type { ReactNode } from "react";
import { InvoiceReceiptPrintButton } from "@/components/InvoiceReceiptPrintButton";
import type { InvoiceViewModel } from "@/lib/invoice-service";
import { formatRupiah } from "@/lib/utils";

interface InvoiceOrderDetailsAsideProps {
  invoice: InvoiceViewModel;
}

function DetailRow({
  label,
  value,
  valueClassName = "font-sans text-[#E4E4E7] text-right",
  bordered = false,
}: {
  label: string;
  value: ReactNode;
  valueClassName?: string;
  bordered?: boolean;
}) {
  return (
    <div
      className={`flex items-start justify-between gap-3 ${
        bordered ? "border-t border-[#242428] pt-3" : ""
      }`}
    >
      <span className="text-xs text-[#A1A1AA] shrink-0">{label}</span>
      <span className={valueClassName}>{value}</span>
    </div>
  );
}

export function InvoiceOrderDetailsAside({
  invoice,
}: InvoiceOrderDetailsAsideProps) {
  return (
    <aside className="lg:col-span-5 rounded-2xl border border-[#262626] bg-[#111111] p-5 sm:p-6 flex flex-col gap-4 lg:sticky lg:top-8">
      <h2 className="font-headline tracking-tight text-title-lg text-white">
        Detail Pesanan
      </h2>

      <div className="flex flex-col gap-3 rounded-xl border border-[#262626] bg-[#161619] p-4 text-sm">
        <DetailRow
          label="Nama Pelanggan"
          value={invoice.customerName}
          valueClassName="font-sans font-medium text-white text-right"
        />
        <DetailRow
          label="Domain"
          value={invoice.domainName}
          valueClassName="font-mono text-white text-right break-all"
        />
        <DetailRow label="Email Terdaftar" value={invoice.maskedEmail} />
        <DetailRow label="WhatsApp Terdaftar" value={invoice.maskedWa} />
        <DetailRow
          label="Paket & Siklus"
          value={`${invoice.packageName} (${invoice.cycleLabel})`}
          valueClassName="font-sans font-medium text-white text-right"
        />
        <DetailRow
          label="Harga Dasar"
          value={formatRupiah(invoice.basePrice)}
          valueClassName="font-mono tabular-nums text-[#E4E4E7] text-right"
          bordered
        />
        <DetailRow
          label="Kode Unik QRIS"
          value={`+Rp ${invoice.uniqueCode}`}
          valueClassName="font-mono tabular-nums text-[#FDE68A] text-right"
        />
        <DetailRow
          label="Total Tagihan"
          value={formatRupiah(invoice.totalAmount)}
          valueClassName="font-mono tabular-nums font-bold text-white text-right"
        />
        <div className="border-t border-[#242428] pt-3 flex flex-col gap-1">
          <span className="text-xs text-[#A1A1AA]">Batas Waktu Pembayaran</span>
          <span className="font-mono tabular-nums text-xs text-[#E4E4E7]">
            {invoice.expiresAtFormatted} WIB
          </span>
        </div>
      </div>

      {invoice.paymentStatus === "PAID" && (
        <InvoiceReceiptPrintButton
          receipt={{
            orderCode: invoice.orderCode,
            paidAtMs: invoice.paidAtMs,
            paidAtFormatted: invoice.paidAtFormatted,
            packageName: invoice.packageName,
            billingCycle: invoice.billingCycle,
            domainName: invoice.domainName,
            basePrice: invoice.basePrice,
            uniqueCode: invoice.uniqueCode,
            totalAmount: invoice.totalAmount,
            customerName: invoice.customerName,
            customerEmail: invoice.customerEmail,
            customerWa: invoice.customerWa,
          }}
        />
      )}
    </aside>
  );
}
