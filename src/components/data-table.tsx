"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Loader2,
  MessageCircle,
  Search,
  XCircle,
} from "lucide-react";
import GlideSelect, { type GlideSelectOption } from "@/components/GlideSelect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SUBDOMAIN_BASE_DOMAIN } from "@/lib/validations";
import { formatRupiah } from "@/lib/utils";

export type PaymentStatusType = "UNPAID" | "PAID" | "EXPIRED" | "CANCELLED";
export type StatusFilter = "ALL" | PaymentStatusType;

export interface AdminOrderRow {
  id: number;
  orderCode: string;
  customerName: string;
  customerEmail: string;
  customerWa: string;
  domainName: string;
  packageSlug: string;
  packageName: string;
  billingCycle: "monthly" | "yearly";
  basePrice: number;
  uniqueCode: number;
  totalAmount: number;
  paymentStatus: PaymentStatusType;
  createdAt: string;
  expiresAt: string;
  paidAt: string | null;
}

interface DataTableProps {
  orders: AdminOrderRow[];
  statusFilter: StatusFilter;
  onStatusFilterChange: (next: StatusFilter) => void;
  searchInput: string;
  onSearchInputChange: (next: string) => void;
  page: number;
  totalPages: number;
  total: number;
  loading: boolean;
  actionOrderCode: string | null;
  onPageChange: (nextPage: number) => void;
  onUpdateStatus: (orderCode: string, nextStatus: "PAID" | "CANCELLED") => void;
}

const STATUS_TABS: { value: StatusFilter; label: string }[] = [
  { value: "ALL", label: "ALL" },
  { value: "UNPAID", label: "UNPAID" },
  { value: "PAID", label: "PAID" },
  { value: "EXPIRED", label: "EXPIRED" },
  { value: "CANCELLED", label: "CANCELLED" },
];

const STATUS_SELECT_OPTIONS: GlideSelectOption[] = [
  { value: "ALL", label: "Semua Status", tag: "ALL" },
  { value: "UNPAID", label: "Belum Bayar", tag: "UNPAID" },
  { value: "PAID", label: "Lunas & Aktif", tag: "PAID" },
  { value: "EXPIRED", label: "Kedaluwarsa", tag: "EXPIRED" },
  { value: "CANCELLED", label: "Dibatalkan", tag: "CANCELLED" },
];

