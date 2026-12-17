import { z } from "zod";

export const SUBDOMAIN_BASE_DOMAIN = "yipanel.my.id";

export const SYSTEM_SUBDOMAIN_BLACKLIST = new Set([
  "www",
  "mail",
  "smtp",
  "pop",
  "imap",
  "cpanel",
  "yipanel",
  "panel",
  "admin",
  "api",
  "ns1",
  "ns2",
  "ftp",
  "webmail",
  "root",
  "localhost",
  "status",
  "billing",
  "support",
  "landing",
  "home",
  "app",
  "dashboard",
  "docs",
  "blog",
  "cdn",
  "static",
  "assets",
  "db",
  "mysql",
  "pma",
  "phpmyadmin",
  "ssh",
  "sftp",
  "tunnel",
  "proxy",
  "dev",
  "staging",
  "demo",
]);

const SUBDOMAIN_REGEX = /^[a-z0-9]([a-z0-9-]{1,28}[a-z0-9])?$/;
const CUSTOM_DOMAIN_REGEX = /^(?!-)(?:[a-z0-9-]{1,63}(?<!-)\.)+[a-z]{2,24}$/;

export function normalizeWhatsAppNumber(input: string): string {
  const digits = input.replace(/\D/g, "");
  if (digits.startsWith("08")) {
    return `628${digits.slice(2)}`;
  }
  return digits;
}

export type SubdomainValidationResult =
  | { ok: true; subdomain: string; fullDomain: string }
  | { ok: false; error: string };

export function validateSubdomainName(rawInput: string): SubdomainValidationResult {
  if (rawInput.length === 0) {
    return {
      ok: false,
      error: "Nama domain atau subdomain wajib diisi.",
    };
  }

  if (/\s/.test(rawInput)) {
    return {
      ok: false,
      error: "Nama subdomain tidak boleh mengandung spasi.",
    };
  }

  if (rawInput.includes(".")) {
    return {
      ok: false,
      error:
        "Subdomain gratis tidak boleh menggunakan titik (.). Gunakan tanda strip (-) sebagai pemisah.",
    };
  }

  if (!/^[a-z0-9-]+$/.test(rawInput)) {
    return {
      ok: false,
      error:
        "Hanya boleh menggunakan huruf kecil (a-z), angka (0-9), dan tanda strip (-).",
    };
  }

  if (rawInput.startsWith("-") || rawInput.endsWith("-")) {
    return {
      ok: false,
      error:
        "Tanda strip (-) hanya boleh di tengah, tidak boleh di awal atau akhir.",
    };
  }

  if (
    rawInput.length < 3 ||
    rawInput.length > 30 ||
    !SUBDOMAIN_REGEX.test(rawInput)
  ) {
    return {
      ok: false,
      error: "Panjang subdomain harus antara 3 hingga 30 karakter.",
    };
  }

  if (SYSTEM_SUBDOMAIN_BLACKLIST.has(rawInput)) {
    return {
      ok: false,
      error:
        "Nama subdomain ini dipesan oleh sistem Yipanel. Silakan pilih nama lain.",
    };
  }

  return {
    ok: true,
    subdomain: rawInput,
    fullDomain: `${rawInput}.${SUBDOMAIN_BASE_DOMAIN}`,
  };
}

export function validateCustomDomainName(
  rawInput: string
): SubdomainValidationResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      ok: false,
      error: "Nama domain atau subdomain wajib diisi.",
    };
  }

  const lower = trimmed.toLowerCase();

  if (
    lower.includes("http://") ||
    lower.includes("https://") ||
    lower.includes("://") ||
    lower.includes("/")
  ) {
    return {
      ok: false,
      error:
        "Masukkan nama domain saja tanpa http:// atau https:// (contoh: bisnisanda.com).",
    };
  }

  if (
    lower === SUBDOMAIN_BASE_DOMAIN ||
    lower.endsWith(`.${SUBDOMAIN_BASE_DOMAIN}`)
  ) {
    return {
      ok: false,
      error:
        "Untuk subdomain .yipanel.my.id, silakan gunakan tab Subdomain Gratis.",
    };
  }

  if (
    /\s/.test(trimmed) ||
    trimmed.length > 150 ||
    !lower.includes(".") ||
    !CUSTOM_DOMAIN_REGEX.test(lower)
  ) {
    return {
      ok: false,
      error:
        "Format domain tidak valid. Gunakan ekstensi domain yang benar (contoh: domainanda.com atau web.id).",
    };
  }

  return {
    ok: true,
    subdomain: lower,
    fullDomain: lower,
  };
}

export const createOrderSchema = z
  .object({
    customerName: z
      .string()
      .trim()
      .min(2, "Nama lengkap minimal 2 karakter.")
      .max(100, "Nama lengkap maksimal 100 karakter."),
    customerEmail: z
      .string()
      .trim()
      .email("Format email tidak valid.")
      .max(150, "Email maksimal 150 karakter.")
      .transform((val) => val.toLowerCase()),
    customerWa: z
      .string()
      .trim()
      .transform((val) => val.replace(/\D/g, ""))
      .refine(
        (digits) => /^(08|628)\d{7,13}$/.test(digits),
        "Nomor WhatsApp harus diawali 08 atau 628 (9–15 digit)."
      )
      .transform((digits) => normalizeWhatsAppNumber(digits)),
    domainType: z.enum(["subdomain", "custom"], {
      error: "Jenis domain tidak valid.",
    }),
    domainInput: z.string(),
    packageSlug: z.enum(["starter", "umkm", "vps"], {
      error: "Paket hosting tidak valid.",
    }),
    billingCycle: z.enum(["monthly", "quarterly", "semiannual", "yearly"], {
      error: "Siklus tagihan tidak valid.",
    }),
  })
  .superRefine((data, ctx) => {
    const result =
      data.domainType === "subdomain"
        ? validateSubdomainName(data.domainInput)
        : validateCustomDomainName(data.domainInput);

    if (!result.ok) {
      ctx.addIssue({
        code: "custom",
        path: ["domainInput"],
        message: result.error,
      });
    }
  })
  .transform((data) => {
    const normalized = data.domainInput.trim().toLowerCase();
    const domainName =
      data.domainType === "subdomain"
        ? `${normalized}.${SUBDOMAIN_BASE_DOMAIN}`
        : normalized;

    return {
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerWa: data.customerWa,
      domainType: data.domainType,
      domainInput: normalized,
      domainName,
      packageSlug: data.packageSlug,
      billingCycle: data.billingCycle,
    };
  });

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type CreateOrderFormValues = z.input<typeof createOrderSchema>;
export type DomainTypeOption = "subdomain" | "custom";

export const adminLoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi.")
    .email("Format email tidak valid.")
    .max(150, "Email terlalu panjang.")
    .transform((val) => val.toLowerCase()),
  password: z
    .string()
    .min(1, "Password wajib diisi.")
    .max(256, "Password terlalu panjang."),
});

export const adminOrderPatchSchema = z.object({
  paymentStatus: z.enum(["PAID", "CANCELLED"], {
    error: "Status pembayaran target tidak valid.",
  }),
});

export const renewOrderSchema = z.object({
  orderCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^YI-[A-Z0-9]{6,17}$/, "Kode order tidak valid."),
});
