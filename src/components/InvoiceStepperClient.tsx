"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Plus,
} from "lucide-react";
import {
  CopyNominalButton,
  ExpiryCountdown,
  QrisZoomSection,
} from "@/components/InvoiceActionsClient";
import Stepper, { Step } from "@/components/Stepper";
import { formatRupiah } from "@/lib/utils";

interface InvoiceStepperClientProps {
  orderCode: string;
  paymentStatus: "UNPAID" | "PAID" | "EXPIRED" | "CANCELLED";
  totalAmount: number;
  uniqueCode: number;
  leadingAmount: string;
  uniqueDigits: string;
  expiresAtIso: string;
  paidAtFormatted: string | null;
  waConfirmUrl: string;
  waFollowUpUrl: string;
}

export function InvoiceStepperClient({
  orderCode,
  paymentStatus,
  totalAmount,
  uniqueCode,
  leadingAmount,
  uniqueDigits,
  expiresAtIso,
  paidAtFormatted,
  waConfirmUrl,
  waFollowUpUrl,
}: InvoiceStepperClientProps) {
  const router = useRouter();
  const stepValue = paymentStatus === "PAID" ? 4 : 3;
  const prevStatusRef = useRef(paymentStatus);

  useEffect(() => {
    const previousStatus = prevStatusRef.current;
    if (previousStatus === "UNPAID" && paymentStatus === "PAID") {
      toast.success("Pembayaran berhasil dikonfirmasi");
    } else if (
      previousStatus === "UNPAID" &&
      (paymentStatus === "CANCELLED" || paymentStatus === "EXPIRED")
    ) {
      toast.error(
        paymentStatus === "CANCELLED"
          ? "Pesanan dibatalkan admin"
          : "Batas pembayaran berakhir"
      );
    }
    prevStatusRef.current = paymentStatus;
  }, [paymentStatus]);

  useEffect(() => {
    if (paymentStatus !== "UNPAID") {
      return;
    }

    const refreshIfVisible = () => {
      if (document.visibilityState === "visible") {
        router.refresh();
      }
    };

    const intervalId = window.setInterval(refreshIfVisible, 4500);
    document.addEventListener("visibilitychange", refreshIfVisible);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", refreshIfVisible);
    };
  }, [paymentStatus, router]);

  const unpaidContent = (
    <div className="flex flex-col gap-5 pt-1">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-sans text-xs font-medium text-[#A1A1AA] uppercase">
          Total Transfer Tepat
        </span>
        <ExpiryCountdown expiresAtIso={expiresAtIso} />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-3xl sm:text-4xl font-bold tabular-nums leading-tight">
              <span className="text-white">Rp{leadingAmount}</span>
              <span className="inline-block rounded-md border border-[#524322] bg-[#18140C] px-1.5 py-0.5 text-[#FDE68A]">
                {uniqueDigits}
              </span>
            </p>
            <span className="inline-flex items-center rounded-md border border-[#524322] bg-[#18140C] px-2 py-0.5 font-mono tabular-nums text-xs font-semibold text-[#FDE68A]">
              +Rp {uniqueCode}
            </span>
          </div>
          <p className="text-xs text-[#A1A1AA]">
            Transfer tepat sesuai total termasuk kode unik.
          </p>
        </div>

        <CopyNominalButton totalAmount={totalAmount} />
      </div>

      <div className="border-t border-[#242428] pt-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        <QrisZoomSection
          orderCode={orderCode}
          totalAmount={totalAmount}
          uniqueCode={uniqueCode}
          leadingAmount={leadingAmount}
          uniqueDigits={uniqueDigits}
        />

        <div className="sm:col-span-7 flex flex-col gap-3">
          <h2 className="font-headline tracking-tight text-title-md text-white">
            Cara Pembayaran
          </h2>
          <ol className="flex flex-col gap-2.5 text-xs sm:text-sm text-[#E4E4E7]">
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-[#52525B] bg-[#18181B] font-mono text-[11px] font-semibold text-white">
                1
              </span>
              <span>Scan atau download QRIS Yihosting.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-[#52525B] bg-[#18181B] font-mono text-[11px] font-semibold text-white">
                2
              </span>
              <span>Transfer tepat sesuai nominal tagihan.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-[#52525B] bg-[#18181B] font-mono text-[11px] font-semibold text-white">
                3
              </span>
              <span>Kirim bukti bayar ke WhatsApp Admin.</span>
            </li>
          </ol>
        </div>
      </div>

      <a
        href={waConfirmUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full min-h-[48px] rounded-full bg-[#047857] hover:bg-[#065F46] text-white font-label text-label-lg px-5 py-3 inline-flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
      >
        <MessageCircle
          className="w-5 h-5 shrink-0"
          strokeWidth={1.9}
          aria-hidden="true"
        />
        <span>Konfirmasi Pembayaran via WhatsApp</span>
      </a>
    </div>
  );

  const paidContent = (
    <div className="rounded-xl border border-emerald-400/45 bg-[#0B1F16] p-5 sm:p-6 flex flex-col gap-4 mt-1">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <CheckCircle2
            className="w-5 h-5 text-emerald-300 shrink-0"
            strokeWidth={2}
            aria-hidden="true"
          />
          <h2 className="font-headline tracking-tight text-title-md text-white">
            Bukti Pembayaran Lunas
          </h2>
        </div>
        <span className="rounded border border-emerald-400/45 bg-[#081610] px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-200">
          LUNAS
        </span>
      </div>

      <div className="rounded-xl border border-emerald-400/25 bg-[#081610] p-4 flex flex-col gap-2.5 text-xs sm:text-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#A1A1AA]">Nominal Terbayar</span>
          <span className="font-mono tabular-nums font-bold text-white">
            {formatRupiah(totalAmount)}
          </span>
        </div>
        {paidAtFormatted && (
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA]">Waktu Konfirmasi</span>
            <span className="font-mono tabular-nums text-[#E4E4E7]">
              {paidAtFormatted} WIB
            </span>
          </div>
        )}
        <div className="flex items-start justify-between gap-2 border-t border-emerald-400/15 pt-2.5">
          <span className="text-[#A1A1AA] shrink-0">Akses Yipanel</span>
          <span className="text-right text-emerald-100">
            Diproses admin ke email &amp; WhatsApp terdaftar.
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 pt-1">
        <a
          href="https://yipanel.my.id"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[44px] rounded-full bg-white hover:bg-[#E4E4E7] text-[#050505] px-4 py-2.5 font-label text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>Buka Yipanel</span>
          <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>

        <a
          href={waFollowUpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-h-[44px] rounded-full border border-emerald-400/45 bg-[#0E291D] hover:bg-[#133626] text-emerald-100 px-4 py-2.5 font-label text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Hubungi Admin WA</span>
        </a>
      </div>
    </div>
  );

  const closedContent = (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
      <div className="flex flex-col gap-1.5">
        <h2 className="font-headline tracking-tight text-title-md text-white">
          {paymentStatus === "EXPIRED"
            ? "Tagihan Telah Kedaluwarsa"
            : "Tagihan Telah Dibatalkan"}
        </h2>
        <p className="font-body text-body-sm text-[#A1A1AA]">
          {paymentStatus === "EXPIRED"
            ? "Batas waktu pembayaran 10 menit telah berakhir sehingga QRIS tidak lagi aktif. Silakan buat pesanan baru."
            : "Pesanan ini telah dibatalkan. Anda dapat membuat pesanan baru kapan saja."}
        </p>
      </div>

      <Link
        href="/order"
        className="shrink-0 min-h-[46px] px-5 py-2.5 rounded-full btn-liquid-primary font-label text-label-md inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Plus className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        <span>Buat Pesanan Baru</span>
      </Link>
    </div>
  );

  const mobileStageLabel =
    paymentStatus === "PAID"
      ? "Langkah 3 dari 3 Selesai: Pembayaran Lunas"
      : paymentStatus === "UNPAID"
        ? "Langkah 3 dari 3: Pembayaran QRIS"
        : "Langkah 3 dari 3: Tagihan Ditutup";

  return (
    <Stepper
      step={stepValue}
      theme="dark"
      frame={false}
      showFooter={false}
      disableStepIndicators
      width="100%"
      radius={16}
      completedContent={paidContent}
      className="rounded-2xl border border-[#262626] bg-[#111111] p-4 sm:p-6 [&_.stepper__track]:border [&_.stepper__track]:border-[#262626] [&_.stepper__track]:bg-[#161619] [&_.stepper__glider]:bg-[#222227] [&_.stepper__glider]:shadow-none [&_.stepper__badge[data-status='complete']]:bg-emerald-400 [&_.stepper__badge[data-status='complete']]:text-[#050505] [&_.stepper__badge[data-status='complete']]:shadow-none [&_.stepper__badge[data-status='active']]:bg-white [&_.stepper__badge[data-status='active']]:text-[#050505] [&_.stepper__badge[data-status='active']]:shadow-none [&_.stepper__badge[data-status='upcoming']]:text-[#D4D4D8] [&_.stepper__badge[data-status='upcoming']]:shadow-[inset_0_0_0_1px_#52525B] [&_.stepper__body]:px-0! [&_.stepper__body]:pb-0! [&_.stepper__pane]:px-0!"
    >
      <Step title="Pilih Paket & Domain">
        <div className="py-2 text-sm text-[#D4D4D8]">
          Paket dan domain terkonfirmasi.
        </div>
      </Step>
      <Step title="Data Akun Yipanel">
        <div className="py-2 text-sm text-[#D4D4D8]">
          Data akun Yipanel tercatat.
        </div>
      </Step>
      <Step title="Pembayaran QRIS">
        <div className="flex flex-col gap-3">
          <span className="font-sans text-xs font-medium text-[#D4D4D8] sm:hidden">
            {mobileStageLabel}
          </span>
          {paymentStatus === "UNPAID" ? unpaidContent : closedContent}
        </div>
      </Step>
    </Stepper>
  );
}
