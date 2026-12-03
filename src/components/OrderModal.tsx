"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, X } from "lucide-react";
import {
  DEPLOY_ADDON,
  PRICING_TIERS,
  type BillingCycle,
  type PricingTier,
} from "@/data/yihosting";

export type OrderTarget =
  | { kind: "plan"; tier: PricingTier; cycle: BillingCycle }
  | { kind: "deploy" };

interface OrderModalProps {
  target: OrderTarget | null;
  onClose: () => void;
}

const PAYMENT_OPTIONS = [
  "QRIS (Otomatis)",
  "Virtual Account (BCA / Mandiri / BNI / BRI)",
  "Dompet Digital (GoPay / DANA / OVO / ShopeePay)",
  "Kartu Kredit / Debit (Visa / Mastercard / JCB)",
] as const;

function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function OrderModal({ target, onClose }: OrderModalProps) {
  const [selectedTierId] = useState<string>(
    target?.kind === "plan" ? target.tier.id : PRICING_TIERS[1].id
  );
  const [cycle, setCycle] = useState<BillingCycle>(
    target?.kind === "plan" ? target.cycle : "quarterly"
  );
  const [includeDeploy, setIncludeDeploy] = useState(
    target?.kind === "deploy"
  );
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [projectNote, setProjectNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_OPTIONS[0]);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [orderCode, setOrderCode] = useState("");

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
    if (!target) return;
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
  }, [target, requestClose]);

  if (!target) return null;

  const isDeployOnly = target.kind === "deploy";
  const activeTier =
    PRICING_TIERS.find((item) => item.id === selectedTierId) ?? PRICING_TIERS[1];
  const tierPrice =
    cycle === "monthly" ? activeTier.monthly.numericPrice : activeTier.quarterly.numericPrice;
  const totalAmount = isDeployOnly
    ? DEPLOY_ADDON.numericPrice
    : tierPrice + (includeDeploy ? DEPLOY_ADDON.numericPrice : 0);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedContact = contact.trim();

    if (!trimmedName || !trimmedContact) {
      setStatus("error");
      setErrorMessage("Mohon lengkapi nama dan email atau nomor WhatsApp aktif Anda.");
      return;
    }

    if (trimmedContact.length < 6) {
      setStatus("error");
      setErrorMessage("Kontak minimal 6 karakter agar tim kami bisa mengirim akses panel.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    window.setTimeout(() => {
      const code = `YI-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderCode(code);
      setStatus("success");
    }, 500);
  };

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      data-open="false"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-black/75 backdrop-blur-sm overflow-y-auto opacity-0 data-[open=true]:opacity-100 motion-reduce:opacity-100 transition-opacity duration-200 ease-out motion-reduce:transition-none"
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        ref={panelRef}
        data-open="false"
        className="bg-[#09090B]/95 backdrop-blur-2xl border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_64px_rgba(0,0,0,0.6)] w-full max-w-lg rounded-3xl p-gutter-lg sm:p-gutter-xl text-on-surface relative my-auto opacity-0 scale-[0.97] translate-y-2 data-[open=true]:opacity-100 data-[open=true]:scale-100 data-[open=true]:translate-y-0 motion-reduce:opacity-100 motion-reduce:scale-100 motion-reduce:translate-y-0 transition-all duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      >
        <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-on-surface/10">
          <div>
            <h2 id="order-modal-title" className="font-headline text-headline-sm text-on-surface">
              {isDeployOnly ? "Pesan Jasa Bantu Deploy" : `Pesan ${activeTier.name}`}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              {isDeployOnly
                ? "Isi detail aplikasi agar tim engineer YiHosting bisa segera memproses deploy."
                : "Lengkapi data pemesan untuk aktivasi layanan Cloud Hosting & VPS YiHosting."}
            </p>
          </div>

          <button
            type="button"
            aria-label="Tutup jendela pemesanan"
            onClick={requestClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-on-surface/5 border border-on-surface/10 text-on-surface-variant hover:text-on-surface hover:bg-on-surface/10 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {status === "success" ? (
          <div className="pt-gutter-lg flex flex-col gap-gutter-md">
            <div className="rounded-lg bg-success/15 border border-success/30 p-gutter-md flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-title text-title-md text-on-surface">
                  Permintaan Pesanan Tercatat ({orderCode})
                </p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Ringkasan tagihan sebesar{" "}
                  <span className="font-mono text-on-surface">{formatRupiah(totalAmount)}</span>{" "}
                  via {paymentMethod} siap dikirim ke {contact}. Ini adalah simulasi checkout
                  pratinjau landing page.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={requestClose}
              className="min-h-[48px] w-full rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] active:scale-[0.98] font-label text-label-lg transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
            >
              Selesai
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-gutter-lg flex flex-col gap-gutter-md" noValidate>
            {!isDeployOnly && (
              <div className="rounded-lg bg-surface-container/80 border border-on-surface/10 p-gutter-md flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-label-md text-on-surface">
                    Siklus Penagihan
                  </span>
                  <div className="inline-flex rounded-full bg-on-surface/5 p-1 border border-on-surface/10">
                    <button
                      type="button"
                      onClick={() => setCycle("monthly")}
                      className={`min-h-[36px] px-3 rounded-full font-label text-label-sm active:scale-[0.98] transition-all ${
                        cycle === "monthly"
                          ? "bg-primary text-on-primary"
                          : "text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      Bulanan
                    </button>
                    <button
                      type="button"
                      onClick={() => setCycle("quarterly")}
                      className={`min-h-[36px] px-3 rounded-full font-label text-label-sm active:scale-[0.98] transition-all ${
                        cycle === "quarterly"
                          ? "bg-primary text-on-primary"
                          : "text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      3 Bulan
                    </button>
                  </div>
                </div>

                <label className="flex items-center justify-between gap-3 pt-2 border-t border-on-surface/10 cursor-pointer min-h-[44px]">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={includeDeploy}
                      onChange={(event) => setIncludeDeploy(event.target.checked)}
                      className="w-4 h-4 rounded-sm accent-primary"
                    />
                    <span className="font-body text-body-sm text-on-surface">
                      Tambah Jasa Bantu Deploy
                    </span>
                  </span>
                  <span className="font-mono text-mono-sm text-secondary">
                    +{DEPLOY_ADDON.price}
                  </span>
                </label>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="order-name" className="font-label text-label-md text-on-surface">
                Nama Lengkap
              </label>
              <input
                id="order-name"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Nama Anda"
                className="min-h-[44px] px-3.5 rounded-DEFAULT bg-surface-container border border-outline text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="order-contact" className="font-label text-label-md text-on-surface">
                Email atau WhatsApp Aktif
              </label>
              <input
                id="order-contact"
                type="text"
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                placeholder="email@example.com atau 08xxxxxxxxxx"
                className="min-h-[44px] px-3.5 rounded-DEFAULT bg-surface-container border border-outline text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="order-payment" className="font-label text-label-md text-on-surface">
                Metode Pembayaran
              </label>
              <select
                id="order-payment"
                value={paymentMethod}
                onChange={(event) => setPaymentMethod(event.target.value)}
                className="min-h-[44px] px-3.5 rounded-DEFAULT bg-surface-container border border-outline text-on-surface font-body text-body-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                {PAYMENT_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-surface-container text-on-surface">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="order-note" className="font-label text-label-md text-on-surface">
                Catatan Proyek (Opsional)
              </label>
              <textarea
                id="order-note"
                rows={2}
                value={projectNote}
                onChange={(event) => setProjectNote(event.target.value)}
                placeholder="Contoh: Laravel 11 + MySQL atau domain tugasakhir.my.id"
                className="p-3.5 rounded-DEFAULT bg-surface-container border border-outline text-on-surface placeholder:text-on-surface-variant/70 font-body text-body-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              />
            </div>

            {status === "error" && (
              <div
                role="alert"
                className="rounded-DEFAULT bg-error/15 border border-error/40 px-3.5 py-2.5 flex items-center gap-2 text-on-surface"
              >
                <AlertCircle className="w-4 h-4 text-error shrink-0" aria-hidden="true" />
                <span className="font-body text-body-sm">{errorMessage}</span>
              </div>
            )}

            <div className="pt-2 border-t border-on-surface/10 flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Total Tagihan
                </span>
                <span className="font-mono text-headline-sm text-on-surface tabular-nums">
                  {formatRupiah(totalAmount)}
                </span>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="min-h-[48px] px-6 py-3 rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] active:scale-[0.98] disabled:opacity-70 inline-flex items-center justify-center gap-2 font-label text-label-lg transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                {status === "loading" && (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                )}
                <span>{status === "loading" ? "Memproses..." : "Buat Ringkasan Pesanan"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
