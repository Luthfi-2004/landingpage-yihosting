"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, X } from "lucide-react";
import {
  DEPLOY_ADDON,
  PAYMENT_METHODS,
  PRICING_TIERS,
  type BillingCycle,
  type PaymentCategory,
  type PricingTier,
} from "@/data/yihosting";
import GlideSelect, { type GlideSelectOption } from "./GlideSelect";

export type OrderTarget =
  | { kind: "plan"; tier: PricingTier; cycle: BillingCycle }
  | { kind: "deploy" };

interface OrderModalProps {
  target: OrderTarget | null;
  onClose: () => void;
}

const PAYMENT_OPTIONS: ReadonlyArray<{
  category: PaymentCategory;
  label: string;
  tag: string;
}> = [
  { category: "qris", label: "QRIS (Otomatis)", tag: "Instan" },
  { category: "va", label: "Virtual Account (BCA / Mandiri / BNI / BRI)", tag: "4 Bank" },
  { category: "ewallet", label: "Dompet Digital (GoPay / DANA / OVO / ShopeePay)", tag: "E-Wallet" },
  { category: "card", label: "Kartu Kredit / Debit (Visa / Mastercard / JCB)", tag: "Global" },
];

const PAYMENT_GLIDE_OPTIONS: GlideSelectOption[] = PAYMENT_OPTIONS.map((item) => ({
  value: item.category,
  label: item.label,
  tag: item.tag,
}));

const NODE_GLIDE_OPTIONS: GlideSelectOption[] = [
  { value: "jakarta", label: "Jakarta IIX (Domestik Indonesia)", tag: "ID-JKT" },
  { value: "singapore", label: "Singapore (Internasional)", tag: "SG-SIN" },
];

