import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import {
  getPackagePricingBreakdown,
  HOSTING_PACKAGES,
} from "@/config/packages";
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
  const pricing = getPackagePricingBreakdown(data.packageSlug, data.billingCycle);
  const basePrice = pricing.finalTotal;
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 10 * 60 * 1000);

  if (data.domainType === "subdomain") {
    const precheck = await checkSubdomainAvailability(data.domainInput);
    if (!precheck.available) {
      const existingSameUser = await prisma.yipanelOrder.findFirst({
        where: {
          customerEmail: sessionEmail,
          domainName: data.domainName,
          paymentStatus: "UNPAID",
          expiresAt: { gt: now },
        },
        select: {
          orderCode: true,
          domainName: true,
          totalAmount: true,
          expiresAt: true,
          paymentStatus: true,
        },
      });

      if (existingSameUser) {
        return NextResponse.json(
          {
            orderCode: existingSameUser.orderCode,
            domainName: existingSameUser.domainName,
            totalAmount: existingSameUser.totalAmount,
            expiresAt: existingSameUser.expiresAt.toISOString(),
            paymentStatus: existingSameUser.paymentStatus,
            reused: true,
          },
          { status: 200 }
        );
      }

      return NextResponse.json(
        {
          error: precheck.error,
          fieldErrors: { domainInput: precheck.error },
        },
        { status: precheck.status === 400 ? 400 : 409 }
      );
    }
  }

  const lockKey = `yihosting_order_${sessionEmail}`;

  try {
    const result = await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT GET_LOCK(${lockKey}, 5)`;

      try {
        await tx.yipanelOrder.updateMany({
          where: {
            customerEmail: sessionEmail,
            paymentStatus: "UNPAID",
            expiresAt: { lte: now },
          },
          data: { paymentStatus: "EXPIRED" },
        });

        const activeUnpaid = await tx.yipanelOrder.findFirst({
          where: {
            customerEmail: sessionEmail,
            paymentStatus: "UNPAID",
            expiresAt: { gt: now },
          },
          orderBy: { createdAt: "desc" },
          select: {
            orderCode: true,
            domainName: true,
            totalAmount: true,
            expiresAt: true,
            paymentStatus: true,
          },
        });

        if (activeUnpaid) {
          if (activeUnpaid.domainName === data.domainName) {
            return { kind: "reused" as const, order: activeUnpaid };
          }
          return {
            kind: "active_conflict" as const,
            activeOrderCode: activeUnpaid.orderCode,
          };
        }

        const domainTaken = await tx.yipanelOrder.findFirst({
          where: {
            domainName: data.domainName,
            OR: [
              { paymentStatus: "PAID" },
              {
                paymentStatus: "UNPAID",
                expiresAt: { gt: now },
              },
            ],
          },
          select: { id: true },
        });

        if (domainTaken) {
          return { kind: "domain_taken" as const };
        }

        let uniqueCode: number | null = null;
        let totalAmount = 0;

        for (let attempt = 0; attempt < MAX_UNIQUE_CODE_ATTEMPTS; attempt++) {
          const candidateCode = randomUniqueCode();
          const candidateTotal = basePrice + candidateCode;

          const collision = await tx.yipanelOrder.findFirst({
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
          return { kind: "busy" as const };
        }

        let orderCode = generateOrderCode();
        for (let i = 0; i < 5; i++) {
          const exists = await tx.yipanelOrder.findUnique({
            where: { orderCode },
            select: { id: true },
          });
          if (!exists) break;
          orderCode = generateOrderCode();
        }

        const created = await tx.yipanelOrder.create({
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

        return { kind: "created" as const, order: created };
      } finally {
        await tx.$queryRaw`SELECT RELEASE_LOCK(${lockKey})`;
      }
    });

    if (result.kind === "reused") {
      return NextResponse.json(
        {
          orderCode: result.order.orderCode,
          domainName: result.order.domainName,
          totalAmount: result.order.totalAmount,
          expiresAt: result.order.expiresAt.toISOString(),
          paymentStatus: result.order.paymentStatus,
          reused: true,
        },
        { status: 200 }
      );
    }

    if (result.kind === "active_conflict") {
      return NextResponse.json(
        {
          error:
            "Anda masih memiliki tagihan aktif yang belum dibayar. Selesaikan atau batalkan tagihan lama terlebih dahulu.",
          activeOrderCode: result.activeOrderCode,
        },
        { status: 409 }
      );
    }

    if (result.kind === "domain_taken") {
      const message = "Domain atau subdomain ini sudah terdaftar.";
      return NextResponse.json(
        {
          error: message,
          fieldErrors: { domainInput: message },
        },
        { status: 409 }
      );
    }

    if (result.kind === "busy") {
      return NextResponse.json(
        {
          error:
            "Sistem sedang sibuk memproses kode unik pembayaran. Silakan coba beberapa saat lagi.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        orderCode: result.order.orderCode,
        domainName: result.order.domainName,
        totalAmount: result.order.totalAmount,
        expiresAt: result.order.expiresAt.toISOString(),
        paymentStatus: result.order.paymentStatus,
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
