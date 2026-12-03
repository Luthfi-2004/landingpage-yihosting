"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, X } from "lucide-react";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

export function LoginModal({ open, onClose }: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [feedback, setFeedback] = useState("");

  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      onClose();
      return;
    }

    if (backdropRef.current) backdropRef.current.dataset.open = "false";
    if (panelRef.current) panelRef.current.dataset.open = "false";
    closeTimerRef.current = window.setTimeout(() => {
      onClose();
    }, 200);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    closingRef.current = false;

    const frameId = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (backdropRef.current) backdropRef.current.dataset.open = "true";
        if (panelRef.current) panelRef.current.dataset.open = "true";
      });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        requestClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frameId);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, requestClose]);

  if (!open) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setStatus("error");
      setFeedback("Masukkan email terdaftar dan kata sandi Client Area Anda.");
      return;
    }

    if (!trimmedEmail.includes("@")) {
      setStatus("error");
      setFeedback("Format email tidak valid. Gunakan alamat seperti email@example.com.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    window.setTimeout(() => {
      setStatus("success");
      setFeedback(
        `Validasi form berhasil untuk ${trimmedEmail}. Portal akun terhubung ke client.yihosting.id.`
      );
    }, 450);
  };

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
      data-open="false"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/75 backdrop-blur-sm opacity-0 data-[open=true]:opacity-100 motion-reduce:opacity-100 transition-opacity duration-200 ease-out motion-reduce:transition-none"
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        ref={panelRef}
        data-open="false"
        className="bg-[#09090B]/95 backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_64px_rgba(0,0,0,0.6)] w-full max-w-md rounded-3xl p-gutter-lg sm:p-gutter-xl text-on-surface opacity-0 scale-[0.97] translate-y-2 data-[open=true]:opacity-100 data-[open=true]:scale-100 data-[open=true]:translate-y-0 motion-reduce:opacity-100 motion-reduce:scale-100 motion-reduce:translate-y-0 transition-all duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      >
        <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-on-surface/10">
          <div>
            <h2 id="login-modal-title" className="font-headline text-headline-sm text-on-surface">
              Masuk ke Client Area YiHosting
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Kelola layanan Cloud Hosting, VPS NVMe, domain, dan tagihan YiHosting Anda.
            </p>
          </div>

          <button
            type="button"
            aria-label="Tutup jendela masuk"
            onClick={requestClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-on-surface/5 border border-on-surface/10 text-on-surface-variant hover:text-on-surface hover:bg-on-surface/10 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="pt-gutter-lg flex flex-col gap-gutter-md" noValidate>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="login-email" className="font-label text-label-md text-on-surface">
              Email Akun
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="email@example.com"
              className="min-h-[44px] px-3.5 rounded-DEFAULT bg-surface-container border border-outline text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="login-password" className="font-label text-label-md text-on-surface">
              Kata Sandi
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Masukkan kata sandi"
              className="min-h-[44px] px-3.5 rounded-DEFAULT bg-surface-container border border-outline text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            />
          </div>

          {status === "error" && (
            <div
              role="alert"
              className="rounded-DEFAULT bg-error/15 border border-error/40 px-3.5 py-2.5 flex items-center gap-2 text-on-surface"
            >
              <AlertCircle className="w-4 h-4 text-error shrink-0" aria-hidden="true" />
              <span className="font-body text-body-sm">{feedback}</span>
            </div>
          )}

          {status === "success" && (
            <div
              role="status"
              className="rounded-DEFAULT bg-success/15 border border-success/40 px-3.5 py-2.5 flex items-start gap-2 text-on-surface"
            >
              <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
              <span className="font-body text-body-sm">{feedback}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-1 min-h-[48px] w-full rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] active:scale-[0.98] disabled:opacity-70 inline-flex items-center justify-center gap-2 font-label text-label-lg transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            {status === "loading" && (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            )}
            <span>{status === "loading" ? "Memeriksa sesi..." : "Masuk ke Client Area"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
