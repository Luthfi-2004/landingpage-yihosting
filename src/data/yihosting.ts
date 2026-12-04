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
    savingsBadge: string;
    strikePrice: string;
    price: string;
    numericPrice: number;
    period: string;
    sublabel: string;
    ctaLabel: string;
  };
  serverSpecs: string[];
  includedBonuses: string[];
}

export interface TechStackItem {
  id:
    | "wordpress"
    | "laravel"
    | "nodejs"
    | "php"
    | "mysql"
    | "mariadb"
    | "python"
    | "nextjs"
    | "docker"
    | "nginx";
  name: string;
  brandColor: string;
}

export interface WhyNodeItem {
  title: string;
  spec: string;
  iconName: "globe" | "shield" | "hard-drive" | "cpu";
  highlighted?: boolean;
}

export interface WhyFeatureItem {
  title: string;
  metric: string;
  description: string;
  iconName: "gauge" | "layout-grid" | "zap" | "shield-check";
}

export interface LatencyNodeOption {
  id: "jakarta" | "singapore";
  code: string;
  city: string;
  network: string;
  baseMs: number;
  jitterSpread: number;
  slaTarget: string;
}

export interface LicenseCalculatorPreset {
  sites: 1 | 5 | 15 | 30;
  label: string;
  yihostingPlanName: string;
  yihostingMonthly: number;
  cpanelTierName: string;
  cpanelServerMonthly: number;
  cpanelLicenseMonthly: number;
}

export interface SecurityFeatureTab {
  id: "firewall" | "ddos" | "backup";
  title: string;
  summary: string;
  badge: string;
  engineLabel: string;
  metrics: { label: string; value: string; tone?: "success" | "secondary" | "default" }[];
  rules: { label: string; status: string }[];
}

export interface ComparisonRow {
  feature: string;
  yihosting: string;
  yihostingTone?: "default" | "success" | "secondary";
  cpanel: string;
}

export interface UseCaseItem {
  id: "skripsi" | "umkm" | "api-bot" | "laravel-php" | "staging" | "landing-blog";
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PaymentMethodItem {
  id: string;
  name: string;
  logoSrc: string;
  width: number;
  height: number;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Paket Harga", href: "#harga" },
  { label: "Fitur Server", href: "#fitur-server" },
  { label: "Jasa Deploy", href: "#jasa-deploy" },
  { label: "Perbandingan", href: "#perbandingan" },
  { label: "FAQ", href: "#faq" },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "mahasiswa",
    name: "Paket Mahasiswa",
    tagline: "Pas buat tugas kuliah, skripsi, dan web portofolio",
    monthly: {
      price: "Rp 50.000",
      numericPrice: 50000,
      period: "/ bulan",
      sublabel: "atau Rp 100.000 untuk 3 bulan",
      ctaLabel: "Pilih Paket Mahasiswa",
    },
    quarterly: {
      savingsBadge: "HEMAT 33%",
      strikePrice: "Rp 150.000",
      price: "Rp 100.000",
      numericPrice: 100000,
      period: "/ 3 bulan",
      sublabel: "Hemat Rp 50.000 (setara Rp 33.300/bulan)",
      ctaLabel: "Ambil Paket Mahasiswa 3 Bulan",
    },
    serverSpecs: [
      "1 vCPU Dedicated (Cgroup v2)",
      "1 GB RAM DDR5",
      "20 GB NVMe Gen4 (250.000 Inode)",
      "PHP 8.3, Node.js 22 & Python 3.12",
    ],
    includedBonuses: [
      "YiPanel (Rp 0 Lisensi) & SSL Otomatis",
      "Harga Perpanjangan Flat (Tetap)",
    ],
  },
  {
    id: "developer",
    name: "Paket Developer",
    tagline: "Cocok buat proyek Laravel, Node.js, dan backend API",
    popular: true,
    popularBadge: "Paling Laris",
    monthly: {
      price: "Rp 75.000",
      numericPrice: 75000,
      period: "/ bulan",
      sublabel: "Hemat jadi Rp 100.000 untuk 3 bulan",
      ctaLabel: "Pilih Paket Developer",
    },
    quarterly: {
      savingsBadge: "HEMAT 55%",
      strikePrice: "Rp 225.000",
      price: "Rp 100.000",
      numericPrice: 100000,
      period: "/ 3 bulan",
      sublabel: "Hemat Rp 125.000 (setara Rp 33.300/bulan)",
      ctaLabel: "Ambil Promo 3 Bulan",
    },
    serverSpecs: [
      "2 vCPU Dedicated (Cgroup v2)",
      "2 GB RAM DDR5",
      "40 GB NVMe Gen4 (350.000 Inode)",
      "PHP 8.3, Node.js 22, Python 3.12 & Docker",
    ],
    includedBonuses: [
      "YiPanel (Rp 0 Lisensi) & Auto-Backup",
      "Akses SSH, Database MariaDB 11 & SSL",
    ],
  },
  {
    id: "pro",
    name: "Paket Pro / Startup",
    tagline: "Isolasi CPU & RAM lega untuk aplikasi trafik aktif dan tim kecil",
    monthly: {
      price: "Rp 150.000",
      numericPrice: 150000,
      period: "/ bulan",
      sublabel: "atau Rp 350.000 untuk 3 bulan",
      ctaLabel: "Pilih Paket Pro",
    },
    quarterly: {
      savingsBadge: "HEMAT 22%",
      strikePrice: "Rp 450.000",
      price: "Rp 350.000",
      numericPrice: 350000,
      period: "/ 3 bulan",
      sublabel: "Hemat Rp 100.000 dari tarif bulanan",
      ctaLabel: "Ambil Paket Pro 3 Bulan",
    },
    serverSpecs: [
      "4 vCPU Dedicated (Cgroup v2)",
      "4 GB RAM DDR5",
      "80 GB NVMe Gen4 (500.000 Inode)",
      "Full Stack + Docker + SSH Root/Sudo",
    ],
    includedBonuses: [
      "Target SLA Uptime 99.99% & Auto-Backup",
      "YiPanel (Rp 0 Lisensi) & Support Teknis 24/7",
    ],
  },
];

