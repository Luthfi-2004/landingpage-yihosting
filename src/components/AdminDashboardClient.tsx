"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AppSidebar } from "@/components/app-sidebar";
import {
  ChartAreaInteractive,
  type DailyOrderPoint,
} from "@/components/chart-area-interactive";
import {
  DataTable,
  type AdminOrderRow,
} from "@/components/data-table";
import {
  SectionCards,
  type OrderDashboardStats,
} from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

const DEFAULT_STATS: OrderDashboardStats = {
  paidRevenue: 0,
  unpaidCount: 0,
  paidCount: 0,
  closedCount: 0,
};

export function AdminDashboardClient() {
  const router = useRouter();
  const [orders, setOrders] = useState<AdminOrderRow[]>([]);
  const [stats, setStats] = useState<OrderDashboardStats>(DEFAULT_STATS);
  const [dailySeries, setDailySeries] = useState<DailyOrderPoint[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [actionOrderCode, setActionOrderCode] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const loadOrders = useCallback(
    async (signal?: AbortSignal) => {
      try {
        const response = await fetch("/api/admin/orders?status=ALL&limit=1000", {
          cache: "no-store",
          signal,
        });

        if (response.status === 401) {
          router.push("/login");
          return;
        }

        const payload = await response.json().catch(() => null);
        if (!response.ok) {
          setErrorMessage(payload?.error || "Gagal memuat data pesanan.");
          return;
        }

        setErrorMessage("");
        setOrders(payload?.orders ?? []);
        setTotal(payload?.total ?? 0);
        if (payload?.stats) {
          setStats(payload.stats);
        }
        if (Array.isArray(payload?.dailySeries)) {
          setDailySeries(payload.dailySeries);
        }
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setErrorMessage("Tidak dapat terhubung ke server.");
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    void Promise.resolve().then(() => {
      if (active) {
        return loadOrders(controller.signal);
      }
      return undefined;
    });

    const pollIfVisible = () => {
      if (active && document.visibilityState === "visible") {
        void loadOrders(controller.signal);
      }
    };

    const intervalId = window.setInterval(pollIfVisible, 5000);
    document.addEventListener("visibilitychange", pollIfVisible);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", pollIfVisible);
      controller.abort();
    };
  }, [loadOrders]);

  const handleUpdateStatus = async (
    orderCode: string,
    nextStatus: "PAID" | "CANCELLED"
  ) => {
    setActionOrderCode(orderCode);
    setErrorMessage("");
    try {
      const response = await fetch(
        `/api/admin/orders/${encodeURIComponent(orderCode)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ paymentStatus: nextStatus }),
        }
      );

      if (response.status === 401) {
        router.push("/login");
        return;
      }

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        const fallbackMsg =
          nextStatus === "PAID"
            ? "Gagal menandai lunas"
            : "Gagal membatalkan pesanan";
        setErrorMessage(payload?.error || "Gagal memperbarui status pesanan.");
        toast.error(fallbackMsg);
        return;
      }

      toast.success(
        nextStatus === "PAID"
          ? "Pesanan ditandai lunas"
          : "Pesanan berhasil dibatalkan"
      );
      await loadOrders();
    } catch {
      setErrorMessage("Gagal terhubung ke server saat memperbarui status.");
      toast.error("Gagal terhubung ke server");
    } finally {
      setActionOrderCode(null);
    }
  };

  return (
    <TooltipProvider>
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 68)",
            "--header-height": "calc(var(--spacing) * 14)",
          } as CSSProperties
        }
      >
        <AppSidebar variant="inset" />
        <SidebarInset className="bg-[#050505]">
          <SiteHeader totalOrders={total} />
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                {errorMessage && (
                  <div className="px-4 lg:px-6">
                    <div
                      role="alert"
                      className="rounded-lg bg-[#1C1012] border border-red-400/50 px-4 py-3 text-sm text-red-200"
                    >
                      {errorMessage}
                    </div>
                  </div>
                )}

                <SectionCards stats={stats} />

                <div className="px-4 lg:px-6">
                  <ChartAreaInteractive data={dailySeries} />
                </div>

                <DataTable
                  orders={orders}
                  loading={loading}
                  actionOrderCode={actionOrderCode}
                  onUpdateStatus={handleUpdateStatus}
                />
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
