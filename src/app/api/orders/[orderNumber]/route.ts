import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const ORDER_NUMBER_REGEX = /^YIH-\d{6}-[A-F0-9]{6}$/;

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, "hex"), Buffer.from(b, "hex"));
}

export async function GET(
  request: Request,
  context: { params: Promise<{ orderNumber: string }> }
) {
  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `orders:read:${ip}`,
    limit: 30,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Silakan coba lagi nanti." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const { orderNumber } = await context.params;
  const cleanOrderNumber = orderNumber.trim().toUpperCase();

  if (!ORDER_NUMBER_REGEX.test(cleanOrderNumber)) {
    return NextResponse.json(
      { error: "Format nomor pesanan tidak valid." },
      { status: 400 }
    );
  }

  const url = new URL(request.url);
  const token =
    request.headers.get("x-order-token")?.trim() ||
    url.searchParams.get("token")?.trim() ||
    "";

  if (!token || token.length < 32) {
    return NextResponse.json(
      { error: "Token akses pesanan diperlukan untuk melihat detail pesanan." },
      { status: 401 }
    );
  }

  try {
    const order = await prisma.order.findUnique({
      where: { orderNumber: cleanOrderNumber },
      select: {
        orderNumber: true,
        accessTokenHash: true,
        status: true,
        domainMode: true,
        domainName: true,
        websiteName: true,
        hostingUsername: true,
        durationMonths: true,
        subtotalIdr: true,
        additionalFeeIdr: true,
        totalIdr: true,
        createdAt: true,
        updatedAt: true,
        plan: {
          select: {
            id: true,
            name: true,
            priceIdr: true,
          },
        },
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan atau token tidak sesuai." },
        { status: 404 }
      );
    }

    const incomingHash = hashToken(token);
    if (!timingSafeEqualHex(incomingHash, order.accessTokenHash)) {
      return NextResponse.json(
        { error: "Pesanan tidak ditemukan atau token tidak sesuai." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        order: {
          orderNumber: order.orderNumber,
          status: order.status,
          plan: order.plan,
          domainMode: order.domainMode,
          domainName: order.domainName,
          websiteName: order.websiteName,
          hostingUsername: order.hostingUsername,
          durationMonths: order.durationMonths,
          subtotalIdr: order.subtotalIdr,
          additionalFeeIdr: order.additionalFeeIdr,
          totalIdr: order.totalIdr,
          createdAt: order.createdAt,
          updatedAt: order.updatedAt,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    const isInitError =
      error instanceof Prisma.PrismaClientInitializationError ||
      error instanceof Prisma.PrismaClientRustPanicError;

    console.error("[GET /api/orders/[orderNumber]] Query failed", {
      code:
        error instanceof Prisma.PrismaClientKnownRequestError
          ? error.code
          : isInitError
            ? "DB_UNAVAILABLE"
            : "UNKNOWN",
    });

    return NextResponse.json(
      {
        error:
          "Layanan database sedang tidak tersedia. Silakan coba beberapa saat lagi.",
      },
      { status: isInitError ? 503 : 500 }
    );
  }
}
