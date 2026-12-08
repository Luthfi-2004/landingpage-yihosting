export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HostingPlan {
  id: "mahasiswa" | "developer" | "pro";
  name: string;
  price: string;
  numericPrice: number;
  audience: string;
  tagline: string;
  recommended?: boolean;
  badge?: string;
  useCases: string[];
  features: string[];
  ctaLabel: string;
}

export interface AudienceSegment {
  id: string;
  title: string;
  message: string;
  needs: string[];
}

export interface DetailedFeatureItem {
  id: string;
  title: string;
  summary: string;
  details: string[];
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Beranda", href: "#top" },
  { label: "Hosting", href: "#hosting" },
  { label: "Fitur", href: "#fitur" },
  { label: "Layanan", href: "#layanan" },
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "FAQ", href: "#faq" },
];

export const HOSTING_PLANS: HostingPlan[] = [
  {
    id: "mahasiswa",
    name: "Mahasiswa",
    price: "Rp50.000",
    numericPrice: 50000,
    audience: "Mahasiswa & Pelajar IT",
    tagline: "Untuk portofolio, tugas kuliah, proyek akademik, dan website personal.",
    useCases: [
      "Website portofolio & personal",
      "Tugas kuliah & proyek akademik",
      "Belajar deployment website",
    ],
    features: [
      "Hosting berbasis akun & File Manager browser",
      "Dukungan PHP, WordPress, dan database MySQL/MariaDB",
      "SSL gratis otomatis",
      "Email hosting & backup otomatis mingguan",
    ],
    ctaLabel: "Pilih Paket Mahasiswa",
  },
  {
    id: "developer",
    name: "Developer",
    price: "Rp75.000",
    numericPrice: 75000,
    audience: "Developer & Freelancer",
    tagline: "Untuk proyek website, website klien, dan aplikasi PHP yang kompatibel.",
    recommended: true,
    badge: "Rekomendasi",
    useCases: [
      "Proyek website & website klien",
      "Aplikasi berbasis PHP & WordPress",
      "Laravel sesuai persyaratan runtime",
    ],
    features: [
      "Hosting berbasis akun & File Manager browser",
      "Dukungan PHP, Laravel kompatibel, WordPress, MySQL/MariaDB",
      "SSL gratis otomatis",
      "Email hosting & backup otomatis mingguan",
    ],
    ctaLabel: "Pilih Paket Developer",
  },
  {
    id: "pro",
    name: "Pro",
    price: "Rp150.000",
    numericPrice: 150000,
    audience: "Pemilik Bisnis & UMKM",
    tagline: "Untuk company profile, website bisnis, WordPress, dan kapasitas lebih besar.",
    useCases: [
      "Company profile & website bisnis",
      "Website WordPress operasional",
      "Website dengan kebutuhan kapasitas lebih besar",
    ],
    features: [
      "Hosting berbasis akun & File Manager browser",
      "Dukungan PHP, WordPress, dan database MySQL/MariaDB",
      "SSL gratis otomatis",
      "Email hosting profesional & backup otomatis mingguan",
    ],
    ctaLabel: "Pilih Paket Pro",
  },
];

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    id: "mahasiswa",
    title: "Mahasiswa & Pelajar IT",
    message:
      "Online-kan tugas, portofolio, dan proyek kuliahmu dengan hosting terjangkau.",
    needs: [
      "Meng-online-kan tugas kuliah & proyek akhir",
      "Menampilkan portofolio dan website personal",
      "Belajar proses deployment website lewat browser",
    ],
  },
  {
    id: "developer",
    title: "Developer & Freelancer",
    message:
      "Tempatkan proyek website-mu dalam layanan hosting yang mudah dikelola.",
    needs: [
      "Menjalankan aplikasi PHP dan WordPress yang kompatibel",
      "Mengelola proyek website dan database MySQL/MariaDB",
      "Mengelola website klien tanpa repot administrasi server",
    ],
  },
  {
    id: "bisnis",
    title: "Pemilik Bisnis & UMKM",
    message:
      "Bangun kehadiran digital bisnis dengan website dan email profesional.",
    needs: [
      "Website company profile dan website bisnis",
      "Website berbasis WordPress yang rapi",
      "Email hosting menggunakan domain bisnis sendiri",
    ],
  },
];

