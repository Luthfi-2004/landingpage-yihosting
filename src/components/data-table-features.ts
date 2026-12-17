import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_equalsString,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
} from "@tanstack/react-table";
import type { ServiceLifecycleStatus } from "@/lib/service-expiry";

export type PaymentStatusType = "UNPAID" | "PAID" | "EXPIRED" | "CANCELLED";
export type AdminDisplayStatus =
  | "UNPAID"
  | "PAID"
  | "SUSPENDED"
  | "EXPIRED"
  | "CANCELLED";
export type StatusFilter = "ALL" | "UNPAID" | "PAID" | "SUSPENDED";
export type OrderTypeValue = "NEW" | "RENEWAL";

export interface AdminOrderRow {
  id: number;
  orderCode: string;
  orderType: OrderTypeValue;
  parentOrderCode: string | null;
  customerName: string;
  customerEmail: string;
  customerWa: string;
  domainName: string;
  packageSlug: string;
  packageName: string;
  billingCycle: "monthly" | "quarterly" | "semiannual" | "yearly";
  basePrice: number;
  uniqueCode: number;
  totalAmount: number;
  paymentStatus: PaymentStatusType;
  displayStatus: AdminDisplayStatus;
  serviceLifecycle: ServiceLifecycleStatus | null;
  createdAt: string;
  expiresAt: string;
  paidAt: string | null;
  serviceExpiresAt: string | null;
}

export const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: {
    includesString: filterFn_includesString,
    equalsString: filterFn_equalsString,
  },
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
});

export type DataTableFeatures = typeof features;
