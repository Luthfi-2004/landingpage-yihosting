"use client";

import { useCallback, useMemo, useState } from "react";
import {
  useTable,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type PaginationState,
  type SortingState,
} from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import {
  createOrderColumns,
  ORDER_COLUMN_LABELS,
} from "@/components/columns";
import {
  features,
  type AdminOrderRow,
  type StatusFilter,
} from "@/components/data-table-features";
import GlideSelect, { type GlideSelectOption } from "@/components/GlideSelect";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type { AdminOrderRow, StatusFilter };

interface DataTableProps {
  orders: AdminOrderRow[];
  loading: boolean;
  actionOrderCode: string | null;
  onUpdateStatus: (orderCode: string, nextStatus: "PAID" | "CANCELLED") => void;
}

const STATUS_TABS: { value: StatusFilter; label: string }[] = [
  { value: "ALL", label: "ALL" },
  { value: "UNPAID", label: "UNPAID" },
  { value: "PAID", label: "PAID" },
  { value: "SUSPENDED", label: "PERLU SUSPEND" },
];

const STATUS_SELECT_OPTIONS: GlideSelectOption[] = [
  { value: "ALL", label: "Semua Status", tag: "ALL" },
  { value: "UNPAID", label: "Belum Bayar", tag: "UNPAID" },
  { value: "PAID", label: "Lunas", tag: "PAID" },
  { value: "SUSPENDED", label: "Perlu Suspend", tag: "SUSPEND" },
];

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export function DataTable({
  orders,
  loading,
  actionOrderCode,
  onUpdateStatus,
}: DataTableProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "createdAt", desc: true },
  ]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnVisibility, setColumnVisibility] =
    useState<ColumnVisibilityState>({});
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 20,
  });

  const handleStatusFilterChange = useCallback((next: StatusFilter) => {
    setStatusFilter(next);
    setColumnFilters(
      next === "ALL" ? [] : [{ id: "displayStatus", value: next }]
    );
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  }, []);

  const columns = useMemo(
    () =>
      createOrderColumns({
        actionOrderCode,
        onUpdateStatus,
      }),
    [actionOrderCode, onUpdateStatus]
  );

  const table = useTable({
    features,
    data: orders,
    columns,
    autoResetPageIndex: false,
    globalFilterFn: "includesString",
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: (updater) => {
      setGlobalFilter(updater);
      setPagination((prev) => ({ ...prev, pageIndex: 0 }));
    },
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      columnVisibility,
      pagination,
    },
  });

  const visibleColumnsCount = table.getVisibleLeafColumns().length;
  const pageRows = table.getRowModel().rows;
  const filteredTotal = table.getRowCount();
  const pageCount = Math.max(1, table.getPageCount());
  const startRow =
    filteredTotal === 0 ? 0 : pagination.pageIndex * pagination.pageSize + 1;
  const endRow = Math.min(
    filteredTotal,
    (pagination.pageIndex + 1) * pagination.pageSize
  );

  return (
    <div className="flex flex-col gap-4 px-4 lg:px-6">
      <div className="relative z-20 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="hidden md:block">
          <Tabs
            value={statusFilter}
            onValueChange={(value) =>
              handleStatusFilterChange(value as StatusFilter)
            }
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
            onChange={(val) => handleStatusFilterChange(val as StatusFilter)}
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

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto">
          <div className="relative w-full sm:w-72 md:w-80">
            <Search
              className="size-4 text-[#A1A1AA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={globalFilter}
              onChange={(event) => table.setGlobalFilter(event.target.value)}
              placeholder="Cari order, nama, domain..."
              aria-label="Cari berdasarkan ID order, nama pelanggan, email, atau domain"
              className="h-10 pl-9 bg-[#111111] border-[#666666] text-white placeholder:text-[#A1A1AA] focus-visible:border-white focus-visible:ring-white/40"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                className="h-10 border-[#666666] bg-[#111111] text-white hover:bg-[#1E1E22] hover:text-white gap-2 shrink-0"
              >
                <SlidersHorizontal className="size-4" aria-hidden="true" />
                <span>Kolom</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-52 border-[#2E2E32] bg-[#111111] text-white"
            >
              <DropdownMenuLabel className="text-xs text-[#A1A1AA]">
                Tampilkan Kolom
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-[#262626]" />
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.getIsVisible()}
                    onCheckedChange={(checked) =>
                      column.toggleVisibility(Boolean(checked))
                    }
                    className="text-xs text-[#E4E4E7] focus:bg-[#1F1F24] focus:text-white cursor-pointer"
                  >
                    {ORDER_COLUMN_LABELS[column.id] ?? column.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {loading && orders.length === 0 ? (
        <div className="rounded-xl border border-[#262626] bg-[#111111] p-10 flex items-center justify-center gap-3 text-[#D4D4D8]">
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          <span>Memuat daftar pesanan...</span>
        </div>
      ) : (
        <div className="rounded-xl border border-[#262626] bg-[#111111] overflow-hidden">
          <Table>
            <TableHeader className="bg-[#161619]">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                  className="border-[#262626] hover:bg-transparent"
                >
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className={
                        header.column.id === "actions"
                          ? "sticky right-0 z-10 border-l border-[#242428] bg-[#161619] px-3 text-right"
                          : "px-3 text-left"
                      }
                    >
                      {header.isPlaceholder ? null : (
                        <table.FlexRender header={header} />
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {pageRows.length === 0 ? (
                <TableRow className="hover:bg-transparent">
                  <TableCell
                    colSpan={Math.max(1, visibleColumnsCount)}
                    className="h-28 text-center"
                  >
                    <p className="text-sm font-medium text-[#A1A1AA]">
                      Tidak ada pesanan ({statusFilter}).
                    </p>
                  </TableCell>
                </TableRow>
              ) : (
                pageRows.map((row) => (
                  <TableRow
                    key={row.id}
                    className="group border-[#222225] hover:bg-[#17171A]"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={
                          cell.column.id === "actions"
                            ? "sticky right-0 z-10 border-l border-[#242428] bg-[#111111] group-hover:bg-[#17171A] px-3 py-3 text-right transition-colors"
                            : "px-3 py-3"
                        }
                      >
                        <table.FlexRender cell={cell} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <span className="font-mono tabular-nums text-xs text-[#A1A1AA]">
          {startRow}-{endRow} / {filteredTotal} order
        </span>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs text-[#A1A1AA] whitespace-nowrap">
              Baris per halaman
            </span>
            <Select
              value={String(pagination.pageSize)}
              onValueChange={(value) => table.setPageSize(Number(value))}
            >
              <SelectTrigger
                aria-label="Jumlah baris per halaman"
                className="h-9 w-[74px] border-[#666666] bg-[#111111] font-mono tabular-nums text-xs text-white"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-[#2E2E32] bg-[#111111] text-white">
                {PAGE_SIZE_OPTIONS.map((size) => (
                  <SelectItem
                    key={size}
                    value={String(size)}
                    className="font-mono tabular-nums text-xs text-[#E4E4E7] focus:bg-[#1F1F24] focus:text-white"
                  >
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <span className="font-mono tabular-nums text-xs text-[#D4D4D8] whitespace-nowrap">
            Hal. {pagination.pageIndex + 1} / {pageCount}
          </span>

          <div className="inline-flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!table.getCanPreviousPage() || loading}
              onClick={() => table.previousPage()}
              className="min-h-[38px] border-[#666666] bg-[#18181B] text-white hover:bg-[#242428] disabled:opacity-45"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!table.getCanNextPage() || loading}
              onClick={() => table.nextPage()}
              className="min-h-[38px] border-[#666666] bg-[#18181B] text-white hover:bg-[#242428] disabled:opacity-45"
            >
              <span>Berikutnya</span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
