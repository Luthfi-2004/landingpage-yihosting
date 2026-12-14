import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { HOSTING_PACKAGES, type PackageSlug } from "@/config/packages";
import { authOptions } from "@/lib/auth";
import { generateOrderCode } from "@/lib/order-code";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { renewOrderSchema } from "@/lib/validations";

export const dynamic = "force-dynamic";

const MAX_UNIQUE_CODE_ATTEMPTS = 30;

function randomUniqueCode(): number {
  return Math.floor(1 + Math.random() * 499);
}

export async function POST(request: Request) {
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
    key: `orders:renew:${ip}`,
    limit: 10,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan perpanjangan. Coba sebentar lagi." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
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

  const parsed = renewOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Kode order tidak valid." },
      { status: 400 }
    );
  }

  const now = new Date();
  const expiresAt = new Date(now.getTime() + 10 * 60 * 1000);

  try {
    const targetOrder = await prisma.yipanelOrder.findUnique({
      where: { orderCode: parsed.data.orderCode },
    });

    if (!targetOrder) {
      return NextResponse.json(
        { error: "Layanan tidak ditemukan." },
        { status: 404 }
      );
    }

    if (targetOrder.customerEmail.trim().toLowerCase() !== sessionEmail) {
      return NextResponse.json(
        { error: "Anda tidak memiliki akses ke layanan ini." },
        { status: 403 }
      );
    }

    if (targetOrder.paymentStatus !== "PAID") {
      return NextResponse.json(
        { error: "Hanya layanan berstatus LUNAS yang dapat diperpanjang." },
        { status: 409 }
      );
    }

    const rootOrderCode =
      targetOrder.parentOrderCode ?? targetOrder.orderCode;

    await prisma.yipanelOrder.updateMany({
      where: {
        customerEmail: sessionEmail,
        paymentStatus: "UNPAID",
        expiresAt: { lte: now },
      },
      data: { paymentStatus: "EXPIRED" },
    });

    const activeUnpaid = await prisma.yipanelOrder.findFirst({
      where: {
        customerEmail: sessionEmail,
        paymentStatus: "UNPAID",
        expiresAt: { gt: now },
      },
      orderBy: { createdAt: "desc" },
      select: {
        orderCode: true,
        orderType: true,
        parentOrderCode: true,
      },
    });

    if (activeUnpaid) {
      const sameServiceRenewal =
        activeUnpaid.orderType === "RENEWAL" &&
        activeUnpaid.parentOrderCode === rootOrderCode;

      if (sameServiceRenewal) {
        return NextResponse.json(
          {
            orderCode: activeUnpaid.orderCode,
            orderType: "RENEWAL",
            reused: true,
          },
          { status: 200 }
        );
      }

      return NextResponse.json(
        {
          error:
            "Anda masih memiliki tagihan aktif yang belum dibayar. Selesaikan atau batalkan tagihan tersebut terlebih dahulu.",
          activeOrderCode: activeUnpaid.orderCode,
        },
        { status: 409 }
      );
    }

    const pkg = HOSTING_PACKAGES[targetOrder.packageSlug as PackageSlug];
    const basePrice = pkg
      ? pkg.prices[targetOrder.billingCycle]
      : targetOrder.basePrice;

    let uniqueCode: number | null = null;
    let totalAmount = 0;

    for (let attempt = 0; attempt < MAX_UNIQUE_CODE_ATTEMPTS; attempt++) {
      const candidateCode = randomUniqueCode();
      const candidateTotal = basePrice + candidateCode;

      const collision = await prisma.yipanelOrder.findFirst({
        where: {
          totalAmount: candidateTotal,
          paymentStatus: "UNPAID",
          expiresAt: { gt: now },
        },
        select: { id: true },
      });

      if (!collision) {
        uniqueCode = candidateCode;
        totalAmount = candidateTotal;
        break;
      }
    }

    if (uniqueCode === null) {
      return NextResponse.json(
        {
          error:
            "Sistem sedang sibuk memproses kode unik pembayaran. Coba sebentar lagi.",
        },
        { status: 503 }
      );
    }

    let orderCode = generateOrderCode();
    for (let i = 0; i < 5; i++) {
      const exists = await prisma.yipanelOrder.findUnique({
        where: { orderCode },
        select: { id: true },
      });
      if (!exists) break;
      orderCode = generateOrderCode();
    }

    const created = await prisma.yipanelOrder.create({
      data: {
        orderCode,
        orderType: "RENEWAL",
        parentOrderCode: rootOrderCode,
        customerName: targetOrder.customerName,
        customerEmail: sessionEmail,
        customerWa: targetOrder.customerWa,
        domainName: targetOrder.domainName,
        packageSlug: pkg ? pkg.slug : targetOrder.packageSlug,
        packageName: pkg ? pkg.name : targetOrder.packageName,
        billingCycle: targetOrder.billingCycle,
        basePrice,
        uniqueCode,
        totalAmount,
        paymentStatus: "UNPAID",
        createdAt: now,
        expiresAt,
      },
      select: {
        orderCode: true,
        orderType: true,
        totalAmount: true,
        expiresAt: true,
      },
    });

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error("[POST /api/orders/renew] Failed:", error);
    return NextResponse.json(
      { error: "Gagal membuat tagihan perpanjangan." },
      { status: 500 }
    );
  }
}
