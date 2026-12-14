import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const ORDER_CODE_PATTERN = /^YI-[A-Z0-9]{6,17}$/;

export async function GET(
  request: Request,
  context: { params: Promise<{ orderCode: string }> }
) {
  const session = await getServerSession(authOptions);
  const sessionEmail = session?.user?.email?.trim().toLowerCase() ?? "";
  const adminAuthed = await isAdminAuthenticated();

  if (!sessionEmail && !adminAuthed) {
    return NextResponse.json(
      { error: "Silakan masuk terlebih dahulu." },
      { status: 401 }
    );
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `orders:status:${ip}`,
    limit: 60,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi sebentar." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const { orderCode: rawCode } = await context.params;
  const orderCode = rawCode?.trim().toUpperCase() ?? "";

  if (!ORDER_CODE_PATTERN.test(orderCode)) {
    return NextResponse.json(
      { error: "Format kode order tidak valid." },
      { status: 400 }
    );
  }

  try {
    let order = await prisma.yipanelOrder.findUnique({
      where: { orderCode },
      select: {
        id: true,
        orderCode: true,
        customerEmail: true,
        paymentStatus: true,
        packageSlug: true,
        packageName: true,
        billingCycle: true,
        domainName: true,
        totalAmount: true,
        expiresAt: true,
        paidAt: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 }
      );
    }

    const isOwner =
      Boolean(sessionEmail) &&
      order.customerEmail.trim().toLowerCase() === sessionEmail;

    if (!isOwner && !adminAuthed) {
      return NextResponse.json(
        { error: "Anda tidak memiliki akses ke pesanan ini." },
        { status: 403 }
      );
    }

    const now = new Date();
    if (order.paymentStatus === "UNPAID" && order.expiresAt <= now) {
      await prisma.yipanelOrder.updateMany({
        where: { id: order.id, paymentStatus: "UNPAID" },
        data: { paymentStatus: "EXPIRED" },
      });
      order = { ...order, paymentStatus: "EXPIRED" };
    }

    return NextResponse.json(
      {
        orderCode: order.orderCode,
        paymentStatus: order.paymentStatus,
        packageSlug: order.packageSlug,
        packageName: order.packageName,
        billingCycle: order.billingCycle,
        domainName: order.domainName,
        totalAmount: order.totalAmount,
        expiresAt: order.expiresAt.toISOString(),
        paidAt: order.paidAt ? order.paidAt.toISOString() : null,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/orders/[orderCode]/status] Failed:", error);
    return NextResponse.json(
      { error: "Gagal memeriksa status pesanan." },
      { status: 500 }
    );
  }
}
