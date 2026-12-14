import { NextResponse } from "next/server";
import type { PaymentStatus, Prisma } from "@prisma/client";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import {
  getServiceLifecycleInfo,
  resolveEffectiveServiceExpiry,
} from "@/lib/service-expiry";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 20;
const ALLOWED_STATUSES = new Set<PaymentStatus>([
  "UNPAID",
  "PAID",
  "EXPIRED",
  "CANCELLED",
]);

function toJakartaDateKey(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const statusParam = (searchParams.get("status") ?? "ALL").toUpperCase();
  const query = (searchParams.get("q") ?? "").trim();
  const pageRaw = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const page = Number.isFinite(pageRaw) && pageRaw > 0 ? pageRaw : 1;
  const limitRaw = Number.parseInt(searchParams.get("limit") ?? "", 10);
  const pageSize =
    Number.isFinite(limitRaw) && limitRaw > 0
      ? Math.min(limitRaw, 1000)
      : PAGE_SIZE;

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 29 * 24 * 60 * 60 * 1000);

  try {
    await prisma.yipanelOrder.updateMany({
      where: {
        paymentStatus: "UNPAID",
        expiresAt: { lte: now },
      },
      data: {
        paymentStatus: "EXPIRED",
      },
    });

    const where: Prisma.YipanelOrderWhereInput = {};
    if (
      statusParam !== "ALL" &&
      ALLOWED_STATUSES.has(statusParam as PaymentStatus)
    ) {
      where.paymentStatus = statusParam as PaymentStatus;
    }

    if (query) {
      where.OR = [
        { orderCode: { contains: query } },
        { customerName: { contains: query } },
        { customerEmail: { contains: query.toLowerCase() } },
        { domainName: { contains: query.toLowerCase() } },
      ];
    }

    const [
      total,
      orders,
      paidAgg,
      unpaidCount,
      closedCount,
      recentOrders,
    ] = await Promise.all([
      prisma.yipanelOrder.count({ where }),
      prisma.yipanelOrder.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.yipanelOrder.aggregate({
        where: { paymentStatus: "PAID" },
        _sum: { totalAmount: true },
        _count: { id: true },
      }),
      prisma.yipanelOrder.count({ where: { paymentStatus: "UNPAID" } }),
      prisma.yipanelOrder.count({
        where: { paymentStatus: { in: ["EXPIRED", "CANCELLED"] } },
      }),
      prisma.yipanelOrder.findMany({
        where: { createdAt: { gte: thirtyDaysAgo } },
        select: { createdAt: true, paymentStatus: true },
      }),
    ]);

    const enrichedOrders = orders.map((order) => {
      const effectiveExpiry = resolveEffectiveServiceExpiry(order);
      const lifecycle =
        order.paymentStatus === "PAID"
          ? getServiceLifecycleInfo(effectiveExpiry, now)
          : null;

      const displayStatus =
        order.paymentStatus !== "PAID"
          ? order.paymentStatus
          : lifecycle?.status === "SUSPENDED"
            ? "SUSPENDED"
            : "PAID";

      return {
        ...order,
        serviceExpiresAt: effectiveExpiry
          ? effectiveExpiry.toISOString()
          : null,
        serviceLifecycle: lifecycle ? lifecycle.status : null,
        displayStatus,
      };
    });

    const buckets = new Map<string, { totalOrders: number; paidOrders: number }>();
    for (let offset = 29; offset >= 0; offset--) {
      const day = new Date(now.getTime() - offset * 24 * 60 * 60 * 1000);
      buckets.set(toJakartaDateKey(day), { totalOrders: 0, paidOrders: 0 });
    }

    for (const row of recentOrders) {
      const key = toJakartaDateKey(row.createdAt);
      const bucket = buckets.get(key);
      if (bucket) {
        bucket.totalOrders += 1;
        if (row.paymentStatus === "PAID") {
          bucket.paidOrders += 1;
        }
      }
    }

    const dailySeries = Array.from(buckets.entries()).map(([date, counts]) => ({
      date,
      totalOrders: counts.totalOrders,
      paidOrders: counts.paidOrders,
    }));

    return NextResponse.json(
      {
        orders: enrichedOrders,
        total,
        page,
        pageSize,
        totalPages: Math.max(1, Math.ceil(total / pageSize)),
        stats: {
          paidRevenue: paidAgg._sum.totalAmount ?? 0,
          paidCount: paidAgg._count.id ?? 0,
          unpaidCount,
          closedCount,
        },
        dailySeries,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/admin/orders] Failed to fetch orders:", error);
    return NextResponse.json(
      { error: "Gagal mengambil daftar pesanan dari database." },
      { status: 500 }
    );
  }
}
