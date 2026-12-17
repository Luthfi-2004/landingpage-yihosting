import { NextResponse } from "next/server";
import { getBillingCycleDurationDays } from "@/config/packages";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import {
  addServiceDays,
  resolveEffectiveServiceExpiry,
} from "@/lib/service-expiry";
import { adminOrderPatchSchema } from "@/lib/validations";

export const dynamic = "force-dynamic";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ orderCode: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { orderCode } = await context.params;
  if (!orderCode) {
    return NextResponse.json(
      { error: "Kode order tidak valid." },
      { status: 400 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Format payload JSON tidak valid." },
      { status: 400 }
    );
  }

  const parsed = adminOrderPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message ?? "Status pembayaran tidak valid.",
      },
      { status: 400 }
    );
  }

  const nextStatus = parsed.data.paymentStatus;
  const paidAt = new Date();

  try {
    const result = await prisma.$transaction(async (tx) => {
      const claimed = await tx.yipanelOrder.updateMany({
        where: {
          orderCode,
          paymentStatus: "UNPAID",
        },
        data: {
          paymentStatus: nextStatus,
          paidAt: nextStatus === "PAID" ? paidAt : null,
        },
      });

      const currentOrder = await tx.yipanelOrder.findUnique({
        where: { orderCode },
      });

      if (!currentOrder) {
        return { kind: "not_found" as const };
      }

      if (claimed.count === 0) {
        if (currentOrder.paymentStatus === nextStatus) {
          return { kind: "idempotent" as const, order: currentOrder };
        }
        return { kind: "conflict" as const, currentStatus: currentOrder.paymentStatus };
      }

      if (nextStatus === "CANCELLED") {
        return { kind: "updated" as const, order: currentOrder };
      }

      const durationDays = getBillingCycleDurationDays(
        currentOrder.billingCycle
      );

      if (currentOrder.orderType === "NEW") {
        const serviceExpiresAt = addServiceDays(paidAt, durationDays);
        const updatedNew = await tx.yipanelOrder.update({
          where: { orderCode },
          data: { serviceExpiresAt },
        });
        return { kind: "updated" as const, order: updatedNew };
      }

      const rootCode = currentOrder.parentOrderCode ?? currentOrder.orderCode;
      const priorPaidOrders = await tx.yipanelOrder.findMany({
        where: {
          paymentStatus: "PAID",
          orderCode: { not: orderCode },
          OR: [{ orderCode: rootCode }, { parentOrderCode: rootCode }],
        },
        select: {
          orderCode: true,
          paymentStatus: true,
          paidAt: true,
          serviceExpiresAt: true,
        },
      });

      let latestExpiry: Date | null = null;
      for (const item of priorPaidOrders) {
        const effective = resolveEffectiveServiceExpiry(item);
        if (effective && (!latestExpiry || effective > latestExpiry)) {
          latestExpiry = effective;
        }
      }

      const extensionBase =
        latestExpiry && latestExpiry >= paidAt ? latestExpiry : paidAt;
      const nextServiceExpiresAt = addServiceDays(
        extensionBase,
        durationDays
      );

      const updatedRenewal = await tx.yipanelOrder.update({
        where: { orderCode },
        data: { serviceExpiresAt: nextServiceExpiresAt },
      });

      await tx.yipanelOrder.updateMany({
        where: {
          paymentStatus: "PAID",
          OR: [{ orderCode: rootCode }, { parentOrderCode: rootCode }],
        },
        data: { serviceExpiresAt: nextServiceExpiresAt },
      });

      return { kind: "updated" as const, order: updatedRenewal };
    });

    if (result.kind === "not_found") {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 }
      );
    }

    if (result.kind === "conflict") {
      return NextResponse.json(
        {
          error: `Pesanan berstatus ${result.currentStatus} tidak dapat diubah lagi.`,
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        order: result.order,
        idempotent: result.kind === "idempotent",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[PATCH /api/admin/orders/[orderCode]] Failed:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui status pesanan." },
      { status: 500 }
    );
  }
}