export const DETAILED_FEATURES: DetailedFeatureItem[] = [
  {
    id: "file-management",
    title: "Pengelolaan File via Browser",
    summary:
      "Unggah, atur struktur direktori, dan perbarui file website langsung dari antarmuka browser tanpa perlu akses terminal.",
    details: [
      "Model hosting berbasis akun siap pakai",
      "Tidak memerlukan konfigurasi atau administrasi server mandiri",
      "Dirancang untuk alur kerja praktis tanpa akses SSH",
    ],
  },
  {
    id: "database",
    title: "Database MySQL & MariaDB",
    summary:
      "Dukungan database relasional untuk menyimpan data aplikasi dinamis, CMS, maupun proyek kuliah dan klien.",
    details: [
      "Kompatibel dengan MySQL dan MariaDB",
      "Mendukung struktur tabel untuk aplikasi PHP dan WordPress",
      "Pengelolaan database terintegrasi dalam akun hosting",
    ],
  },
  {
    id: "app-compatibility",
    title: "Kompatibilitas Aplikasi Web",
    summary:
      "Mendukung PHP dan WordPress, serta aplikasi Laravel yang memenuhi persyaratan runtime lingkungan hosting.",
    details: [
      "PHP didukung untuk berbagai proyek website standar",
      "WordPress siap digunakan untuk portofolio maupun bisnis",
      "Laravel didukung dengan verifikasi versi PHP, Composer, Artisan, dan document root",
    ],
  },
  {
    id: "ssl",
    title: "SSL Gratis & Otomatis",
    summary:
      "Setiap website yang terhubung mendapatkan sertifikat SSL otomatis untuk koneksi HTTPS yang aman.",
    details: [
      "Aktivasi SSL otomatis tanpa biaya tambahan",
      "Membantu melindungi pertukaran data pengunjung",
      "Meningkatkan kepercayaan pengunjung di browser modern",
    ],
  },
  {
    id: "backup",
    title: "Backup Otomatis Mingguan",
    summary:
      "Data website dicadangkan secara berkala setiap minggu sesuai ketentuan layanan YiHosting.",
    details: [
      "Proses pencadangan berjalan otomatis secara mingguan",
      "Membantu mitigasi risiko kehilangan data proyek",
      "Ketentuan retensi dan pemulihan mengikuti kebijakan layanan",
    ],
  },
  {
    id: "email-hosting",
    title: "Email Hosting dalam Paket",
    summary:
      "Gunakan alamat email berbasis domain sendiri yang sudah termasuk dalam paket hosting Anda.",
    details: [
      "Sudah termasuk pada paket Mahasiswa, Developer, dan Pro",
      "Mendukung komunikasi profesional dengan domain bisnis",
      "Detail kapasitas akun mengikuti ketentuan masing-masing paket",
    ],
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: "01",
    title: "Pilih Paket Hosting",
    description:
      "Tentukan paket Mahasiswa, Developer, atau Pro sesuai kebutuhan website Anda.",
  },
  {
    step: "02",
    title: "Lakukan Pemesanan",
    description:
      "Lengkapi informasi pemesanan serta kebutuhan domain yang ingin dihubungkan.",
  },
  {
    step: "03",
    title: "Selesaikan Pembayaran",
    description:
      "Lakukan pembayaran sesuai instruksi tagihan setelah sistem checkout aktif.",
  },
  {
    step: "04",
    title: "Akun Hosting Diaktifkan",
    description:
      "Setelah pembayaran terverifikasi, akun hosting Anda akan segera diaktifkan.",
  },
  {
    step: "05",
    title: "Kelola & Unggah Website",
    description:
      "Masuk melalui browser untuk mengunggah file, mengatur database, dan email.",
  },
  {
    step: "06",
    title: "Website Online",
    description:
      "SSL aktif otomatis dan website Anda siap diakses pengunjung melalui internet.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "apa-itu-yihosting",
    question: "Apa itu YiHosting?",
    answer:
      "YiHosting adalah layanan Web Hosting berbasis akun yang mudah dikelola melalui browser untuk mahasiswa, developer, freelancer, dan pemilik bisnis. Seluruh infrastruktur hosting dikelola oleh tim YiHosting sehingga Anda dapat fokus membangun website.",
  },
  {
    id: "siapa-yang-cocok",
    question: "Siapa yang cocok menggunakan YiHosting?",
    answer:
      "YiHosting dirancang untuk mahasiswa dan pelajar IT (tugas kuliah, portofolio, proyek akhir), developer dan freelancer (proyek website PHP dan website klien), serta pemilik bisnis dan UMKM (company profile, website WordPress, dan email bisnis).",
  },
  {
    id: "dukungan-wordpress",
    question: "Apakah YiHosting mendukung WordPress?",
    answer:
      "Ya, WordPress didukung di YiHosting lengkap dengan database MySQL/MariaDB serta SSL gratis otomatis untuk koneksi HTTPS.",
  },
  {
    id: "dukungan-laravel",
    question: "Apakah YiHosting mendukung Laravel?",
    answer:
      "Laravel didukung selama aplikasi memenuhi persyaratan runtime lingkungan hosting. Pastikan kebutuhan versi PHP, Composer, Artisan, document root, dan dependensi proyek Anda telah diverifikasi kesesuaiannya sebelum deployment.",
  },
  {
    id: "database",
    question: "Apakah saya mendapatkan database?",
    answer:
      "Ya, paket hosting YiHosting mendukung database MySQL dan MariaDB. Detail batas jumlah dan kapasitas database untuk masing-masing paket akan dikonfirmasi secara resmi sebelum pembayaran.",
  },
  {
    id: "ssl-gratis",
    question: "Apakah SSL gratis?",
    answer:
      "Ya, SSL gratis dan diaktifkan secara otomatis untuk membantu mengamankan koneksi HTTPS pada website Anda.",
  },
  {
    id: "email-hosting",
    question: "Apakah tersedia email hosting?",
    answer:
      "Ya, layanan email hosting sudah termasuk dalam paket agar Anda dapat menggunakan alamat email dengan domain sendiri.",
  },
  {
    id: "backup",
    question: "Apakah ada fitur backup?",
    answer:
      "Ya, YiHosting menyediakan backup otomatis mingguan sesuai ketentuan layanan. Kami tetap menyarankan Anda menyimpan salinan cadangan mandiri sebelum melakukan perubahan besar.",
  },
  {
    id: "akses-ssh",
    question: "Apakah pelanggan mendapatkan akses SSH?",
    answer:
      "Tidak. YiHosting adalah layanan Web Hosting berbasis akun di mana pengelolaan file dan website dilakukan melalui antarmuka browser (File Manager). Akses SSH atau terminal server tidak tersedia untuk pelanggan.",
  },
  {
    id: "hubungkan-domain",
    question: "Bagaimana cara menghubungkan domain?",
    answer:
      "Anda dapat menggunakan domain yang sudah dimiliki dengan mengarahkan pengaturan DNS ke akun hosting setelah aktivasi. Panduan konfigurasi domain diberikan bersamaan dengan informasi akses akun hosting Anda.",
  },
  {
    id: "proses-aktivasi",
    question: "Bagaimana proses aktivasi hosting?",
    answer:
      "Setelah Anda memilih paket, mengisi data pemesanan, dan menyelesaikan pembayaran yang terverifikasi, akun hosting akan diaktifkan dan informasi akses akan dikirimkan ke kontak yang Anda daftarkan.",
  },
  {
    id: "hubungi-support",
    question: "Bagaimana cara menghubungi support?",
    answer:
      "Kanal kontak support resmi YiHosting sedang dalam tahap finalisasi untuk perilisan penuh. Anda dapat meninggalkan catatan kebutuhan melalui formulir pratinjau pemesanan agar tercatat saat layanan checkout resmi dibuka.",
  },
];
