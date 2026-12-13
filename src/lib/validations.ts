import { z } from "zod";

export const SUBDOMAIN_BASE_DOMAIN = "yipanel.my.id";

export const SYSTEM_SUBDOMAIN_BLACKLIST = new Set([
  "www",
  "mail",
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
    domainInput: z
      .string()
      .trim()
      .min(1, "Nama domain atau subdomain wajib diisi."),
    packageSlug: z.enum(["starter", "umkm", "vps"], {
      error: "Paket hosting tidak valid.",
    }),
    billingCycle: z.enum(["monthly", "yearly"], {
      error: "Siklus tagihan tidak valid.",
    }),
  })
  .superRefine((data, ctx) => {
    const raw = data.domainInput.trim().toLowerCase();

    if (data.domainType === "subdomain") {
      if (raw.length < 3 || raw.length > 30 || !SUBDOMAIN_REGEX.test(raw)) {
        ctx.addIssue({
          code: "custom",
          path: ["domainInput"],
          message:
            "Subdomain harus 3–30 karakter (huruf kecil, angka, tanda hubung '-' di tengah, tidak diawali/diakhiri '-').",
        });
        return;
      }

      if (SYSTEM_SUBDOMAIN_BLACKLIST.has(raw)) {
        ctx.addIssue({
          code: "custom",
          path: ["domainInput"],
          message:
            "Nama subdomain ini dicadangkan untuk sistem. Silakan pilih nama lain.",
        });
      }
      return;
    }

    if (
      raw.includes("://") ||
      raw.includes("/") ||
      raw.length > 150 ||
      !CUSTOM_DOMAIN_REGEX.test(raw)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["domainInput"],
        message:
          "Masukkan nama domain penuh yang valid (contoh: bisnisanda.com), tanpa https:// atau path.",
      });
      return;
    }

    if (
      raw === SUBDOMAIN_BASE_DOMAIN ||
      raw.endsWith(`.${SUBDOMAIN_BASE_DOMAIN}`)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["domainInput"],
        message:
          "Untuk akhiran .yipanel.my.id, silakan pilih tab Subdomain Gratis Yihosting.",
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
  password: z
    .string()
    .min(1, "Password admin wajib diisi.")
    .max(256, "Password terlalu panjang."),
});

export const adminOrderPatchSchema = z.object({
  paymentStatus: z.enum(["PAID", "CANCELLED"], {
    error: "Status pembayaran target tidak valid.",
  }),
});
