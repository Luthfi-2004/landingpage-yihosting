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
    sublabel: string;
    ctaLabel: string;
  };
  quarterly: {
    strikePrice?: string;
    price: string;
    numericPrice: number;
    period: string;
    sublabel: string;
    ctaLabel: string;
  };
  features: string[];
}

export interface TechStackItem {
  name: string;
  iconName: "globe" | "code" | "braces" | "terminal" | "database" | "cpu" | "zap" | "server";
}

export interface WhyNodeItem {
  title: string;
  spec: string;
  iconName: "user" | "shield" | "cpu" | "sliders";
  highlighted?: boolean;
}

export interface WhyFeatureItem {
  title: string;
  description: string;
  iconName: "gauge" | "layout-grid" | "zap" | "shield-check";
}

export interface ComparisonRow {
  feature: string;
  yihosting: string;
  yihostingTone?: "default" | "success" | "secondary";
  cpanel: string;
}

export interface UseCaseItem {
  title: string;
  description: string;
  iconName: "graduation-cap" | "store" | "bot" | "layers" | "flask" | "file-text";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Paket Harga", href: "#harga" },
  { label: "Fitur yipanel", href: "#fitur-yipanel" },
  { label: "Jasa Deploy", href: "#jasa-deploy" },
  { label: "Perbandingan", href: "#perbandingan" },
  { label: "FAQ", href: "#faq" },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "mahasiswa",
    name: "Paket Mahasiswa",
    tagline: "Starter untuk tugas kuliah & portofolio",
    monthly: {
      price: "Rp 50.000",
      numericPrice: 50000,
      period: "/ bulan",
      sublabel: "atau Rp 100.000 untuk 3 bulan",
      ctaLabel: "Pilih Paket Mahasiswa",
    },
    quarterly: {
      strikePrice: "Rp 150.000",
      price: "Rp 100.000",
      numericPrice: 100000,
      period: "/ 3 bulan",
      sublabel: "Hemat Rp 50.000 (setara Rp 33.300/bulan)",
      ctaLabel: "Ambil Paket Mahasiswa 3 Bulan",
    },
    features: [
      "1 vCPU High-Freq",
      "1 GB RAM DDR5",
      "20 GB NVMe SSD",
      "Unlimited Bandwidth",
      "Gratis Lisensi yipanel",
      "Gratis SSL Otomatis",
    ],
  },
  {
    id: "developer",
    name: "Paket Developer",
    tagline: "Ideal untuk proyek Laravel, Node.js & API",
    popular: true,
    popularBadge: "Paling Populer • Hemat 33%",
    monthly: {
      price: "Rp 75.000",
      numericPrice: 75000,
      period: "/ bulan",
      sublabel: "Hemat jadi Rp 100.000 untuk 3 bulan",
      ctaLabel: "Pilih Paket Developer",
    },
    quarterly: {
      strikePrice: "Rp 150.000",
      price: "Rp 100.000",
      numericPrice: 100000,
      period: "/ 3 bulan",
      sublabel: "Setara Rp 33.300/bulan",
      ctaLabel: "Ambil Promo 3 Bulan",
    },
    features: [
      "2 vCPU High-Freq",
      "2 GB RAM DDR5",
      "40 GB NVMe SSD",
      "Unlimited Bandwidth",
      "Gratis Lisensi yipanel",
      "Auto Backup Mingguan",
    ],
  },
  {
    id: "pro",
    name: "Paket Pro / Startup",
    tagline: "Performa tinggi untuk aplikasi produksi & tim",
    monthly: {
      price: "Rp 150.000",
      numericPrice: 150000,
      period: "/ bulan",
      sublabel: "atau Rp 350.000 untuk 3 bulan",
      ctaLabel: "Pilih Paket Pro",
    },
    quarterly: {
      strikePrice: "Rp 450.000",
      price: "Rp 350.000",
      numericPrice: 350000,
      period: "/ 3 bulan",
      sublabel: "Hemat Rp 100.000 dari tarif bulanan",
      ctaLabel: "Ambil Paket Pro 3 Bulan",
    },
    features: [
      "4 vCPU High-Freq",
      "4 GB RAM DDR5",
      "80 GB NVMe SSD",
      "Unlimited Bandwidth",
      "Gratis Lisensi yipanel",
      "Prioritas Support 24/7",
    ],
  },
];

export const DEPLOY_ADDON = {
  id: "jasa-deploy",
  name: "Jasa Bantu Deploy",
  price: "Rp 35.000",
  numericPrice: 35000,
  unit: "/ deploy",
  title: "Malas Ribet Setup Server? Gunakan Jasa Bantu Deploy!",
  description:
    "Tim engineer kami siap membantu instalasi Laravel, Node.js, WordPress, Docker, hingga konfigurasi domain & SSL sampai aplikasi Anda online sepenuhnya.",
  ctaLabel: "Pesan Jasa Deploy",
};

export const TECH_STACKS: TechStackItem[] = [
  { name: "WordPress", iconName: "globe" },
  { name: "Laravel", iconName: "code" },
  { name: "Node.js", iconName: "braces" },
  { name: "PHP 8.3", iconName: "terminal" },
  { name: "MySQL / MariaDB", iconName: "database" },
  { name: "Python", iconName: "cpu" },
  { name: "Next.js", iconName: "zap" },
  { name: "Nginx", iconName: "server" },
];

