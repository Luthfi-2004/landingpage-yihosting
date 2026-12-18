export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ComparisonRow {
  id: string;
  aspect: string;
  yihosting: string;
  conventional: string;
}

export interface TrustGuarantee {
  id: string;
  title: string;
  description: string;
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

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: "panel-overhead",
    aspect: "Beban Panel & Performa",
    yihosting:
      "Yipanel ringan dengan overhead RAM minim—resource fokus ke aplikasi dan database Anda.",
    conventional:
      "Panel tradisional berat yang memakan porsi RAM sebelum website sempat menerima trafik.",
  },
  {
    id: "pricing-transparency",
    aspect: "Harga & Perpanjangan",
    yihosting:
      "Harga real transparan, biaya setup Rp 0, tanpa biaya lisensi panel atau lonjakan harga mendadak.",
    conventional:
      "Promo tahun pertama murah, tetapi tarif perpanjangan sering naik 2–3x lipat.",
  },
  {
    id: "domain-flexibility",
    aspect: "Domain untuk Mulai",
    yihosting:
      "Gratis subdomain siap pakai (*.yipanel.my.id) langsung aktif, atau hubungkan domain sendiri.",
    conventional:
      "Wajib membeli domain berbayar terlebih dahulu sebelum proyek bisa diakses publik.",
  },
  {
    id: "developer-workflow",
    aspect: "Alur Deploy & Kontrol",
    yihosting:
      "File Manager + Web Terminal, FTP Chroot (UMKM), hingga Root Linux & Docker (Slot VPS).",
    conventional:
      "Antarmuka penuh menu usang dan akses developer dibatasi di paket-paket awal.",
  },
  {
    id: "payment-support",
    aspect: "Pembayaran & Bantuan",
    yihosting:
      "Bayar QRIS sesuai nominal asli paket, aktivasi terverifikasi admin, dan bantuan deploy langsung via WhatsApp.",
    conventional:
      "Proses tiket support antre panjang dengan jawaban template generik.",
  },
];

