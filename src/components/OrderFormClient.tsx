"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Globe,
  Link2,
  Loader2,
  Search,
  XCircle,
} from "lucide-react";
import {
  BILLING_CYCLES,
  BILLING_CYCLE_MAP,
  getPackagePricingBreakdown,
  HOSTING_PACKAGES,
  isValidBillingCycle,
  isValidPackageSlug,
  PACKAGE_LIST,
  type BillingCycleKey,
  type PackageSlug,
} from "@/config/packages";
import { formatRupiah } from "@/lib/utils";
import {
  createOrderSchema,
  SUBDOMAIN_BASE_DOMAIN,
  validateCustomDomainName,
  validateSubdomainName,
  type CreateOrderFormValues,
  type CreateOrderInput,
  type DomainTypeOption,
} from "@/lib/validations";
import GlideSelect, { type GlideSelectOption } from "./GlideSelect";
import Stepper, { Step } from "./Stepper";

export interface ActiveUnpaidOrderSummary {
  orderCode: string;
  packageName: string;
  domainName: string;
  totalAmount: number;
  expiresAt: string;
}

interface OrderFormClientProps {
  initialPackageSlug: PackageSlug;
  initialBillingCycle?: BillingCycleKey;
  sessionUser: {
    name: string;
    email: string;
  };
  initialActiveUnpaidOrder: ActiveUnpaidOrderSummary | null;
}

type DomainCheckState =
  | { status: "idle" }
  | { status: "checking"; candidate: string }
  | { status: "available"; domainName: string; message: string }
  | { status: "unavailable"; message: string };

type DomainRuleStatus = "neutral" | "valid" | "invalid";

interface DomainRuleItem {
  id: string;
  label: string;
  status: DomainRuleStatus;
}

const STEP_LABELS: Record<1 | 2, string> = {
  1: "Langkah 1 dari 3: Pilih Paket & Domain",
  2: "Langkah 2 dari 3: Data Akun Yipanel",
};

const ORDER_DRAFT_STORAGE_KEY = "yihosting_order_draft_v1";
const ORDER_DRAFT_TTL_MS = 60 * 60 * 1000;

interface OrderFormDraft {
  packageSlug: PackageSlug;
  billingCycle: BillingCycleKey;
  domainType: DomainTypeOption;
  domainInput: string;
  verifiedSubdomain: string | null;
  resumeToStepTwo: boolean;
  savedAt: number;
}

function saveOrderDraft(draft: OrderFormDraft): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

function clearOrderDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage failures
  }
}

function readOrderDraft(): OrderFormDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OrderFormDraft> | null;
    if (!parsed || typeof parsed !== "object") {
      clearOrderDraft();
      return null;
    }
    if (
      typeof parsed.savedAt !== "number" ||
      Date.now() - parsed.savedAt > ORDER_DRAFT_TTL_MS
    ) {
      clearOrderDraft();
      return null;
    }
    if (
      typeof parsed.packageSlug !== "string" ||
      !isValidPackageSlug(parsed.packageSlug) ||
      typeof parsed.billingCycle !== "string" ||
      !isValidBillingCycle(parsed.billingCycle) ||
      (parsed.domainType !== "subdomain" && parsed.domainType !== "custom") ||
      typeof parsed.domainInput !== "string"
    ) {
      clearOrderDraft();
      return null;
    }

    return {
      packageSlug: parsed.packageSlug,
      billingCycle: parsed.billingCycle,
      domainType: parsed.domainType,
      domainInput: parsed.domainInput,
      verifiedSubdomain:
        typeof parsed.verifiedSubdomain === "string"
          ? parsed.verifiedSubdomain
          : null,
      resumeToStepTwo: Boolean(parsed.resumeToStepTwo),
      savedAt: parsed.savedAt,
    };
  } catch {
    clearOrderDraft();
    return null;
  }
}

