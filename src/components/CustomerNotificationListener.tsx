"use client";

import { useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { AlertTriangle, BellRing, RefreshCw, X } from "lucide-react";
import { toast } from "sonner";
import type { ServiceLifecycleStatus } from "@/lib/service-expiry";

interface UnreadNotificationItem {
  id: number;
  orderCode: string;
  type: "RENEWAL_REMINDER" | "EXPIRED_WARNING" | "ADMIN_NOTICE";
  title: string;
  message: string;
  createdAt: string;
  domainName: string | null;
  packageName: string | null;
  serviceExpiresAt: string | null;
  lifecycleStatus: ServiceLifecycleStatus | null;
  remainingDays: number | null;
  graceDaysLeft: number | null;
}

const POLL_INTERVAL_MS = 25000;

function formatDueDateId(iso: string | null): string | null {
  if (!iso) return null;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(iso));
}

export function CustomerNotificationListener() {
  const { status } = useSession();
  const router = useRouter();
  const shownIdsRef = useRef<Set<number>>(new Set());
  const isFetchingRef = useRef(false);

  const markNotificationRead = useCallback(async (id: number) => {
    try {
      await fetch(`/api/notifications/${id}/read`, {
        method: "PATCH",
      });
    } catch {
      // Ignore network transient failure when marking read
    }
  }, []);

  const handleRenewAction = useCallback(
    async (notif: UnreadNotificationItem, toastId: string | number) => {
      toast.dismiss(toastId);
      await markNotificationRead(notif.id);

      try {
        const response = await fetch("/api/orders/renew", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderCode: notif.orderCode }),
        });

        if (response.status === 401) {
          router.push("/login?callbackUrl=%2Fpesanan-saya");
          return;
        }

        const payload = await response.json().catch(() => ({}));
        if (!response.ok || !payload.orderCode) {
          toast.error(payload.error ?? "Silakan cek daftar pesanan Anda");
          router.push("/pesanan-saya");
          return;
        }

        toast.success(
          payload.reused
            ? "Membuka tagihan perpanjangan aktif"
            : "Tagihan perpanjangan dibuat"
        );
        router.push(`/invoice/${encodeURIComponent(payload.orderCode)}`);
      } catch {
        toast.error("Koneksi gagal");
        router.push("/pesanan-saya");
      }
    },
    [markNotificationRead, router]
  );

  const showStickyNotification = useCallback(
    (notif: UnreadNotificationItem) => {
      const isUrgent =
        notif.lifecycleStatus === "GRACE_PERIOD" ||
        notif.type === "EXPIRED_WARNING";
      const dueDateText = formatDueDateId(notif.serviceExpiresAt);

      const subtitleText = isUrgent
        ? notif.graceDaysLeft !== null
          ? `Tersisa ${notif.graceDaysLeft} hari masa tenggang sebelum panel dinonaktifkan${dueDateText ? ` (jatuh tempo ${dueDateText})` : ""}.`
          : notif.message
        : notif.remainingDays !== null
          ? `${
              notif.remainingDays === 0
                ? "Masa aktif berakhir hari ini"
                : `Sisa masa aktif ${notif.remainingDays} hari`
            }${dueDateText ? ` (jatuh tempo ${dueDateText})` : ""}.`
          : notif.message;

      toast.custom(
        (toastId) => (
          <div
            role="alert"
            className={`w-[min(calc(100vw-1.5rem),460px)] overflow-hidden rounded-2xl border shadow-[0_20px_60px_-12px_rgba(0,0,0,0.85)] text-white ${
              isUrgent
                ? "border-rose-500/75 bg-[#17090C] ring-1 ring-rose-500/30"
                : "border-amber-400/70 bg-[#141008] ring-1 ring-amber-400/25"
            }`}
          >
            <div
              className={`h-1 w-full ${
                isUrgent ? "bg-rose-500" : "bg-amber-400"
              }`}
              aria-hidden="true"
            />

            <div className="p-4 sm:p-5 flex flex-col gap-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <span
                    className={`mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl border ${
                      isUrgent
                        ? "border-rose-400/60 bg-rose-500/20 text-rose-200"
                        : "border-amber-400/60 bg-amber-500/20 text-amber-200"
                    }`}
                  >
                    {isUrgent ? (
                      <AlertTriangle
                        className="size-4.5 animate-pulse"
                        aria-hidden="true"
                      />
                    ) : (
                      <BellRing
                        className="size-4.5 animate-pulse"
                        aria-hidden="true"
                      />
                    )}
                  </span>

                  <div className="min-w-0 flex flex-col gap-1.5">
                    <span
                      className={`inline-flex w-fit items-center rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                        isUrgent
                          ? "border-rose-400/55 bg-rose-500/20 text-rose-100"
                          : "border-amber-400/55 bg-amber-500/20 text-amber-100"
                      }`}
                    >
                      {isUrgent
                        ? "MASA TENGGANG - SEGERA NONAKTIF"
                        : "PENGINGAT PERPANJANGAN"}
                    </span>

                    {notif.domainName ? (
                      <p className="font-mono text-sm font-semibold text-white truncate">
                        {notif.domainName}
                      </p>
                    ) : (
                      <p className="text-sm font-semibold text-white leading-snug">
                        {notif.title}
                      </p>
                    )}

                    <p className="text-xs sm:text-[13px] text-[#E4E4E7] leading-relaxed">
                      {subtitleText}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Tutup notifikasi"
                  onClick={() => {
                    toast.dismiss(toastId);
                    void markNotificationRead(notif.id);
                  }}
                  className="shrink-0 inline-flex size-8 items-center justify-center rounded-lg text-[#D4D4D8] hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    toast.dismiss(toastId);
                    void markNotificationRead(notif.id);
                  }}
                  className="min-h-[38px] px-3.5 rounded-xl border border-white/20 bg-white/5 text-xs font-medium text-[#E4E4E7] hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Nanti
                </button>
                <button
                  type="button"
                  onClick={() => {
                    void handleRenewAction(notif, toastId);
                  }}
                  className={`min-h-[38px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isUrgent
                      ? "bg-rose-500 text-white hover:bg-rose-400"
                      : "bg-amber-400 text-[#050505] hover:bg-amber-300"
                  }`}
                >
                  <RefreshCw className="size-3.5" aria-hidden="true" />
                  <span>Perpanjang Sekarang</span>
                </button>
              </div>
            </div>
          </div>
        ),
        {
          id: `notif-${notif.id}`,
          duration: Infinity,
          onDismiss: () => {
            void markNotificationRead(notif.id);
          },
        }
      );
    },
    [handleRenewAction, markNotificationRead]
  );

  const pollUnread = useCallback(async () => {
    if (
      status !== "authenticated" ||
      document.visibilityState !== "visible" ||
      isFetchingRef.current
    ) {
      return;
    }

    isFetchingRef.current = true;
    try {
      const response = await fetch("/api/notifications/unread", {
        cache: "no-store",
      });
      if (!response.ok) return;

      const data = (await response.json().catch(() => null)) as {
        notifications?: UnreadNotificationItem[];
      } | null;

      if (!data?.notifications?.length) return;

      for (const item of data.notifications) {
        if (shownIdsRef.current.has(item.id)) continue;
        shownIdsRef.current.add(item.id);
        showStickyNotification(item);
      }
    } catch {
      // Silent retry on next poll cycle
    } finally {
      isFetchingRef.current = false;
    }
  }, [status, showStickyNotification]);

  useEffect(() => {
    if (status !== "authenticated") {
      return;
    }

    void pollUnread();

    const intervalId = window.setInterval(() => {
      void pollUnread();
    }, POLL_INTERVAL_MS);

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        void pollUnread();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [status, pollUnread]);

  return null;
}
