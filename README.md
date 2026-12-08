# YiHosting Landing Page & Order System

Landing page resmi dan sistem pemesanan web hosting berbasis akun untuk **YiHosting** (paket Mahasiswa, Developer, dan Pro). Dibangun dengan Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, dan Prisma ORM (MySQL/MariaDB).

## Fitur Utama

- **Landing Page Interaktif**:
  - Hero dengan latar belakang WebGL2 `LiquidChrome` dan tipografi animasi.
  - Navigasi tunggal responsif (`FloatingSideRail` dengan `GooeyNav` WebGL2): rail vertikal di kiri pada desktop dan dock horizontal di bawah pada mobile.
  - Showcase stack pendukung (`LogoLoop`: PHP, Laravel, WordPress, MySQL, MariaDB, SSL Otomatis).
  - Kartu harga interaktif (`PixelCard`), fitur unggulan (`MagicBento`), alur pemesanan 6 langkah (`Stepper`), dan FAQ.
  - Halaman legal: `/syarat-ketentuan` dan `/kebijakan-privasi`.
- **Form Pemesanan 6 Langkah (`OrderModal`)**:
  - Langkah: Paket, Domain, Pelanggan, Website, Review, dan Konfirmasi.
  - Validasi client dan server menggunakan Zod v4.
  - Proteksi duplikasi submit (`idempotencyKey`) dan rate limit sederhana per IP.
- **API & Database (Prisma + MySQL/MariaDB)**:
  - Penyimpanan data pelanggan, paket hosting, pesanan, dan log aktivitas pesanan.

## Tech Stack

- **Framework**: Next.js `16.4.6` (App Router + Turbopack)
- **UI**: React `19.3.1`, TypeScript `6`, Tailwind CSS `v4`, Lucide React, Motion, GSAP
- **Validasi**: Zod `v4`
- **Database & ORM**: MySQL / MariaDB dengan Prisma `v6`

## Prasyarat

Pastikan mesin lokal atau server sudah terpasang:

- **Node.js** versi 20 LTS atau lebih baru
- **npm** versi 10+
- **MySQL 8+** atau **MariaDB 10.6+** (wajib agar API `/api/plans` dan `/api/orders` berfungsi)

## Cara Menjalankan di Lokal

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

Lalu edit `.env` dan isi kredensial database MySQL/MariaDB Anda:

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/yihosting"
```

Pastikan database `yihosting` (atau nama database yang dipilih) sudah dibuat di MySQL/MariaDB.

### 3. Setup Database & Seed Paket Hosting

Generate Prisma Client, buat tabel di database, lalu isi data awal paket hosting:

```bash
npx prisma generate
npx prisma db push
node prisma/seed.mjs
```

> Jika proyek sudah menggunakan riwayat migrasi di folder `prisma/migrations`, gunakan `npx prisma migrate dev` untuk lokal atau `npx prisma migrate deploy` untuk server produksi.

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
│   ├── components/          # Komponen UI landing page, sidebar, modal order, efek WebGL2
│   ├── data/
│   │   └── yihosting.ts     # Sumber konten utama (navigasi, paket, fitur, FAQ)
│   └── lib/
│       ├── prisma.ts        # Singleton PrismaClient
│       ├── rate-limit.ts    # Rate limiter in-memory untuk endpoint order
│       └── schemas/order.ts # Skema validasi Zod untuk pemesanan
├── .env.example             # Template environment variable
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
   *(Skrip `prisma/seed.mjs` menggunakan `upsert`, sehingga aman dijalankan ulang tanpa menduplikasi paket).*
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

## Catatan untuk Tim

- **Mengubah konten atau harga**: Data tampilan landing page ada di `src/data/yihosting.ts`. Jika harga atau ID paket diubah, pastikan ikut memperbarui `prisma/seed.mjs` dan jalankan ulang seed agar validasi harga di server tetap sinkron.
- **Keamanan file rahasia**: File `.env` sudah dikecualikan di `.gitignore`. Gunakan `.env.example` jika ada penambahan environment variable baru.
- **Cek sebelum push**: Biasakan menjalankan `npm run lint && npx tsc --noEmit && npm run build` sebelum melakukan push ke server.
