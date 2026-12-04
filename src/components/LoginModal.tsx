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
    }, 240);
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
      setFeedback("Format email tidak valid. Gunakan format seperti email@example.com.");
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
      className="fixed inset-0 z-[60] flex items-center justify-center p-gutter-md bg-[#050505]/85 backdrop-blur-md opacity-0 data-[open=true]:opacity-100 motion-reduce:opacity-100 transition-opacity duration-250 ease-out motion-reduce:transition-none"
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        ref={panelRef}
        data-open="false"
        className="w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#09090B]/85 backdrop-blur-2xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_32px_80px_-20px_rgba(0,0,0,0.95)] p-gutter-lg sm:p-gutter-xl text-white relative opacity-0 scale-95 translate-y-3 data-[open=true]:opacity-100 data-[open=true]:scale-100 data-[open=true]:translate-y-0 motion-reduce:opacity-100 motion-reduce:scale-100 motion-reduce:translate-y-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
      >
        {/* Subtle top liquid silver sheen inside modal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-32 rounded-full bg-zinc-300/12 blur-3xl"
        />

        <div className="relative z-10 flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-white/10">
          <div>
            <h2 id="login-modal-title" className="font-headline text-title-lg text-liquid-chrome">
              Client Area YiHosting
            </h2>
            <p className="font-body text-body-sm text-[#A1A1AA] mt-1">
              Masuk untuk kelola server dan YiPanel Anda.
            </p>
          </div>

          <button
            type="button"
            aria-label="Tutup jendela masuk"
            onClick={requestClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-DEFAULT btn-liquid-glass text-[#E4E4E7] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="relative z-10 pt-gutter-lg flex flex-col gap-gutter-md pb-2" noValidate>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="login-email" className="font-label text-label-lg text-white">
              Email Akun
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="email@example.com"
              className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md scroll-mb-24 focus:border-white/40 focus:ring-2 focus:ring-white/15"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="login-password" className="font-label text-label-lg text-white">
              Kata Sandi
            </label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Masukkan kata sandi"
              className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md scroll-mb-24 focus:border-white/40 focus:ring-2 focus:ring-white/15"
            />
          </div>

          {status === "error" && (
            <div
              role="alert"
              className="rounded-DEFAULT bg-white/[0.05] backdrop-blur-md border border-white/20 px-3.5 py-2.5 flex items-center gap-2 text-white"
            >
              <AlertCircle className="w-4 h-4 text-[#E4E4E7] shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-body text-body-sm">{feedback}</span>
            </div>
          )}

          {status === "success" && (
            <div
              role="status"
              className="rounded-DEFAULT bg-white/[0.06] backdrop-blur-md border border-white/35 px-3.5 py-2.5 flex items-start gap-2 text-white"
            >
              <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-body text-body-sm">{feedback}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-1 min-h-[48px] w-full rounded-DEFAULT btn-liquid-primary active:scale-[0.98] disabled:opacity-70 inline-flex items-center justify-center gap-2 font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {status === "loading" && (
              <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
            )}
            <span>{status === "loading" ? "Memeriksa sesi..." : "Masuk ke YiPanel"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
