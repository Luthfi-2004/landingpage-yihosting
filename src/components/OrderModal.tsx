"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  Loader2,
  X,
} from "lucide-react";
import { HOSTING_PLANS, type HostingPlan } from "@/data/yihosting";
import {
  COUNTRY_OPTIONS,
  normalizeDomain,
  normalizeUsername,
  normalizeWhatsApp,
  stepConsentSchema,
  stepCustomerSchema,
  stepDomainSchema,
  stepPlanSchema,
  stepWebsiteSchema,
  type AppTypeValue,
  type DomainModeValue,
} from "@/lib/schemas/order";
import GlideSelect, { type GlideSelectOption } from "./GlideSelect";
import Stepper, { Step } from "./Stepper";

interface OrderModalProps {
  plan: HostingPlan | null;
  onClose: () => void;
}

interface OrderConfirmation {
  orderNumber: string;
  status: string;
  plan: {
    id: string;
    name: string;
    priceIdr: number;
  };
  domainMode: DomainModeValue;
  domainName: string | null;
  websiteName: string;
  hostingUsername: string;
  totalIdr: number;
  createdAt: string;
  duplicate?: boolean;
}

const STEP_LABELS = [
  "Paket",
  "Domain",
  "Pelanggan",
  "Website",
  "Review",
  "Konfirmasi",
] as const;

const DOMAIN_MODE_OPTIONS: GlideSelectOption[] = [
  {
    value: "EXISTING",
    label: "Saya sudah memiliki domain",
    tag: "DNS",
  },
  {
    value: "GUIDANCE",
    label: "Saya ingin mendapatkan panduan domain",
    tag: "Panduan",
  },
  {
    value: "LATER",
    label: "Saya ingin mengatur domain nanti",
    tag: "Nanti",
  },
];

const COUNTRY_GLIDE_OPTIONS: GlideSelectOption[] = COUNTRY_OPTIONS.map((c) => ({
  value: c.code,
  label: c.label,
  tag: c.code,
}));

const APP_TYPE_OPTIONS: GlideSelectOption[] = [
  { value: "php", label: "PHP Standar", tag: "PHP" },
  { value: "wordpress", label: "WordPress", tag: "CMS" },
  {
    value: "laravel",
    label: "Laravel (sesuai persyaratan runtime)",
    tag: "Framework",
  },
  { value: "other", label: "Lainnya / Belum ditentukan", tag: "Umum" },
];

function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}