export const DEPLOY_ADDON = {
  id: "jasa-deploy",
  name: "Jasa Bantu Deploy",
  price: "Rp 35.000",
  numericPrice: 35000,
  unit: "/ deploy",
  title: "Gak sempat setup server? Tim kami bantu deploy sampai online.",
  description:
    "Tinggal kirim repo atau file proyek Laravel, Node.js, WordPress, sampai Docker. Kami bereskan setup environment, database, domain, dan SSL sampai siap akses.",
  ctaLabel: "Pesan Jasa Deploy",
};

export const TECH_STACKS: TechStackItem[] = [
  { id: "wordpress", name: "WordPress", brandColor: "#21759B" },
  { id: "laravel", name: "Laravel", brandColor: "#FF2D20" },
  { id: "nodejs", name: "Node.js", brandColor: "#5FA04E" },
  { id: "php", name: "PHP", brandColor: "#777BB4" },
  { id: "mysql", name: "MySQL", brandColor: "#4479A1" },
  { id: "mariadb", name: "MariaDB", brandColor: "#003545" },
  { id: "python", name: "Python", brandColor: "#3776AB" },
  { id: "nextjs", name: "Next.js", brandColor: "#000000" },
  { id: "docker", name: "Docker", brandColor: "#2496ED" },
  { id: "nginx", name: "Nginx", brandColor: "#009639" },
];

export const LATENCY_NODES: LatencyNodeOption[] = [
  {
    id: "jakarta",
    code: "ID-JKT-01",
    city: "Jakarta",
    network: "IIX / OpenIXP (Domestik Indonesia)",
    baseMs: 11,
    jitterSpread: 4,
    slaTarget: "99.99%",
  },
  {
    id: "singapore",
    code: "SG-SIN-01",
    city: "Singapore",
    network: "Equinix SG (Regional Asia Tenggara)",
    baseMs: 26,
    jitterSpread: 5,
    slaTarget: "99.99%",
  },
];