export const ARCHITECTURE_NODES: WhyNodeItem[] = [
  { title: "Pengunjung", spec: "HTTPS / TLS 1.3", iconName: "user" },
  { title: "Proteksi Anti-DDoS", spec: "L3/L4/L7 Filter", iconName: "shield" },
  { title: "Server NVMe Gen4", spec: "DDR5 & High-Freq", iconName: "cpu" },
  {
    title: "Kontrol via yipanel",
    spec: "< 150 MB RAM",
    iconName: "sliders",
    highlighted: true,
  },
];

export const WHY_FEATURES: WhyFeatureItem[] = [
  {
    title: "Ringan & Cepat",
    description:
      "Tidak memakan banyak RAM seperti panel lama sehingga resource server fokus ke aplikasimu.",
    iconName: "gauge",
  },
  {
    title: "Mirip cPanel",
    description:
      "Familiar untuk pemula, tanpa kurva belajar rumit atau perintah terminal yang membingungkan.",
    iconName: "layout-grid",
  },
  {
    title: "Aktivasi Instan",
    description:
      "Server dan yipanel aktif dalam hitungan detik setelah pembayaran terkonfirmasi otomatis.",
    iconName: "zap",
  },
  {
    title: "Infrastruktur Stabil",
    description:
      "Server dipantau aktif secara berkala untuk menjaga sidang tugas akhir, demo klien, maupun aplikasi produksi tetap lancar.",
    iconName: "shield-check",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Harga Mulai",
    yihosting: "Rp 50.000/bln (Rp 100rb / 3 bln)",
    yihostingTone: "default",
    cpanel: "Rp 100.000 - Rp 250.000+/bln",
  },
  {
    feature: "Biaya Lisensi Panel",
    yihosting: "Gratis Termasuk Paket",
    yihostingTone: "success",
    cpanel: "Mahal (Membebani Harga Sewa)",
  },
  {
    feature: "Konsumsi RAM Panel",
    yihosting: "Super Ringan (< 150 MB)",
    yihostingTone: "secondary",
    cpanel: "Berat (Memakan 1-2 GB RAM)",
  },
  {
    feature: "Antarmuka UI",
    yihosting: "Modern Dark & iOS Glass",
    yihostingTone: "default",
    cpanel: "Jadul & Penuh Menu Rumit",
  },
  {
    feature: "Opsi Jasa Bantu Deploy",
    yihosting: "Tersedia (Terima Beres)",
    yihostingTone: "success",
    cpanel: "Harus Sewa Jasa Luar",
  },
];

export const USE_CASES: UseCaseItem[] = [
  {
    title: "Tugas Kuliah & Skripsi",
    description: "Deploy proyek kampus tanpa bikin kantong jebol.",
    iconName: "graduation-cap",
  },
  {
    title: "Website Portofolio & UMKM",
    description: "Online-kan profil bisnis dan toko online dengan cepat.",
    iconName: "store",
  },
  {
    title: "Backend API & Bot",
    description: "Jalankan bot WhatsApp/Telegram atau REST API 24 jam nonstop.",
    iconName: "bot",
  },
  {
    title: "Web Aplikasi Laravel & PHP",
    description: "Lingkungan optimal untuk framework populer.",
    iconName: "layers",
  },
  {
    title: "Testing & Staging Project",
    description: "Server eksperimen murah sebelum rilis skala besar.",
    iconName: "flask",
  },
  {
    title: "Landing Page & Blog",
    description: "Performa NVMe cepat untuk beban halaman yang ringan.",
    iconName: "file-text",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "yipanel-vs-cpanel",
    question: "Apa bedanya yipanel dengan cPanel?",
    answer:
      "yipanel dirancang jauh lebih ringan dengan konsumsi RAM di bawah 150 MB dibandingkan cPanel yang memakan 1-2 GB RAM. Selain itu, yipanel gratis di semua paket YiHosting dengan antarmuka modern yang tetap familiar bagi pengguna cPanel.",
  },
  {
    id: "klaim-promo-3-bulan",
    question: "Bagaimana cara klaim promo 3 bulan Rp 100.000?",
    answer:
      'Anda cukup memilih siklus penagihan "3 Bulan" di bagian Paket Harga, lalu klik tombol Ambil Promo 3 Bulan pada Paket Developer (atau tombol pada Paket Mahasiswa). Diskon otomatis diterapkan saat pengisian pesanan tanpa kode kupon tambahan.',
  },
  {
    id: "jasa-bantu-deploy",
    question: "Apa saja yang dikerjakan dalam Jasa Bantu Deploy?",
    answer:
      "Tim engineer kami menangani setup environment (PHP, Node.js, Python, atau Docker), impor database, konfigurasi file .env, pointing DNS domain, hingga pemasangan SSL HTTPS sampai aplikasi Anda siap diakses secara online.",
  },
  {
    id: "metode-pembayaran",
    question: "Metode pembayaran apa saja yang didukung?",
    answer:
      "Kami mendukung pembayaran instan melalui QRIS, Virtual Account Bank (BCA, Mandiri, BNI, BRI), serta dompet digital (GoPay, DANA, OVO) dengan aktivasi server otomatis setelah konfirmasi.",
  },
];

export const PAYMENT_BADGES = [
  "QRIS",
  "BCA",
  "Mandiri",
  "BNI",
  "BRI",
  "GoPay",
  "DANA",
  "OVO",
] as const;
