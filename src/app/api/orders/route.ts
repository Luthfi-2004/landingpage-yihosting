import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { HOSTING_PACKAGES } from "@/config/packages";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { generateOrderCode } from "@/lib/order-code";
import { checkSubdomainAvailability } from "@/lib/subdomain-availability";
import { createOrderSchema } from "@/lib/validations";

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
    key: `orders:create:${ip}`,
    limit: 5,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak permintaan pembuatan order. Silakan coba lagi dalam beberapa saat.",
      },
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

  const rawPayload =
    body && typeof body === "object" && !Array.isArray(body)
      ? { ...(body as Record<string, unknown>), customerEmail: sessionEmail }
      : body;

  const parsed = createOrderSchema.safeParse(rawPayload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        error: "Data pemesanan tidak valid. Silakan periksa kembali isian Anda.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const selectedPackage = HOSTING_PACKAGES[data.packageSlug];
  const basePrice = selectedPackage.prices[data.billingCycle];
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 10 * 60 * 1000);

  try {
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
      select: { orderCode: true },
    });

    if (activeUnpaid) {
      return NextResponse.json(
        {
          error:
            "Anda masih memiliki tagihan aktif yang belum dibayar. Selesaikan atau batalkan tagihan lama terlebih dahulu.",
          activeOrderCode: activeUnpaid.orderCode,
        },
        { status: 409 }
      );
    }

    if (data.domainType === "subdomain") {
      const availability = await checkSubdomainAvailability(data.domainInput);
      if (!availability.available) {
        return NextResponse.json(
          {
            error: availability.error,
            fieldErrors: { domainInput: availability.error },
          },
          { status: availability.status === 400 ? 400 : 409 }
        );
      }
    }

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
            "Sistem sedang sibuk memproses kode unik pembayaran. Silakan coba beberapa saat lagi.",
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
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerWa: data.customerWa,
        domainName: data.domainName,
        packageSlug: selectedPackage.slug,
        packageName: selectedPackage.name,
        billingCycle: data.billingCycle,
        basePrice,
        uniqueCode,
        totalAmount,
        paymentStatus: "UNPAID",
        createdAt: now,
        expiresAt,
      },
      select: {
        orderCode: true,
        domainName: true,
        totalAmount: true,
        expiresAt: true,
        paymentStatus: true,
      },
    });

    return NextResponse.json(
      {
        orderCode: created.orderCode,
        domainName: created.domainName,
        totalAmount: created.totalAmount,
        expiresAt: created.expiresAt.toISOString(),
        paymentStatus: created.paymentStatus,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/orders] Failed to create order:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server saat menyimpan pesanan." },
      { status: 500 }
    );
  }
}
