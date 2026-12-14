import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ReceiptText } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { InvoiceStepperClient } from "@/components/InvoiceStepperClient";
import { InvoiceAccessDeniedCard } from "@/components/invoice/InvoiceAccessDeniedCard";
import { InvoiceClosedCard } from "@/components/invoice/InvoiceClosedCard";
import { InvoiceOrderDetailsAside } from "@/components/invoice/InvoiceOrderDetailsAside";
import { InvoiceStatusHeader } from "@/components/invoice/InvoiceStatusHeader";
import { getAuthorizedInvoice } from "@/lib/invoice-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tagihan Pembayaran",
  description: "Rincian tagihan pembayaran hosting Yihosting.",
};

interface InvoicePageProps {
  params: Promise<{ orderCode: string }>;
}

export default async function InvoicePage({ params }: InvoicePageProps) {
  const { orderCode } = await params;
  const result = await getAuthorizedInvoice(orderCode);

  if (result.status === "unauthenticated") {
    redirect(
      `/login?callbackUrl=${encodeURIComponent(`/invoice/${orderCode}`)}`
    );
  }

  if (result.status === "not_found") {
    notFound();
  }

  if (result.status === "forbidden") {
    return <InvoiceAccessDeniedCard />;
  }

  const invoice = result.data;

  return (
    <div className="min-h-screen bg-[#050505] text-white px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
      <div className="max-w-5xl mx-auto flex flex-col gap-6 sm:gap-8">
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
            className="btn-liquid-glass inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full font-label text-label-md text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ReceiptText
              className="w-4 h-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>Pesanan Saya</span>
          </Link>
        </header>

        {invoice.isClosedOrder &&
        (invoice.paymentStatus === "CANCELLED" ||
          invoice.paymentStatus === "EXPIRED") ? (
          <InvoiceClosedCard
            orderCode={invoice.orderCode}
            paymentStatus={invoice.paymentStatus}
            packageName={invoice.packageName}
            packageSlug={invoice.packageSlug}
            domainName={invoice.domainName}
          />
        ) : (
          <>
            <InvoiceStatusHeader
              orderCode={invoice.orderCode}
              paymentStatus={invoice.paymentStatus}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <InvoiceStepperClient
                  orderCode={invoice.orderCode}
                  paymentStatus={invoice.paymentStatus}
                  totalAmount={invoice.totalAmount}
                  uniqueCode={invoice.uniqueCode}
                  leadingAmount={invoice.leadingAmount}
                  uniqueDigits={invoice.uniqueDigits}
                  expiresAtIso={invoice.expiresAtIso}
                  paidAtFormatted={invoice.paidAtFormatted}
                  waConfirmUrl={invoice.waConfirmUrl}
                  waFollowUpUrl={invoice.waFollowUpUrl}
                />
              </div>

              <InvoiceOrderDetailsAside invoice={invoice} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
