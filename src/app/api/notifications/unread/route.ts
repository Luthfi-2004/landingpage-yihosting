import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  getJakartaStartOfDay,
  getServiceLifecycleInfo,
  resolveEffectiveServiceExpiry,
} from "@/lib/service-expiry";

export const dynamic = "force-dynamic";

function formatShortDateId(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

function getJakartaDateKey(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export async function GET() {
  const session = await getServerSession(authOptions);
  const sessionEmail = session?.user?.email?.trim().toLowerCase() ?? "";

  if (!sessionEmail) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();

  try {
    const [paidOrders, activeUnpaidRenewals] = await Promise.all([
      prisma.yipanelOrder.findMany({
        where: {
          customerEmail: sessionEmail,
          paymentStatus: "PAID",
        },
        orderBy: [{ paidAt: "desc" }, { createdAt: "desc" }],
        select: {
          orderCode: true,
          parentOrderCode: true,
          domainName: true,
          packageName: true,
          paymentStatus: true,
          paidAt: true,
          serviceExpiresAt: true,
        },
      }),
      prisma.yipanelOrder.findMany({
        where: {
          customerEmail: sessionEmail,
          orderType: "RENEWAL",
          paymentStatus: "UNPAID",
          expiresAt: { gt: now },
        },
        select: { parentOrderCode: true },
      }),
    ]);

    const pendingRenewalRoots = new Set(
      activeUnpaidRenewals
        .map((item) => item.parentOrderCode)
        .filter((code): code is string => Boolean(code))
    );

    const latestOrderByServiceRoot = new Map<
      string,
      (typeof paidOrders)[number]
    >();
    const orderByCode = new Map<string, (typeof paidOrders)[number]>();

    for (const order of paidOrders) {
      orderByCode.set(order.orderCode, order);
      const rootCode = order.parentOrderCode ?? order.orderCode;
      if (!latestOrderByServiceRoot.has(rootCode)) {
        latestOrderByServiceRoot.set(rootCode, order);
      }
    }

    const startOfToday = getJakartaStartOfDay(now);
    const notifyDate = getJakartaDateKey(now);

    for (const [rootCode, serviceOrder] of latestOrderByServiceRoot.entries()) {
      if (pendingRenewalRoots.has(rootCode)) {
        continue;
      }

      const effectiveExpiry = resolveEffectiveServiceExpiry(serviceOrder);
      const lifecycle = getServiceLifecycleInfo(effectiveExpiry, now);
      if (
        !effectiveExpiry ||
        !lifecycle ||
        (lifecycle.status !== "EXPIRING_SOON" &&
          lifecycle.status !== "GRACE_PERIOD")
      ) {
        continue;
      }

      const alreadyNotifiedToday = await prisma.userNotification.findFirst({
        where: {
          userEmail: sessionEmail,
          orderCode: { in: [serviceOrder.orderCode, rootCode] },
          type: { in: ["RENEWAL_REMINDER", "EXPIRED_WARNING"] },
          OR: [{ notifyDate }, { createdAt: { gte: startOfToday } }],
        },
        select: { id: true },
      });

      if (alreadyNotifiedToday) {
        continue;
      }

      const dueDateText = formatShortDateId(effectiveExpiry);

      try {
        if (lifecycle.status === "GRACE_PERIOD") {
          await prisma.userNotification.create({
            data: {
              userEmail: sessionEmail,
              orderCode: serviceOrder.orderCode,
              type: "EXPIRED_WARNING",
              notifyDate,
              title: "Masa Tenggang Layanan Hosting",
              message: `Layanan ${serviceOrder.domainName} (${serviceOrder.packageName}) melewati jatuh tempo ${dueDateText}. Tersisa ${lifecycle.graceDaysLeft} hari masa tenggang sebelum panel dinonaktifkan.`,
              isRead: false,
            },
          });
        } else {
          const remainingLabel =
            lifecycle.remainingDays === 0
              ? "berakhir hari ini"
              : `tersisa ${lifecycle.remainingDays} hari`;

          await prisma.userNotification.create({
            data: {
              userEmail: sessionEmail,
              orderCode: serviceOrder.orderCode,
              type: "RENEWAL_REMINDER",
              notifyDate,
              title: "Pengingat Perpanjangan Hosting",
              message: `Masa aktif ${serviceOrder.domainName} (${serviceOrder.packageName}) ${remainingLabel} (jatuh tempo ${dueDateText}).`,
              isRead: false,
            },
          });
        }
      } catch (createError) {
        if (
          createError instanceof Prisma.PrismaClientKnownRequestError &&
          createError.code === "P2002"
        ) {
          continue;
        }
        throw createError;
      }
    }

    const unread = await prisma.userNotification.findMany({
      where: {
        userEmail: sessionEmail,
        isRead: false,
        type: { in: ["RENEWAL_REMINDER", "EXPIRED_WARNING"] },
      },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        orderCode: true,
        type: true,
        title: true,
        message: true,
        createdAt: true,
      },
    });

    const enrichedNotifications = unread
      .map((item) => {
        const matchedOrder = orderByCode.get(item.orderCode);
        const rootCode =
          matchedOrder?.parentOrderCode ?? matchedOrder?.orderCode ?? item.orderCode;
        const latestOrder =
          latestOrderByServiceRoot.get(rootCode) ?? matchedOrder ?? null;
        const effectiveExpiry = latestOrder
          ? resolveEffectiveServiceExpiry(latestOrder)
          : null;
        const lifecycle = getServiceLifecycleInfo(effectiveExpiry, now);

        if (
          pendingRenewalRoots.has(rootCode) ||
          !lifecycle ||
          (lifecycle.status !== "EXPIRING_SOON" &&
            lifecycle.status !== "GRACE_PERIOD")
        ) {
          return null;
        }

        return {
          id: item.id,
          orderCode: latestOrder?.orderCode ?? item.orderCode,
          type:
            lifecycle.status === "GRACE_PERIOD"
              ? ("EXPIRED_WARNING" as const)
              : ("RENEWAL_REMINDER" as const),
          title: item.title,
          message: item.message,
          createdAt: item.createdAt.toISOString(),
          domainName: latestOrder?.domainName ?? null,
          packageName: latestOrder?.packageName ?? null,
          serviceExpiresAt: effectiveExpiry
            ? effectiveExpiry.toISOString()
            : null,
          lifecycleStatus: lifecycle.status,
          remainingDays: lifecycle.remainingDays,
          graceDaysLeft: lifecycle.graceDaysLeft,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    return NextResponse.json(
      { notifications: enrichedNotifications },
      { status: 200 }
    );
  } catch (error) {
    console.error("[GET /api/notifications/unread] Failed:", error);
    return NextResponse.json(
      { error: "Gagal mengambil notifikasi." },
      { status: 500 }
    );
  }
}
