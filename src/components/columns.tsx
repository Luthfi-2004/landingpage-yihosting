"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { createColumnHelper } from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  OctagonAlert,
  XCircle,
} from "lucide-react";
import {
  type AdminDisplayStatus,
  type AdminOrderRow,
  type DataTableFeatures,
} from "@/components/data-table-features";
import { Button } from "@/components/ui/button";
import { getServiceLifecycleInfo } from "@/lib/service-expiry";
import { getBillingCycleLabel } from "@/config/packages";
import { formatRupiah } from "@/lib/utils";

export const ORDER_COLUMN_LABELS: Record<string, string> = {
  orderCode: "No. Invoice",
  customer: "Pelanggan",
  service: "Layanan & Paket",
  totalAmount: "Total Tagihan",
  displayStatus: "Status",
  createdAt: "Waktu Order",
  serviceExpiresAt: "Masa Aktif",
  actions: "Aksi",
};

interface CreateOrderColumnsOptions {
  actionOrderCode: string | null;
  onUpdateStatus: (orderCode: string, nextStatus: "PAID" | "CANCELLED") => void;
}

const columnHelper = createColumnHelper<DataTableFeatures, AdminOrderRow>();

function SortableHeader({
  label,
  isSorted,
  onToggle,
}: {
  label: string;
  isSorted: false | "asc" | "desc";
  onToggle: ((event: unknown) => void) | undefined;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={onToggle}
      className="-ml-2 h-8 px-2 text-xs font-medium whitespace-nowrap text-[#D4D4D8] hover:bg-[#1F1F24] hover:text-white"
    >
      <span>{label}</span>
      {isSorted === "asc" ? (
        <ArrowUp className="size-3.5 text-white" aria-hidden="true" />
      ) : isSorted === "desc" ? (
        <ArrowDown className="size-3.5 text-white" aria-hidden="true" />
      ) : (
        <ArrowUpDown className="size-3.5 text-[#A1A1AA]" aria-hidden="true" />
      )}
    </Button>
  );
}

