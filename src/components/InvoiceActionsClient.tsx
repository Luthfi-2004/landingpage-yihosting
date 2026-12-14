"use client";

import { useEffect, useState } from "react";
import { Check, Clock, Copy, Download, ZoomIn } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface CopyNominalButtonProps {
  totalAmount: number;
}

export function CopyNominalButton({ totalAmount }: CopyNominalButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(String(totalAmount));
      setCopied(true);
      toast.success("Nominal berhasil disalin");
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
      toast.error("Gagal menyalin nominal");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="min-h-[44px] w-full sm:w-auto px-4 rounded-xl border border-[#666666] bg-[#18181B] hover:bg-[#242428] text-white inline-flex items-center justify-center gap-2 font-label text-label-md whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      {copied ? (
        <>
          <Check
            className="w-4 h-4 text-emerald-300"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>Nominal Disalin</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Salin Nominal</span>
        </>
      )}
    </button>
  );
}

interface QrisZoomSectionProps {
  orderCode: string;
  totalAmount: number;
  uniqueCode: number;
  leadingAmount: string;
  uniqueDigits: string;
}

export function QrisZoomSection({
  orderCode,
  totalAmount,
  uniqueCode,
  leadingAmount,
  uniqueDigits,
}: QrisZoomSectionProps) {
  const [copiedInModal, setCopiedInModal] = useState(false);

  const handleCopyNominalInModal = async () => {
    try {
      await navigator.clipboard.writeText(String(totalAmount));
      setCopiedInModal(true);
      toast.success("Nominal berhasil disalin");
      window.setTimeout(() => setCopiedInModal(false), 2400);
    } catch {
      setCopiedInModal(false);
      toast.error("Gagal menyalin nominal");
    }
  };

  return (
    <div className="sm:col-span-5 flex flex-col items-center">
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            aria-label="Klik gambar untuk memperbesar QRIS Yihosting"
            className="group cursor-zoom-in w-full max-w-[230px] rounded-2xl border border-[#262626] bg-[#161619] p-2.5 flex flex-col items-center gap-2.5 hover:border-[#666666] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <div className="w-full aspect-square rounded-xl bg-white p-3 flex items-center justify-center overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/qris-yihosting.png"
                alt="QRIS Pembayaran Resmi Yihosting"
                className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
              />
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4D4D8] group-hover:text-white transition-colors">
              <ZoomIn
                className="w-3.5 h-3.5 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>Perbesar QRIS</span>
            </span>
          </button>
        </DialogTrigger>

        <DialogContent
          overlayClassName="bg-black/85 backdrop-blur-md"
          className="border-[#262626] bg-[#111111] text-white w-[calc(100%-1.5rem)] sm:w-full sm:max-w-[520px] p-4 sm:p-6 gap-4 max-h-[94vh] overflow-y-auto rounded-2xl"
        >
          <DialogHeader className="text-left pr-8">
            <DialogTitle className="font-headline tracking-tight text-lg sm:text-xl text-white">
              Scan QRIS Yihosting
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-[#A1A1AA]">
              ID Order:{" "}
              <span className="font-mono tabular-nums font-medium text-[#E4E4E7]">
                {orderCode}
              </span>
            </DialogDescription>
          </DialogHeader>

          <div className="mx-auto w-full max-w-[468px] bg-white p-5 sm:p-6 rounded-2xl shadow-lg flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/qris-yihosting.png"
              alt={`QRIS Pembayaran Resmi Yihosting untuk order ${orderCode}`}
              className="w-[80vw] max-w-[min(100%,380px)] sm:max-w-[min(100%,420px)] aspect-square object-contain"
            />
          </div>

          <div className="rounded-xl border border-[#262626] bg-[#161619] px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="text-[11px] font-medium uppercase text-[#A1A1AA]">
                Nominal Transfer
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-mono text-xl sm:text-2xl font-bold tabular-nums leading-tight truncate">
                  <span className="text-white">Rp {leadingAmount}</span>
                  <span className="inline-block rounded-md border border-[#524322] bg-[#18140C] px-1.5 py-0.5 text-[#FDE68A]">
                    {uniqueDigits}
                  </span>
                </p>
                <span className="inline-flex items-center rounded border border-[#524322] bg-[#18140C] px-1.5 py-0.5 font-mono tabular-nums text-[11px] font-semibold text-[#FDE68A]">
                  +Rp {uniqueCode}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleCopyNominalInModal()}
              className="shrink-0 min-h-[40px] px-3.5 rounded-lg border border-[#666666] bg-[#18181B] hover:bg-[#242428] text-xs font-label font-semibold text-white inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {copiedInModal ? (
                <>
                  <Check
                    className="w-3.5 h-3.5 text-emerald-300"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>Disalin</span>
                </>
              ) : (
                <>
                  <Copy
                    className="w-3.5 h-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>

          <a
            href="/images/qris-yihosting.png"
            download="qris-yihosting.png"
            className="w-full min-h-[46px] rounded-xl bg-white hover:bg-[#E4E4E7] px-4 py-2.5 font-label text-sm font-semibold text-[#050505] inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Download
              className="w-4 h-4 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Download QRIS</span>
          </a>
        </DialogContent>
      </Dialog>
    </div>
  );
}

interface ExpiryCountdownProps {
  expiresAtIso: string;
}

export function ExpiryCountdown({ expiresAtIso }: ExpiryCountdownProps) {
  const [remainingText, setRemainingText] = useState("");

  useEffect(() => {
    const targetMs = new Date(expiresAtIso).getTime();

    const update = () => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        setRemainingText("Waktu pembayaran habis");
        return;
      }
      const totalSeconds = Math.floor(diff / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      const formatted =
        hours > 0
          ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
          : `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
      setRemainingText(formatted);
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [expiresAtIso]);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm text-[#FDE68A] tabular-nums">
      <Clock className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{remainingText || "--:--"}</span>
    </span>
  );
}
