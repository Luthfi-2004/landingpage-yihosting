import { z } from "zod";

export const DOMAIN_MODES = ["EXISTING", "GUIDANCE", "LATER"] as const;
export type DomainModeValue = (typeof DOMAIN_MODES)[number];

export const APP_TYPES = [
  "php",
  "wordpress",
  "laravel",
  "other",
] as const;
export type AppTypeValue = (typeof APP_TYPES)[number];

export const COUNTRY_OPTIONS = [
  { code: "ID", label: "Indonesia (+62)" },
  { code: "SG", label: "Singapura (+65)" },
  { code: "MY", label: "Malaysia (+60)" },
  { code: "US", label: "Amerika Serikat (+1)" },
  { code: "OTHER", label: "Negara Lainnya" },
] as const;

const RESERVED_USERNAMES = new Set([
  "root",
  "admin",
  "administrator",
  "www",
  "mail",
  "email",
  "ftp",
  "sftp",
  "ssh",
  "mysql",
  "mariadb",
  "postgres",
  "cpanel",
  "whm",
  "webmail",
  "support",
  "help",
  "billing",
  "system",
  "server",
  "yihosting",
  "postmaster",
  "hostmaster",
  "abuse",
  "security",
  "localhost",
  "nobody",
  "daemon",
]);

const DOMAIN_REGEX =
  /^(?=.{4,253}$)(?!-)[a-z0-9-]{1,63}(?<!-)(\.(?!-)[a-z0-9-]{1,63}(?<!-))+$/;

const USERNAME_REGEX = /^[a-z][a-z0-9_-]{3,19}$/;

export function normalizeWhitespace(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export function normalizeDomain(value: string): string {
  return value.trim().toLowerCase();
}

export function normalizeUsername(value: string): string {
  return value.trim().toLowerCase();
}

export function normalizeWhatsApp(raw: string, countryCode = "ID"): string {
  const trimmed = raw.trim();
  const hasLeadingPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "");

  if (!digits) return "";

  if (hasLeadingPlus) {
    return `+${digits}`;
  }

  if (countryCode === "ID") {
    if (digits.startsWith("0")) {
      return `+62${digits.slice(1)}`;
    }
    if (digits.startsWith("62")) {
      return `+${digits}`;
    }
    if (digits.startsWith("8")) {
      return `+62${digits}`;
    }
  }

  return `+${digits}`;
}

export const stepPlanSchema = z.object({
  planId: z
    .string()
    .trim()
    .min(1, "Pilih paket hosting terlebih dahulu.")
    .max(32, "ID paket tidak valid."),
});

export const stepDomainSchema = z
  .object({
    domainMode: z.enum(DOMAIN_MODES, {
      error: "Pilih salah satu opsi pengaturan domain.",
    }),
    domainName: z
      .string()
      .max(253, "Nama domain maksimal 253 karakter.")
      .optional()
      .transform((val) => (val ? normalizeDomain(val) : "")),
  })
  .superRefine((data, ctx) => {
    if (data.domainMode !== "EXISTING") return;

    const value = data.domainName ?? "";
    if (!value) {
      ctx.addIssue({
        code: "custom",
        path: ["domainName"],
        message: "Masukkan nama domain yang sudah Anda miliki.",
      });
      return;
    }

    if (
      value.includes("://") ||
      value.includes("/") ||
      value.includes("?") ||
      value.includes("#") ||
      value.includes("@") ||
      value.includes(" ")
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["domainName"],
        message:
          "Masukkan hanya nama domain (contoh: websiteku.com), tanpa https:// atau path.",
      });
      return;
    }

    if (!DOMAIN_REGEX.test(value)) {
      ctx.addIssue({
        code: "custom",
        path: ["domainName"],
        message:
          "Format domain tidak valid. Gunakan format seperti websiteku.com atau proyek.my.id.",
      });
    }
  });

