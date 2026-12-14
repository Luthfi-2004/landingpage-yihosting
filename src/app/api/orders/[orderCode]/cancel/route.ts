import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const ORDER_CODE_PATTERN = /^YI-[A-Z0-9]{6,17}$/;

export async function POST(
  request: Request,
  context: { params: Promise<{ orderCode: string }> }
) {
  const session = await getServerSession(authOptions);
  const sessionEmail = session?.user?.email?.trim().toLowerCase() ?? "";

  if (!sessionEmail) {
    return NextResponse.json(
      { error: "Silakan masuk dengan akun Google terlebih dahulu." },
      { status: 401 }
    );
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `orders:cancel:${ip}`,
    limit: 10,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan pembatalan. Coba lagi sebentar." },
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
    const existing = await prisma.yipanelOrder.findUnique({
      where: { orderCode },
      select: {
        id: true,
        orderCode: true,
        customerEmail: true,
        paymentStatus: true,
        expiresAt: true,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan." },
        { status: 404 }
      );
    }

    if (existing.customerEmail.trim().toLowerCase() !== sessionEmail) {
      return NextResponse.json(
        { error: "Anda tidak memiliki akses untuk membatalkan pesanan ini." },
        { status: 403 }
      );
    }

    const now = new Date();
    if (existing.paymentStatus === "UNPAID" && existing.expiresAt <= now) {
      await prisma.yipanelOrder.updateMany({
        where: { id: existing.id, paymentStatus: "UNPAID" },
        data: { paymentStatus: "EXPIRED" },
      });

      return NextResponse.json(
        {
          error: "Tagihan sudah kedaluwarsa.",
          paymentStatus: "EXPIRED",
        },
        { status: 409 }
      );
    }

    if (existing.paymentStatus !== "UNPAID") {
      return NextResponse.json(
        {
          error: `Tagihan berstatus ${existing.paymentStatus} tidak dapat dibatalkan.`,
          paymentStatus: existing.paymentStatus,
        },
        { status: 409 }
      );
    }

    const updated = await prisma.yipanelOrder.updateMany({
      where: {
        id: existing.id,
        customerEmail: existing.customerEmail,
        paymentStatus: "UNPAID",
        expiresAt: { gt: now },
      },
      data: { paymentStatus: "CANCELLED" },
    });

    if (updated.count === 0) {
      const latest = await prisma.yipanelOrder.findUnique({
        where: { id: existing.id },
        select: { paymentStatus: true },
      });

      return NextResponse.json(
        {
          error: "Status tagihan sudah berubah.",
          paymentStatus: latest?.paymentStatus ?? existing.paymentStatus,
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        orderCode: existing.orderCode,
        paymentStatus: "CANCELLED",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[POST /api/orders/[orderCode]/cancel] Failed:", error);
    return NextResponse.json(
      { error: "Gagal membatalkan tagihan." },
      { status: 500 }
    );
  }
}