export const LICENSE_CALCULATOR_PRESETS: LicenseCalculatorPreset[] = [
  {
    sites: 1,
    label: "1 Website",
    yihostingPlanName: "Paket Mahasiswa + YiPanel",
    yihostingMonthly: 50000,
    cpanelTierName: "cPanel Solo (1 Akun)",
    cpanelServerMonthly: 120000,
    cpanelLicenseMonthly: 285000,
  },
  {
    sites: 5,
    label: "5 Website",
    yihostingPlanName: "Paket Developer + YiPanel",
    yihostingMonthly: 75000,
    cpanelTierName: "cPanel Admin (5 Akun)",
    cpanelServerMonthly: 180000,
    cpanelLicenseMonthly: 480000,
  },
  {
    sites: 15,
    label: "15 Website",
    yihostingPlanName: "Paket Pro + YiPanel",
    yihostingMonthly: 150000,
    cpanelTierName: "cPanel Pro (30 Akun)",
    cpanelServerMonthly: 280000,
    cpanelLicenseMonthly: 685000,
  },
  {
    sites: 30,
    label: "30 Website",
    yihostingPlanName: "2x Node Pro + YiPanel",
    yihostingMonthly: 300000,
    cpanelTierName: "cPanel Pro (30 Akun)",
    cpanelServerMonthly: 450000,
    cpanelLicenseMonthly: 685000,
  },
];

export const ARCHITECTURE_NODES: WhyNodeItem[] = [
  {
    title: "Pengunjung",
    spec: "HTTPS TLS 1.3",
    iconName: "globe",
  },
  {
    title: "Edge Filter",
    spec: "NFTables L3/L4/L7",
    iconName: "shield",
  },
  {
    title: "Node NVMe Gen4",
    spec: "I/O hingga 3.500 MB/s",
    iconName: "hard-drive",
  },
  {
    title: "YiPanel Container",
    spec: "Isolasi Cgroup v2",
    iconName: "cpu",
    highlighted: true,
  },
];

export const WHY_FEATURES: WhyFeatureItem[] = [
  {
    title: "Bebas Lisensi cPanel karena Memakai YiPanel",
    metric: "YiPanel Rp 0 / bln",
    description:
      "Lisensi cPanel terus naik tiap tahun dan menagih biaya per akun. Di YiHosting, manajemen domain, database MariaDB, file manager, dan cron memakai YiPanel bawaan tanpa biaya lisensi tambahan.",
    iconName: "layout-grid",
  },
  {
    title: "Tarif Perpanjangan Flat, Tidak Mendadak Naik",
    metric: "Renewal Sama Persis",
    description:
      "Banyak hosting murah di Indonesia memasang promo awal lalu melipatgandakan tagihan tahun kedua. Di sini, tarif perpanjangan bulanan mengikuti harga normal yang tertera sejak hari pertama.",
    iconName: "zap",
  },
  {
    title: "Isolasi Resource Cgroup v2 per Akun",
    metric: "Anti Noisy Neighbor",
    description:
      "Jatah vCPU, RAM DDR5, dan kecepatan baca-tulis disk dikunci pada level kontainer. Lonjakan trafik atau bug loop pada website tetangga di node yang sama tidak ikut menyeret turun web kamu.",
    iconName: "gauge",
  },
  {
    title: "Batas Inode Lega & Opsi Bantu Deploy Rp 35rb",
    metric: "250K - 500K Inode",
    description:
      "Proyek Laravel atau Node.js dengan folder vendor dan node_modules besar tetap muat lega. Kalau mepet deadline sidang atau rilis klien, kirim repo Git dan tim kami deploy sampai SSL aktif.",
    iconName: "shield-check",
  },
];

