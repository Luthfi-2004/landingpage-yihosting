import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  MessageCircle,
  Plus,
  XCircle,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import {
  CopyNominalButton,
  ExpiryCountdown,
} from "@/components/InvoiceActionsClient";
import { prisma } from "@/lib/prisma";
import {
  buildWhatsAppConfirmationUrl,
  formatRupiah,
  maskEmail,
  maskWhatsApp,
} from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tagihan Pembayaran",
  description: "Rincian tagihan pembayaran hosting Yihosting.",
};

interface InvoicePageProps {
  params: Promise<{ orderCode: string }>;
}

function formatDateTimeId(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

export default async function InvoicePage({ params }: InvoicePageProps) {
  const { orderCode } = await params;

  let order = await prisma.yipanelOrder.findUnique({
    where: { orderCode },
  });

  if (!order) {
    notFound();
  }

  const now = new Date();
  if (order.paymentStatus === "UNPAID" && order.expiresAt <= now) {
    order = await prisma.yipanelOrder.update({
      where: { id: order.id },
      data: { paymentStatus: "EXPIRED" },
    });
  }

  const maskedEmail = maskEmail(order.customerEmail);
  const maskedWa = maskWhatsApp(order.customerWa);
  const cycleLabel = order.billingCycle === "yearly" ? "Tahunan" : "Bulanan";
  const adminWhatsApp = process.env.ADMIN_WHATSAPP ?? "";
  const waConfirmUrl = buildWhatsAppConfirmationUrl({
    adminWhatsApp,
    orderCode: order.orderCode,
    customerName: order.customerName,
    domainName: order.domainName,
    packageName: order.packageName,
    billingCycle: order.billingCycle,
    totalAmount: order.totalAmount,
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
      <div className="max-w-4xl mx-auto flex flex-col gap-6 sm:gap-8">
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

          <Link
            href="/"
            className="btn-liquid-glass inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full font-label text-label-md text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Beranda</span>
          </Link>
        </header>

        <section className="rounded-2xl liquid-glass-card p-5 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-5">
            <div className="flex flex-col gap-1">
              <span className="font-sans text-xs font-medium text-[#A1A1AA]">
                INVOICE RESMI YIHOSTING
              </span>
              <h1 className="font-mono tracking-tight tabular-nums text-xl sm:text-2xl font-semibold text-white">
                {order.orderCode}
              </h1>
            </div>

            {order.paymentStatus === "UNPAID" && (
              <span className="self-start sm:self-auto inline-flex items-center gap-2 rounded-md border border-[#524322] bg-[#18140C] px-3 py-1 font-mono tabular-nums text-xs font-semibold text-[#FDE68A]">
                <span
                  className="size-1.5 rounded-full bg-amber-400 shrink-0"
                  aria-hidden="true"
                />
                <span>MENUNGGU PEMBAYARAN</span>
              </span>
            )}
            {order.paymentStatus === "PAID" && (
              <span className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-md border border-[#52525B] bg-white/10 px-3 py-1 font-mono tabular-nums text-xs font-semibold text-white">
                <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                <span>LUNAS &amp; AKTIF</span>
              </span>
            )}
            {order.paymentStatus === "EXPIRED" && (
              <span className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-md border border-[#38383E] bg-[#18181B] px-3 py-1 font-mono tabular-nums text-xs font-semibold text-[#D4D4D8]">
                <AlertTriangle className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                <span>KEDALUWARSA</span>
              </span>
            )}
            {order.paymentStatus === "CANCELLED" && (
              <span className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-md border border-red-400/40 bg-[#1C1012] px-3 py-1 font-mono tabular-nums text-xs font-semibold text-[#FCA5A5]">
                <XCircle className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                <span>DIBATALKAN</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-white/[0.03] p-4 sm:p-5 text-sm">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[#A1A1AA]">Nama Pelanggan</span>
              <span className="font-medium text-white">{order.customerName}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[#A1A1AA]">Domain</span>
              <span className="font-mono text-white break-all">
                {order.domainName}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[#A1A1AA]">Email Terdaftar</span>
              <span className="font-sans text-[#E4E4E7]">{maskedEmail}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[#A1A1AA]">WhatsApp Terdaftar</span>
              <span className="font-sans text-[#E4E4E7]">{maskedWa}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[#A1A1AA]">Paket &amp; Siklus</span>
              <span className="font-medium text-white">
                {order.packageName} ({cycleLabel})
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs text-[#A1A1AA]">Rincian Nominal</span>
              <span className="font-mono text-[#E4E4E7] tabular-nums">
                {formatRupiah(order.basePrice)} + Kode Unik{" "}
                {order.uniqueCode}
              </span>
            </div>
          </div>

          {order.paymentStatus === "UNPAID" && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 flex flex-col gap-5">
                <div className="rounded-xl bg-white/[0.04] p-5 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-label text-[#A1A1AA] uppercase tracking-wider">
                      Total Transfer Tepat
                    </span>
                    <ExpiryCountdown
                      expiresAtIso={order.expiresAt.toISOString()}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="font-mono text-3xl sm:text-4xl font-bold text-liquid-chrome tabular-nums">
                      {formatRupiah(order.totalAmount)}
                    </span>
                    <CopyNominalButton totalAmount={order.totalAmount} />
                  </div>

                  <p className="text-xs text-[#A1A1AA]">
                    Batas waktu pembayaran:{" "}
                    <span className="font-mono tabular-nums text-[#E4E4E7]">
                      {formatDateTimeId(order.expiresAt)} WIB
                    </span>
                    . Transfer sesuai nominal hingga 3 digit terakhir agar
                    verifikasi admin berjalan cepat.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  <a
                    href={waConfirmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-liquid-primary w-full min-h-[48px] rounded-full font-label text-label-lg px-5 py-3 inline-flex items-center justify-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <MessageCircle
                      className="w-5 h-5 shrink-0"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span>Konfirmasi Pembayaran via WhatsApp</span>
                  </a>
                  <p className="text-xs text-[#A1A1AA] text-center">
                    Lampirkan screenshot bukti pembayaran QRIS pada pesan
                    WhatsApp untuk proses aktivasi akun Yipanel oleh admin.
                  </p>
                </div>
              </div>

              <div className="md:col-span-5 rounded-xl border border-[#262626] bg-[#111111] p-5 flex flex-col items-center gap-4 text-center">
                <span className="font-label text-xs uppercase tracking-wider text-[#E4E4E7]">
                  Scan QRIS Yihosting
                </span>

                <div className="w-full max-w-[240px] aspect-square rounded-xl bg-white p-3 flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/qris-yihosting.png"
                    alt="QRIS Pembayaran Resmi Yihosting"
                    className="w-full h-full object-contain"
                  />
                </div>

                <a
                  href="/images/qris-yihosting.png"
                  download="qris-yihosting.png"
                  className="w-full min-h-[44px] rounded-full btn-liquid-glass px-4 py-2 font-label text-label-md inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Download
                    className="w-4 h-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Download QRIS</span>
                </a>
              </div>
            </div>
          )}

          {order.paymentStatus === "PAID" && (
            <div className="rounded-xl bg-[#161619] border border-[#52525B] p-5 sm:p-6 flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-white">
                <CheckCircle2 className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <h2 className="font-headline tracking-tight text-title-md">
                  Pembayaran Dikonfirmasi &amp; Akun Aktif
                </h2>
              </div>
              <p className="font-body text-body-md text-[#E4E4E7]">
                Terima kasih! Pembayaran Anda sebesar{" "}
                <strong className="font-mono tabular-nums text-white">
                  {formatRupiah(order.totalAmount)}
                </strong>{" "}
                telah diverifikasi. Detail akses control panel{" "}
                <strong className="text-white">Yipanel</strong> telah
                dikirimkan ke email dan nomor WhatsApp Anda yang terdaftar.
              </p>
              {order.paidAt && (
                <p className="font-sans text-xs text-[#D4D4D8]">
                  Dikonfirmasi pada:{" "}
                  <span className="font-mono tabular-nums text-white">
                    {formatDateTimeId(order.paidAt)} WIB
                  </span>
                </p>
              )}
            </div>
          )}

          {(order.paymentStatus === "EXPIRED" ||
            order.paymentStatus === "CANCELLED") && (
            <div className="rounded-xl bg-white/[0.03] border border-white/15 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <h2 className="font-headline tracking-tight text-title-md text-white">
                  {order.paymentStatus === "EXPIRED"
                    ? "Tagihan Telah Kedaluwarsa"
                    : "Tagihan Telah Dibatalkan"}
                </h2>
                <p className="font-body text-body-sm text-[#A1A1AA]">
                  {order.paymentStatus === "EXPIRED"
                    ? "Batas waktu pembayaran 24 jam telah berakhir sehingga QRIS tidak lagi aktif. Silakan buat pesanan baru."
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
          )}
        </section>
      </div>
    </div>
  );
}
