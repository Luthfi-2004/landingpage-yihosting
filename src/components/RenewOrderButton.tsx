"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";

import type { ServiceExpiryTone } from "@/lib/service-expiry";

interface RenewOrderButtonProps {
  orderCode: string;
  tone?: ServiceExpiryTone;
}

export function RenewOrderButton({
  orderCode,
  tone = "warning",
}: RenewOrderButtonProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  async function handleRenew() {
    if (submitting) return;
    setSubmitting(true);
    try {
      const response = await fetch("/api/orders/renew", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderCode }),
      });

      if (response.status === 401) {
        router.push("/login?callbackUrl=%2Fpesanan-saya");
        return;
      }

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        toast.error(payload.error ?? "Gagal membuat tagihan perpanjangan");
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
    } finally {
      setSubmitting(false);
    }
  }

  const toneClasses =
    tone === "grace" || tone === "suspended"
      ? "border-rose-400/55 bg-rose-500/20 hover:bg-rose-500/30 text-rose-100"
      : "border-amber-400/55 bg-amber-500/20 hover:bg-amber-500/30 text-amber-100";

  return (
    <button
      type="button"
      onClick={handleRenew}
      disabled={submitting}
      className={`min-h-[42px] px-5 rounded-full border font-label text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${toneClasses}`}
    >
      <RefreshCw
        className={`size-4 ${submitting ? "animate-spin" : ""}`}
        aria-hidden="true"
      />
      <span>{submitting ? "Memproses..." : "Perpanjang"}</span>
    </button>
  );
}
