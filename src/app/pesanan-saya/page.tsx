import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Plus,
  XCircle,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { RenewOrderButton } from "@/components/RenewOrderButton";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  getServiceLifecycleInfo,
  resolveEffectiveServiceExpiry,
} from "@/lib/service-expiry";
import { getBillingCycleLabel } from "@/config/packages";
import { formatRupiah } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pesanan Saya",
  description: "Daftar riwayat pesanan dan tagihan hosting Yihosting.",
};

function formatDateOnlyId(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

function formatDateTimeId(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

const STATUS_STYLE = {
  UNPAID: {
    label: "UNPAID",
    className: "border-[#524322] bg-[#18140C] text-[#FDE68A]",
  },
  PAID: {
    label: "LUNAS",
    className: "border-emerald-400/45 bg-[#0B1F16] text-emerald-200",
  },
  EXPIRED: {
    label: "KEDALUWARSA",
    className: "border-[#38383E] bg-[#18181B] text-[#D4D4D8]",
  },
  CANCELLED: {
    label: "DIBATALKAN",
    className: "border-red-400/40 bg-[#1C1012] text-[#FCA5A5]",
  },
} as const;

export default async function MyOrdersPage() {
  const session = await getServerSession(authOptions);
  const sessionEmail = session?.user?.email?.trim().toLowerCase() ?? "";

  if (!sessionEmail) {
    redirect("/login?callbackUrl=%2Fpesanan-saya");
  }

  const now = new Date();
  await prisma.yipanelOrder.updateMany({
    where: {
      customerEmail: sessionEmail,
      paymentStatus: "UNPAID",
      expiresAt: { lte: now },
    },
    data: { paymentStatus: "EXPIRED" },
  });

  const orders = await prisma.yipanelOrder.findMany({
    where: { customerEmail: sessionEmail },
    orderBy: { createdAt: "desc" },
  });

  const unpaidRenewalByRoot = new Map<string, string>();
  const latestPaidByRoot = new Map<string, string>();

  for (const order of orders) {
    const rootCode = order.parentOrderCode ?? order.orderCode;
    if (
      order.orderType === "RENEWAL" &&
      order.paymentStatus === "UNPAID" &&
      order.expiresAt > now &&
      !unpaidRenewalByRoot.has(rootCode)
    ) {
      unpaidRenewalByRoot.set(rootCode, order.orderCode);
    }
    if (order.paymentStatus === "PAID" && !latestPaidByRoot.has(rootCode)) {
      latestPaidByRoot.set(rootCode, order.orderCode);
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
      <div className="max-w-5xl mx-auto flex flex-col gap-6 sm:gap-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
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
            href="/order"
            className="btn-liquid-primary inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-full font-label text-xs sm:text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Pesan Baru</span>
          </Link>
        </header>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#222226] pb-5">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome">
              Pesanan Saya
            </h1>
            <p className="font-mono text-xs sm:text-sm text-[#A1A1AA]">
              {sessionEmail}
            </p>
          </div>

          <span className="self-start sm:self-auto font-mono tabular-nums text-xs text-[#E4E4E7] rounded-md border border-[#2E2E32] bg-[#141416] px-2.5 py-1">
            {orders.length} pesanan
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-[#262626] bg-[#111111] p-8 sm:p-10 flex flex-col items-center text-center gap-4">
            <p className="text-sm sm:text-base text-[#D4D4D8]">
              Belum ada pesanan pada akun ini.
            </p>
            <Link
              href="/order"
              className="min-h-[46px] px-6 py-2.5 rounded-full btn-liquid-primary font-label text-sm font-semibold inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Buat Pesanan Pertama</span>
            </Link>
          </div>
        ) : (
          <ul className="flex flex-col gap-3.5">
            {orders.map((order) => {
              const badge = STATUS_STYLE[order.paymentStatus];
              const cycleLabel = getBillingCycleLabel(order.billingCycle);
              const rootCode = order.parentOrderCode ?? order.orderCode;
              const isLatestPaidForService =
                order.paymentStatus === "PAID" &&
                latestPaidByRoot.get(rootCode) === order.orderCode;
              const pendingRenewalCode = unpaidRenewalByRoot.get(rootCode);
              const effectiveExpiry =
                order.paymentStatus === "PAID"
                  ? resolveEffectiveServiceExpiry(order)
                  : null;
              const expiryBadge =
                order.paymentStatus === "PAID"
                  ? getServiceLifecycleInfo(effectiveExpiry, now)
                  : null;

              const expiryToneClass =
                expiryBadge?.tone === "active"
                  ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                  : expiryBadge?.tone === "warning"
                    ? "border-amber-400/45 bg-amber-500/15 text-amber-200"
                    : expiryBadge?.tone === "grace"
                      ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                      : "border-red-500/55 bg-red-500/20 text-red-100";
              const canRenew =
                isLatestPaidForService &&
                expiryBadge !== null &&
                expiryBadge.status !== "ACTIVE";

              return (
                <li
                  key={order.orderCode}
                  className="rounded-2xl border border-[#262626] bg-[#111111] p-5 flex flex-col gap-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono tabular-nums text-sm sm:text-base font-semibold text-white">
                          {order.orderCode}
                        </span>
                        {order.orderType === "RENEWAL" && (
                          <span className="inline-flex items-center rounded-md border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase leading-none text-amber-200">
                            PERPANJANGAN
                          </span>
                        )}
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold leading-none ${badge.className}`}
                        >
                          {order.paymentStatus === "PAID" && (
                            <CheckCircle2
                              className="size-3 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {order.paymentStatus === "CANCELLED" && (
                            <XCircle
                              className="size-3 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>{badge.label}</span>
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#A1A1AA] break-words">
                        <span className="font-medium text-white">
                          {order.packageName}
                        </span>{" "}
                        <span>({cycleLabel})</span>{" "}
                        <span className="text-[#52525B]" aria-hidden="true">
                          /
                        </span>{" "}
                        <span className="font-mono text-[#E4E4E7]">
                          {order.domainName}
                        </span>
                      </p>

                      {order.paymentStatus === "PAID" &&
                        effectiveExpiry &&
                        expiryBadge && (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="font-mono tabular-nums text-xs text-[#D4D4D8]">
                              {expiryBadge.status === "GRACE_PERIOD" ||
                              expiryBadge.status === "SUSPENDED"
                                ? `Berakhir ${formatDateOnlyId(effectiveExpiry)}`
                                : `Aktif hingga ${formatDateOnlyId(effectiveExpiry)}`}
                            </span>
                            <span
                              className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono tabular-nums text-[11px] font-semibold leading-none ${expiryToneClass}`}
                            >
                              {expiryBadge.label}
                            </span>
                          </div>
                        )}
                    </div>

                    <div className="flex sm:flex-col items-baseline sm:items-end justify-between gap-1 shrink-0">
                      <span className="font-mono tabular-nums text-base sm:text-lg font-bold text-white">
                        {formatRupiah(order.totalAmount)}
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#A1A1AA]">
                        {order.paidAt
                          ? `${formatDateTimeId(order.paidAt)} WIB`
                          : `${formatDateTimeId(order.createdAt)} WIB`}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[#222226] pt-3.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
                    {order.paymentStatus === "UNPAID" && (
                      <Link
                        href={`/invoice/${encodeURIComponent(order.orderCode)}`}
                        className="min-h-[42px] px-5 rounded-full btn-liquid-primary font-label text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <span>Bayar Sekarang</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    )}

                    {order.paymentStatus === "PAID" && (
                      <>
                        {canRenew &&
                          expiryBadge &&
                          (pendingRenewalCode ? (
                            <Link
                              href={`/invoice/${encodeURIComponent(pendingRenewalCode)}`}
                              className="min-h-[42px] px-5 rounded-full border border-amber-400/50 bg-amber-500/15 hover:bg-amber-500/25 text-amber-100 font-label text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
                            >
                              <span>Bayar Perpanjangan</span>
                              <ArrowRight
                                className="size-4"
                                aria-hidden="true"
                              />
                            </Link>
                          ) : (
                            <RenewOrderButton
                              orderCode={order.orderCode}
                              tone={expiryBadge.tone}
                            />
                          ))}
                        <Link
                          href={`/invoice/${encodeURIComponent(order.orderCode)}`}
                          className="min-h-[42px] px-5 rounded-full border border-[#52525B] bg-[#18181B] hover:bg-[#242428] text-white font-label text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
                        >
                          <span>Lihat Bukti Lunas</span>
                        </Link>
                        <a
                          href="https://yipanel.my.id"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[42px] px-5 rounded-full bg-white text-[#050505] hover:bg-[#E4E4E7] font-label text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
                        >
                          <span>Buka Yipanel</span>
                          <ExternalLink className="size-4" aria-hidden="true" />
                        </a>
                      </>
                    )}

                    {(order.paymentStatus === "EXPIRED" ||
                      order.paymentStatus === "CANCELLED") && (
                        <Link
                          href={`/order?paket=${encodeURIComponent(order.packageSlug)}`}
                          className="min-h-[42px] px-5 rounded-full bg-white text-[#050505] hover:bg-[#E4E4E7] font-label text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
                        >
                          <Plus className="size-4" aria-hidden="true" />
                          <span>Pesan Ulang</span>
                        </Link>
                      )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