export const TRUST_GUARANTEES: TrustGuarantee[] = [
  {
    id: "explicit-resources",
    title: "Resource Jelas, Tanpa Klaim Unlimited Semu",
    description:
      "Setiap paket mencantumkan kapasitas SSD/ZFS, jumlah database MariaDB, dan batas domain secara eksplisit sejak awal.",
  },
  {
    id: "deploy-assistance",
    title: "Bantuan Deploy & DNS Sampai Online",
    description:
      "Bingung mengarahkan A Record domain atau upload proyek pertama? Tim YiHosting bantu langsung lewat WhatsApp setelah aktivasi.",
  },
  {
    id: "zero-hidden-fees",
    title: "Harga Real Tanpa Biaya Tersembunyi",
    description:
      "Biaya setup Rp 0, tanpa biaya lisensi control panel tambahan, dan tagihan QRIS mengikuti harga asli paket yang Anda pilih.",
  },
  {
    id: "manual-verification",
    title: "Aktivasi Terverifikasi untuk Keamanan Server",
    description:
      "Setiap akun diaktifkan dan diverifikasi manual oleh admin agar isolasi tenant serta stabilitas node Yipanel tetap terjaga.",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: "01",
    title: "Pilih Paket & Durasi",
    description:
      "Tentukan paket Starter Mahasiswa, Bisnis UMKM, atau Slot VPS dengan pilihan durasi 1, 3, 6, atau 12 bulan (hemat hingga 20%).",
  },
  {
    step: "02",
    title: "Tentukan Alamat Domain",
    description:
      "Gunakan subdomain gratis *.yipanel.my.id dengan cek ketersediaan instan, atau masukkan domain yang sudah Anda miliki.",
  },
  {
    step: "03",
    title: "Bayar QRIS Harga Asli",
    description:
      "Scan kode QRIS pada halaman tagihan dan bayar sesuai nominal asli paket sebelum batas waktu 10 menit berakhir.",
  },
  {
    step: "04",
    title: "Verifikasi & Aktivasi Admin",
    description:
      "Konfirmasi pembayaran via WhatsApp. Admin memverifikasi transaksi dan mengaktifkan akun Yipanel Anda secara manual.",
  },
  {
    step: "05",
    title: "Upload Proyek & Database",
    description:
      "Login ke Yipanel lewat browser untuk unggah file website, impor database MariaDB, atau jalankan perintah lewat Web Terminal.",
  },
  {
    step: "06",
    title: "HTTPS Aktif & Website Online",
    description:
      "Sertifikat SSL otomatis mengamankan domain Anda sehingga proyek langsung siap diakses penguji, klien, atau pelanggan.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "apa-itu-yihosting",
    question: "Apa itu YiHosting dan panel Yipanel?",
    answer:
      "YiHosting adalah layanan web hosting dan container VPS yang ditenagai control panel Yipanel. Panel ini dirancang ringan dan langsung dapat diakses dari browser sehingga mahasiswa, developer, dan UMKM bisa fokus mengembangkan aplikasi tanpa repot administrasi server.",
  },
  {
    id: "perlu-beli-domain",
    question: "Apakah saya wajib membeli domain dulu untuk mulai?",
    answer:
      "Tidak wajib. Anda bisa langsung memakai subdomain gratis siap pakai (*.yipanel.my.id) saat memesan. Jika sudah memiliki domain sendiri (.com, .id, dll.), Anda cukup mengarahkan A Record DNS ke IP server Yipanel setelah akun aktif.",
  },
  {
    id: "dukungan-laravel-wordpress",
    question: "Apakah mendukung Laravel, PHP, WordPress, dan Docker?",
    answer:
      "Paket Starter Mahasiswa dan Bisnis UMKM mendukung PHP, WordPress, MariaDB, serta proyek Laravel yang sesuai runtime hosting. Jika proyek Anda membutuhkan akses Root Linux, custom port, atau Docker, pilih paket Slot VPS (Tahap 3.0).",
  },
  {
    id: "akses-terminal-root",
    question: "Apakah tersedia Web Terminal atau akses Root Linux?",
    answer:
      "Ya. Paket Starter Mahasiswa sudah dilengkapi Web Terminal dari browser, Bisnis UMKM menyediakan 3 akun FTP Chroot, dan Slot VPS (Tahap 3.0) memberikan akses penuh Root Linux di dalam container LXD terisolasi.",
  },
  {
    id: "proses-aktivasi",
    question: "Berapa lama proses aktivasi setelah bayar QRIS?",
    answer:
      "Pembayaran menggunakan QRIS sesuai harga asli paket (biaya setup Rp 0). Setelah Anda mengirim konfirmasi via WhatsApp dari halaman tagihan, admin akan memverifikasi dan mengaktifkan akun Yipanel Anda secara manual, lalu mengirimkan detail aksesnya.",
  },
  {
    id: "ssl-dan-backup",
    question: "Apakah SSL dan backup sudah termasuk?",
    answer:
      "Ya. Setiap domain dan subdomain mendapatkan sertifikat SSL otomatis untuk koneksi HTTPS yang aman serta backup otomatis mingguan. Kami tetap menyarankan menyimpan salinan mandiri sebelum pembaruan besar.",
  },
  {
    id: "durasi-dan-perpanjangan",
    question: "Bagaimana aturan diskon durasi dan perpanjangan layanan?",
    answer:
      "Tersedia pilihan durasi 1 bulan (normal), 3 bulan (diskon 6%), 6 bulan (diskon 13%), dan 1 tahun (diskon 20%). Tarif perpanjangan mengikuti harga paket dan durasi yang sama, dan pengingat perpanjangan akan muncul otomatis di dashboard akun mulai H-5 sebelum jatuh tempo.",
  },
  {
    id: "bantuan-deploy",
    question: "Bagaimana jika saya kesulitan saat upload atau pointing DNS?",
    answer:
      "Anda bisa langsung menghubungi admin YiHosting melalui tombol WhatsApp yang tersedia di halaman tagihan maupun dashboard akun. Kami siap membantu panduan upload file, impor MariaDB, hingga konfigurasi DNS domain Anda sampai online.",
  },
];