function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function OrderModal({ target, onClose }: OrderModalProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>(
    target?.kind === "plan" ? target.tier.id : PRICING_TIERS[1].id
  );
  const [cycle, setCycle] = useState<BillingCycle>(
    target?.kind === "plan" ? target.cycle : "quarterly"
  );
  const [serverNode, setServerNode] = useState<string>("jakarta");
  const [includeDeploy, setIncludeDeploy] = useState(
    target?.kind === "deploy"
  );
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [projectNote, setProjectNote] = useState("");
  const [paymentCategory, setPaymentCategory] = useState<PaymentCategory>("qris");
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
    }, 240);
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
      if (event.key === "Escape" && !event.defaultPrevented) {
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
  const selectedPaymentOption =
    PAYMENT_OPTIONS.find((item) => item.category === paymentCategory) ?? PAYMENT_OPTIONS[0];
  const matchingLogos = PAYMENT_METHODS.filter(
    (item) => item.category === paymentCategory
  );

  const tierGlideOptions: GlideSelectOption[] = PRICING_TIERS.map((tier) => ({
    value: tier.id,
    label: tier.name,
    tag: cycle === "monthly" ? tier.monthly.price : tier.quarterly.price,
  }));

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
    }, 450);
  };

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      data-open="false"
      className="fixed inset-0 z-[60] flex items-center justify-center p-gutter-md bg-[#050505]/85 backdrop-blur-md overflow-y-auto opacity-0 data-[open=true]:opacity-100 motion-reduce:opacity-100 transition-opacity duration-250 ease-out motion-reduce:transition-none"
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        ref={panelRef}
        data-open="false"
        className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#09090B]/85 backdrop-blur-2xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_32px_80px_-20px_rgba(0,0,0,0.95)] p-gutter-lg sm:p-gutter-xl text-white relative my-auto opacity-0 scale-95 translate-y-3 data-[open=true]:opacity-100 data-[open=true]:scale-100 data-[open=true]:translate-y-0 motion-reduce:opacity-100 motion-reduce:scale-100 motion-reduce:translate-y-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
      >
        {/* Subtle top liquid silver sheen clipped inside its own layer so GlideSelect menus never clip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-36 rounded-full bg-zinc-300/12 blur-3xl" />
        </div>

        <div className="relative z-10 flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-white/10">
          <div>
            <h2 id="order-modal-title" className="font-headline text-title-lg text-liquid-chrome">
              {isDeployOnly ? "Jasa Bantu Deploy & Konsultasi" : `Pesan ${activeTier.name}`}
            </h2>
            <p className="font-body text-body-sm text-[#A1A1AA] mt-1">
              {isDeployOnly
                ? "Kirim kontak aktif agar tim kami bantu setup sampai online."
                : "Lengkapi data pemesan untuk aktivasi layanan YiHosting."}
            </p>
          </div>

          <button
            type="button"
            aria-label="Tutup jendela pemesanan"
            onClick={requestClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-DEFAULT btn-liquid-glass text-[#E4E4E7] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {status === "success" ? (
          <div className="relative z-10 pt-gutter-lg flex flex-col gap-gutter-md">
            <div className="rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22)] p-gutter-md flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-white shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-title text-title-md text-white">
                  Permintaan Tercatat ({orderCode})
                </p>
                <p className="font-body text-body-sm text-[#A1A1AA]">
                  Ringkasan tagihan{" "}
                  <span className="font-mono text-white">{formatRupiah(totalAmount)}</span>{" "}
                  via {selectedPaymentOption.label} siap dikirim ke {contact}. (Simulasi checkout pratinjau.)
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={requestClose}
              className="min-h-[48px] w-full rounded-DEFAULT btn-liquid-primary active:scale-[0.98] font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Selesai
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative z-10 pt-gutter-lg flex flex-col gap-gutter-md pb-2" noValidate>
            {!isDeployOnly && (
              <div className="rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/10 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65),inset_0_-1px_0_rgba(255,255,255,0.08)] p-gutter-md flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="order-tier" className="font-label text-label-sm text-[#A1A1AA]">
                      Paket Server
                    </label>
                    <GlideSelect
                      id="order-tier"
                      ariaLabel="Pilih paket server"
                      options={tierGlideOptions}
                      value={selectedTierId}
                      onChange={(nextValue) => setSelectedTierId(nextValue)}
                      size="lg"
                      className="w-full"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="order-node" className="font-label text-label-sm text-[#A1A1AA]">
                      Lokasi Server
                    </label>
                    <GlideSelect
                      id="order-node"
                      ariaLabel="Pilih lokasi server"
                      options={NODE_GLIDE_OPTIONS}
                      value={serverNode}
                      onChange={(nextValue) => setServerNode(nextValue)}
                      size="lg"
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <span className="font-label text-label-lg text-white">
                    Siklus Penagihan
                  </span>
                  <div className="relative grid grid-cols-2 rounded-full bg-white/[0.04] p-1 border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]">
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-b from-white via-[#F4F4F5] to-[#D4D4D8] shadow-[inset_0_1px_0_0_rgba(255,255,255,1),0_4px_14px_-4px_rgba(255,255,255,0.35)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        cycle === "quarterly" ? "translate-x-full" : "translate-x-0"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setCycle("monthly")}
                      className={`relative z-10 min-h-[44px] px-3.5 rounded-full font-label text-label-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        cycle === "monthly"
                          ? "text-black"
                          : "text-[#A1A1AA] hover:text-white"
                      }`}
                    >
                      Bulanan
                    </button>
                    <button
                      type="button"
                      onClick={() => setCycle("quarterly")}
                      className={`relative z-10 min-h-[44px] px-3.5 rounded-full font-label text-label-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        cycle === "quarterly"
                          ? "text-black"
                          : "text-[#A1A1AA] hover:text-white"
                      }`}
                    >
                      3 Bulan
                    </button>
                  </div>
                </div>

                <label className="flex items-center justify-between gap-3 pt-2 border-t border-white/10 cursor-pointer min-h-[44px]">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={includeDeploy}
                      onChange={(event) => setIncludeDeploy(event.target.checked)}
                      className="w-4 h-4 rounded-sm accent-white"
                    />
                    <span className="font-body text-body-sm text-white">
                      Tambah Jasa Bantu Deploy
                    </span>
                  </span>
                  <span className="font-mono text-mono-sm text-[#E4E4E7]">
                    +{DEPLOY_ADDON.price}
                  </span>
                </label>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="order-name" className="font-label text-label-lg text-white">
                Nama Lengkap
              </label>
              <input
                id="order-name"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Nama Anda"
                className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md scroll-mb-24 focus:border-white/40 focus:ring-2 focus:ring-white/15"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="order-contact" className="font-label text-label-lg text-white">
                Email atau WhatsApp Aktif
              </label>
              <input
                id="order-contact"
                type="text"
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                placeholder="email@example.com atau 08xxxxxxxxxx"
                className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md scroll-mb-24 focus:border-white/40 focus:ring-2 focus:ring-white/15"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="order-payment" className="font-label text-label-lg text-white">
                Metode Pembayaran
              </label>
              <GlideSelect
                id="order-payment"
                ariaLabel="Pilih metode pembayaran"
                options={PAYMENT_GLIDE_OPTIONS}
                value={paymentCategory}
                onChange={(nextValue) =>
                  setPaymentCategory(nextValue as PaymentCategory)
                }
                size="lg"
                className="w-full"
              />

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {matchingLogos.map((method) => (
                  <span
                    key={method.id}
                    title={method.name}
                    className="h-9 min-w-[64px] rounded-lg border border-white/15 bg-white/[0.03] backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] px-2.5 flex items-center justify-center"
                  >
                    <Image
                      src={method.src}
                      alt={method.name}
                      width={method.width}
                      height={method.height}
                      unoptimized
                      className={`${method.heightClass} w-auto max-w-full object-contain grayscale invert brightness-110 opacity-90`}
                    />
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="order-note" className="font-label text-label-lg text-white">
                Catatan Proyek (Opsional)
              </label>
              <textarea
                id="order-note"
                rows={2}
                value={projectNote}
                onChange={(event) => setProjectNote(event.target.value)}
                placeholder="Contoh: Laravel 11 + MariaDB atau domain proyekku.id"
                className="input-recessed-glass p-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md scroll-mb-24 focus:border-white/40 focus:ring-2 focus:ring-white/15"
              />
            </div>

            {status === "error" && (
              <div
                role="alert"
                className="rounded-DEFAULT bg-white/[0.05] backdrop-blur-md border border-white/20 px-3.5 py-2.5 flex items-center gap-2 text-white"
              >
                <AlertCircle className="w-4 h-4 text-[#E4E4E7] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-body text-body-sm">{errorMessage}</span>
              </div>
            )}

            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-[#A1A1AA]">
                  Total Tagihan
                </span>
                <span
                  key={`${totalAmount}-${cycle}-${String(includeDeploy)}`}
                  className="animate-price-fluid font-mono text-headline-sm text-white tabular-nums"
                >
                  {formatRupiah(totalAmount)}
                </span>
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="min-h-[48px] px-6 py-3 rounded-DEFAULT btn-liquid-primary active:scale-[0.98] disabled:opacity-70 inline-flex items-center justify-center gap-2 font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {status === "loading" && (
                  <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
                )}
                <span>{status === "loading" ? "Memproses..." : "Lanjut ke Pembayaran"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