function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `yih-${crypto.randomUUID()}`;
  }
  return `yih-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

function getDomainSummary(mode: DomainModeValue, domainName: string): string {
  if (mode === "EXISTING") return domainName || "-";
  if (mode === "GUIDANCE") return "Ingin mendapatkan panduan domain";
  return "Diatur nanti";
}

function getAppTypeLabel(appType: AppTypeValue): string {
  return (
    APP_TYPE_OPTIONS.find((item) => item.value === appType)?.label ??
    "PHP Standar"
  ) as string;
}

export function OrderModal({ plan, onClose }: OrderModalProps) {
  const [step, setStep] = useState<number>(1);
  const [idempotencyKey] = useState<string>(() => createIdempotencyKey());

  // Step 1: Plan
  const [selectedPlanId, setSelectedPlanId] = useState<HostingPlan["id"]>(
    plan?.id ?? "developer"
  );

  // Step 2: Domain
  const [domainMode, setDomainMode] = useState<DomainModeValue>("EXISTING");
  const [domainName, setDomainName] = useState("");

  // Step 3: Customer
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("ID");
  const [whatsapp, setWhatsapp] = useState("");

  // Step 4: Website & Account preference
  const [websiteName, setWebsiteName] = useState("");
  const [hostingUsername, setHostingUsername] = useState("");
  const [appType, setAppType] = useState<AppTypeValue>("php");

  // Step 5: Consent & Submission
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Step 6: Confirmed Order from Backend
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(
    null
  );

  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const submittingRef = useRef(false);

  const requestClose = useCallback(() => {
    if (closingRef.current || submittingRef.current) return;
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

  const normalizedWhatsAppPreview = normalizeWhatsApp(
    whatsapp,
    countryCode === "OTHER" ? "OTHER" : countryCode
  );

  const clearFieldError = (field: string) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError("");
  };

  const validateCurrentStep = (): boolean => {
    let result:
      | ReturnType<typeof stepPlanSchema.safeParse>
      | ReturnType<typeof stepDomainSchema.safeParse>
      | ReturnType<typeof stepCustomerSchema.safeParse>
      | ReturnType<typeof stepWebsiteSchema.safeParse>
      | ReturnType<typeof stepConsentSchema.safeParse>;

    if (step === 1) {
      result = stepPlanSchema.safeParse({ planId: selectedPlanId });
    } else if (step === 2) {
      const cleaned = normalizeDomain(domainName);
      if (domainMode === "EXISTING") setDomainName(cleaned);
      result = stepDomainSchema.safeParse({
        domainMode,
        domainName: cleaned,
      });
    } else if (step === 3) {
      result = stepCustomerSchema.safeParse({
        fullName,
        email,
        countryCode,
        whatsapp,
      });
    } else if (step === 4) {
      const cleanedUser = normalizeUsername(hostingUsername);
      setHostingUsername(cleanedUser);
      result = stepWebsiteSchema.safeParse({
        websiteName,
        hostingUsername: cleanedUser,
        appType,
      });
    } else {
      result = stepConsentSchema.safeParse({
        acceptedTerms,
        acceptedPrivacy,
      });
    }

    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return false;
    }

    setFieldErrors({});
    setSubmitError("");
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handleBack = () => {
    setFieldErrors({});
    setSubmitError("");
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmitOrder = async () => {
    if (submittingRef.current || isSubmitting) return;
    if (!validateCurrentStep()) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError("");

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15_000);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          idempotencyKey,
          planId: selectedPlanId,
          domainMode,
          domainName:
            domainMode === "EXISTING" ? normalizeDomain(domainName) : "",
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          countryCode,
          whatsapp: whatsapp.trim(),
          websiteName: websiteName.trim(),
          hostingUsername: normalizeUsername(hostingUsername),
          appType,
          acceptedTerms,
          acceptedPrivacy,
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        if (payload?.fieldErrors && typeof payload.fieldErrors === "object") {
          setFieldErrors(payload.fieldErrors as Record<string, string>);
        }
        setSubmitError(
          payload?.error ||
            "Gagal menyimpan pesanan. Silakan periksa data Anda dan coba kembali."
        );
        return;
      }

      if (!payload?.order?.orderNumber) {
        setSubmitError(
          "Respons server tidak lengkap. Pesanan belum dapat dikonfirmasi."
        );
        return;
      }

      setConfirmation({
        ...payload.order,
        duplicate: Boolean(payload.duplicate),
      });
      setStep(6);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        setSubmitError(
          "Permintaan melebihi batas waktu (timeout). Silakan periksa koneksi Anda dan coba lagi."
        );
      } else {
        setSubmitError(
          "Tidak dapat terhubung ke server pemesanan. Pastikan koneksi internet aktif dan coba kembali."
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      submittingRef.current = false;
      setIsSubmitting(false);
    }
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
        className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#09090B]/92 backdrop-blur-2xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.28),0_32px_80px_-20px_rgba(0,0,0,0.95)] p-gutter-lg sm:p-gutter-xl text-white relative my-auto opacity-0 scale-95 translate-y-3 data-[open=true]:opacity-100 data-[open=true]:scale-100 data-[open=true]:translate-y-0 motion-reduce:opacity-100 motion-reduce:scale-100 motion-reduce:translate-y-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
      >
        {/* Subtle top liquid silver sheen clipped inside its own layer so GlideSelect menus never clip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-36 rounded-full bg-zinc-300/12 blur-3xl" />
        </div>

        {/* Header */}
        <div className="relative z-10 flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-white/10">
          <div>
            <p className="font-mono text-mono-sm text-[#A1A1AA]">
              Langkah {step} dari {STEP_LABELS.length} · {STEP_LABELS[step - 1]}
            </p>
            <h2
              id="order-modal-title"
              className="font-headline text-title-lg text-liquid-chrome mt-0.5"
            >
              {step === 6
                ? "Pesanan Tercatat"
                : `Pemesanan Paket ${activePlan.name}`}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Tutup jendela pemesanan"
            disabled={isSubmitting}
            onClick={requestClose}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-DEFAULT btn-liquid-glass text-[#E4E4E7] hover:text-white disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* React Bits Stepper (Steps 1-5 + Step 6 Confirmation) */}
        <div className="relative z-10 pt-4 flex flex-col gap-gutter-md">
          <Stepper
            step={step}
            onStepChange={(nextStep) => {
              if (nextStep < step && !isSubmitting) {
                setFieldErrors({});
                setSubmitError("");
                setStep(nextStep);
              }
            }}
            orientation="horizontal"
            indicator="numbers"
            transition="fade"
            linear
            disableStepIndicators={step === 6 || isSubmitting}
            showFooter={false}
            theme="dark"
            accentColor="#ffffff"
            frame={false}
            radius={16}
            width="100%"
            className="yihosting-order-stepper"
            completedContent={
              confirmation ? (
                <div className="flex flex-col gap-gutter-md">
                  <div className="rounded-xl bg-white/[0.04] border border-white/15 p-gutter-md flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-white shrink-0 mt-0.5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1">
                        <p className="font-title text-title-md text-white">
                          Pesanan Berhasil Dicatat
                        </p>
                        <p className="font-body text-body-sm text-[#A1A1AA]">
                          Simpan nomor pesanan berikut sebagai referensi. Pembayaran otomatis belum terintegrasi pada fase ini sehingga belum ada transaksi yang diproses.
                        </p>
                      </div>
                    </div>

                    <dl className="grid grid-cols-1 gap-1.5 pt-2.5 border-t border-white/10 font-body text-body-sm text-[#A1A1AA]">
                      <div className="flex justify-between gap-4">
                        <dt>Nomor Pesanan</dt>
                        <dd className="text-white font-mono font-semibold">
                          {confirmation.orderNumber}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Status Pesanan</dt>
                        <dd className="text-white font-mono">
                          {confirmation.status}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Paket</dt>
                        <dd className="text-white">
                          Paket {confirmation.plan.name}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Total Tagihan</dt>
                        <dd className="text-white font-mono tabular-nums">
                          {formatRupiah(confirmation.totalIdr)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={requestClose}
                    className="min-h-[48px] w-full rounded-DEFAULT btn-liquid-primary active:scale-[0.98] font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    Selesai &amp; Tutup
                  </button>
                </div>
              ) : null
            }
          >
            {/* STEP 1: INFORMASI PAKET */}
            <Step title="Paket">
              <div className="flex flex-col gap-gutter-md">
                <div className="rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-gutter-md flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="order-plan"
                      className="font-label text-label-lg text-white"
                    >
                      Pilih Paket Hosting
                    </label>
                    <GlideSelect
                      id="order-plan"
                      ariaLabel="Pilih paket hosting"
                      options={planGlideOptions}
                      value={selectedPlanId}
                      onChange={(nextValue) => {
                        setSelectedPlanId(nextValue as HostingPlan["id"]);
                        clearFieldError("planId");
                      }}
                      size="lg"
                      className="w-full"
                    />
                  </div>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm text-[#A1A1AA]">
                        Harga Paket Resmi
                      </span>
                      <span className="font-body text-body-sm text-[#E4E4E7]">
                        {activePlan.audience}
                      </span>
                    </div>
                    <span
                      key={activePlan.id}
                      className="animate-price-fluid font-mono text-headline-sm text-white tabular-nums"
                    >
                      {activePlan.price}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex items-start gap-2.5 text-[#A1A1AA]">
                    <Info
                      className="w-4 h-4 shrink-0 mt-0.5 text-[#E4E4E7]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <p className="font-body text-body-sm">
                      Durasi berlangganan dan jadwal perpanjangan mengikuti ketentuan paket resmi YiHosting yang dikonfirmasi sebelum pembayaran aktif.
                    </p>
                  </div>
                </div>
              </div>
            </Step>

            {/* STEP 2: INFORMASI DOMAIN */}
            <Step title="Domain">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-domain-mode"
                    className="font-label text-label-lg text-white"
                  >
                    Pengaturan Domain
                  </label>
                  <GlideSelect
                    id="order-domain-mode"
                    ariaLabel="Pilih pengaturan domain"
                    options={DOMAIN_MODE_OPTIONS}
                    value={domainMode}
                    onChange={(nextValue) => {
                      setDomainMode(nextValue as DomainModeValue);
                      clearFieldError("domainMode");
                      clearFieldError("domainName");
                    }}
                    size="lg"
                    className="w-full"
                  />
                </div>

                {domainMode === "EXISTING" && (
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="order-domain-name"
                      className="font-label text-label-lg text-white"
                    >
                      Nama Domain Anda
                    </label>
                    <input
                      id="order-domain-name"
                      type="text"
                      maxLength={253}
                      value={domainName}
                      onChange={(event) => {
                        setDomainName(event.target.value);
                        clearFieldError("domainName");
                      }}
                      onBlur={() => setDomainName(normalizeDomain(domainName))}
                      placeholder="contoh: websiteku.com"
                      className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md focus:border-white/40 focus:ring-2 focus:ring-white/15"
                    />
                    <p className="font-body text-body-sm text-[#A1A1AA]">
                      Masukkan hanya nama domain tanpa https:// atau path. Pengaturan DNS diberikan setelah akun aktif.
                    </p>
                    {fieldErrors.domainName && (
                      <p role="alert" className="font-body text-body-sm text-white">
                        {fieldErrors.domainName}
                      </p>
                    )}
                  </div>
                )}

                {domainMode !== "EXISTING" && (
                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-gutter-md flex items-start gap-2.5">
                    <Info
                      className="w-4 h-4 shrink-0 mt-0.5 text-[#E4E4E7]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <p className="font-body text-body-sm text-[#A1A1AA]">
                      {domainMode === "GUIDANCE"
                        ? "Pilihan panduan domain akan dicatat pada pesanan Anda. Registrasi domain otomatis belum tersedia pada fase ini."
                        : "Anda dapat melengkapi atau menghubungkan nama domain setelah pesanan dan akun hosting siap diaktifkan."}
                    </p>
                  </div>
                )}
              </div>
            </Step>

            {/* STEP 3: INFORMASI PELANGGAN */}
            <Step title="Pelanggan">
              <div className="flex flex-col gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-fullname"
                    className="font-label text-label-lg text-white"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="order-fullname"
                    type="text"
                    maxLength={100}
                    value={fullName}
                    onChange={(event) => {
                      setFullName(event.target.value);
                      clearFieldError("fullName");
                    }}
                    placeholder="Nama lengkap Anda"
                    className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md focus:border-white/40 focus:ring-2 focus:ring-white/15"
                  />
                  {fieldErrors.fullName && (
                    <p role="alert" className="font-body text-body-sm text-white">
                      {fieldErrors.fullName}
                    </p>
                  )}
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
                    maxLength={254}
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      clearFieldError("email");
                    }}
                    placeholder="nama@domain.com"
                    className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md focus:border-white/40 focus:ring-2 focus:ring-white/15"
                  />
                  {fieldErrors.email && (
                    <p role="alert" className="font-body text-body-sm text-white">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="order-country"
                      className="font-label text-label-lg text-white"
                    >
                      Negara
                    </label>
                    <GlideSelect
                      id="order-country"
                      ariaLabel="Pilih negara"
                      options={COUNTRY_GLIDE_OPTIONS}
                      value={countryCode}
                      onChange={(nextValue) => {
                        setCountryCode(nextValue);
                        clearFieldError("countryCode");
                      }}
                      size="lg"
                      className="w-full"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="order-whatsapp"
                      className="font-label text-label-lg text-white"
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      id="order-whatsapp"
                      type="tel"
                      maxLength={24}
                      value={whatsapp}
                      onChange={(event) => {
                        setWhatsapp(event.target.value);
                        clearFieldError("whatsapp");
                      }}
                      placeholder="081234567890"
                      className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md focus:border-white/40 focus:ring-2 focus:ring-white/15"
                    />
                  </div>
                </div>

                {normalizedWhatsAppPreview && !fieldErrors.whatsapp && (
                  <p className="font-mono text-mono-sm text-[#A1A1AA]">
                    Format tersimpan: {normalizedWhatsAppPreview}
                  </p>
                )}

                {fieldErrors.whatsapp && (
                  <p role="alert" className="font-body text-body-sm text-white">
                    {fieldErrors.whatsapp}
                  </p>
                )}
              </div>
            </Step>

            {/* STEP 4: INFORMASI WEBSITE & AKUN */}
            <Step title="Website">
              <div className="flex flex-col gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-website-name"
                    className="font-label text-label-lg text-white"
                  >
                    Nama Website atau Proyek
                  </label>
                  <input
                    id="order-website-name"
                    type="text"
                    maxLength={80}
                    value={websiteName}
                    onChange={(event) => {
                      setWebsiteName(event.target.value);
                      clearFieldError("websiteName");
                    }}
                    placeholder="Contoh: Portofolio Budi atau Web Toko Maju"
                    className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-body text-body-md focus:border-white/40 focus:ring-2 focus:ring-white/15"
                  />
                  {fieldErrors.websiteName && (
                    <p role="alert" className="font-body text-body-sm text-white">
                      {fieldErrors.websiteName}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-username"
                    className="font-label text-label-lg text-white"
                  >
                    Username Hosting yang Diinginkan
                  </label>
                  <input
                    id="order-username"
                    type="text"
                    maxLength={20}
                    value={hostingUsername}
                    onChange={(event) => {
                      setHostingUsername(event.target.value);
                      clearFieldError("hostingUsername");
                    }}
                    onBlur={() =>
                      setHostingUsername(normalizeUsername(hostingUsername))
                    }
                    placeholder="contoh: budi_web"
                    className="input-recessed-glass min-h-[44px] px-3.5 rounded-DEFAULT bg-white/[0.03] border border-white/10 backdrop-blur-md text-white placeholder:text-[#A1A1AA] font-mono text-mono-md focus:border-white/40 focus:ring-2 focus:ring-white/15"
                  />
                  <p className="font-body text-body-sm text-[#A1A1AA]">
                    Dicatat sebagai preferensi akun (4–20 karakter, huruf kecil, angka, _ atau -). Ketersediaan diverifikasi saat aktivasi akun.
                  </p>
                  {fieldErrors.hostingUsername && (
                    <p role="alert" className="font-body text-body-sm text-white">
                      {fieldErrors.hostingUsername}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="order-app-type"
                    className="font-label text-label-lg text-white"
                  >
                    Jenis Aplikasi Website
                  </label>
                  <GlideSelect
                    id="order-app-type"
                    ariaLabel="Pilih jenis aplikasi website"
                    options={APP_TYPE_OPTIONS}
                    value={appType}
                    onChange={(nextValue) =>
                      setAppType(nextValue as AppTypeValue)
                    }
                    size="lg"
                    className="w-full"
                  />
                </div>
              </div>
            </Step>

            {/* STEP 5: REVIEW PESANAN & PERSETUJUAN LEGAL */}
            <Step title="Review">
              <div className="flex flex-col gap-4">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-gutter-md flex flex-col gap-2.5">
                  <p className="font-title text-title-md text-white">
                    Ringkasan Pesanan
                  </p>
                  <dl className="grid grid-cols-1 gap-1.5 font-body text-body-sm text-[#A1A1AA]">
                    <div className="flex justify-between gap-4">
                      <dt>Paket Hosting</dt>
                      <dd className="text-white font-medium text-right">
                        Paket {activePlan.name}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Harga Paket</dt>
                      <dd className="text-white font-mono text-right tabular-nums">
                        {activePlan.price}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Domain</dt>
                      <dd className="text-white text-right break-all">
                        {getDomainSummary(domainMode, normalizeDomain(domainName))}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Nama Pelanggan</dt>
                      <dd className="text-white text-right">{fullName.trim()}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Email</dt>
                      <dd className="text-white text-right break-all">
                        {email.trim().toLowerCase()}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>WhatsApp</dt>
                      <dd className="text-white font-mono text-right">
                        {normalizedWhatsAppPreview}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Nama Website</dt>
                      <dd className="text-white text-right">
                        {websiteName.trim()}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Username Pilihan</dt>
                      <dd className="text-white font-mono text-right">
                        {normalizeUsername(hostingUsername)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Jenis Aplikasi</dt>
                      <dd className="text-white text-right">
                        {getAppTypeLabel(appType)}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-2.5 mt-1 border-t border-white/10 flex items-center justify-between gap-4">
                    <span className="font-label text-label-lg text-white">
                      Total Biaya
                    </span>
                    <span className="font-mono text-headline-sm text-white tabular-nums">
                      {activePlan.price}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(event) => {
                        setAcceptedTerms(event.target.checked);
                        clearFieldError("acceptedTerms");
                      }}
                      className="w-4 h-4 mt-0.5 rounded-sm accent-white shrink-0"
                    />
                    <span className="font-body text-body-sm text-[#E4E4E7]">
                      Saya menyetujui{" "}
                      <Link
                        href="/syarat-ketentuan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-white hover:text-[#D4D4D8]"
                      >
                        Syarat dan Ketentuan
                      </Link>{" "}
                      layanan YiHosting.
                    </span>
                  </label>
                  {fieldErrors.acceptedTerms && (
                    <p role="alert" className="font-body text-body-sm text-white">
                      {fieldErrors.acceptedTerms}
                    </p>
                  )}

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acceptedPrivacy}
                      onChange={(event) => {
                        setAcceptedPrivacy(event.target.checked);
                        clearFieldError("acceptedPrivacy");
                      }}
                      className="w-4 h-4 mt-0.5 rounded-sm accent-white shrink-0"
                    />
                    <span className="font-body text-body-sm text-[#E4E4E7]">
                      Saya menyetujui{" "}
                      <Link
                        href="/kebijakan-privasi"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-white hover:text-[#D4D4D8]"
                      >
                        Kebijakan Privasi
                      </Link>{" "}
                      YiHosting.
                    </span>
                  </label>
                  {fieldErrors.acceptedPrivacy && (
                    <p role="alert" className="font-body text-body-sm text-white">
                      {fieldErrors.acceptedPrivacy}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-DEFAULT bg-white/[0.06] border border-white/25 px-3.5 py-2.5 flex items-start gap-2 text-white"
                  >
                    <AlertCircle
                      className="w-4 h-4 text-[#E4E4E7] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-sm">{submitError}</span>
                  </div>
                )}
              </div>
            </Step>
          </Stepper>

          {/* Footer Navigation for Steps 1–5 */}
          {step < 6 && (
            <div className="pt-3 border-t border-white/10 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleBack}
                  className="w-full sm:w-auto min-h-[46px] px-4 rounded-DEFAULT btn-liquid-glass inline-flex items-center justify-center gap-2 font-label text-label-md whitespace-nowrap disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Kembali</span>
                </button>
              ) : (
                <div className="flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-2 sm:gap-0">
                  <span className="font-label text-label-sm text-[#A1A1AA]">
                    Total Paket
                  </span>
                  <span className="font-mono text-title-md text-white tabular-nums">
                    {activePlan.price}
                  </span>
                </div>
              )}

              {step < 5 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full sm:w-auto min-h-[46px] px-5 rounded-DEFAULT btn-liquid-primary active:scale-[0.98] inline-flex items-center justify-center gap-2 font-label text-label-lg whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Lanjut</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleSubmitOrder}
                  className="w-full sm:w-auto min-h-[46px] px-6 rounded-DEFAULT btn-liquid-primary active:scale-[0.98] disabled:opacity-60 inline-flex items-center justify-center gap-2 font-label text-label-lg whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {isSubmitting && (
                    <Loader2
                      className="w-4 h-4 shrink-0 animate-spin"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {isSubmitting ? "Menyimpan Pesanan..." : "Konfirmasi Pesanan"}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
