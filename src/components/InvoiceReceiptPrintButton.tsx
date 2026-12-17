"use client";

import { useMemo } from "react";
import { Printer } from "lucide-react";
import {
  useReceiptPrint,
  type Order,
  type PrintOptions,
} from "react-pos-engine";
import { toast } from "sonner";
import {
  getBillingCycleLabel,
  type BillingCycleKey,
} from "@/config/packages";
import { formatRupiah } from "@/lib/utils";

export interface ReceiptOrderPayload {
  orderCode: string;
  paidAtMs: number;
  paidAtFormatted: string | null;
  packageName: string;
  billingCycle: BillingCycleKey;
  domainName: string;
  basePrice: number;
  uniqueCode: number;
  totalAmount: number;
  customerName: string;
  customerEmail: string;
  customerWa: string;
}

interface InvoiceReceiptPrintButtonProps {
  receipt: ReceiptOrderPayload;
}

function sanitizeRupiahPrintDocument(root: HTMLElement | null) {
  if (!root) return;
  const walker = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  let current = walker.nextNode();
  while (current) {
    textNodes.push(current as Text);
    current = walker.nextNode();
  }

  for (const textNode of textNodes) {
    const raw = textNode.nodeValue;
    if (!raw || !raw.includes("$")) continue;
    textNode.nodeValue = raw.replace(/\$(\d+)\.00/g, (_match, digits: string) =>
      formatRupiah(Number(digits))
    );
  }
}

export function InvoiceReceiptPrintButton({
  receipt,
}: InvoiceReceiptPrintButtonProps) {
  const cycleLabel = getBillingCycleLabel(receipt.billingCycle);

  // react-pos-engine divides numeric money fields by 100 internally.
  const orderData = useMemo<Order>(
    () => ({
      id: receipt.orderCode,
      date: receipt.paidAtMs,
      items: [
        {
          name: `Hosting ${receipt.packageName} (${cycleLabel}) - ${receipt.domainName}`,
          price: receipt.basePrice * 100,
          quantity: 1,
        },
        {
          name: "Kode Unik QRIS",
          price: receipt.uniqueCode * 100,
          quantity: 1,
        },
      ],
      subtotal: receipt.totalAmount * 100,
      tax: 0,
      total: receipt.totalAmount * 100,
      customer: {
        name: receipt.customerName,
        address: `${receipt.domainName} | ${receipt.customerEmail}`,
        phone: receipt.customerWa,
        email: receipt.customerEmail,
      },
      customFields: [
        { key: "Domain", value: receipt.domainName },
        { key: "Paket", value: `${receipt.packageName} (${cycleLabel})` },
        { key: "Status", value: "LUNAS" },
        { key: "Mata Uang", value: "IDR" },
        ...(receipt.paidAtFormatted
          ? [{ key: "Waktu Konfirmasi", value: `${receipt.paidAtFormatted} WIB` }]
          : []),
      ],
      notes: `Pembayaran lunas QRIS (${formatRupiah(receipt.totalAmount)} IDR). Akses Yipanel diproses admin.`,
    }),
    [cycleLabel, receipt]
  );

  const printOptions = useMemo<PrintOptions>(
    () => ({
      layout: 4,
      alignment: "start",
      primaryColor: "#111111",
      textColor: "#111111",
      borderColor: "#D4D4D8",
      headerBgColor: "#FFFFFF",
      baseFontSize: 12,
      paperSize: "a4",
      fontFamily: "system-ui, -apple-system, sans-serif",
      logoUrl: "",
      headerText: "Yihosting",
      footerText: "Terima kasih telah menggunakan Yihosting.",
      sellerName: "Yihosting",
      showSignature: true,
      showTaxBreakdown: true,
      customCss: "",
    }),
    []
  );

  const { printReceipt } = useReceiptPrint(orderData, printOptions);

  const handlePrint = () => {
    const originalOpen = window.open;
    let printPopup: Window | null = null;

    window.open = (...args) => {
      printPopup = originalOpen.apply(window, args);
      return printPopup;
    };

    try {
      printReceipt();
      if (!printPopup) {
        toast.error("Izinkan pop-up untuk mencetak bukti pembayaran");
        return;
      }
      const targetWindow = printPopup as Window;
      sanitizeRupiahPrintDocument(targetWindow.document?.body ?? null);
    } finally {
      window.open = originalOpen;
    }
  };

  return (
    <button
      type="button"
      onClick={handlePrint}
      className="min-h-[44px] w-full px-4 rounded-xl border border-[#666666] bg-[#18181B] hover:bg-[#242428] text-white inline-flex items-center justify-center gap-2 font-label text-label-md whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <Printer className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>Bukti Pembayaran</span>
    </button>
  );
}
