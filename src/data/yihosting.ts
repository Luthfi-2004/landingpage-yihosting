export type BillingCycle = "monthly" | "quarterly";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  popular?: boolean;
  popularBadge?: string;
  monthly: {
    price: string;
    numericPrice: number;
    period: string;
    ctaLabel: string;
  };
  quarterly: {
    savingsBadge: string;
    strikePrice: string;
    price: string;
    numericPrice: number;
    period: string;
    ctaLabel: string;
  };
  specs: string[];
}

export interface DiskBenchmarkBar {
  label: string;
  speedLabel: string;
  percent: number;
  tone: "dim" | "mid" | "bright";
}

export type PaymentCategory = "qris" | "va" | "ewallet" | "card";

export interface PaymentMethodItem {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
  heightClass: string;
  category: PaymentCategory;
}

export type TechStackId =
  | "php"
  | "laravel"
  | "wordpress"
  | "nodejs"
  | "nextjs"
  | "python"
  | "docker"
  | "mariadb"
  | "mysql"
  | "nginx";

export interface TechStackItem {
  id: TechStackId;
  name: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Harga", href: "#harga" },
  { label: "Fitur", href: "#fitur" },
  { label: "Kontak", href: "#kontak" },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "mahasiswa",
    name: "Paket Mahasiswa",
    tagline: "Web kuliah, skripsi, dan portofolio.",
    monthly: {
      price: "Rp 50.000",
      numericPrice: 50000,
      period: "/ bln",
      ctaLabel: "Pilih Paket",
    },
    quarterly: {
      savingsBadge: "HEMAT 33%",
      strikePrice: "Rp 150.000",
      price: "Rp 100.000",
      numericPrice: 100000,
      period: "/ 3 bln",
      ctaLabel: "Pilih Paket",
    },
    specs: [
      "1 vCPU Dedicated (Cgroup v2)",
      "1 GB RAM DDR5",
      "20 GB NVMe Gen4",
      "YiPanel Rp 0 & SSL Otomatis",
    ],
  },
  {
    id: "developer",
    name: "Paket Developer",
    tagline: "Laravel, Node.js, bot, dan API.",
    popular: true,
    popularBadge: "Paling Laris",
    monthly: {
      price: "Rp 75.000",
      numericPrice: 75000,
      period: "/ bln",
      ctaLabel: "Pilih Paket",
    },
    quarterly: {
      savingsBadge: "HEMAT 55%",
      strikePrice: "Rp 225.000",
      price: "Rp 100.000",
      numericPrice: 100000,
      period: "/ 3 bln",
      ctaLabel: "Pilih Paket",
    },
    specs: [
      "2 vCPU Dedicated (Cgroup v2)",
      "2 GB RAM DDR5",
      "40 GB NVMe Gen4",
      "YiPanel Rp 0 & Backup Harian",
    ],
  },
  {
    id: "pro",
    name: "Paket Pro",
    tagline: "Aplikasi produksi dan trafik aktif.",
    monthly: {
      price: "Rp 150.000",
      numericPrice: 150000,
      period: "/ bln",
      ctaLabel: "Pilih Paket",
    },
    quarterly: {
      savingsBadge: "HEMAT 22%",
      strikePrice: "Rp 450.000",
      price: "Rp 350.000",
      numericPrice: 350000,
      period: "/ 3 bln",
      ctaLabel: "Pilih Paket",
    },
    specs: [
      "4 vCPU Dedicated (Cgroup v2)",
      "4 GB RAM DDR5",
      "80 GB NVMe Gen4",
      "YiPanel Rp 0 & Support Prioritas",
    ],
  },
];

export const DEPLOY_ADDON = {
  id: "jasa-deploy",
  name: "Jasa Bantu Deploy",
  price: "Rp 35.000",
  numericPrice: 35000,
  unit: "/ deploy",
  title: "Jasa Bantu Deploy",
  description: "Setup environment, database, domain, sampai SSL aktif.",
  ctaLabel: "Deploy Sekarang",
};

export const DISK_BENCHMARK_BARS: DiskBenchmarkBar[] = [
  { label: "HDD", speedLabel: "~150 MB/s", percent: 8, tone: "dim" },
  { label: "SATA SSD", speedLabel: "~550 MB/s", percent: 22, tone: "mid" },
  { label: "NVMe Gen4", speedLabel: "hingga 3.500 MB/s", percent: 96, tone: "bright" },
];

export const TECH_STACKS: TechStackItem[] = [
  { id: "php", name: "PHP" },
  { id: "laravel", name: "Laravel" },
  { id: "wordpress", name: "WordPress" },
  { id: "nodejs", name: "Node.js" },
  { id: "nextjs", name: "Next.js" },
  { id: "python", name: "Python" },
  { id: "docker", name: "Docker" },
  { id: "mariadb", name: "MariaDB" },
  { id: "mysql", name: "MySQL" },
  { id: "nginx", name: "Nginx" },
];

export const PAYMENT_METHODS: PaymentMethodItem[] = [
  {
    id: "qris",
    name: "QRIS",
    src: "/images/payments/qris.svg",
    width: 80,
    height: 30,
    heightClass: "h-4",
    category: "qris",
  },
  {
    id: "bca",
    name: "BCA",
    src: "/images/payments/bca.svg",
    width: 80,
    height: 26,
    heightClass: "h-4",
    category: "va",
  },
  {
    id: "mandiri",
    name: "Mandiri",
    src: "/images/payments/mandiri.svg",
    width: 80,
    height: 25,
    heightClass: "h-4",
    category: "va",
  },
  {
    id: "bni",
    name: "BNI",
    src: "/images/payments/bni.svg",
    width: 80,
    height: 24,
    heightClass: "h-4",
    category: "va",
  },
  {
    id: "bri",
    name: "BRI",
    src: "/images/payments/bri.svg",
    width: 80,
    height: 31,
    heightClass: "h-5",
    category: "va",
  },
  {
    id: "gopay",
    name: "GoPay",
    src: "/images/payments/gopay.svg",
    width: 80,
    height: 18,
    heightClass: "h-3.5",
    category: "ewallet",
  },
  {
    id: "dana",
    name: "DANA",
    src: "/images/payments/dana.svg",
    width: 80,
    height: 23,
    heightClass: "h-4",
    category: "ewallet",
  },
  {
    id: "ovo",
    name: "OVO",
    src: "/images/payments/ovo.svg",
    width: 80,
    height: 26,
    heightClass: "h-4",
    category: "ewallet",
  },
  {
    id: "shopeepay",
    name: "ShopeePay",
    src: "/images/payments/shopeepay.svg",
    width: 80,
    height: 36,
    heightClass: "h-5",
    category: "ewallet",
  },
  {
    id: "visa",
    name: "Visa",
    src: "/images/payments/visa.svg",
    width: 80,
    height: 26,
    heightClass: "h-3.5",
    category: "card",
  },
  {
    id: "mastercard",
    name: "Mastercard",
    src: "/images/payments/mastercard.svg",
    width: 80,
    height: 50,
    heightClass: "h-6",
    category: "card",
  },
  {
    id: "jcb",
    name: "JCB",
    src: "/images/payments/jcb.svg",
    width: 80,
    height: 62,
    heightClass: "h-6",
    category: "card",
  },
];
