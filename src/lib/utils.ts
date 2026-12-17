import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  getBillingCycleLabel,
  type BillingCycleKey,
} from "@/config/packages";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function formatNumberId(amount: number): string {
  return amount.toLocaleString("id-ID");
}

export function maskEmail(email: string): string {
  const trimmed = email.trim();
  const atIndex = trimmed.indexOf("@");
  if (atIndex <= 0) return "***";

  const local = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex + 1);
  const visibleCount = Math.min(2, local.length);
  const prefix = local.slice(0, visibleCount);
  return `${prefix}***@${domain}`;
}

export function maskWhatsApp(whatsapp: string): string {
  const digits = whatsapp.replace(/\D/g, "");
  if (digits.length <= 6) {
    return `${digits.slice(0, 2)}****`;
  }
  const head = digits.slice(0, 5);
  const tail = digits.slice(-4);
  return `${head}****${tail}`;
}

export function buildWhatsAppConfirmationUrl(params: {
  adminWhatsApp: string;
  orderCode: string;
  customerName: string;
  domainName: string;
  packageName: string;
  billingCycle: BillingCycleKey;
  totalAmount: number;
}): string {
  const cycleLabel = getBillingCycleLabel(params.billingCycle);
  const message = [
    "Halo Admin Yihosting, saya ingin konfirmasi pembayaran hosting:",
    "",
    `• ID Order: ${params.orderCode}`,
    `• Nama: ${params.customerName}`,
    `• Domain: ${params.domainName}`,
    `• Paket: ${params.packageName} (${cycleLabel})`,
    `• Total Transfer: Rp ${formatNumberId(params.totalAmount)}`,
    "",
    "Berikut saya lampirkan bukti pembayaran QRIS-nya. Mohon segera diproses untuk aktivasi akun Yipanel saya. Terima kasih!",
  ].join("\n");

  const sanitizedAdmin = params.adminWhatsApp.replace(/\D/g, "");
  return `https://wa.me/${sanitizedAdmin}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppFollowUpUrl(params: {
  adminWhatsApp: string;
  orderCode: string;
  domainName: string;
  packageName: string;
}): string {
  const message = [
    "Halo Admin Yihosting, pesanan saya sudah berstatus LUNAS:",
    `• ID Order: ${params.orderCode}`,
    `• Domain: ${params.domainName}`,
    `• Paket: ${params.packageName}`,
    "",
    "Mohon informasi tindak lanjut akses akun Yipanel saya. Terima kasih.",
  ].join("\n");

  const sanitizedAdmin = params.adminWhatsApp.replace(/\D/g, "");
  return `https://wa.me/${sanitizedAdmin}?text=${encodeURIComponent(message)}`;
}
