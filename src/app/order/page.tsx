import type { Metadata } from "next";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { ReceiptText } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import {
  OrderFormClient,
  type ActiveUnpaidOrderSummary,
} from "@/components/OrderFormClient";
import {
  resolveBillingCycle,
  resolvePackageSlug,
} from "@/config/packages";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pesan Hosting Yipanel",
  description:
    "Formulir pemesanan hosting Yihosting dengan kontrol panel server Yipanel.",
};

interface OrderPageProps {
  searchParams: Promise<{ paket?: string; siklus?: string }>;
}

export default async function OrderPage({ searchParams }: OrderPageProps) {
  const params = await searchParams;
  const session = await getServerSession(authOptions);
  const sessionEmail = session?.user?.email?.trim().toLowerCase() ?? "";

  const initialPackageSlug = resolvePackageSlug(params.paket);
  const initialBillingCycle = resolveBillingCycle(params.siklus);
  let initialActiveUnpaidOrder: ActiveUnpaidOrderSummary | null = null;

  if (sessionEmail) {
    const now = new Date();

    await prisma.yipanelOrder.updateMany({
      where: {
        customerEmail: sessionEmail,
        paymentStatus: "UNPAID",
        expiresAt: { lte: now },
      },
      data: { paymentStatus: "EXPIRED" },
    });

    const activeOrder = await prisma.yipanelOrder.findFirst({
      where: {
        customerEmail: sessionEmail,
        paymentStatus: "UNPAID",
        expiresAt: { gt: now },
      },
      orderBy: { createdAt: "desc" },
      select: {
        orderCode: true,
        packageName: true,
        domainName: true,
        totalAmount: true,
        expiresAt: true,
      },
    });

    if (activeOrder) {
      initialActiveUnpaidOrder = {
        orderCode: activeOrder.orderCode,
        packageName: activeOrder.packageName,
        domainName: activeOrder.domainName,
        totalAmount: activeOrder.totalAmount,
        expiresAt: activeOrder.expiresAt.toISOString(),
      };
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <BrandMark />
            <span className="font-headline text-title-lg text-white">
              Yihosting
            </span>
          </Link>

          <Link
            href="/pesanan-saya"
            className="btn-liquid-glass inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-full font-label text-xs text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ReceiptText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pesanan Saya</span>
          </Link>
        </header>

        <h1 className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5">
          Pesan Hosting Yihosting
        </h1>

        <OrderFormClient
          initialPackageSlug={initialPackageSlug}
          initialBillingCycle={initialBillingCycle}
          sessionUser={{
            name: session?.user?.name?.trim() ?? "",
            email: sessionEmail,
          }}
          initialActiveUnpaidOrder={initialActiveUnpaidOrder}
        />
      </div>
    </div>
  );
}