function StatusIndicator({ status }: { status: PaymentStatusType }) {
  const styles: Record<
    PaymentStatusType,
    { container: string; glyph: ReactNode; label: string }
  > = {
    UNPAID: {
      container: "border-[#524322] bg-[#18140C] text-[#FDE68A]",
      glyph: (
        <span
          className="size-1.5 rounded-full bg-amber-400 shrink-0"
          aria-hidden="true"
        />
      ),
      label: "UNPAID",
    },
    PAID: {
      container: "border-[#52525B] bg-white/10 text-white",
      glyph: <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />,
      label: "PAID",
    },
    EXPIRED: {
      container: "border-[#38383E] bg-[#18181B] text-[#D4D4D8]",
      glyph: (
        <span
          className="size-1.5 rounded-full bg-[#A1A1AA] shrink-0"
          aria-hidden="true"
        />
      ),
      label: "EXPIRED",
    },
    CANCELLED: {
      container: "border-red-400/40 bg-[#1C1012] text-[#FCA5A5]",
      glyph: <XCircle className="size-3.5 shrink-0" aria-hidden="true" />,
      label: "CANCELLED",
    },
  };

  const current = styles[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono tabular-nums text-xs font-semibold whitespace-nowrap ${current.container}`}
    >
      {current.glyph}
      <span>{current.label}</span>
    </span>
  );
}

function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(iso));
}

function buildAdminWaReplyUrl(order: AdminOrderRow): string {
  const cycleLabel = order.billingCycle === "yearly" ? "Tahunan" : "Bulanan";
  const text = [
    `Halo ${order.customerName}, akun Yipanel Anda untuk order ${order.orderCode} (${order.domainName} - ${order.packageName} ${cycleLabel}) telah aktif.`,
    "",
    "Detail akses login Yipanel Anda:",
    "- URL Panel: ...",
    "- Username: ...",
    "- Password: ...",
  ].join("\n");
  return `https://wa.me/${order.customerWa.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export function DataTable({
  orders,
  statusFilter,
  onStatusFilterChange,
  searchInput,
  onSearchInputChange,
  page,
  totalPages,
  total,
  loading,
  actionOrderCode,
  onPageChange,
  onUpdateStatus,
}: DataTableProps) {
  const [copiedOrderCode, setCopiedOrderCode] = useState<string | null>(null);

  const handleCopyAccessInfo = async (order: AdminOrderRow) => {
    const cycleLabel = order.billingCycle === "yearly" ? "Tahunan" : "Bulanan";
    const summary = [
      `Order: ${order.orderCode}`,
      `Pelanggan: ${order.customerName}`,
      `Email: ${order.customerEmail}`,
      `WhatsApp: +${order.customerWa}`,
      `Domain: ${order.domainName}`,
      `Paket: ${order.packageName} (${cycleLabel})`,
      `Total Transfer: ${formatRupiah(order.totalAmount)}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedOrderCode(order.orderCode);
      window.setTimeout(() => setCopiedOrderCode(null), 1800);
    } catch {
      setCopiedOrderCode(null);
    }
  };

  return (
    <div className="flex flex-col gap-4 px-4 lg:px-6">
      <div className="relative z-20 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="hidden md:block">
          <Tabs
            value={statusFilter}
            onValueChange={(value) => onStatusFilterChange(value as StatusFilter)}
          >
            <TabsList className="bg-[#111111] border border-[#2E2E32] p-1">
              {STATUS_TABS.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="font-mono tabular-nums text-xs text-[#D4D4D8] hover:text-white data-[state=active]:bg-white data-[state=active]:text-[#050505] data-[state=active]:font-semibold"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="w-full md:hidden">
          <GlideSelect
            id="mobile-status-filter"
            ariaLabel="Filter status pesanan"
            options={STATUS_SELECT_OPTIONS}
            value={statusFilter}
            onChange={(val) => onStatusFilterChange(val as StatusFilter)}
            showTags
            size="lg"
            radius={10}
            menuWidth={260}
            surfaceColor="#18181b"
            highlightColor="#27272a"
            accentColor="#ffffff"
            textColor="#f4f4f5"
            className="w-full"
          />
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="size-4 text-[#A1A1AA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchInput}
            onChange={(e) => onSearchInputChange(e.target.value)}
            placeholder="Cari orderCode atau domain..."
            aria-label="Cari berdasarkan kode order atau domain"
            className="h-10 pl-9 bg-[#111111] border-[#666666] text-white placeholder:text-[#A1A1AA] focus-visible:border-white focus-visible:ring-white/40"
          />
        </div>
      </div>

      {loading && orders.length === 0 ? (
        <div className="rounded-xl border border-[#262626] bg-[#111111] p-10 flex items-center justify-center gap-3 text-[#D4D4D8]">
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          <span>Memuat daftar pesanan...</span>
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-xl border border-[#262626] bg-[#111111] p-10 flex flex-col items-center gap-2 text-center">
          <p className="text-sm font-medium text-white">
            Tidak ada pesanan untuk filter {statusFilter}
          </p>
          <p className="text-xs text-[#A1A1AA]">
            Ubah tab status atau kosongkan kata kunci pencarian untuk melihat
            semua order.
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-[#262626] bg-[#111111] overflow-hidden">
          <div className="hidden xl:block overflow-x-auto">
            <Table>
              <TableHeader className="bg-[#161619]">
                <TableRow className="border-[#262626] hover:bg-transparent">
                  <TableHead className="text-xs font-medium text-[#D4D4D8]">
                    ID Order
                  </TableHead>
                  <TableHead className="text-xs font-medium text-[#D4D4D8]">
                    Pelanggan
                  </TableHead>
                  <TableHead className="text-xs font-medium text-[#D4D4D8]">
                    Domain
                  </TableHead>
                  <TableHead className="text-xs font-medium text-[#D4D4D8]">
                    Paket &amp; Durasi
                  </TableHead>
                  <TableHead className="text-xs font-medium text-[#D4D4D8]">
                    Total Transfer
                  </TableHead>
                  <TableHead className="text-xs font-medium text-[#D4D4D8]">
                    Status
                  </TableHead>
                  <TableHead className="text-xs font-medium text-[#D4D4D8] text-right">
                    Aksi
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => {
                  const isSubdomain = order.domainName.endsWith(
                    `.${SUBDOMAIN_BASE_DOMAIN}`
                  );
                  const isBusy = actionOrderCode === order.orderCode;
                  const isCopied = copiedOrderCode === order.orderCode;

                  return (
                    <TableRow
                      key={order.id}
                      className="border-[#222225] hover:bg-[#17171A] align-top"
                    >
                      <TableCell className="py-4">
                        <div className="flex flex-col gap-1">
                          <Link
                            href={`/invoice/${order.orderCode}`}
                            target="_blank"
                            className="font-mono tabular-nums font-semibold text-white hover:underline inline-flex items-center gap-1"
                          >
                            <span>{order.orderCode}</span>
                            <ExternalLink
                              className="size-3.5 text-[#A1A1AA]"
                              aria-hidden="true"
                            />
                          </Link>
                          <span className="font-sans text-xs text-[#D4D4D8]">
                            Dibuat:{" "}
                            <span className="font-mono tabular-nums">
                              {formatShortDate(order.createdAt)}
                            </span>
                          </span>
                          <span className="font-sans text-xs text-[#A1A1AA]">
                            Batas:{" "}
                            <span className="font-mono tabular-nums">
                              {formatShortDate(order.expiresAt)}
                            </span>
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="py-4 font-sans">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium text-white">
                            {order.customerName}
                          </span>
                          <span className="text-xs text-[#D4D4D8]">
                            {order.customerEmail}
                          </span>
                          <span className="text-xs text-[#E4E4E7] tabular-nums">
                            +{order.customerWa}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="py-4">
                        <div className="flex flex-col items-start gap-1.5">
                          <span className="font-mono text-sm text-white break-all">
                            {order.domainName}
                          </span>
                          <span className="inline-flex items-center rounded border border-[#38383E] bg-[#18181B] px-2 py-0.5 text-[11px] font-medium text-[#D4D4D8]">
                            {isSubdomain
                              ? `Subdomain .${SUBDOMAIN_BASE_DOMAIN}`
                              : "Domain Sendiri"}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="py-4">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium text-white">
                            {order.packageName}
                          </span>
                          <span className="text-xs text-[#A1A1AA]">
                            {order.billingCycle === "yearly"
                              ? "Tahunan"
                              : "Bulanan"}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="py-4">
                        <div className="flex flex-col items-start gap-1">
                          <div className="inline-flex items-center gap-1.5 font-mono font-semibold text-white tabular-nums">
                            <span>{formatRupiah(order.totalAmount)}</span>
                            <span
                              className={`rounded px-1.5 py-0.5 font-mono tabular-nums text-[11px] font-bold ${
                                order.paymentStatus === "UNPAID"
                                  ? "bg-white text-[#050505]"
                                  : "border border-[#38383E] bg-[#18181B] text-[#E4E4E7]"
                              }`}
                            >
                              +{order.uniqueCode}
                            </span>
                          </div>
                          <span className="font-sans text-xs text-[#A1A1AA]">
                            Dasar{" "}
                            <span className="font-mono tabular-nums">
                              {formatRupiah(order.basePrice)}
                            </span>
                          </span>
                        </div>
                      </TableCell>

                      <TableCell className="py-4">
                        <StatusIndicator status={order.paymentStatus} />
                      </TableCell>

                      <TableCell className="py-4 text-right">
                        <div className="flex flex-col items-end gap-2">
                          {order.paymentStatus === "UNPAID" && (
                            <div className="inline-flex items-center gap-1.5">
                              <Button
                                type="button"
                                size="sm"
                                disabled={isBusy}
                                onClick={() =>
                                  onUpdateStatus(order.orderCode, "PAID")
                                }
                                className="h-8 bg-white text-[#050505] hover:bg-[#E4E4E7] font-semibold text-xs"
                              >
                                <CheckCircle2
                                  className="size-3.5"
                                  aria-hidden="true"
                                />
                                <span>Tandai Lunas</span>
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                disabled={isBusy}
                                onClick={() =>
                                  onUpdateStatus(order.orderCode, "CANCELLED")
                                }
                                className="h-8 border-[#666666] bg-[#18181B] text-[#E4E4E7] hover:border-red-400/60 hover:bg-[#1C1012] hover:text-red-200 text-xs"
                              >
                                <XCircle
                                  className="size-3.5"
                                  aria-hidden="true"
                                />
                                <span>Batalkan</span>
                              </Button>
                            </div>
                          )}

                          <div className="inline-flex items-center gap-1.5">
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => handleCopyAccessInfo(order)}
                              className="h-7 px-2.5 border-[#52525B] bg-[#18181B] text-[#E4E4E7] hover:bg-[#242428] hover:text-white text-xs"
                            >
                              {isCopied ? (
                                <>
                                  <Check
                                    className="size-3 text-white"
                                    aria-hidden="true"
                                  />
                                  <span>Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy
                                    className="size-3"
                                    aria-hidden="true"
                                  />
                                  <span>Salin Akses</span>
                                </>
                              )}
                            </Button>

                            <Button
                              size="sm"
                              variant="outline"
                              asChild
                              className="h-7 px-2.5 border-[#52525B] bg-[#18181B] text-[#E4E4E7] hover:bg-[#242428] hover:text-white text-xs"
                            >
                              <a
                                href={buildAdminWaReplyUrl(order)}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <MessageCircle
                                  className="size-3"
                                  aria-hidden="true"
                                />
                                <span>Chat WA</span>
                              </a>
                            </Button>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          <div className="xl:hidden divide-y divide-[#242428]">
            {orders.map((order) => {
              const isSubdomain = order.domainName.endsWith(
                `.${SUBDOMAIN_BASE_DOMAIN}`
              );
              const isBusy = actionOrderCode === order.orderCode;
              const isCopied = copiedOrderCode === order.orderCode;

              return (
                <article key={order.id} className="p-4 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-col gap-1 min-w-0">
                      <Link
                        href={`/invoice/${order.orderCode}`}
                        target="_blank"
                        className="font-mono tabular-nums text-sm font-semibold text-white inline-flex items-center gap-1"
                      >
                        <span>{order.orderCode}</span>
                        <ExternalLink className="size-3.5 text-[#A1A1AA]" />
                      </Link>
                      <span className="font-mono text-xs text-white break-all">
                        {order.domainName}
                      </span>
                      <span className="w-fit rounded border border-[#38383E] bg-[#18181B] px-2 py-0.5 text-[11px] font-medium text-[#D4D4D8]">
                        {isSubdomain
                          ? `Subdomain .${SUBDOMAIN_BASE_DOMAIN}`
                          : "Domain Sendiri"}
                      </span>
                    </div>
                    <StatusIndicator status={order.paymentStatus} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs rounded-lg border border-[#242428] bg-[#161619] p-3 font-sans">
                    <div>
                      <span className="text-[#A1A1AA] block">Pelanggan</span>
                      <span className="text-white font-medium block">
                        {order.customerName}
                      </span>
                      <span className="text-[#D4D4D8] break-all block">
                        {order.customerEmail}
                      </span>
                      <span className="text-[#E4E4E7] tabular-nums block">
                        +{order.customerWa}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#A1A1AA] block">
                        Paket &amp; Transfer
                      </span>
                      <span className="text-white block">
                        {order.packageName} (
                        {order.billingCycle === "yearly"
                          ? "Tahunan"
                          : "Bulanan"}
                        )
                      </span>
                      <span className="font-mono text-white font-semibold tabular-nums">
                        {formatRupiah(order.totalAmount)}{" "}
                        <span className="inline-block rounded bg-white px-1.5 py-0.5 font-mono tabular-nums text-[10px] font-bold text-[#050505] ml-1">
                          +{order.uniqueCode}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-2">
                    {order.paymentStatus === "UNPAID" && (
                      <>
                        <Button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            onUpdateStatus(order.orderCode, "PAID")
                          }
                          className="w-full sm:w-auto min-h-[44px] bg-white text-[#050505] hover:bg-[#E4E4E7] font-semibold text-xs"
                        >
                          <CheckCircle2 className="size-4" aria-hidden="true" />
                          <span>Tandai Lunas</span>
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          disabled={isBusy}
                          onClick={() =>
                            onUpdateStatus(order.orderCode, "CANCELLED")
                          }
                          className="w-full sm:w-auto min-h-[44px] border-[#666666] bg-[#18181B] text-[#E4E4E7] hover:border-red-400/60 hover:bg-[#1C1012] hover:text-red-200 text-xs"
                        >
                          <XCircle className="size-4" aria-hidden="true" />
                          <span>Batalkan</span>
                        </Button>
                      </>
                    )}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleCopyAccessInfo(order)}
                      className="w-full sm:w-auto min-h-[44px] border-[#52525B] bg-[#18181B] text-[#E4E4E7] hover:bg-[#242428] text-xs"
                    >
                      {isCopied ? (
                        <>
                          <Check className="size-4 text-white" aria-hidden="true" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-4" aria-hidden="true" />
                          <span>Salin Akses</span>
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      asChild
                      className="w-full sm:w-auto min-h-[44px] border-[#52525B] bg-[#18181B] text-[#E4E4E7] hover:bg-[#242428] text-xs"
                    >
                      <a
                        href={buildAdminWaReplyUrl(order)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="size-4" aria-hidden="true" />
                        <span>Chat WA Pelanggan</span>
                      </a>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
        <span className="font-sans tabular-nums text-xs text-[#A1A1AA]">
          Menampilkan halaman {page} dari {totalPages} ({total} total order
          sesuai filter)
        </span>
        {totalPages > 1 && (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={page <= 1 || loading}
              onClick={() => onPageChange(Math.max(1, page - 1))}
              className="min-h-[40px] border-[#666666] bg-[#18181B] text-white hover:bg-[#242428]"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={page >= totalPages || loading}
              onClick={() => onPageChange(Math.min(totalPages, page + 1))}
              className="min-h-[40px] border-[#666666] bg-[#18181B] text-white hover:bg-[#242428]"
            >
              <span>Berikutnya</span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
