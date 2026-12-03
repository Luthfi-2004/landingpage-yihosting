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
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  highlighted?: boolean;
}

export interface WhyFeatureItem {
  title: string;
  description: string;
  iconName: "gauge" | "layout-grid" | "zap" | "shield-check";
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

export interface TestimonialPlaceholderItem {
  id: string;
  initials: string;
  avatarTone: string;
  namePlaceholder: string;
  rolePlaceholder: string;
  quotePlaceholder: string;
  tag: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
      "1 vCPU High-Freq",
      "1 GB RAM DDR5",
      "20 GB NVMe SSD",
      "Bandwidth Unmetered",
    ],
    includedBonuses: [
      "Gratis Sertifikat SSL Otomatis",
      "Akses Penuh Database & File",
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
      "2 vCPU High-Freq",
      "2 GB RAM DDR5",
      "40 GB NVMe SSD",
      "Bandwidth Unmetered",
    ],
    includedBonuses: [
      "Gratis Sertifikat SSL & Auto Backup",
      "Akses Penuh Database, SSH & File",
    ],
  },
  {
    id: "pro",
    name: "Paket Pro / Startup",
    tagline: "Resource lega buat aplikasi ramai dan tim kecil",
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
      "4 vCPU High-Freq",
      "4 GB RAM DDR5",
      "80 GB NVMe SSD",
      "Bandwidth Unmetered",
    ],
    includedBonuses: [
      "Garansi Uptime 99.9% & SSL Gratis",
      "Prioritas Support Teknis 24/7",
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

export const ARCHITECTURE_NODES: WhyNodeItem[] = [
  {
    title: "User",
    spec: "HTTPS / TLS 1.3",
    imageSrc: "/images/node-user-3d.png",
    imageAlt: "Ilustrasi 3D akses pengguna ke server YiHosting",
    imageWidth: 2048,
    imageHeight: 2048,
  },
  {
    title: "Anti-DDoS",
    spec: "Filter L3/L4/L7",
    imageSrc: "/images/node-ddos-3d.png",
    imageAlt: "Ilustrasi 3D perlindungan Anti-DDoS YiHosting",
    imageWidth: 2048,
    imageHeight: 2048,
  },
  {
    title: "NVMe Server",
    spec: "NVMe Gen4 & DDR5",
    imageSrc: "/images/node-yipanel-3d.png",
    imageAlt: "Ilustrasi 3D NVMe Server YiHosting",
    imageWidth: 2048,
    imageHeight: 2048,
  },
  {
    title: "Cloud Runtime",
    spec: "Resource Utuh",
    imageSrc: "/images/feature-panel.png",
    imageAlt: "Ilustrasi 3D Cloud Hosting dan manajemen server YiHosting",
    imageWidth: 2624,
    imageHeight: 1632,
    highlighted: true,
  },
];

export const WHY_FEATURES: WhyFeatureItem[] = [
  {
    title: "Tanpa Biaya Lisensi Tambahan",
    description:
      "Harga sewa langsung lebih hemat karena tidak ada komponen biaya lisensi panel pihak ketiga di tagihanmu.",
    iconName: "layout-grid",
  },
  {
    title: "RAM & CPU Utuh untuk Aplikasi",
    description:
      "Resource server tidak habis termakan sistem latar belakang yang berat, sehingga web dan database tetap responsif.",
    iconName: "gauge",
  },
  {
    title: "Aktivasi Cepat & Mudah Dikelola",
    description:
      "Begitu pembayaran masuk, server langsung siap pakai dalam hitungan detik dengan akses manajemen file, database, dan SSL.",
    iconName: "zap",
  },
  {
    title: "Opsi Jasa Bantu Deploy Teknis",
    description:
      "Kesulitan setup environment atau mepet deadline? Tim teknis kami siap bantu deploy aplikasimu sampai online.",
    iconName: "shield-check",
  },
];

export const SECURITY_TABS: SecurityFeatureTab[] = [
  {
    id: "firewall",
    title: "Firewall Aktif",
    summary:
      "Aturan port ketat dan pemblokiran brute-force otomatis menjaga akses SSH, database, serta server aplikasi dari login mencurigakan.",
    badge: "WAF & NFTables",
    engineLabel: "guard-node@id-jkt-04 (Contoh Status)",
    metrics: [
      { label: "Status Firewall", value: "Aktif", tone: "success" },
      { label: "Port Terbuka", value: "80 / 443", tone: "secondary" },
      { label: "Akses MySQL", value: "Localhost Only", tone: "default" },
    ],
    rules: [
      { label: "443/TCP (HTTPS TLS 1.3)", status: "Diizinkan" },
      { label: "22/TCP (SSH Rate-Limited)", status: "Dilindungi Fail2Ban" },
      { label: "3306/TCP (MariaDB Port)", status: "Tertutup dari Publik" },
    ],
  },
  {
    id: "ddos",
    title: "Proteksi DDoS",
    summary:
      "Trafik banjir paket pada lapisan jaringan hingga permintaan HTTP berlebih disaring sebelum membebani CPU server aplikasimu.",
    badge: "Filter L3/L4/L7",
    engineLabel: "mitigation-edge@id-jkt-04 (Contoh Status)",
    metrics: [
      { label: "Filter Jaringan", value: "Siaga", tone: "success" },
      { label: "Lapisan Perlindungan", value: "L3 / L4 / L7", tone: "secondary" },
      { label: "Rate Limiter HTTP", value: "Aktif", tone: "default" },
    ],
    rules: [
      { label: "SYN Flood & UDP Reflection", status: "Disaring di Edge" },
      { label: "HTTP Request Spike Guard", status: "Auto-Throttle Aktif" },
      { label: "IP Reputation Blocklist", status: "Sinkron Otomatis" },
    ],
  },
  {
    id: "backup",
    title: "Auto-Backup Harian",
    summary:
      "Cadangan file web dan database tersimpan terjadwal supaya kamu bisa memulihkan kondisi sebelumnya jika ada kesalahan saat update.",
    badge: "Snapshot Terjadwal",
    engineLabel: "backup-vault@id-jkt-04 (Contoh Status)",
    metrics: [
      { label: "Jadwal Snapshot", value: "02:00 WIB", tone: "secondary" },
      { label: "Status Enkripsi", value: "Terenkripsi", tone: "success" },
      { label: "Pemulihan", value: "1-Klik Restore", tone: "default" },
    ],
    rules: [
      { label: "/home/user/public_html", status: "Tercadang Terjadwal" },
      { label: "Dump Database MySQL / MariaDB", status: "Konsisten Otomatis" },
      { label: "Konfigurasi VHost & SSL", status: "Ikut Tersimpan" },
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Harga Transparan & Promo",
    yihosting: "Rp 50.000/bln (Rp 100rb / 3 bln)",
    yihostingTone: "default",
    cpanel: "Mulai Rp 100rb - Rp 250rb+/bln",
  },
  {
    feature: "Efisiensi RAM untuk Aplikasi",
    yihosting: "Utuh untuk Proyek & DB",
    yihostingTone: "success",
    cpanel: "Tersita Sistem Berat 1-2 GB",
  },
  {
    feature: "Storage NVMe Gen4",
    yihosting: "NVMe Gen4 Murni & DDR5",
    yihostingTone: "secondary",
    cpanel: "HDD / SATA SSD Standar",
  },
  {
    feature: "Dukungan Stack Modern",
    yihosting: "Node.js, Python, Laravel, Docker",
    yihostingTone: "default",
    cpanel: "Terbatas PHP Klasik",
  },
  {
    feature: "Bantuan Deploy Proyek",
    yihosting: "Opsi Bantu Deploy (Rp 35rb)",
    yihostingTone: "success",
    cpanel: "Setup Sendiri / Biaya Jasa Luar",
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

/* Honest placeholders per R-18, R-23, R-38 until real customer quotes are provided */
export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholderItem[] = [
  {
    id: "slot-mahasiswa-if",
    initials: "M1",
    avatarTone: "bg-primary/25 text-secondary border-primary-bright/40",
    namePlaceholder: "[NAMA MAHASISWA]",
    rolePlaceholder: "[Mahasiswa Informatika / Nama Kampus]",
    quotePlaceholder:
      "[REAL DATA: Slot ulasan pengalaman memakai promo Rp 100.000/3 bulan untuk hosting tugas akhir dan respons cepat server saat demo sidang.]",
    tag: "Placeholder: Paket 3 Bulan",
    featured: true,
  },
  {
    id: "slot-freelancer",
    initials: "FW",
    avatarTone: "bg-secondary/20 text-secondary border-secondary/35",
    namePlaceholder: "[NAMA FREELANCER]",
    rolePlaceholder: "[Freelancer Web Developer]",
    quotePlaceholder:
      "[REAL DATA: Slot ulasan kecepatan deploy proyek klien Laravel/Next.js serta kemudahan pasang SSL otomatis pada server YiHosting.]",
    tag: "Placeholder: Cloud Hosting",
  },
  {
    id: "slot-umkm",
    initials: "UM",
    avatarTone: "bg-success/20 text-success border-success/35",
    namePlaceholder: "[NAMA PEMILIK USAHA]",
    rolePlaceholder: "[Pemilik UMKM / Toko Online]",
    quotePlaceholder:
      "[REAL DATA: Slot ulasan penggunaan Jasa Bantu Deploy Rp 35.000 untuk memindahkan website katalog UMKM sampai online.]",
    tag: "Placeholder: Jasa Deploy",
  },
  {
    id: "slot-backend",
    initials: "BD",
    avatarTone: "bg-primary/20 text-primary-bright border-primary-bright/35",
    namePlaceholder: "[NAMA DEVELOPER]",
    rolePlaceholder: "[Backend & Bot Developer]",
    quotePlaceholder:
      "[REAL DATA: Slot ulasan penggunaan RAM server yang efisien dan menyisakan memori lega untuk bot Node.js serta REST API.]",
    tag: "Placeholder: Paket Developer",
  },
  {
    id: "slot-tim-startup",
    initials: "ST",
    avatarTone: "bg-secondary/20 text-on-surface border-white/20",
    namePlaceholder: "[NAMA TIM / LEAD]",
    rolePlaceholder: "[Tim Startup / Project Staging]",
    quotePlaceholder:
      "[REAL DATA: Slot ulasan pemanfaatan server staging dan paket 3 bulan hemat Rp 100rb untuk uji coba rilis aplikasi tim.]",
    tag: "Placeholder: Paket Pro",
    featured: true,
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
      "Kamu bisa bayar lewat QRIS, Virtual Account Bank (BCA, Mandiri, BNI, BRI), serta e-wallet (GoPay, DANA, OVO). Layanan Cloud Hosting & VPS segera aktif otomatis setelah pembayaran terkonfirmasi.",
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
