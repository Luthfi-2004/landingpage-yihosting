export type PackageSlug = "starter" | "umkm" | "vps";
export type BillingCycleKey = "monthly" | "quarterly" | "semiannual" | "yearly";

export interface BillingCycleOption {
  key: BillingCycleKey;
  label: string;
  shortLabel: string;
  periodUnit: string;
  months: number;
  discountPercent: number;
  badge?: string;
  shortDiscountBadge?: string;
  highlightBadge?: string;
}

export const BILLING_CYCLES: BillingCycleOption[] = [
  {
    key: "monthly",
    label: "1 Bulan",
    shortLabel: "1 Bulan",
    periodUnit: "bulan",
    months: 1,
    discountPercent: 0,
  },
  {
    key: "quarterly",
    label: "3 Bulan",
    shortLabel: "3 Bulan",
    periodUnit: "3 bulan",
    months: 3,
    discountPercent: 6,
    badge: "Diskon 6%",
    shortDiscountBadge: "-6%",
  },
  {
    key: "semiannual",
    label: "6 Bulan",
    shortLabel: "6 Bulan",
    periodUnit: "6 bulan",
    months: 6,
    discountPercent: 13,
    badge: "Diskon 13%",
    shortDiscountBadge: "-13%",
  },
  {
    key: "yearly",
    label: "1 Tahun",
    shortLabel: "1 Tahun",
    periodUnit: "tahun",
    months: 12,
    discountPercent: 20,
    badge: "Diskon 20%",
    shortDiscountBadge: "-20%",
    highlightBadge: "Paling Hemat",
  },
];

export const BILLING_CYCLE_MAP: Record<BillingCycleKey, BillingCycleOption> = {
  monthly: BILLING_CYCLES[0],
  quarterly: BILLING_CYCLES[1],
  semiannual: BILLING_CYCLES[2],
  yearly: BILLING_CYCLES[3],
};

export function isValidBillingCycle(value: string): value is BillingCycleKey {
  return (
    value === "monthly" ||
    value === "quarterly" ||
    value === "semiannual" ||
    value === "yearly"
  );
}

export function resolveBillingCycle(value?: string | null): BillingCycleKey {
  if (value && isValidBillingCycle(value.toLowerCase())) {
    return value.toLowerCase() as BillingCycleKey;
  }
  return "yearly";
}

export function getBillingCycleLabel(cycle: BillingCycleKey): string {
  return BILLING_CYCLE_MAP[cycle]?.label ?? "1 Bulan";
}

export function getBillingCycleDurationDays(cycle: BillingCycleKey): number {
  const months = BILLING_CYCLE_MAP[cycle]?.months ?? 1;
  return months * 30;
}

export interface HostingPackageConfig {
  slug: PackageSlug;
  name: string;
  tag: string;
  audience: string;
  description: string;
  recommended?: boolean;
  monthlyPrice: number;
  quarterlyPrice: number;
  semiannualPrice: number;
  yearlyPrice: number;
  prices: Record<BillingCycleKey, number>;
  specs: string[];
}

export const HOSTING_PACKAGES: Record<PackageSlug, HostingPackageConfig> = {
  starter: {
    slug: "starter",
    name: "Starter Mahasiswa",
    tag: "Entry",
    audience: "Mahasiswa & Pemula",
    description:
      "Untuk portofolio, tugas kuliah, proyek akademik, dan website personal ringan.",
    monthlyPrice: 20000,
    quarterlyPrice: 56400,
    semiannualPrice: 104400,
    yearlyPrice: 192000,
    prices: {
      monthly: 20000,
      quarterly: 56400,
      semiannual: 104400,
      yearly: 192000,
    },
    specs: [
      "1 GB Disk SSD",
      "1 Website / Subdomain",
      "2 DB MariaDB + Web Terminal",
    ],
  },
  umkm: {
    slug: "umkm",
    name: "Bisnis UMKM",
    tag: "Populer",
    audience: "UMKM & Website Klien",
    description:
      "Ideal untuk website bisnis, company profile, toko online ringan, dan proyek klien.",
    recommended: true,
    monthlyPrice: 45000,
    quarterlyPrice: 126900,
    semiannualPrice: 234900,
    yearlyPrice: 432000,
    prices: {
      monthly: 45000,
      quarterly: 126900,
      semiannual: 234900,
      yearly: 432000,
    },
    specs: [
      "5 GB Disk SSD",
      "3 Domain + 5 DB MariaDB",
      "3 FTP Chroot + CS Prioritas",
    ],
  },
  vps: {
    slug: "vps",
    name: "Slot VPS (Tahap 3.0)",
    tag: "Opsional",
    audience: "Developer & Workload Khusus",
    description:
      "Container LXD terisolasi dengan akses root Linux dan dukungan custom port atau Docker.",
    monthlyPrice: 120000,
    quarterlyPrice: 338400,
    semiannualPrice: 626400,
    yearlyPrice: 1152000,
    prices: {
      monthly: 120000,
      quarterly: 338400,
      semiannual: 626400,
      yearly: 1152000,
    },
    specs: [
      "1 Core + 1 GB RAM LXD",
      "15 GB ZFS + Root Linux",
      "Custom Port / Docker Ready",
    ],
  },
};

export const PACKAGE_LIST: HostingPackageConfig[] = [
  HOSTING_PACKAGES.starter,
  HOSTING_PACKAGES.umkm,
  HOSTING_PACKAGES.vps,
];

export function isValidPackageSlug(value: string): value is PackageSlug {
  return value === "starter" || value === "umkm" || value === "vps";
}

export function resolvePackageSlug(value?: string | null): PackageSlug {
  if (value && isValidPackageSlug(value.toLowerCase())) {
    return value.toLowerCase() as PackageSlug;
  }
  return "starter";
}

export function getPackagePrice(
  slug: PackageSlug,
  cycle: BillingCycleKey
): number {
  return HOSTING_PACKAGES[slug].prices[cycle];
}

export function getPackageNormalPrice(
  slug: PackageSlug,
  cycle: BillingCycleKey
): number {
  const months = BILLING_CYCLE_MAP[cycle]?.months ?? 1;
  return HOSTING_PACKAGES[slug].monthlyPrice * months;
}

export interface PackagePricingBreakdown {
  months: number;
  normalMonthly: number;
  normalTotal: number;
  discountPercent: number;
  discountAmount: number;
  finalTotal: number;
  effectiveMonthly: number;
}

export function getPackagePricingBreakdown(
  slug: PackageSlug,
  cycle: BillingCycleKey
): PackagePricingBreakdown {
  const pkg = HOSTING_PACKAGES[slug];
  const cycleMeta = BILLING_CYCLE_MAP[cycle];
  const months = cycleMeta.months;
  const normalMonthly = pkg.monthlyPrice;
  const normalTotal = normalMonthly * months;
  const finalTotal = pkg.prices[cycle];
  const discountAmount = Math.max(0, normalTotal - finalTotal);
  const effectiveMonthly = Math.round(finalTotal / months);

  return {
    months,
    normalMonthly,
    normalTotal,
    discountPercent: cycleMeta.discountPercent,
    discountAmount,
    finalTotal,
    effectiveMonthly,
  };
}
