import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { createOrderSchema, normalizeWhatsApp } from "@/lib/schemas/order";

export const dynamic = "force-dynamic";

function generateOrderNumber(): string {
  const now = new Date();
  const y = now.getUTCFullYear().toString().slice(-2);
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `YIH-${y}${m}${d}-${rand}`;
}

function hashToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `orders:create:${ip}`,
    limit: 10,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak permintaan pemesanan. Silakan tunggu sebentar sebelum mencoba lagi.",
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
      { error: "Format data permintaan tidak valid (JSON)." },
      { status: 400 }
    );
  }

  const parsed = createOrderSchema.safeParse(body);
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
        error: "Mohon periksa kembali data pemesanan Anda.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const normalizedCountry =
    data.countryCode === "OTHER" ? "XX" : data.countryCode.slice(0, 2);
  const normalizedWhatsApp = normalizeWhatsApp(
    data.whatsapp,
    data.countryCode === "OTHER" ? "OTHER" : data.countryCode
  );
  const normalizedDomain =
    data.domainMode === "EXISTING" && data.domainName ? data.domainName : null;

  try {
    // 1. Idempotency check: prevent duplicate order creation on retries/double-submit
    const existingOrder = await prisma.order.findUnique({
      where: { idempotencyKey: data.idempotencyKey },
      include: {
        plan: { select: { id: true, name: true, priceIdr: true } },
      },
    });

    if (existingOrder) {
      return NextResponse.json(
        {
          order: {
            orderNumber: existingOrder.orderNumber,
            status: existingOrder.status,
            plan: existingOrder.plan,
            domainMode: existingOrder.domainMode,
            domainName: existingOrder.domainName,
            websiteName: existingOrder.websiteName,
            hostingUsername: existingOrder.hostingUsername,
            durationMonths: existingOrder.durationMonths,
            subtotalIdr: existingOrder.subtotalIdr,
            additionalFeeIdr: existingOrder.additionalFeeIdr,
            totalIdr: existingOrder.totalIdr,
            createdAt: existingOrder.createdAt,
          },
          duplicate: true,
        },
        { status: 200 }
      );
    }

    // 2. Fetch official plan from database (never trust frontend price)
    const officialPlan = await prisma.hostingPlan.findUnique({
      where: { id: data.planId },
    });

    if (!officialPlan) {
      return NextResponse.json(
        { error: "Paket hosting yang dipilih tidak ditemukan." },
        { status: 404 }
      );
    }

    if (!officialPlan.isActive) {
      return NextResponse.json(
        { error: "Paket hosting yang dipilih saat ini sudah tidak aktif." },
        { status: 409 }
      );
    }

    const subtotalIdr = officialPlan.priceIdr;
    const additionalFeeIdr = 0;
    const totalIdr = subtotalIdr + additionalFeeIdr;
    const now = new Date();
    const orderNumber = generateOrderNumber();
    const accessToken = crypto.randomBytes(24).toString("hex");
    const accessTokenHash = hashToken(accessToken);

    // 3. Atomic transaction: upsert customer + create order + write order_log
    const createdOrder = await prisma.$transaction(async (tx) => {
      const customer = await tx.customer.upsert({
        where: { email: data.email },
        update: {
          fullName: data.fullName,
          whatsapp: normalizedWhatsApp,
          countryCode: normalizedCountry,
        },
        create: {
          fullName: data.fullName,
          email: data.email,
          whatsapp: normalizedWhatsApp,
          countryCode: normalizedCountry,
        },
      });

      const order = await tx.order.create({
        data: {
          orderNumber,
          idempotencyKey: data.idempotencyKey,
          accessTokenHash,
          customerId: customer.id,
          planId: officialPlan.id,
          domainMode: data.domainMode,
          domainName: normalizedDomain,
          websiteName: data.websiteName,
          hostingUsername: data.hostingUsername,
          appType: data.appType,
          durationMonths: null,
          subtotalIdr,
          additionalFeeIdr,
          totalIdr,
          status: "PENDING_PAYMENT",
          acceptedTermsAt: now,
          acceptedPrivacyAt: now,
        },
        include: {
          plan: { select: { id: true, name: true, priceIdr: true } },
        },
      });

      await tx.orderLog.create({
        data: {
          orderId: order.id,
          eventType: "ORDER_CREATED",
          previousStatus: null,
          nextStatus: "PENDING_PAYMENT",
          metadata: {
            planId: officialPlan.id,
            domainMode: data.domainMode,
            appType: data.appType,
            totalIdr,
          },
        },
      });

      return order;
    });

    return NextResponse.json(
      {
        order: {
          orderNumber: createdOrder.orderNumber,
          status: createdOrder.status,
          plan: createdOrder.plan,
          domainMode: createdOrder.domainMode,
          domainName: createdOrder.domainName,
          websiteName: createdOrder.websiteName,
          hostingUsername: createdOrder.hostingUsername,
          durationMonths: createdOrder.durationMonths,
          subtotalIdr: createdOrder.subtotalIdr,
          additionalFeeIdr: createdOrder.additionalFeeIdr,
          totalIdr: createdOrder.totalIdr,
          createdAt: createdOrder.createdAt,
        },
        accessToken,
        duplicate: false,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return NextResponse.json(
          {
            error:
              "Pesanan dengan kunci permintaan yang sama sudah tercatat. Silakan periksa status pesanan Anda.",
          },
          { status: 409 }
        );
      }
      if (error.code === "P2021" || error.code === "P2022") {
        console.error("[POST /api/orders] Schema migration missing", {
          code: error.code,
        });
        return NextResponse.json(
          {
            error:
              "Struktur database belum siap. Mohon hubungi tim teknis YiHosting.",
          },
          { status: 503 }
        );
      }
    }

    const isInitError =
      error instanceof Prisma.PrismaClientInitializationError ||
      error instanceof Prisma.PrismaClientRustPanicError;

    console.error("[POST /api/orders] Order creation failed", {
      code:
        error instanceof Prisma.PrismaClientKnownRequestError
          ? error.code
          : isInitError
            ? "DB_UNAVAILABLE"
            : "UNKNOWN",
    });

    return NextResponse.json(
      {
        error: isInitError
          ? "Database pemesanan sedang tidak dapat dihubungi. Pesanan Anda belum disimpan, silakan coba kembali nanti."
          : "Terjadi kesalahan saat menyimpan pesanan. Silakan coba beberapa saat lagi.",
      },
      { status: isInitError ? 503 : 500 }
    );
  }
}
