export type PackageSlug = "starter" | "umkm" | "vps";
export type BillingCycleKey = "monthly" | "yearly";

export interface HostingPackageConfig {
  slug: PackageSlug;
  name: string;
  tag: string;
  audience: string;
  description: string;
  recommended?: boolean;
  monthlyPrice: number;
  yearlyPrice: number;
  prices: Record<BillingCycleKey, number>;
  shortMonthlyLabel: string;
  shortYearlyLabel: string;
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
    yearlyPrice: 200000,
    prices: {
      monthly: 20000,
      yearly: 200000,
    },
    shortMonthlyLabel: "Rp 20rb/bln",
    shortYearlyLabel: "Rp 200rb/thn",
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
    yearlyPrice: 450000,
    prices: {
      monthly: 45000,
      yearly: 450000,
    },
    shortMonthlyLabel: "Rp 45rb/bln",
    shortYearlyLabel: "Rp 450rb/thn",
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
    yearlyPrice: 1200000,
    prices: {
      monthly: 120000,
      yearly: 1200000,
    },
    shortMonthlyLabel: "Rp 120rb/bln",
    shortYearlyLabel: "Rp 1,2jt/thn",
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
