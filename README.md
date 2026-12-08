# YiHosting Landing Page & Order System

Landing page resmi dan sistem pemesanan web hosting berbasis akun untuk **YiHosting** (paket Mahasiswa, Developer, dan Pro). Dibangun dengan Next.js 16 (App Router + Turbopack), React 19, TypeScript, Tailwind CSS v4, dan Prisma ORM (MySQL/MariaDB).

## Quick Start untuk Pengguna Antigravity

Jika Anda membuka proyek ini di **Google Antigravity**, ikuti langkah singkat berikut:

1. **Clone & buka folder proyek** `landingpage-yihosting` sebagai workspace di Antigravity.
2. **Paste prompt ini ke chat Antigravity** untuk setup otomatis di mesin Anda:
   ```text
   Baca README.md dan AGENTS.md di workspace ini. Tolong bantu setup proyek ini di mesin saya:
   1. Jalankan npm install
   2. Salin .env.example ke .env (tanya saya kredensial MySQL/MariaDB dulu jika belum ada)
   3. Jalankan npx prisma generate, npx prisma db push, dan node prisma/seed.mjs
   4. Verifikasi dengan npm run lint && npx tsc --noEmit && npm run build
   5. Jalankan server lokal agar saya bisa preview di browser.
   ```
3. **Catatan penting saat bekerja dengan Antigravity di repo ini:**
   - File `AGENTS.md` berisi aturan Next.js 16 (jangan dihapus agar `git status` tetap bersih).
   - File `DESIGN.md` berisi panduan visual proyek: **100% Monochrome Hitam (`#050505`) & Liquid Chrome Putih/Silver** tanpa border statis antar-section.
   - Jika hanya ingin melihat atau mengedit tampilan landing page (UI), Anda **tidak wajib** menyalakan MySQL terlebih dahulu. MySQL/MariaDB hanya diperlukan saat mengetes API `/api/plans` dan submit form `/api/orders`.

## Fitur Utama

- **Landing Page Full-Width & Responsif (Mobile, Tablet, Desktop)**:
  - Layout full-width kanan-kiri (`max-w-[1680px]`) dengan padding tepi adaptif dan tipografi fluid `clamp()`.
  - **Top Navbar Morphing (`Navbar.tsx`)**: transparan menyatu penuh dengan `Hero` saat di atas, lalu mengecil menjadi kapsul frosted-glass transparan saat di-scroll, dilengkapi `<GooeyNav />` WebGL2 (desktop) dan drawer menu berlabel `Menu` (mobile) untuk 6 section utama (`Beranda`, `Hosting`, `Fitur`, `Layanan`, `Cara Kerja`, `FAQ`).
  - **Hero**: latar belakang WebGL2 `LiquidChrome` (di-defer setelah LCP) dengan teks rotasi CSS murni.
  - **Showcase & Konten**: `LogoLoop` (PHP, Laravel, WordPress, MySQL, MariaDB, SSL Otomatis memakai SVG inline ringan `StackIcons.tsx`), kartu harga `PixelCard`, fitur unggulan `MagicBento`, detail layanan & segmen pengguna, alur pemesanan 6 langkah (`Stepper`), FAQ accordion CSS murni, serta halaman legal (`/syarat-ketentuan` dan `/kebijakan-privasi`).
- **Form Pemesanan 6 Langkah (`OrderModal`, lazy-loaded)**:
  - Langkah: Paket, Domain, Pelanggan, Website, Review, dan Konfirmasi.
  - Validasi client dan server menggunakan Zod v4, proteksi duplikasi submit (`idempotencyKey`), dan rate limit per IP.
- **Performa Teroptimasi**:
  - Target Lighthouse produksi: **Desktop 100 / 100 / 100 / 100** dan **Mobile (Slow 4G) 94 / 100 / 100 / 100** (`experimental.inlineCss: true`, `optimizePackageImports`, lazy-load `OrderModal`, `LiquidChrome`, dan `GooeyNav`).

## Tech Stack

- **Framework**: Next.js `16.4.6` (App Router + Turbopack)
- **UI**: React `19.3.1`, TypeScript `6`, Tailwind CSS `v4`, Lucide React, WebGL2
- **Validasi**: Zod `v4`
- **Database & ORM**: MySQL / MariaDB dengan Prisma `v6`

## Prasyarat

Pastikan mesin lokal atau server sudah terpasang:

- **Node.js** versi 20 LTS atau lebih baru
- **npm** versi 10+
- **MySQL 8+** atau **MariaDB 10.6+** (dibutuhkan agar API `/api/plans` dan `/api/orders` berfungsi)

## Cara Install & Menjalankan Manual di Lokal

### 1. Clone & Install Dependensi

```bash
git clone <url-repository>
cd landingpage-yihosting
npm install
```

### 2. Konfigurasi Environment Variable

Salin file `.env.example` menjadi `.env`:

```bash
cp .env.example .env
```