export const stepCustomerSchema = z
  .object({
    fullName: z
      .string()
      .transform(normalizeWhitespace)
      .pipe(
        z
          .string()
          .min(2, "Nama lengkap minimal 2 karakter.")
          .max(100, "Nama lengkap maksimal 100 karakter.")
      ),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .max(254, "Email maksimal 254 karakter.")
      .email("Format alamat email tidak valid."),
    countryCode: z
      .string()
      .trim()
      .toUpperCase()
      .min(2, "Pilih negara.")
      .max(5, "Kode negara tidak valid.")
      .default("ID"),
    whatsapp: z
      .string()
      .trim()
      .min(8, "Masukkan nomor WhatsApp aktif.")
      .max(24, "Nomor WhatsApp terlalu panjang."),
  })
  .superRefine((data, ctx) => {
    const normalized = normalizeWhatsApp(
      data.whatsapp,
      data.countryCode === "OTHER" ? "OTHER" : data.countryCode
    );
    const digitCount = normalized.replace(/\D/g, "").length;
    if (digitCount < 9 || digitCount > 15) {
      ctx.addIssue({
        code: "custom",
        path: ["whatsapp"],
        message:
          "Nomor WhatsApp harus berisi 9 hingga 15 digit angka yang valid (contoh: 081234567890).",
      });
    }
  });

export const stepWebsiteSchema = z.object({
  websiteName: z
    .string()
    .transform(normalizeWhitespace)
    .pipe(
      z
        .string()
        .min(2, "Nama website atau proyek minimal 2 karakter.")
        .max(80, "Nama website maksimal 80 karakter.")
    ),
  hostingUsername: z
    .string()
    .transform(normalizeUsername)
    .pipe(
      z
        .string()
        .min(4, "Username hosting minimal 4 karakter.")
        .max(20, "Username hosting maksimal 20 karakter.")
        .regex(
          USERNAME_REGEX,
          "Username harus diawali huruf kecil dan hanya boleh berisi huruf kecil, angka, garis bawah (_), atau tanda hubung (-)."
        )
        .refine(
          (val) => !RESERVED_USERNAMES.has(val),
          "Username tersebut dicadangkan oleh sistem. Silakan pilih username lain."
        )
    ),
  appType: z.enum(APP_TYPES).default("php"),
});

export const stepConsentSchema = z.object({
  acceptedTerms: z.literal(true, {
    error: "Anda wajib menyetujui Syarat & Ketentuan Layanan.",
  }),
  acceptedPrivacy: z.literal(true, {
    error: "Anda wajib menyetujui Kebijakan Privasi.",
  }),
});

export const createOrderSchema = z
  .object({
    idempotencyKey: z
      .string()
      .trim()
      .min(16, "Idempotency key tidak valid.")
      .max(128, "Idempotency key terlalu panjang."),
    planId: stepPlanSchema.shape.planId,
    domainMode: stepDomainSchema.shape.domainMode,
    domainName: z
      .string()
      .max(253)
      .optional()
      .nullable()
      .transform((val) => (val ? normalizeDomain(val) : "")),
    fullName: stepCustomerSchema.shape.fullName,
    email: stepCustomerSchema.shape.email,
    countryCode: stepCustomerSchema.shape.countryCode,
    whatsapp: stepCustomerSchema.shape.whatsapp,
    websiteName: stepWebsiteSchema.shape.websiteName,
    hostingUsername: stepWebsiteSchema.shape.hostingUsername,
    appType: stepWebsiteSchema.shape.appType,
    acceptedTerms: stepConsentSchema.shape.acceptedTerms,
    acceptedPrivacy: stepConsentSchema.shape.acceptedPrivacy,
  })
  .superRefine((data, ctx) => {
    const domainCheck = stepDomainSchema.safeParse({
      domainMode: data.domainMode,
      domainName: data.domainName,
    });
    if (!domainCheck.success) {
      for (const issue of domainCheck.error.issues) {
        ctx.addIssue({
          code: "custom",
          path: issue.path,
          message: issue.message,
        });
      }
    }

    const normalizedWa = normalizeWhatsApp(
      data.whatsapp,
      data.countryCode === "OTHER" ? "OTHER" : data.countryCode
    );
    const digitCount = normalizedWa.replace(/\D/g, "").length;
    if (digitCount < 9 || digitCount > 15) {
      ctx.addIssue({
        code: "custom",
        path: ["whatsapp"],
        message:
          "Nomor WhatsApp harus berisi 9 hingga 15 digit angka yang valid.",
      });
    }
  });

export type CreateOrderInput = z.input<typeof createOrderSchema>;
export type CreateOrderData = z.output<typeof createOrderSchema>;