function StatusBadge({ status }: { status: AdminDisplayStatus }) {
  if (status === "EXPIRED" || status === "CANCELLED") {
    return (
      <span className="font-mono text-xs font-medium text-[#71717A] whitespace-nowrap">
        {status}
      </span>
    );
  }

  const styles: Record<
    "UNPAID" | "PAID" | "SUSPENDED",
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
      container: "border-emerald-400/45 bg-[#0B1F16] text-emerald-200",
      glyph: (
        <CheckCircle2
          className="size-3.5 text-emerald-300 shrink-0"
          aria-hidden="true"
        />
      ),
      label: "PAID",
    },
    SUSPENDED: {
      container: "border-rose-500/60 bg-[#230B10] text-rose-200",
      glyph: (
        <OctagonAlert
          className="size-3.5 text-rose-300 shrink-0"
          aria-hidden="true"
        />
      ),
      label: "PERLU SUSPEND",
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
  const cycleLabel = getBillingCycleLabel(order.billingCycle);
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

export function createOrderColumns({
  actionOrderCode,
  onUpdateStatus,
}: CreateOrderColumnsOptions) {
  return columnHelper.columns([
    columnHelper.accessor("orderCode", {
      id: "orderCode",
      sortFn: "alphanumeric",
      enableGlobalFilter: true,
      header: ({ column }) => (
        <SortableHeader
          label="No. Invoice"
          isSorted={column.getIsSorted()}
          onToggle={column.getToggleSortingHandler()}
        />
      ),
      cell: ({ row }) => {
        const order = row.original;

        return (
          <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-white">
              {order.orderCode}
            </span>
            {order.orderType === "RENEWAL" && (
              <span className="inline-flex items-center rounded border border-amber-400/35 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-amber-200">
                RENEWAL
              </span>
            )}
          </div>
        );
      },
    }),

    columnHelper.accessor(
      (row) => `${row.customerName} ${row.customerEmail} ${row.customerWa}`,
      {
        id: "customer",
        sortFn: "text",
        enableGlobalFilter: true,
        header: ({ column }) => (
          <SortableHeader
            label="Pelanggan"
            isSorted={column.getIsSorted()}
            onToggle={column.getToggleSortingHandler()}
          />
        ),
        cell: ({ row }) => {
          const order = row.original;
          const waDigits = order.customerWa.replace(/\D/g, "");
          return (
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-sans text-xs sm:text-sm font-medium text-white whitespace-nowrap">
                {order.customerName}
              </span>
              <span className="font-sans text-xs text-[#A1A1AA] whitespace-nowrap">
                {order.customerEmail}
              </span>
              <a
                href={`https://wa.me/${waDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1 font-mono tabular-nums text-[11px] text-[#D4D4D8] hover:text-white hover:underline whitespace-nowrap"
              >
                <MessageCircle
                  className="size-3 text-emerald-300 shrink-0"
                  aria-hidden="true"
                />
                <span>{waDigits}</span>
              </a>
            </div>
          );
        },
      }
    ),

    columnHelper.accessor((row) => `${row.packageName} ${row.domainName}`, {
      id: "service",
      sortFn: "text",
      enableGlobalFilter: true,
      header: ({ column }) => (
        <SortableHeader
          label="Layanan & Paket"
          isSorted={column.getIsSorted()}
          onToggle={column.getToggleSortingHandler()}
        />
      ),
      cell: ({ row }) => (
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="font-sans text-xs sm:text-sm font-medium text-white whitespace-nowrap">
            {row.original.packageName}
          </span>
          <span className="font-mono text-xs text-[#D4D4D8] whitespace-nowrap">
            {row.original.domainName}
          </span>
        </div>
      ),
    }),

    columnHelper.accessor("totalAmount", {
      id: "totalAmount",
      sortFn: "basic",
      enableGlobalFilter: false,
      header: ({ column }) => (
        <SortableHeader
          label="Total Tagihan"
          isSorted={column.getIsSorted()}
          onToggle={column.getToggleSortingHandler()}
        />
      ),
      cell: ({ row }) => (
        <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-white whitespace-nowrap">
          {formatRupiah(row.original.totalAmount)}
        </span>
      ),
    }),

    columnHelper.accessor("displayStatus", {
      id: "displayStatus",
      sortFn: "text",
      filterFn: "equalsString",
      enableGlobalFilter: false,
      header: ({ column }) => (
        <SortableHeader
          label="Status"
          isSorted={column.getIsSorted()}
          onToggle={column.getToggleSortingHandler()}
        />
      ),
      cell: ({ row }) => <StatusBadge status={row.original.displayStatus} />,
    }),

    columnHelper.accessor((row) => new Date(row.createdAt).getTime(), {
      id: "createdAt",
      sortFn: "basic",
      enableGlobalFilter: false,
      header: ({ column }) => (
        <SortableHeader
          label="Waktu Order"
          isSorted={column.getIsSorted()}
          onToggle={column.getToggleSortingHandler()}
        />
      ),
      cell: ({ row }) => (
        <span className="font-mono tabular-nums text-xs text-[#D4D4D8] whitespace-nowrap">
          {formatShortDate(row.original.createdAt)}
        </span>
      ),
    }),

    columnHelper.accessor(
      (row) =>
        row.serviceExpiresAt ? new Date(row.serviceExpiresAt).getTime() : 0,
      {
        id: "serviceExpiresAt",
        sortFn: "basic",
        enableGlobalFilter: false,
        header: ({ column }) => (
          <SortableHeader
            label="Masa Aktif"
            isSorted={column.getIsSorted()}
            onToggle={column.getToggleSortingHandler()}
          />
        ),
        cell: ({ row }) => {
          const order = row.original;
          if (order.paymentStatus !== "PAID" || !order.serviceExpiresAt) {
            return (
              <span className="font-mono tabular-nums text-xs text-[#71717A] whitespace-nowrap">
                -
              </span>
            );
          }

          const lifecycle =
            order.serviceLifecycle ??
            getServiceLifecycleInfo(new Date(order.serviceExpiresAt))?.status ??
            null;

          const textColorClass =
            lifecycle === "EXPIRING_SOON"
              ? "text-amber-300"
              : lifecycle === "GRACE_PERIOD" || lifecycle === "SUSPENDED"
                ? "text-red-300"
                : "text-[#D4D4D8]";

          return (
            <span
              className={`font-mono tabular-nums text-xs whitespace-nowrap ${textColorClass}`}
            >
              {formatShortDate(order.serviceExpiresAt)}
            </span>
          );
        },
      }
    ),

    columnHelper.display({
      id: "actions",
      enableSorting: false,
      enableHiding: false,
      enableGlobalFilter: false,
      header: () => (
        <div className="text-right text-xs font-medium whitespace-nowrap text-[#D4D4D8]">
          Aksi
        </div>
      ),
      cell: ({ row }) => {
        const order = row.original;
        const isBusy = actionOrderCode === order.orderCode;

        if (order.paymentStatus === "UNPAID") {
          return (
            <div className="inline-flex items-center justify-end gap-1.5 whitespace-nowrap">
              <Button
                type="button"
                size="sm"
                disabled={isBusy}
                onClick={() => onUpdateStatus(order.orderCode, "PAID")}
                className="h-8 bg-white text-[#050505] hover:bg-[#E4E4E7] font-semibold text-xs"
              >
                <CheckCircle2 className="size-3.5" aria-hidden="true" />
                <span>Tandai Lunas</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={isBusy}
                onClick={() => onUpdateStatus(order.orderCode, "CANCELLED")}
                className="h-8 border-[#666666] bg-[#18181B] text-[#E4E4E7] hover:border-red-400/60 hover:bg-[#1C1012] hover:text-red-200 text-xs"
              >
                <XCircle className="size-3.5" aria-hidden="true" />
                <span>Batalkan</span>
              </Button>
            </div>
          );
        }

        if (order.paymentStatus === "PAID") {
          return (
            <div className="inline-flex items-center justify-end gap-1.5 whitespace-nowrap">
              <Button
                size="sm"
                asChild
                className="h-8 bg-[#047857] hover:bg-[#065F46] text-white font-semibold text-xs"
              >
                <a
                  href={buildAdminWaReplyUrl(order)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="size-3.5" aria-hidden="true" />
                  <span>Kirim WA</span>
                </a>
              </Button>
              <Button
                size="sm"
                variant="outline"
                asChild
                className="h-8 border-[#52525B] bg-[#18181B] text-[#D4D4D8] hover:bg-[#242428] hover:text-white text-xs"
              >
                <Link href={`/invoice/${order.orderCode}`} target="_blank">
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span>Invoice</span>
                </Link>
              </Button>
            </div>
          );
        }

        return (
          <div className="inline-flex items-center justify-end whitespace-nowrap">
            <Button
              size="sm"
              variant="outline"
              asChild
              className="h-8 border-[#52525B] bg-[#18181B] text-[#D4D4D8] hover:bg-[#242428] hover:text-white text-xs"
            >
              <Link href={`/invoice/${order.orderCode}`} target="_blank">
                <ExternalLink className="size-3.5" aria-hidden="true" />
                <span>Invoice</span>
              </Link>
            </Button>
          </div>
        );
      },
    }),
  ]);
}