export function OrderFormClient({
  initialPackageSlug,
  initialBillingCycle = "yearly",
  sessionUser,
  initialActiveUnpaidOrder,
}: OrderFormClientProps) {
  const router = useRouter();
  const isAuthenticated = Boolean(sessionUser.email);
  const [activeUnpaidOrder, setActiveUnpaidOrder] =
    useState<ActiveUnpaidOrderSummary | null>(initialActiveUnpaidOrder);
  const [cancellingOldOrder, setCancellingOldOrder] = useState(false);
  const [cancelOldOrderError, setCancelOldOrderError] = useState("");
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);
  const [submitError, setSubmitError] = useState("");
  const [domainCheck, setDomainCheck] = useState<DomainCheckState>({
    status: "idle",
  });
  const checkAbortRef = useRef<AbortController | null>(null);
  const draftRestoredRef = useRef(false);

  const {
    register,
    handleSubmit,
    control,
    trigger,
    setValue,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<CreateOrderFormValues, unknown, CreateOrderInput>({
    resolver: zodResolver(createOrderSchema),
    mode: "onChange",
    shouldUnregister: false,
    defaultValues: {
      packageSlug: initialPackageSlug,
      billingCycle: initialBillingCycle,
      domainType: "subdomain",
      domainInput: "",
      customerName: sessionUser.name,
      customerEmail: sessionUser.email,
      customerWa: "",
    },
  });

  const watchedSlug = useWatch({ control, name: "packageSlug" }) as PackageSlug;
  const watchedCycle = useWatch({
    control,
    name: "billingCycle",
  }) as BillingCycleKey;
  const watchedDomainType = useWatch({
    control,
    name: "domainType",
  }) as DomainTypeOption;
  const watchedDomainInput = useWatch({
    control,
    name: "domainInput",
  });

  const activePackage =
    HOSTING_PACKAGES[watchedSlug] ?? HOSTING_PACKAGES.starter;
  const activeCycle: BillingCycleKey =
    watchedCycle && isValidBillingCycle(watchedCycle)
      ? watchedCycle
      : "yearly";
  const activeCycleMeta = BILLING_CYCLE_MAP[activeCycle];
  const activeDomainType: DomainTypeOption =
    watchedDomainType === "custom" ? "custom" : "subdomain";
  const pricing = getPackagePricingBreakdown(activePackage.slug, activeCycle);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    const currentPaket = url.searchParams.get("paket");
    const currentSiklus = url.searchParams.get("siklus");
    if (currentPaket === activePackage.slug && currentSiklus === activeCycle) {
      return;
    }
    url.searchParams.set("paket", activePackage.slug);
    url.searchParams.set("siklus", activeCycle);
    window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
  }, [activeCycle, activePackage.slug]);

  const rawDomainInput = watchedDomainInput ?? "";
  const cleanedDomainInput = rawDomainInput.trim().toLowerCase();
  const domainPreview = cleanedDomainInput
    ? activeDomainType === "subdomain"
      ? `${cleanedDomainInput}.${SUBDOMAIN_BASE_DOMAIN}`
      : cleanedDomainInput
    : activeDomainType === "subdomain"
      ? `namaprojek.${SUBDOMAIN_BASE_DOMAIN}`
      : "bisnisanda.com";

  const subdomainFormatCheck = useMemo(
    () => validateSubdomainName(rawDomainInput),
    [rawDomainInput]
  );

  const subdomainRules = useMemo<DomainRuleItem[]>(() => {
    const hasInput = rawDomainInput.length > 0;
    const hasLengthOk =
      rawDomainInput.length >= 3 && rawDomainInput.length <= 30;
    const hasAllowedCharsAndMiddleHyphen =
      /^[a-z0-9-]+$/.test(rawDomainInput) &&
      !rawDomainInput.startsWith("-") &&
      !rawDomainInput.endsWith("-");
    const hasForbiddenDelimiters =
      rawDomainInput.includes(".") ||
      /\s/.test(rawDomainInput) ||
      /[^a-zA-Z0-9-]/.test(rawDomainInput);

    return [
      {
        id: "length",
        label: "Minimal 3-30 karakter",
        status: !hasInput
          ? errors.domainInput
            ? "invalid"
            : "neutral"
          : hasLengthOk
            ? "valid"
            : "invalid",
      },
      {
        id: "chars",
        label: "Hanya huruf (a-z), angka (0-9), dan strip (-) di tengah",
        status: !hasInput
          ? "neutral"
          : hasAllowedCharsAndMiddleHyphen
            ? "valid"
            : "invalid",
      },
      {
        id: "no-symbols",
        label: "Tanpa titik (.), spasi, atau simbol",
        status: !hasInput
          ? "neutral"
          : hasForbiddenDelimiters
            ? "invalid"
            : "valid",
      },
    ];
  }, [errors.domainInput, rawDomainInput]);

  const packageOptions = useMemo<GlideSelectOption[]>(
    () =>
      PACKAGE_LIST.map((pkg) => ({
        value: pkg.slug,
        label: pkg.name,
        tag: pkg.tag,
      })),
    []
  );

  const runSubdomainCheck = useCallback(
    async (candidateRaw: string) => {
      checkAbortRef.current?.abort();
      const localCheck = validateSubdomainName(candidateRaw);

      if (!localCheck.ok) {
        setDomainCheck({ status: "idle" });
        setError("domainInput", {
          type: "manual",
          message: localCheck.error,
        });
        return;
      }

      clearErrors("domainInput");
      const candidate = localCheck.subdomain;
      const controller = new AbortController();
      checkAbortRef.current = controller;
      setDomainCheck({ status: "checking", candidate });

      try {
        const response = await fetch(
          `/api/domains/check?subdomain=${encodeURIComponent(candidate)}`,
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );
        const payload = await response.json().catch(() => null);

        if (controller.signal.aborted) return;

        if (response.ok && payload?.available) {
          setDomainCheck({
            status: "available",
            domainName: payload.domainName,
            message:
              payload.message ||
              `Tersedia! ${candidate}.${SUBDOMAIN_BASE_DOMAIN} siap digunakan`,
          });
          toast.success("Subdomain tersedia");
          return;
        }

        setDomainCheck({
          status: "unavailable",
          message:
            payload?.error ||
            "Subdomain tersebut tidak tersedia atau format tidak valid.",
        });
        toast.error("Subdomain tidak tersedia");
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setDomainCheck({
          status: "unavailable",
          message: "Gagal memeriksa ketersediaan subdomain. Coba lagi.",
        });
        toast.error("Gagal memeriksa subdomain");
      }
    },
    [clearErrors, setError]
  );

  useEffect(() => {
    return () => {
      checkAbortRef.current?.abort();
    };
  }, []);

  const handleCancelActiveAndReset = async (orderCode: string) => {
    setCancellingOldOrder(true);
    setCancelOldOrderError("");

    try {
      const response = await fetch(
        `/api/orders/${encodeURIComponent(orderCode)}/cancel`,
        { method: "POST" }
      );
      const payload = await response.json().catch(() => null);

      if (response.status === 401) {
        router.push("/login?callbackUrl=%2Forder");
        return;
      }

      if (response.ok) {
        setActiveUnpaidOrder(null);
        toast.success("Tagihan lama dibatalkan");
        return;
      }

      if (response.status === 404 || response.status === 409) {
        if (payload?.paymentStatus === "PAID") {
          toast.success("Tagihan sudah lunas");
          router.push(`/invoice/${encodeURIComponent(orderCode)}`);
          return;
        }
        setActiveUnpaidOrder(null);
        toast.info("Tagihan lama sudah ditutup");
        return;
      }

      const errorText = payload?.error || "Gagal membatalkan tagihan lama.";
      setCancelOldOrderError(errorText);
      toast.error("Gagal membatalkan tagihan");
    } catch {
      setCancelOldOrderError("Tidak dapat terhubung ke server.");
      toast.error("Gagal terhubung ke server");
    } finally {
      setCancellingOldOrder(false);
    }
  };

  const handleDomainTypeChange = (nextType: DomainTypeOption) => {
    if (nextType === activeDomainType) return;
    checkAbortRef.current?.abort();
    setDomainCheck({ status: "idle" });
    setValue("domainType", nextType, { shouldValidate: false });
    setValue("domainInput", "", { shouldValidate: false });
    clearErrors("domainInput");
  };

  const handleDomainInputModified = () => {
    checkAbortRef.current?.abort();
    setDomainCheck({ status: "idle" });
  };

  const domainInputRegistration = register("domainInput");

  const hasDomainInputError = Boolean(errors.domainInput);
  const isDomainFieldInvalid =
    hasDomainInputError ||
    (activeDomainType === "subdomain" && domainCheck.status === "unavailable");
  const isCheckButtonDisabled =
    domainCheck.status === "checking" ||
    hasDomainInputError ||
    !subdomainFormatCheck.ok;

  const onSubmit = useCallback(
    async (data: CreateOrderInput) => {
      setSubmitError("");
      try {
        const response = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        const payload = await response.json().catch(() => null);

        if (response.status === 401) {
          toast.error("Sesi Google berakhir");
          router.push("/login?callbackUrl=%2Forder");
          return;
        }

        if (!response.ok) {
          if (payload?.fieldErrors && typeof payload.fieldErrors === "object") {
            let hasStep1Error = false;
            for (const [field, message] of Object.entries(payload.fieldErrors)) {
              if (typeof message === "string") {
                if (
                  field === "packageSlug" ||
                  field === "billingCycle" ||
                  field === "domainType" ||
                  field === "domainInput"
                ) {
                  hasStep1Error = true;
                }
                setError(field as keyof CreateOrderFormValues, {
                  type: "server",
                  message,
                });
              }
            }
            if (hasStep1Error) {
              setCurrentStep(1);
            }
          }
          setSubmitError(
            payload?.error ||
            "Gagal membuat pesanan. Silakan periksa data Anda dan coba lagi."
          );
          toast.error("Gagal membuat pesanan");
          return;
        }

        if (!payload?.orderCode) {
          setSubmitError("Respons server tidak lengkap. Silakan coba lagi.");
          toast.error("Gagal membuat pesanan");
          return;
        }

        clearOrderDraft();
        toast.success("Pesanan berhasil dibuat");
        router.push(`/invoice/${payload.orderCode}`);
      } catch {
        setSubmitError(
          "Tidak dapat terhubung ke server. Periksa koneksi internet Anda."
        );
        toast.error("Gagal terhubung ke server");
      }
    },
    [router, setError]
  );

  const isSubdomainVerified =
    activeDomainType === "subdomain" &&
    subdomainFormatCheck.ok &&
    !hasDomainInputError &&
    domainCheck.status === "available" &&
    domainCheck.domainName === `${rawDomainInput}.${SUBDOMAIN_BASE_DOMAIN}`;

  useEffect(() => {
    if (!isAuthenticated || draftRestoredRef.current) return undefined;
    draftRestoredRef.current = true;

    const draft = readOrderDraft();
    if (!draft) return undefined;

    setValue("packageSlug", draft.packageSlug, { shouldValidate: true });
    setValue("billingCycle", draft.billingCycle, { shouldValidate: true });
    setValue("domainType", draft.domainType, { shouldValidate: true });
    if (draft.domainInput) {
      setValue("domainInput", draft.domainInput, { shouldValidate: true });
    }

    const normalizedInput = draft.domainInput.trim().toLowerCase();
    const expectedFullSubdomain = normalizedInput
      ? `${normalizedInput}.${SUBDOMAIN_BASE_DOMAIN}`
      : "";
    const hasVerifiedSubdomain =
      draft.domainType === "subdomain" &&
      Boolean(draft.verifiedSubdomain) &&
      draft.verifiedSubdomain === expectedFullSubdomain &&
      validateSubdomainName(draft.domainInput).ok;
    const hasValidCustomDomain =
      draft.domainType === "custom" &&
      validateCustomDomainName(draft.domainInput).ok;

    const rafId = window.requestAnimationFrame(() => {
      if (hasVerifiedSubdomain && draft.verifiedSubdomain) {
        setDomainCheck({
          status: "available",
          domainName: draft.verifiedSubdomain,
          message: `Tersedia! ${draft.verifiedSubdomain} siap digunakan.`,
        });
      }

      if (
        draft.resumeToStepTwo &&
        !initialActiveUnpaidOrder &&
        (hasVerifiedSubdomain || hasValidCustomDomain)
      ) {
        setCurrentStep(2);
      }

      if (draft.domainInput) {
        toast.success("Isian paket & domain dipulihkan");
      }
    });

    clearOrderDraft();
    return () => window.cancelAnimationFrame(rafId);
  }, [initialActiveUnpaidOrder, isAuthenticated, setValue]);

  const advanceToStepTwo = useCallback(async () => {
    setSubmitError("");
    if (!isAuthenticated) {
      const hasValidCustom =
        activeDomainType === "custom" &&
        validateCustomDomainName(rawDomainInput).ok;
      saveOrderDraft({
        packageSlug: activePackage.slug,
        billingCycle: activeCycle,
        domainType: activeDomainType,
        domainInput: rawDomainInput,
        verifiedSubdomain:
          isSubdomainVerified && domainCheck.status === "available"
            ? domainCheck.domainName
            : null,
        resumeToStepTwo: isSubdomainVerified || hasValidCustom,
        savedAt: Date.now(),
      });

      const target = `/order?paket=${encodeURIComponent(activePackage.slug)}&siklus=${encodeURIComponent(activeCycle)}`;
      router.push(`/login?callbackUrl=${encodeURIComponent(target)}`);
      return;
    }

    const stepOneValid = await trigger([
      "packageSlug",
      "billingCycle",
      "domainType",
      "domainInput",
    ]);
    if (!stepOneValid) {
      return;
    }

    if (activeDomainType === "subdomain") {
      if (domainCheck.status === "checking") {
        setError("domainInput", {
          type: "manual",
          message: "Sedang memeriksa ketersediaan subdomain, tunggu sebentar.",
        });
        return;
      }
      if (domainCheck.status === "unavailable") {
        setError("domainInput", {
          type: "manual",
          message: domainCheck.message,
        });
        return;
      }
      if (!isSubdomainVerified) {
        setError("domainInput", {
          type: "manual",
          message:
            'Wajib tekan tombol "Cek" terlebih dahulu untuk memastikan subdomain tersedia sebelum lanjut.',
        });
        return;
      }
    }

    setCurrentStep(2);
  }, [
    activeCycle,
    activeDomainType,
    activePackage.slug,
    domainCheck,
    isAuthenticated,
    isSubdomainVerified,
    rawDomainInput,
    router,
    setError,
    trigger,
  ]);

  const handleStepChange = (nextStep: number) => {
    if (nextStep === 1) {
      setCurrentStep(1);
      return;
    }
    if (nextStep === 2 || currentStep === 1) {
      void advanceToStepTwo();
      return;
    }
    if (nextStep >= 3) {
      void handleSubmit(onSubmit)();
    }
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (currentStep === 1) {
      void advanceToStepTwo();
      return;
    }
    void handleSubmit(onSubmit)(event);
  };

  if (activeUnpaidOrder) {
    return (
      <section
        aria-labelledby="active-invoice-guard-heading"
        className="max-w-xl rounded-2xl border border-[#262626] bg-[#111111] p-5 sm:p-7 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-2">
          <span className="self-start inline-flex items-center gap-2 rounded-md border border-[#524322] bg-[#18140C] px-3 py-1 font-mono tabular-nums text-xs font-semibold text-[#FDE68A]">
            <span
              className="size-1.5 rounded-full bg-amber-400 shrink-0"
              aria-hidden="true"
            />
            <span>TAGIHAN AKTIF</span>
          </span>
          <h2
            id="active-invoice-guard-heading"
            className="font-headline tracking-tight text-title-lg text-white"
          >
            Selesaikan Tagihan Aktif
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA]">
            Akun Google Anda masih memiliki tagihan QRIS yang belum dibayar.
          </p>
        </div>

        <div className="rounded-xl border border-[#262626] bg-[#161619] p-4 flex flex-col gap-2.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#A1A1AA]">ID Order</span>
            <span className="font-mono tabular-nums font-semibold text-white">
              {activeUnpaidOrder.orderCode}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#A1A1AA]">Paket</span>
            <span className="font-sans font-medium text-white">
              {activeUnpaidOrder.packageName}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#A1A1AA]">Domain</span>
            <span className="font-mono text-[#E4E4E7] break-all text-right">
              {activeUnpaidOrder.domainName}
            </span>
          </div>
          <div className="border-t border-[#242428] pt-2.5 flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#D4D4D8]">
              Total Transfer
            </span>
            <span className="font-mono tabular-nums text-base font-bold text-[#FDE68A]">
              {formatRupiah(activeUnpaidOrder.totalAmount)}
            </span>
          </div>
        </div>

        {cancelOldOrderError && (
          <div
            role="alert"
            className="rounded-xl bg-[#1C1012] border border-red-400/50 px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-red-200"
          >
            <AlertCircle
              className="w-4 h-4 text-red-300 shrink-0 mt-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{cancelOldOrderError}</span>
          </div>
        )}

        <div className="flex flex-col gap-2.5">
          <Link
            href={`/invoice/${encodeURIComponent(activeUnpaidOrder.orderCode)}`}
            className="w-full min-h-[48px] rounded-full btn-liquid-primary px-5 py-3 font-label text-sm font-semibold inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Lanjutkan Pembayaran</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>

          <button
            type="button"
            disabled={cancellingOldOrder}
            onClick={() =>
              void handleCancelActiveAndReset(activeUnpaidOrder.orderCode)
            }
            className="w-full min-h-[46px] rounded-full border border-[#666666] bg-[#18181B] px-5 py-2.5 font-label text-xs sm:text-sm font-medium text-[#E4E4E7] hover:border-red-400/60 hover:bg-[#1C1012] hover:text-red-200 inline-flex items-center justify-center gap-2 disabled:opacity-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {cancellingOldOrder ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                <span>Membatalkan Tagihan...</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Batalkan Tagihan Lama &amp; Buat Baru</span>
              </>
            )}
          </button>
        </div>
      </section>
    );
  }

  return (
    <form
      onSubmit={handleFormSubmit}
      noValidate
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
    >
      <div className="lg:col-span-7 flex flex-col gap-4">
        <Stepper
          step={currentStep}
          onStepChange={handleStepChange}
          linear={false}
          theme="dark"
          frame={false}
          showFooter={false}
          width="100%"
          radius={16}
          className="rounded-2xl border border-[#262626] bg-[#111111] p-4 sm:p-6 [&_.stepper__track]:border [&_.stepper__track]:border-[#262626] [&_.stepper__track]:bg-[#161619] [&_.stepper__glider]:bg-[#222227] [&_.stepper__glider]:shadow-none [&_.stepper__badge[data-status='complete']]:bg-emerald-400 [&_.stepper__badge[data-status='complete']]:text-[#050505] [&_.stepper__badge[data-status='complete']]:shadow-none [&_.stepper__badge[data-status='active']]:bg-white [&_.stepper__badge[data-status='active']]:text-[#050505] [&_.stepper__badge[data-status='active']]:shadow-none [&_.stepper__badge[data-status='upcoming']]:text-[#D4D4D8] [&_.stepper__badge[data-status='upcoming']]:shadow-[inset_0_0_0_1px_#52525B] [&_.stepper__viewport]:overflow-visible! [&_.stepper__body]:px-0! [&_.stepper__body]:pb-0! [&_.stepper__pane]:px-0!"
        >
          <Step title="Pilih Paket & Domain">
            <div className="flex flex-col gap-5 pt-1">
              <div className="flex flex-col gap-1 sm:hidden">
                <span className="font-sans text-xs font-medium text-[#D4D4D8]">
                  {STEP_LABELS[1]}
                </span>
              </div>

              <h2 className="font-headline tracking-tight text-title-lg text-white">
                Paket &amp; Domain
              </h2>

              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="packageSlug"
                    className="font-label text-label-md text-[#E4E4E7]"
                  >
                    Pilih Paket
                  </label>
                  <input type="hidden" {...register("packageSlug")} />
                  <GlideSelect
                    id="packageSlug"
                    ariaLabel="Pilih Paket Hosting"
                    options={packageOptions}
                    value={activePackage.slug}
                    onChange={(val) =>
                      setValue("packageSlug", val as PackageSlug, {
                        shouldValidate: true,
                      })
                    }
                    showTags
                    size="lg"
                    radius={12}
                    menuWidth={280}
                    surfaceColor="#18181b"
                    highlightColor="#27272a"
                    accentColor="#ffffff"
                    textColor="#f4f4f5"
                    className="w-full"
                  />
                  {errors.packageSlug && (
                    <p role="alert" className="text-xs text-red-300">
                      {errors.packageSlug.message}
                    </p>
                  )}
                </div>

                <fieldset className="flex flex-col gap-2.5">
                  <legend className="font-label text-label-md text-[#E4E4E7] mb-1">
                    Pilih Durasi Langganan
                  </legend>
                  <input type="hidden" {...register("billingCycle")} />

                  <div className="flex flex-col gap-3">
                    {BILLING_CYCLES.map((cycle) => {
                      const isSelected = activeCycle === cycle.key;
                      const optionPricing = getPackagePricingBreakdown(
                        activePackage.slug,
                        cycle.key
                      );
                      const hasDiscount = optionPricing.discountAmount > 0;

                      return (
                        <label
                          key={cycle.key}
                          className={`relative flex items-center justify-between gap-3 rounded-xl border p-4 cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-white ${
                            isSelected
                              ? "border-white bg-white/[0.07]"
                              : "border-[#262626] bg-[#161619] hover:border-[#3F3F46] hover:bg-[#1A1A1E]"
                          }`}
                        >
                          <input
                            type="radio"
                            name="billingCycleRadio"
                            value={cycle.key}
                            checked={isSelected}
                            onChange={() =>
                              setValue("billingCycle", cycle.key, {
                                shouldValidate: true,
                              })
                            }
                            className="sr-only"
                          />

                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 size-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                isSelected
                                  ? "border-white bg-white"
                                  : "border-[#52525B] bg-transparent"
                              }`}
                            >
                              {isSelected && (
                                <span className="size-2 rounded-full bg-[#050505]" />
                              )}
                            </span>

                            <div className="flex flex-col gap-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-headline text-sm sm:text-base font-semibold text-white whitespace-nowrap">
                                  {cycle.label}
                                </span>
                                {cycle.shortDiscountBadge && (
                                  <span
                                    className={`inline-flex items-center rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold leading-none tabular-nums whitespace-nowrap ${
                                      isSelected
                                        ? "bg-white text-[#050505]"
                                        : "bg-white/[0.1] text-[#E4E4E7]"
                                    }`}
                                  >
                                    {cycle.shortDiscountBadge}
                                  </span>
                                )}
                                {cycle.highlightBadge && (
                                  <span className="inline-flex items-center rounded-md border border-emerald-400/45 bg-[#0B1F16] px-2 py-0.5 text-[10px] font-semibold leading-none text-emerald-200 whitespace-nowrap">
                                    {cycle.highlightBadge}
                                  </span>
                                )}
                              </div>

                              {hasDiscount ? (
                                <span className="text-xs font-medium text-emerald-300 tabular-nums">
                                  Hemat {formatRupiah(optionPricing.discountAmount)}
                                </span>
                              ) : (
                                <span className="text-xs text-[#A1A1AA]">
                                  Tarif normal bulanan
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col items-end text-right shrink-0 gap-0.5">
                            <div className="flex items-baseline gap-1 whitespace-nowrap">
                              <span className="font-mono text-sm sm:text-base font-bold text-white tabular-nums">
                                {formatRupiah(optionPricing.effectiveMonthly)}
                              </span>
                              <span className="text-[11px] sm:text-xs text-[#A1A1AA]">
                                /bln
                              </span>
                            </div>

                            {hasDiscount && (
                              <span className="font-mono text-[11px] text-[#71717A] line-through tabular-nums whitespace-nowrap">
                                {formatRupiah(optionPricing.normalMonthly)}
                              </span>
                            )}

                            <span className="font-mono text-[11px] sm:text-xs font-medium text-[#E4E4E7] tabular-nums whitespace-nowrap">
                              Total: {formatRupiah(optionPricing.finalTotal)}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  {errors.billingCycle && (
                    <p role="alert" className="text-xs text-red-300">
                      {errors.billingCycle.message}
                    </p>
                  )}
                </fieldset>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-[#222225] pt-5">
                <span className="font-label text-label-md text-[#E4E4E7]">
                  Jenis Domain
                </span>
                <input type="hidden" {...register("domainType")} />

                <div
                  role="tablist"
                  aria-label="Pilihan jenis domain"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-xl border border-[#262626] bg-[#161619] p-1.5"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeDomainType === "subdomain"}
                    onClick={() => handleDomainTypeChange("subdomain")}
                    className={`min-h-[44px] rounded-lg px-3.5 py-2 flex items-center justify-center gap-2 font-label text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${activeDomainType === "subdomain"
                      ? "bg-white text-[#050505] font-semibold"
                      : "text-[#D4D4D8] hover:text-white hover:bg-[#1E1E22]"
                      }`}
                  >
                    <Link2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Subdomain Gratis (*.{SUBDOMAIN_BASE_DOMAIN})</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeDomainType === "custom"}
                    onClick={() => handleDomainTypeChange("custom")}
                    className={`min-h-[44px] rounded-lg px-3.5 py-2 flex items-center justify-center gap-2 font-label text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${activeDomainType === "custom"
                      ? "bg-white text-[#050505] font-semibold"
                      : "text-[#D4D4D8] hover:text-white hover:bg-[#1E1E22]"
                      }`}
                  >
                    <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Domain Sendiri</span>
                  </button>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <label
                    htmlFor="domainInput"
                    className="font-label text-label-md text-[#E4E4E7]"
                  >
                    {activeDomainType === "subdomain"
                      ? "Subdomain Gratis"
                      : "Nama Domain"}
                  </label>

                  {activeDomainType === "subdomain" ? (
                    <div className="flex flex-col sm:flex-row gap-2">
                      <div
                        className={`min-h-[46px] flex-1 rounded-xl border bg-[#18181B] flex items-stretch overflow-hidden transition-colors ${isDomainFieldInvalid
                          ? "border-red-500 ring-2 ring-red-500/20 focus-within:border-red-500 focus-within:ring-red-500/20"
                          : "border-[#666666] focus-within:border-white focus-within:ring-2 focus-within:ring-white/30"
                          }`}
                      >
                        <input
                          id="domainInput"
                          type="text"
                          placeholder="tokobudi"
                          autoComplete="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          aria-invalid={isDomainFieldInvalid}
                          aria-describedby={
                            hasDomainInputError
                              ? "domainInput-error domainInput-rules"
                              : "domainInput-rules"
                          }
                          {...domainInputRegistration}
                          onChange={(event) => {
                            void domainInputRegistration.onChange(event);
                            handleDomainInputModified();
                          }}
                          className="min-w-0 flex-1 bg-transparent px-3.5 text-sm font-mono text-white placeholder:text-[#A1A1AA] focus:outline-none"
                        />
                        <span className="shrink-0 inline-flex items-center px-3 sm:px-3.5 border-l border-[#2E2E32] bg-[#121215] font-mono text-xs sm:text-sm text-[#E4E4E7] select-none">
                          .{SUBDOMAIN_BASE_DOMAIN}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={isCheckButtonDisabled}
                        onClick={() => void runSubdomainCheck(rawDomainInput)}
                        className={`min-h-[46px] shrink-0 rounded-xl px-5 font-label text-sm font-semibold disabled:opacity-45 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${isSubdomainVerified
                          ? "border border-[#666666] bg-[#18181B] text-[#E4E4E7] hover:bg-[#242428]"
                          : "bg-white text-[#050505] hover:bg-[#E4E4E7]"
                          }`}
                      >
                        {domainCheck.status === "checking" ? (
                          <>
                            <Loader2
                              className="w-4 h-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>Cek...</span>
                          </>
                        ) : (
                          <>
                            <Search className="w-4 h-4" aria-hidden="true" />
                            <span>Cek</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <input
                      id="domainInput"
                      type="text"
                      placeholder="bisnisanda.com atau tokosaya.id"
                      autoComplete="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      aria-invalid={hasDomainInputError}
                      aria-describedby={
                        hasDomainInputError ? "domainInput-error" : undefined
                      }
                      {...domainInputRegistration}
                      onChange={(event) => {
                        void domainInputRegistration.onChange(event);
                        handleDomainInputModified();
                      }}
                      className={`min-h-[46px] w-full rounded-xl border bg-[#18181B] px-3.5 text-sm font-mono text-white placeholder:text-[#A1A1AA] focus:outline-none transition-colors ${hasDomainInputError
                        ? "border-red-500 ring-2 ring-red-500/20 focus:border-red-500 focus:ring-red-500/20"
                        : "border-[#666666] focus:border-white focus:ring-2 focus:ring-white/30"
                        }`}
                    />
                  )}

                  {errors.domainInput && (
                    <div
                      id="domainInput-error"
                      role="alert"
                      className="flex items-start gap-1.5 text-xs sm:text-sm text-red-400"
                    >
                      <AlertCircle
                        className="w-4 h-4 text-red-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{errors.domainInput.message}</span>
                    </div>
                  )}

                  {activeDomainType === "subdomain" &&
                    domainCheck.status !== "idle" && (
                      <div
                        role="status"
                        aria-live="polite"
                        className={`rounded-xl border px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm ${domainCheck.status === "available"
                          ? "bg-[#0B1F16] border-emerald-400/45 text-emerald-200"
                          : domainCheck.status === "unavailable"
                            ? "bg-[#1C1012] border-red-400/50 text-red-200"
                            : "bg-[#161619] border-[#2E2E32] text-[#D4D4D8]"
                          }`}
                      >
                        {domainCheck.status === "checking" && (
                          <>
                            <Loader2
                              className="w-4 h-4 animate-spin shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>
                              Memeriksa ketersediaan{" "}
                              <span className="font-mono">
                                {domainCheck.candidate}.{SUBDOMAIN_BASE_DOMAIN}
                              </span>
                              ...
                            </span>
                          </>
                        )}
                        {domainCheck.status === "available" && (
                          <>
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{domainCheck.message}</span>
                          </>
                        )}
                        {domainCheck.status === "unavailable" && (
                          <>
                            <AlertCircle
                              className="w-4 h-4 text-red-300 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{domainCheck.message}</span>
                          </>
                        )}
                      </div>
                    )}

                  {activeDomainType === "subdomain" && (
                    <ul
                      id="domainInput-rules"
                      aria-label="Aturan penulisan subdomain"
                      className="rounded-xl border border-[#262626] bg-[#161619] px-3.5 py-2.5 flex flex-col gap-1.5"
                    >
                      {subdomainRules.map((rule) => (
                        <li
                          key={rule.id}
                          className={`flex items-start gap-2 text-xs transition-colors ${rule.status === "valid"
                            ? "text-emerald-300"
                            : rule.status === "invalid"
                              ? "text-red-400"
                              : "text-[#A1A1AA]"
                            }`}
                        >
                          {rule.status === "valid" ? (
                            <CheckCircle2
                              className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-300"
                              aria-hidden="true"
                            />
                          ) : rule.status === "invalid" ? (
                            <XCircle
                              className="w-3.5 h-3.5 shrink-0 mt-0.5 text-red-400"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#71717A]"
                              aria-hidden="true"
                            />
                          )}
                          <span>{rule.label}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="text-xs text-[#A1A1AA]">
                    {activeDomainType === "subdomain"
                      ? 'Tekan "Cek" sebelum melanjutkan.'
                      : "Arahkan A Record ke IP Yipanel."}
                  </p>
                </div>
              </div>
            </div>
          </Step>

          <Step title="Data Akun Yipanel">
            <div className="flex flex-col gap-5 pt-1">
              <div className="flex flex-col gap-1 sm:hidden">
                <span className="font-sans text-xs font-medium text-[#D4D4D8]">
                  {STEP_LABELS[2]}
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <h2 className="font-headline tracking-tight text-title-lg text-white">
                  Data Akun Yipanel
                </h2>
                <p className="text-xs sm:text-sm text-[#A1A1AA]">
                  Detail login dikirim ke email &amp; WhatsApp.
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="customerName"
                  className="font-label text-label-md text-[#E4E4E7]"
                >
                  Nama Lengkap
                </label>
                <input
                  id="customerName"
                  type="text"
                  placeholder="Budi Santoso"
                  autoComplete="name"
                  {...register("customerName")}
                  className="min-h-[46px] w-full rounded-xl border border-[#666666] bg-[#18181B] px-3.5 text-sm text-white placeholder:text-[#A1A1AA] focus:outline-none focus:border-white focus:ring-2 focus:ring-white/30"
                />
                {errors.customerName && (
                  <p role="alert" className="text-xs text-red-300">
                    {errors.customerName.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="customerEmail"
                    className="font-label text-label-md text-[#E4E4E7]"
                  >
                    Email Akun Google
                  </label>
                  <input
                    id="customerEmail"
                    type="email"
                    readOnly
                    aria-readonly="true"
                    {...register("customerEmail")}
                    className="min-h-[46px] w-full rounded-xl border border-[#38383E] bg-[#121215] px-3.5 text-sm text-[#D4D4D8] cursor-not-allowed focus:outline-none"
                  />
                  {errors.customerEmail && (
                    <p role="alert" className="text-xs text-red-300">
                      {errors.customerEmail.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="customerWa"
                    className="font-label text-label-md text-[#E4E4E7]"
                  >
                    Nomor WhatsApp
                  </label>
                  <input
                    id="customerWa"
                    type="tel"
                    placeholder="081234567890"
                    autoComplete="tel"
                    {...register("customerWa")}
                    className="min-h-[46px] w-full rounded-xl border border-[#666666] bg-[#18181B] px-3.5 text-sm text-white placeholder:text-[#A1A1AA] focus:outline-none focus:border-white focus:ring-2 focus:ring-white/30"
                  />
                  {errors.customerWa && (
                    <p role="alert" className="text-xs text-red-300">
                      {errors.customerWa.message}
                    </p>
                  )}
                </div>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#1C1012] border border-red-400/50 px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-red-200"
                >
                  <AlertCircle
                    className="w-4 h-4 text-red-300 shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{submitError}</span>
                </div>
              )}
            </div>
          </Step>

          <Step title="Pembayaran QRIS">
            <div className="py-4 text-sm text-[#D4D4D8]">
              Mengalihkan ke halaman tagihan QRIS...
            </div>
          </Step>
        </Stepper>
      </div>

      <aside className="lg:col-span-5 rounded-2xl border border-[#262626] bg-[#111111] p-5 sm:p-6 flex flex-col gap-4 lg:sticky lg:top-24">
        <h2 className="font-headline tracking-tight text-title-lg text-white">
          Ringkasan Pesanan
        </h2>

        <div className="rounded-xl border border-[#262626] bg-[#161619] p-4 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-headline text-base font-semibold text-white">
                {activePackage.name}
              </p>
              <p className="text-xs text-[#A1A1AA]">{activePackage.audience}</p>
            </div>
            <span className="shrink-0 rounded-md border border-[#38383E] bg-[#1F1F24] px-2.5 py-0.5 font-sans text-xs font-medium text-white">
              {activePackage.tag}
            </span>
          </div>

          <ul className="flex flex-col gap-1.5 border-t border-[#242428] pt-3">
            {activePackage.specs.slice(0, 3).map((spec) => (
              <li
                key={spec}
                className="flex items-center gap-2 text-xs text-[#E4E4E7]"
              >
                <Check
                  className="w-3.5 h-3.5 text-white shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-[#262626] bg-[#161619] p-4 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA] shrink-0">Alamat Domain</span>
            <span
              className={`font-mono text-xs sm:text-sm truncate ${cleanedDomainInput ? "text-white font-medium" : "text-[#A1A1AA]"
                }`}
            >
              {domainPreview}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA]">Durasi Langganan</span>
            <span className="font-medium text-white whitespace-nowrap">
              {activeCycleMeta.label} ({pricing.months} Bulan)
            </span>
          </div>

          <div className="border-t border-[#242428] pt-3 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#A1A1AA]">Subtotal Normal</span>
              <span className="font-mono tabular-nums text-white whitespace-nowrap">
                {formatRupiah(pricing.normalTotal)}
              </span>
            </div>

            {pricing.discountAmount > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-emerald-300">
                  Diskon ({pricing.discountPercent}%)
                </span>
                <span className="font-mono tabular-nums font-medium text-emerald-300 whitespace-nowrap">
                  -{formatRupiah(pricing.discountAmount)}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              <span className="text-[#A1A1AA]">Biaya Setup</span>
              <span className="font-mono tabular-nums text-[#E4E4E7] whitespace-nowrap">
                Gratis (Rp 0)
              </span>
            </div>
          </div>

          <div className="border-t border-[#242428] pt-3 flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-semibold text-white">
                Total Bayar Hari Ini
              </span>
              <span className="font-mono text-lg sm:text-xl font-bold text-white tabular-nums whitespace-nowrap">
                {formatRupiah(pricing.finalTotal)}
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[#A1A1AA] tabular-nums">
              Perpanjangan berikutnya mengikuti tarif paket &amp; durasi yang
              sama ({formatRupiah(pricing.finalTotal)} /{" "}
              {activeCycleMeta.periodUnit}).
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {currentStep === 1 ? (
            <button
              type="button"
              onClick={() => void advanceToStepTwo()}
              className="w-full min-h-[48px] rounded-full btn-liquid-primary px-5 py-3 font-label text-label-lg inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>
                {isAuthenticated
                  ? "Lanjut ke Data Akun"
                  : "Masuk dengan Google untuk Lanjut"}
              </span>
              <ArrowRight
                className="w-4 h-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[48px] rounded-full btn-liquid-primary px-5 py-3 font-label text-label-lg inline-flex items-center justify-center gap-2 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isSubmitting ? (
                <>
                  <Loader2
                    className="w-4 h-4 animate-spin"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Membuat Tagihan...</span>
                </>
              ) : (
                <>
                  <span>Buat Pesanan &amp; Tagihan</span>
                  <ArrowRight
                    className="w-4 h-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          )}

          {currentStep === 2 && (
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="w-full min-h-[44px] rounded-full border border-[#666666] bg-[#18181B] px-5 py-2.5 font-label text-label-md text-[#E4E4E7] hover:bg-[#242428] hover:text-white inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Kembali ke Paket</span>
            </button>
          )}
        </div>
      </aside>
    </form>
  );
}
