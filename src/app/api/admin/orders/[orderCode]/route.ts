import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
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
    const updated = await prisma.yipanelOrder.update({
      where: { orderCode },
      data: {
        paymentStatus: nextStatus,
        paidAt: nextStatus === "PAID" ? new Date() : null,
      },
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
