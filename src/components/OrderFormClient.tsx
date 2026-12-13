"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Globe,
  Info,
  Link2,
  Loader2,
} from "lucide-react";
import {
  HOSTING_PACKAGES,
  PACKAGE_LIST,
  type BillingCycleKey,
  type PackageSlug,
} from "@/config/packages";
import { formatRupiah } from "@/lib/utils";
import {
  createOrderSchema,
  SUBDOMAIN_BASE_DOMAIN,
  type CreateOrderFormValues,
  type CreateOrderInput,
  type DomainTypeOption,
} from "@/lib/validations";
import GlideSelect, { type GlideSelectOption } from "./GlideSelect";

interface OrderFormClientProps {
  initialPackageSlug: PackageSlug;
}

const BILLING_CYCLE_OPTIONS: GlideSelectOption[] = [
  { value: "monthly", label: "Bulanan", tag: "Per Bulan" },
  { value: "yearly", label: "Tahunan", tag: "Hemat 2 Bulan" },
];

export function OrderFormClient({ initialPackageSlug }: OrderFormClientProps) {
  const router = useRouter();
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<CreateOrderFormValues, unknown, CreateOrderInput>({
    resolver: zodResolver(createOrderSchema),
    defaultValues: {
      packageSlug: initialPackageSlug,
      billingCycle: "monthly",
      domainType: "subdomain",
      domainInput: "",
      customerName: "",
      customerEmail: "",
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
    watchedCycle === "yearly" ? "yearly" : "monthly";
  const activeDomainType: DomainTypeOption =
    watchedDomainType === "custom" ? "custom" : "subdomain";
  const basePrice = activePackage.prices[activeCycle];

  const cleanedDomainInput = (watchedDomainInput ?? "").trim().toLowerCase();
  const domainPreview = cleanedDomainInput
    ? activeDomainType === "subdomain"
      ? `${cleanedDomainInput}.${SUBDOMAIN_BASE_DOMAIN}`
      : cleanedDomainInput
    : activeDomainType === "subdomain"
      ? `namaprojek.${SUBDOMAIN_BASE_DOMAIN}`
      : "bisnisanda.com";

  const packageOptions = useMemo<GlideSelectOption[]>(
    () =>
      PACKAGE_LIST.map((pkg) => ({
        value: pkg.slug,
        label: pkg.name,
        tag: pkg.tag,
      })),
    []
  );

  const handleDomainTypeChange = (nextType: DomainTypeOption) => {
    if (nextType === activeDomainType) return;
    setValue("domainType", nextType, { shouldValidate: false });
    setValue("domainInput", "", { shouldValidate: false });
    clearErrors("domainInput");
  };

  const onSubmit = async (data: CreateOrderInput) => {
    setSubmitError("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        if (payload?.fieldErrors && typeof payload.fieldErrors === "object") {
          for (const [field, message] of Object.entries(payload.fieldErrors)) {
            if (typeof message === "string") {
              setError(field as keyof CreateOrderFormValues, {
                type: "server",
                message,
              });
            }
          }
        }
        setSubmitError(
          payload?.error ||
            "Gagal membuat pesanan. Silakan periksa data Anda dan coba lagi."
        );
        return;
      }

      if (!payload?.orderCode) {
        setSubmitError("Respons server tidak lengkap. Silakan coba lagi.");
        return;
      }

      router.push(`/invoice/${payload.orderCode}`);
    } catch {
      setSubmitError(
        "Tidak dapat terhubung ke server. Periksa koneksi internet Anda."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
    >
      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="relative z-20 rounded-2xl liquid-glass-card p-5 sm:p-7 flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <span className="font-sans text-xs font-medium text-[#A1A1AA]">
              Langkah 01
            </span>
            <h2 className="font-headline tracking-tight text-title-lg text-white">
              Pilih Paket &amp; Durasi Sewa
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                <p role="alert" className="text-xs text-red-400">
                  {errors.packageSlug.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="billingCycle"
                className="font-label text-label-md text-[#E4E4E7]"
              >
                Durasi Sewa
              </label>
              <input type="hidden" {...register("billingCycle")} />
              <GlideSelect
                id="billingCycle"
                ariaLabel="Durasi Sewa"
                options={BILLING_CYCLE_OPTIONS}
                value={activeCycle}
                onChange={(val) =>
                  setValue("billingCycle", val as BillingCycleKey, {
                    shouldValidate: true,
                  })
                }
                showTags
                size="lg"
                radius={12}
                menuWidth={260}
                surfaceColor="#18181b"
                highlightColor="#27272a"
                accentColor="#ffffff"
                textColor="#f4f4f5"
                className="w-full"
              />
              {errors.billingCycle && (
                <p role="alert" className="text-xs text-red-400">
                  {errors.billingCycle.message}
                </p>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-white/[0.03] p-4 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-white">
                {activePackage.name}
              </span>
              <span className="rounded-full bg-white/[0.08] px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#E4E4E7]">
                {activePackage.tag}
              </span>
            </div>
            <p className="font-body text-body-sm text-[#A1A1AA]">
              {activePackage.description}
            </p>
            <ul className="flex flex-col gap-1.5 pt-1">
              {activePackage.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-center gap-2 text-xs sm:text-sm text-[#E4E4E7]"
                >
                  <Check
                    className="w-4 h-4 text-white shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative z-10 rounded-2xl liquid-glass-card p-5 sm:p-7 flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <span className="font-sans text-xs font-medium text-[#A1A1AA]">
              Langkah 02
            </span>
            <h2 className="font-headline tracking-tight text-title-lg text-white">
              Domain &amp; Data Pelanggan
            </h2>
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-label text-label-md text-[#E4E4E7]">
              Jenis Domain
            </span>
            <input type="hidden" {...register("domainType")} />

            <div
              role="tablist"
              aria-label="Pilihan jenis domain"
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 rounded-xl bg-white/[0.03] p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDomainType === "subdomain"}
                onClick={() => handleDomainTypeChange("subdomain")}
                className={`min-h-[44px] rounded-lg px-3.5 py-2 flex items-center justify-center gap-2 font-label text-xs sm:text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  activeDomainType === "subdomain"
                    ? "bg-white text-[#050505] font-semibold shadow-sm"
                    : "text-[#A1A1AA] hover:text-white hover:bg-white/[0.06]"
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
                className={`min-h-[44px] rounded-lg px-3.5 py-2 flex items-center justify-center gap-2 font-label text-xs sm:text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  activeDomainType === "custom"
                    ? "bg-white text-[#050505] font-semibold shadow-sm"
                    : "text-[#A1A1AA] hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Domain Sendiri</span>
              </button>
            </div>

            <div className="flex flex-col gap-1.5 pt-1">
              <label
                htmlFor="domainInput"
                className="font-label text-label-md text-[#E4E4E7]"
              >
                {activeDomainType === "subdomain"
                  ? "Nama Subdomain Gratis Yihosting"
                  : "Nama Domain Sendiri"}
              </label>

              {activeDomainType === "subdomain" ? (
                <div className="input-recessed-glass w-full min-h-[46px] rounded-xl flex items-stretch overflow-hidden focus-within:border-white/45">
                  <input
                    id="domainInput"
                    type="text"
                    placeholder="tokobudi"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    {...register("domainInput")}
                    className="min-w-0 flex-1 bg-transparent px-3.5 text-sm font-mono text-white placeholder:text-[#A1A1AA] focus:outline-none"
                  />
                  <span className="shrink-0 inline-flex items-center px-3 sm:px-3.5 border-l border-white/10 bg-white/[0.04] font-mono text-xs sm:text-sm text-[#D4D4D8] select-none">
                    .{SUBDOMAIN_BASE_DOMAIN}
                  </span>
                </div>
              ) : (
                <input
                  id="domainInput"
                  type="text"
                  placeholder="bisnisanda.com atau tokosaya.id"
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  {...register("domainInput")}
                  className="input-recessed-glass w-full min-h-[46px] rounded-xl px-3.5 text-sm font-mono text-white placeholder:text-[#A1A1AA]"
                />
              )}

              <p className="text-xs text-[#A1A1AA]">
                {activeDomainType === "subdomain"
                  ? "Gratis subdomain siap pakai dari Yihosting, langsung aktif tanpa perlu beli domain."
                  : "Pastikan Anda sudah memiliki domain ini. Setelah akun aktif, cukup arahkan DNS / A Record domain Anda ke IP server Yipanel."}
              </p>

              {errors.domainInput && (
                <p role="alert" className="text-xs text-red-400">
                  {errors.domainInput.message}
                </p>
              )}
            </div>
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
              className="input-recessed-glass w-full min-h-[46px] rounded-xl px-3.5 text-sm text-white placeholder:text-[#A1A1AA]"
            />
            {errors.customerName && (
              <p role="alert" className="text-xs text-red-400">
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
                Email Aktif
              </label>
              <input
                id="customerEmail"
                type="email"
                placeholder="budi@gmail.com"
                autoComplete="email"
                {...register("customerEmail")}
                className="input-recessed-glass w-full min-h-[46px] rounded-xl px-3.5 text-sm text-white placeholder:text-[#A1A1AA]"
              />
              {errors.customerEmail && (
                <p role="alert" className="text-xs text-red-400">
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
                className="input-recessed-glass w-full min-h-[46px] rounded-xl px-3.5 text-sm text-white placeholder:text-[#A1A1AA]"
              />
              {errors.customerWa && (
                <p role="alert" className="text-xs text-red-400">
                  {errors.customerWa.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <aside className="lg:col-span-5 rounded-2xl liquid-glass-card p-5 sm:p-7 flex flex-col gap-5 lg:sticky lg:top-8">
        <div className="flex flex-col gap-1">
          <span className="font-sans text-xs font-medium text-[#A1A1AA]">
            Ringkasan Order
          </span>
          <h2 className="font-headline tracking-tight text-title-lg text-white">
            Detail Tagihan Yipanel
          </h2>
        </div>

        <div className="flex flex-col gap-3 rounded-xl bg-white/[0.03] p-4 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA]">Paket Dipilih</span>
            <span className="font-medium text-white">{activePackage.name}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA]">Durasi</span>
            <span className="font-medium text-white">
              {activeCycle === "yearly" ? "Tahunan" : "Bulanan"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA] shrink-0">Alamat Domain</span>
            <span
              className={`font-mono text-xs sm:text-sm truncate ${
                cleanedDomainInput ? "text-white" : "text-[#A1A1AA]"
              }`}
            >
              {domainPreview}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA]">Harga Dasar</span>
            <span className="font-mono text-white tabular-nums">
              {formatRupiah(basePrice)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#A1A1AA]">Kode Unik QRIS</span>
            <span className="font-mono tabular-nums text-xs text-[#D4D4D8]">
              +100 s/d 999 (otomatis)
            </span>
          </div>
          <div className="border-t border-white/10 pt-3 flex items-center justify-between gap-2">
            <span className="font-medium text-white">Estimasi Tagihan</span>
            <span className="font-mono text-xl text-liquid-chrome tabular-nums">
              {formatRupiah(basePrice)}+
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-white/[0.03] p-3.5 flex items-start gap-2.5 text-xs text-[#A1A1AA]">
          <Info
            className="w-4 h-4 text-[#E4E4E7] shrink-0 mt-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>
            Setelah tagihan dibuat, Anda akan mendapatkan kode unik transfer
            QRIS yang berlaku 24 jam. Aktivasi akun Yipanel diproses manual oleh
            admin setelah konfirmasi pembayaran.
          </span>
        </div>

        {submitError && (
          <div
            role="alert"
            className="rounded-xl bg-[#1C1012] border border-red-400/50 px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-red-200"
          >
            <AlertCircle
              className="w-4 h-4 text-red-400 shrink-0 mt-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{submitError}</span>
          </div>
        )}

        <div className="flex flex-col gap-2.5">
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

          <Link
            href="/"
            className="w-full min-h-[44px] rounded-full btn-liquid-glass px-5 py-2.5 font-label text-label-md inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </aside>
    </form>
  );
}
