import type { BillingCycle, PaymentStatus } from "@prisma/client";
import { getBillingCycleLabel } from "@/config/packages";
import { getServerSession } from "next-auth";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  buildWhatsAppConfirmationUrl,
  buildWhatsAppFollowUpUrl,
  formatNumberId,
  maskEmail,
  maskWhatsApp,
} from "@/lib/utils";

export interface InvoiceViewModel {
  orderCode: string;
  paymentStatus: PaymentStatus;
  isClosedOrder: boolean;
  customerName: string;
  customerEmail: string;
  customerWa: string;
  maskedEmail: string;
  maskedWa: string;
  domainName: string;
  packageSlug: string;
  packageName: string;
  billingCycle: BillingCycle;
  cycleLabel: string;
  basePrice: number;
  uniqueCode: number;
  totalAmount: number;
  leadingAmount: string;
  uniqueDigits: string;
  expiresAtIso: string;
  expiresAtFormatted: string;
  paidAtMs: number;
  paidAtFormatted: string | null;
  waConfirmUrl: string;
  waFollowUpUrl: string;
}

export type InvoiceLookupResult =
  | { status: "unauthenticated" }
  | { status: "not_found" }
  | { status: "forbidden" }
  | { status: "ok"; data: InvoiceViewModel };

function formatInvoiceDateTimeId(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

function splitUniqueDigits(totalAmount: number): {
  leadingAmount: string;
  uniqueDigits: string;
} {
  const formatted = formatNumberId(totalAmount);
  if (formatted.length <= 3) {
    return { leadingAmount: "", uniqueDigits: formatted };
  }
  return {
    leadingAmount: formatted.slice(0, -3),
    uniqueDigits: formatted.slice(-3),
  };
}

export async function getAuthorizedInvoice(
  orderCode: string
): Promise<InvoiceLookupResult> {
  const [session, adminAuthed] = await Promise.all([
    getServerSession(authOptions),
    isAdminAuthenticated(),
  ]);
  const sessionEmail = session?.user?.email?.trim().toLowerCase() ?? "";

  if (!sessionEmail && !adminAuthed) {
    return { status: "unauthenticated" };
  }

  let order = await prisma.yipanelOrder.findUnique({
    where: { orderCode },
  });

  if (!order) {
    return { status: "not_found" };
  }

  const isOwner =
    Boolean(sessionEmail) &&
    order.customerEmail.trim().toLowerCase() === sessionEmail;

  if (!isOwner && !adminAuthed) {
    return { status: "forbidden" };
  }

  const now = new Date();
  if (order.paymentStatus === "UNPAID" && order.expiresAt <= now) {
    order = await prisma.yipanelOrder.update({
      where: { id: order.id },
      data: { paymentStatus: "EXPIRED" },
    });
  }

  const adminWhatsApp = process.env.ADMIN_WHATSAPP ?? "";
  const { leadingAmount, uniqueDigits } = splitUniqueDigits(order.totalAmount);

  return {
    status: "ok",
    data: {
      orderCode: order.orderCode,
      paymentStatus: order.paymentStatus,
      isClosedOrder:
        order.paymentStatus === "CANCELLED" ||
        order.paymentStatus === "EXPIRED",
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerWa: order.customerWa,
      maskedEmail: maskEmail(order.customerEmail),
      maskedWa: maskWhatsApp(order.customerWa),
      domainName: order.domainName,
      packageSlug: order.packageSlug,
      packageName: order.packageName,
      billingCycle: order.billingCycle,
      cycleLabel: getBillingCycleLabel(order.billingCycle),
      basePrice: order.basePrice,
      uniqueCode: order.uniqueCode,
      totalAmount: order.totalAmount,
      leadingAmount,
      uniqueDigits,
      expiresAtIso: order.expiresAt.toISOString(),
      expiresAtFormatted: formatInvoiceDateTimeId(order.expiresAt),
      paidAtMs: (order.paidAt ?? order.createdAt).getTime(),
      paidAtFormatted: order.paidAt
        ? formatInvoiceDateTimeId(order.paidAt)
        : null,
      waConfirmUrl: buildWhatsAppConfirmationUrl({
        adminWhatsApp,
        orderCode: order.orderCode,
        customerName: order.customerName,
        domainName: order.domainName,
        packageName: order.packageName,
        billingCycle: order.billingCycle,
        totalAmount: order.totalAmount,
      }),
      waFollowUpUrl: buildWhatsAppFollowUpUrl({
        adminWhatsApp,
        orderCode: order.orderCode,
        domainName: order.domainName,
        packageName: order.packageName,
      }),
    },
  };
}
