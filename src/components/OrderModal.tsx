"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, Info, X } from "lucide-react";
import { HOSTING_PLANS, type HostingPlan } from "@/data/yihosting";
import GlideSelect, { type GlideSelectOption } from "./GlideSelect";

interface OrderModalProps {
  plan: HostingPlan | null;
  onClose: () => void;
}

const DOMAIN_OPTIONS: GlideSelectOption[] = [
  {
    value: "existing",
    label: "Gunakan domain yang sudah dimiliki",
    tag: "DNS",
  },
  {
    value: "need-guidance",
    label: "Belum punya domain, perlu panduan",
    tag: "Panduan",
  },
];

export function OrderModal({ plan, onClose }: OrderModalProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<HostingPlan["id"]>(
    plan?.id ?? "developer"
  );
  const [domainOption, setDomainOption] = useState<string>("existing");
  const [domainName, setDomainName] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [projectNote, setProjectNote] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "draft">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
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
    if (!plan) return;
    closingRef.current = false;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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
      document.body.style.overflow = previousOverflow;
      window.cancelAnimationFrame(frameId);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [plan, requestClose]);

  if (!plan) return null;

  const activePlan =
    HOSTING_PLANS.find((item) => item.id === selectedPlanId) ?? HOSTING_PLANS[1];

  const planGlideOptions: GlideSelectOption[] = HOSTING_PLANS.map((item) => ({
    value: item.id,
    label: `Paket ${item.name}`,
    tag: item.price,
  }));

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      setStatus("error");
      setErrorMessage("Mohon lengkapi nama lengkap dan alamat email aktif Anda.");
      return;
    }

    if (!trimmedEmail.includes("@") || trimmedEmail.length < 5) {
      setStatus("error");
      setErrorMessage("Format email tidak valid. Gunakan alamat email yang aktif.");
      return;
    }

    setErrorMessage("");
    setStatus("draft");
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
        className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#09090B]/90 backdrop-blur-2xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3),0_32px_80px_-20px_rgba(0,0,0,0.95)] p-gutter-lg sm:p-gutter-xl text-white relative my-auto opacity-0 scale-95 translate-y-3 data-[open=true]:opacity-100 data-[open=true]:scale-100 data-[open=true]:translate-y-0 motion-reduce:opacity-100 motion-reduce:scale-100 motion-reduce:translate-y-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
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
            <h2
              id="order-modal-title"
              className="font-headline text-title-lg text-liquid-chrome"
            >
              Pemesanan Paket {activePlan.name}
            </h2>
            <p className="font-body text-body-sm text-[#A1A1AA] mt-1">
              Lengkapi pilihan paket dan informasi domain Anda.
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

        {/* Honest Preview Notice */}
        <div className="relative z-10 mt-gutter-md rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-3 flex items-start gap-2.5">
          <Info
            className="w-4 h-4 text-[#E4E4E7] shrink-0 mt-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p className="font-body text-body-sm text-[#E4E4E7]">
            Integrasi pembayaran otomatis dan aktivasi akun hosting belum diaktifkan pada pratinjau ini. Formulir di bawah hanya menyiapkan ringkasan pesanan dan belum memproses transaksi.
          </p>
        </div>

        {status === "draft" ? (
          <div className="relative z-10 pt-gutter-lg flex flex-col gap-gutter-md">
            <div className="rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22)] p-gutter-md flex flex-col gap-2">
              <p className="font-title text-title-md text-white">
                Ringkasan Draf Pemesanan
              </p>
              <dl className="grid grid-cols-1 gap-1.5 font-body text-body-sm text-[#A1A1AA]">
                <div className="flex justify-between gap-4">
                  <dt>Paket</dt>
                  <dd className="text-white font-medium">
                    Paket {activePlan.name} ({activePlan.price})
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Opsi Domain</dt>
                  <dd className="text-white text-right">
                    {domainOption === "existing"
                      ? domainName.trim() || "Domain sendiri (belum diisi)"
                      : "Belum punya domain, perlu panduan"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Pemesan</dt>
                  <dd className="text-white text-right">
                    {fullName.trim()} ({email.trim()})
                  </dd>
                </div>
                {projectNote.trim() && (
                  <div className="flex justify-between gap-4">
                    <dt>Catatan</dt>
                    <dd className="text-white text-right">{projectNote.trim()}</dd>
                  </div>
                )}
              </dl>
              <p className="font-body text-body-sm text-[#A1A1AA] pt-2 border-t border-white/10">
                Belum ada pembayaran yang diproses dan belum ada akun hosting yang dibuat. Integrasi payment gateway sedang dipersiapkan.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="min-h-[48px] flex-1 rounded-DEFAULT btn-liquid-glass font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Ubah Data
              </button>
              <button
                type="button"
                onClick={requestClose}
                className="min-h-[48px] flex-1 rounded-DEFAULT btn-liquid-primary active:scale-[0.98] font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Tutup
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="relative z-10 pt-gutter-md flex flex-col gap-gutter-md pb-2"
            noValidate
          >
            <div className="rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/10 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65),inset_0_-1px_0_rgba(255,255,255,0.08)] p-gutter-md flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="order-plan"
                  className="font-label text-label-sm text-[#A1A1AA]"
                >
                  Paket Hosting
                </label>
                <GlideSelect
                  id="order-plan"
                  ariaLabel="Pilih paket hosting"
                  options={planGlideOptions}
                  value={selectedPlanId}
                  onChange={(nextValue) =>
                    setSelectedPlanId(nextValue as HostingPlan["id"])
                  }
                  size="lg"
                  className="w-full"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="order-domain-option"
                  className="font-label text-label-sm text-[#A1A1AA]"
                >
                  Pengaturan Domain
                </label>
                <GlideSelect
                  id="order-domain-option"
                  ariaLabel="Pilih pengaturan domain"
                  options={DOMAIN_OPTIONS}
                  value={domainOption}
                  onChange={(nextValue) => setDomainOption(nextValue)}
                  size="lg"
                  className="w-full"
                />
              </div>

              {domainOption === "existing" && (
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-domain-name"
                    className="font-label text-label-sm text-[#A1A1AA]"
                  >
                    Nama Domain (Opsional)
                  </label>
                  <input
                    id="order-domain-name"
                    type="text"
                    value={domainName}
                    onChange={(event) => setDomainName(event.target.value)}
                    placeholder="contoh: websiteku.com"
                    className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md focus:border-white/40 focus:ring-2 focus:ring-white/15"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="order-name"
                className="font-label text-label-lg text-white"
              >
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
              <label
                htmlFor="order-email"
                className="font-label text-label-lg text-white"
              >
                Email Aktif
              </label>
              <input
                id="order-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="email@domain.com"
                className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md scroll-mb-24 focus:border-white/40 focus:ring-2 focus:ring-white/15"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="order-note"
                className="font-label text-label-lg text-white"
              >
                Kebutuhan Website (Opsional)
              </label>
              <textarea
                id="order-note"
                rows={2}
                value={projectNote}
                onChange={(event) => setProjectNote(event.target.value)}
                placeholder="Contoh: WordPress company profile, portofolio PHP, atau aplikasi Laravel"
                className="input-recessed-glass p-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md scroll-mb-24 focus:border-white/40 focus:ring-2 focus:ring-white/15"
              />
            </div>

            {status === "error" && (
              <div
                role="alert"
                className="rounded-DEFAULT bg-white/[0.05] backdrop-blur-md border border-white/20 px-3.5 py-2.5 flex items-center gap-2 text-white"
              >
                <AlertCircle
                  className="w-4 h-4 text-[#E4E4E7] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span className="font-body text-body-sm">{errorMessage}</span>
              </div>
            )}

            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-[#A1A1AA]">
                  Harga Paket
                </span>
                <span
                  key={activePlan.id}
                  className="animate-price-fluid font-mono text-headline-sm text-white tabular-nums"
                >
                  {activePlan.price}
                </span>
              </div>

              <button
                type="submit"
                className="min-h-[48px] px-6 py-3 rounded-DEFAULT btn-liquid-primary active:scale-[0.98] inline-flex items-center justify-center gap-2 font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Lihat Ringkasan Draf</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
