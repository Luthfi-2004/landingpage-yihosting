import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import {
  addServiceDays,
  resolveEffectiveServiceExpiry,
  SERVICE_DURATION_DAYS,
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

  try {
    const existing = await prisma.yipanelOrder.findUnique({
      where: { orderCode },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 }
      );
    }

    if (existing.paymentStatus !== "UNPAID") {
      return NextResponse.json(
        {
          error: `Pesanan berstatus ${existing.paymentStatus} tidak dapat diubah lagi.`,
        },
        { status: 409 }
      );
    }

    const nextStatus = parsed.data.paymentStatus;

    if (nextStatus === "CANCELLED") {
      const cancelled = await prisma.yipanelOrder.update({
        where: { orderCode },
        data: {
          paymentStatus: "CANCELLED",
          paidAt: null,
        },
      });
      return NextResponse.json({ order: cancelled }, { status: 200 });
    }

    const paidAt = new Date();

    const updated = await prisma.$transaction(async (tx) => {
      if (existing.orderType === "NEW") {
        const serviceExpiresAt = addServiceDays(paidAt, SERVICE_DURATION_DAYS);
        return tx.yipanelOrder.update({
          where: { orderCode },
          data: {
            paymentStatus: "PAID",
            paidAt,
            serviceExpiresAt,
          },
        });
      }

      const rootCode = existing.parentOrderCode ?? existing.orderCode;
      const relatedPaidOrders = await tx.yipanelOrder.findMany({
        where: {
          paymentStatus: "PAID",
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
      for (const item of relatedPaidOrders) {
        const effective = resolveEffectiveServiceExpiry(item);
        if (effective && (!latestExpiry || effective > latestExpiry)) {
          latestExpiry = effective;
        }
      }

      const extensionBase =
        latestExpiry && latestExpiry >= paidAt ? latestExpiry : paidAt;
      const nextServiceExpiresAt = addServiceDays(
        extensionBase,
        SERVICE_DURATION_DAYS
      );

      const updatedRenewal = await tx.yipanelOrder.update({
        where: { orderCode },
        data: {
          paymentStatus: "PAID",
          paidAt,
          serviceExpiresAt: nextServiceExpiresAt,
        },
      });

      await tx.yipanelOrder.updateMany({
        where: {
          paymentStatus: "PAID",
          OR: [{ orderCode: rootCode }, { parentOrderCode: rootCode }],
        },
        data: {
          serviceExpiresAt: nextServiceExpiresAt,
        },
      });

      return updatedRenewal;
    });

    return NextResponse.json({ order: updated }, { status: 200 });
  } catch (error) {
    console.error("[PATCH /api/admin/orders/[orderCode]] Failed:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui status pesanan." },
      { status: 500 }
    );
  }
}