Edit `.env` dan isi kredensial database MySQL/MariaDB Anda:

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/yihosting"
```

Pastikan database `yihosting` (atau nama database pilihan Anda) sudah dibuat di MySQL/MariaDB.

### 3. Setup Database & Seed Paket Hosting

Generate Prisma Client, buat tabel di database, lalu isi data awal paket hosting:

```bash
npx prisma generate
npx prisma db push
node prisma/seed.mjs
```

> Jika nanti proyek menggunakan riwayat migrasi di `prisma/migrations`, gunakan `npx prisma migrate dev` di lokal atau `npx prisma migrate deploy` di server produksi.

### 4. Jalankan Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Struktur Proyek

```text
.
├── prisma/
│   ├── schema.prisma        # Skema database (customers, hosting_plans, orders, order_logs)
│   └── seed.mjs             # Seed awal paket hosting (Mahasiswa, Developer, Pro)
├── public/                  # Aset statis
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── plans/       # GET /api/plans
│   │   │   └── orders/      # POST /api/orders & GET /api/orders/[orderNumber]
│   │   ├── kebijakan-privasi/
│   │   ├── syarat-ketentuan/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/          # Navbar morphing, Hero, Pricing, Bento, Stepper, OrderModal, WebGL2
│   ├── data/
│   │   └── yihosting.ts     # Sumber konten utama (NAV_LINKS, paket, fitur, FAQ)
│   └── lib/
│       ├── prisma.ts        # Singleton PrismaClient
│       ├── rate-limit.ts    # Rate limiter in-memory untuk endpoint order
│       └── schemas/order.ts # Skema validasi Zod untuk pemesanan
├── .env.example             # Template environment variable
├── AGENTS.md                # Aturan Next.js 16 untuk AI coding agent
├── DESIGN.md                # Panduan desain visual proyek
├── next.config.ts
└── package.json
```

## Endpoint API

| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| `GET` | `/api/plans` | Mengambil daftar paket hosting aktif dari tabel `hosting_plans`. |
| `POST` | `/api/orders` | Membuat pesanan baru (validasi Zod, `idempotencyKey`, menyimpan ke `customers`, `orders`, dan `order_logs`). Mengembalikan `orderNumber` dan `accessToken`. |
| `GET` | `/api/orders/[orderNumber]` | Mengambil ringkasan status pesanan. Wajib menyertakan token akses via query `?token=<accessToken>` atau header `x-order-token`. |

## Panduan Deploy ke Server (Production)

1. **Pull kode terbaru di server** dan pastikan file `.env` sudah dibuat dengan `DATABASE_URL` produksi (jangan pernah commit `.env` ke Git).
2. **Install dependensi**:
   ```bash
   npm ci
   ```
3. **Sinkronkan Prisma & database**:
   ```bash
   npx prisma generate
   npx prisma db push
   node prisma/seed.mjs
   ```
   *(Skrip `prisma/seed.mjs` memakai `upsert`, sehingga aman dijalankan ulang tanpa menduplikasi data paket).*
4. **Build aplikasi**:
   ```bash
   npm run build
   ```
5. **Jalankan server produksi** (default port `3000`):
   ```bash
   npm run start
   ```
   Untuk server Linux/VPS, disarankan menjalankan `npm run start` menggunakan **PM2** atau **systemd** dan menaruhnya di belakang reverse proxy seperti **Nginx** atau **Caddy** dengan HTTPS.

## Skrip Tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server development Next.js. |
| `npm run lint` | Menjalankan pemeriksaan ESLint. |
| `npx tsc --noEmit` | Memeriksa tipe TypeScript tanpa menghasilkan file output. |
| `npm run build` | Membangun bundle produksi Next.js. |
| `npm run start` | Menjalankan hasil build produksi. |

## Troubleshooting & Catatan untuk Tim

- **Menghentikan server di port `3000`**: Tekan `Ctrl + C` di terminal aktif. Jika masih tertinggal di background (Linux), jalankan `pkill -f "next start"` atau `fuser -k 3000/tcp`.
- **Tes Lighthouse yang akurat**: Selalu uji pada mode produksi (`npm run build && npm run start`) di tab **Incognito** pada `http://localhost:3000` (bukan `npm run dev`), agar hasil tidak terpengaruh HMR, `next-devtools`, atau ekstensi browser.
- **Mengubah konten atau harga**: Data tampilan landing page ada di `src/data/yihosting.ts`. Jika harga atau ID paket diubah, pastikan ikut memperbarui `prisma/seed.mjs` dan jalankan ulang seed agar validasi harga di server tetap sinkron.
- **Keamanan file rahasia**: File `.env` sudah dikecualikan di `.gitignore`. Gunakan `.env.example` jika ada penambahan environment variable baru.
- **Cek sebelum push**: Biasakan menjalankan `npm run lint && npx tsc --noEmit && npm run build` sebelum melakukan push ke server.
