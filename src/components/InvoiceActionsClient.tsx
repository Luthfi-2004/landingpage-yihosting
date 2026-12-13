"use client";

import { useEffect, useState } from "react";
import { Check, Clock, Copy } from "lucide-react";

interface CopyNominalButtonProps {
  totalAmount: number;
}

export function CopyNominalButton({ totalAmount }: CopyNominalButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(String(totalAmount));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="min-h-[44px] px-4 rounded-full btn-liquid-glass inline-flex items-center justify-center gap-2 font-label text-label-md whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-white" strokeWidth={2} aria-hidden="true" />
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
      setRemainingText(
        `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
      );
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [expiresAtIso]);

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm text-[#FDE68A] tabular-nums">
      <Clock className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{remainingText || "--:--:--"}</span>
    </span>
  );
}