export const SECURITY_TABS: SecurityFeatureTab[] = [
  {
    id: "firewall",
    title: "Firewall & Fail2Ban",
    summary:
      "Port database ditutup dari akses publik secara bawaan. Login SSH yang gagal berulang kali otomatis diblokir lewat NFTables dan Fail2Ban.",
    badge: "WAF & NFTables",
    engineLabel: "guard-node@id-jkt-01 (Konfigurasi Standar)",
    metrics: [
      { label: "Port Publik", value: "80 / 443", tone: "secondary" },
      { label: "Port MariaDB 3306", value: "Localhost Only", tone: "success" },
      { label: "Brute-Force SSH", value: "Auto-Ban 5x Gagal", tone: "default" },
    ],
    rules: [
      { label: "443/TCP (HTTPS TLS 1.3)", status: "Diizinkan Publik" },
      { label: "22/TCP (SSH Rate-Limited)", status: "Fail2Ban Aktif" },
      { label: "3306/TCP (MariaDB 11 / MySQL)", status: "Terkunci Lokal" },
    ],
  },
  {
    id: "ddos",
    title: "Filter DDoS L3/L4/L7",
    summary:
      "Banjir paket SYN, UDP reflection, maupun lonjakan request HTTP yang tidak wajar ditahan di layer edge sebelum membakar jatah CPU proyekmu.",
    badge: "Filter L3/L4/L7",
    engineLabel: "edge-scrub@id-jkt-01 (Konfigurasi Standar)",
    metrics: [
      { label: "Penyaringan Edge", value: "L3 / L4 / L7", tone: "secondary" },
      { label: "HTTP Rate Limiter", value: "Aktif per IP", tone: "success" },
      { label: "Target Uptime SLA", value: "99.99%", tone: "default" },
    ],
    rules: [
      { label: "SYN Flood & UDP Amplification", status: "Drop di Edge" },
      { label: "HTTP Request Spike Guard", status: "Auto-Throttle" },
      { label: "IP Reputation Blocklist", status: "Sinkron Berkala" },
    ],
  },
  {
    id: "backup",
    title: "Snapshot Harian Terjadwal",
    summary:
      "Salah jalankan migrasi database atau file .env tertimpa saat rilis malam? Pulihkan file web dan dump SQL ke snapshot harian dari YiPanel.",
    badge: "Snapshot 02:00 WIB",
    engineLabel: "backup-vault@id-jkt-01 (Konfigurasi Standar)",
    metrics: [
      { label: "Jadwal Snapshot", value: "02:00 WIB", tone: "secondary" },
      { label: "Penyimpanan Backup", value: "Node Terpisah", tone: "success" },
      { label: "Pemulihan File & DB", value: "1-Klik YiPanel", tone: "default" },
    ],
    rules: [
      { label: "/home/user/public_html", status: "Tercadang Harian" },
      { label: "Dump Database MariaDB / MySQL", status: "Konsisten Otomatis" },
      { label: "Konfigurasi Nginx VHost & SSL", status: "Ikut Tersimpan" },
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Biaya Lisensi Panel Kontrol",
    yihosting: "YiPanel Rp 0 (Termasuk di Paket)",
    yihostingTone: "success",
    cpanel: "cPanel Rp 285rb - Rp 685rb+/bln",
  },
  {
    feature: "Harga Perpanjangan (Renewal)",
    yihosting: "Flat sesuai tarif bulanan normal",
    yihostingTone: "default",
    cpanel: "Sering naik 2x - 3x setelah promo",
  },
  {
    feature: "Isolasi RAM & CPU per Akun",
    yihosting: "Cgroup v2 Dedicated (Bebas Tetangga)",
    yihostingTone: "success",
    cpanel: "Shared RAM & overhead daemon 1-2 GB",
  },
  {
    feature: "Kecepatan Storage & Batas Inode",
    yihosting: "NVMe Gen4 (hingga 3.500 MB/s) & 250K-500K Inode",
    yihostingTone: "secondary",
    cpanel: "SATA SSD / batasan I/O & inode ketat",
  },
  {
    feature: "Versi Runtime & Opsi Deploy",
    yihosting: "PHP 8.3, Node 22, Python 3.12 + Bantu Deploy Rp 35rb",
    yihostingTone: "default",
    cpanel: "Fokus PHP klasik, setup manual sendiri",
  },
];

export const USE_CASES: UseCaseItem[] = [
  {
    id: "skripsi",
    title: "Tugas Kuliah & Skripsi",
    description:
      "Online-kan demo proyek buat sidang dosen tanpa keluar biaya bulanan mahal.",
  },
  {
    id: "umkm",
    title: "Website Portofolio & UMKM",
    description:
      "Pasang profil usaha, katalog produk, atau portofolio kerja dengan domain sendiri.",
  },
  {
    id: "api-bot",
    title: "Backend API & Bot",
    description:
      "Jalankan bot WhatsApp, bot Telegram, atau REST API 24 jam nonstop.",
  },
  {
    id: "laravel-php",
    title: "Web Laravel & PHP",
    description:
      "Sudah terpasang PHP 8.3, Composer, dan Nginx siap jalan buat proyek PHP.",
  },
  {
    id: "staging",
    title: "Server Staging & Uji Coba",
    description:
      "Tes fitur baru di server terpisah yang murah sebelum naik ke produksi.",
  },
  {
    id: "landing-blog",
    title: "Landing Page & Blog",
    description:
      "Muat halaman HTML, Next.js, atau WordPress lebih cepat lewat NVMe Gen4.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "cocok-untuk-proyek",
    question: "Apakah layanan ini cocok untuk tugas kuliah, skripsi, atau proyek komersial?",
    answer:
      "Cocok untuk keduanya. Paket Mahasiswa sangat pas untuk tugas kuliah, demo skripsi, dan portofolio, sementara Paket Developer dan Pro siap menopang website UMKM, toko online, REST API, maupun aplikasi komersial.",
  },
  {
    id: "stack-yang-didukung",
    question: "Framework dan bahasa pemrograman apa saja yang didukung?",
    answer:
      "Server YiHosting mendukung penuh PHP 8.3, Laravel, CodeIgniter, WordPress, Node.js, Next.js, Python, Docker, Nginx, serta database MySQL dan MariaDB di atas storage NVMe Gen4.",
  },
  {
    id: "jasa-bantu-deploy",
    question: "Bagaimana cara kerja Jasa Bantu Deploy Rp 35.000?",
    answer:
      "Tinggal sertakan link repository atau arsip file proyek serta catatan konfigurasi saat pemesanan. Tim teknis kami menangani setup environment, impor database, pengisian file .env, DNS domain, sampai SSL HTTPS aktif.",
  },
  {
    id: "upgrade-paket",
    question: "Apakah saya bisa upgrade paket kapan saja jika trafik meningkat?",
    answer:
      "Bisa. Kamu dapat meningkatkan kapasitas vCPU, RAM DDR5, maupun storage NVMe ke paket yang lebih tinggi kapan saja tanpa harus memindahkan file proyek dari nol.",
  },
  {
    id: "metode-pembayaran",
    question: "Metode pembayaran apa saja yang tersedia?",
    answer:
      "Kamu bisa bayar lewat QRIS, Virtual Account Bank (BCA, Mandiri, BNI, BRI), e-wallet (GoPay, DANA, OVO, ShopeePay), maupun kartu Visa, Mastercard, dan JCB. Layanan Cloud Hosting & VPS segera aktif otomatis setelah pembayaran terkonfirmasi.",
  },
];

export const PAYMENT_METHODS: PaymentMethodItem[] = [
  { id: "qris", name: "QRIS", logoSrc: "/images/payments/qris.svg", width: 80, height: 30 },
  { id: "bca", name: "BCA", logoSrc: "/images/payments/bca.svg", width: 80, height: 26 },
  { id: "mandiri", name: "Mandiri", logoSrc: "/images/payments/mandiri.svg", width: 80, height: 25 },
  { id: "bni", name: "BNI", logoSrc: "/images/payments/bni.svg", width: 80, height: 24 },
  { id: "bri", name: "BRI", logoSrc: "/images/payments/bri.svg", width: 80, height: 31 },
  { id: "gopay", name: "GoPay", logoSrc: "/images/payments/gopay.svg", width: 80, height: 18 },
  { id: "dana", name: "DANA", logoSrc: "/images/payments/dana.svg", width: 80, height: 23 },
  { id: "ovo", name: "OVO", logoSrc: "/images/payments/ovo.svg", width: 80, height: 26 },
  { id: "shopeepay", name: "ShopeePay", logoSrc: "/images/payments/shopeepay.svg", width: 80, height: 36 },
  { id: "visa", name: "Visa", logoSrc: "/images/payments/visa.svg", width: 80, height: 26 },
  { id: "mastercard", name: "Mastercard", logoSrc: "/images/payments/mastercard.svg", width: 80, height: 50 },
  { id: "jcb", name: "JCB", logoSrc: "/images/payments/jcb.svg", width: 80, height: 62 },
];
