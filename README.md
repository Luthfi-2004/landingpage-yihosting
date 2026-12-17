# YiHosting Landing Page & Billing System

Repositori resmi **YiHosting** (`https://landing.yipanel.my.id`) untuk landing page, sistem pemesanan hosting (**Checkout-First**), tagihan QRIS (kode unik otomatis `1–499`, batas bayar 10 menit), perpanjangan layanan, serta dashboard verifikasi admin untuk panel server **Yipanel**.

---

## 1. Aturan Wajib untuk Developer & AI Coding Agent

Sebelum memodifikasi kode di repositori ini, patuhi aturan teknis berikut:

1. **Next.js 16 App Router (`src/proxy.ts`, bukan `middleware.ts`)**:
   - Proteksi route admin (`/admin/orders/:path*`, `/api/admin/:path*`) berada di `src/proxy.ts`. Jangan membuat `src/middleware.ts` baru.
   - Baca juga `AGENTS.md` sebelum mengubah API Next.js (jangan menghapus `AGENTS.md`).
2. **NextAuth v4 (`next-auth@^4.24.15`)**:
   - Autentikasi pelanggan menggunakan **NextAuth v4** di `src/lib/auth.ts` (`GoogleProvider`, `session.strategy: "jwt"`, `pages.signIn: "/login"`).
   - **Bukan** NextAuth v5/Auth.js: jangan memakai `trustHost`, `AUTH_URL`, atau `AUTH_SECRET`; gunakan `NEXTAUTH_URL` dan `NEXTAUTH_SECRET`.
3. **Autentikasi Admin Terpisah dari Google OAuth**:
   - Login admin memakai form `/login` atau `/admin/login` -> `POST /api/admin/login` yang membandingkan `ADMIN_EMAIL` & `ADMIN_SECRET` via `crypto.timingSafeEqual`, lalu menerbitkan cookie HttpOnly HMAC-SHA256 `yihosting_admin_session` (`src/lib/admin-auth.ts`).
4. **Pertahankan Dynamic Route Folder & Idempotency MariaDB**:
   - Jangan mengubah nama folder `src/app/invoice/[orderCode]/` maupun `src/app/api/notifications/[id]/read/`.
   - Pertahankan transaksi atomik (`prisma.$transaction`), `updateMany({ where: { paymentStatus: "UNPAID" } })`, `SELECT ... FOR UPDATE`, `GET_LOCK`/`RELEASE_LOCK`, serta unique constraint harian `user_notifications` (`P2002` handling).
5. **Single Source of Truth Harga**:
   - Seluruh perhitungan harga, diskon, dan masa aktif wajib mengacu ke `getPackagePricingBreakdown()` dan `getBillingCycleDurationDays()` di `src/config/packages.ts` (server tidak pernah mempercayai nominal total dari client).
6. **Keamanan `.env`**:
   - **Dilarang keras** meng-commit file `.env` asli ke Git (sudah diabaikan di `.gitignore`). Gunakan `.env.example` yang hanya berisi placeholder.

---

## 2. Tentang Proyek & Fitur Utama

- **Alur Pricing Pola #3 (Checkout-First)**: Landing page menampilkan 1 harga jangkar efektif per bulan paling hemat (tarif 1 Tahun / Diskon 20%) beserta keterangan transparan (*"setara/bln"*, total bayar tahunan, dan ketersediaan durasi 1, 3, 6 & 12 bulan). Pemilihan durasi lengkap dilakukan di `/order`.
- **4 Pilihan Durasi di `/order` (Kartu Radio Vertikal)**: `1 Bulan (0%)`, `3 Bulan (-6%)`, `6 Bulan (-13%)`, dan `1 Tahun (-20%, Paling Hemat, pre-selected)`. Seluruh area kartu dapat diklik dan langsung menyinkronkan **Ringkasan Pesanan** secara real-time.
- **Transparansi Biaya & QRIS**: `Biaya Setup` gratis (`Rp 0`) dan kode unik QRIS acak (`1–499`) ditambahkan otomatis saat tagihan dibuat (dengan keterangan eksplisit *"Belum termasuk kode unik QRIS (1–499)"* pada kartu durasi & Ringkasan Pesanan).
- **Retensi Parameter `paket` & `siklus` saat Login Google**: Perubahan paket atau durasi di `/order` langsung disinkronkan ke URL query (`?paket=<slug>&siklus=<cycle>`), tetap bertahan saat halaman di-refresh maupun setelah alur redirect Google OAuth (`/login?callbackUrl=...`), dan jatuh dengan aman ke default (`starter`, `yearly`) jika parameter kosong/tidak valid.
- **UX Ringan & Mobile-First (`360px` & `390px`)**: Navbar langsung tampil dalam kapsul frosted-glass terpusat sejak `y = 0`, render awal instan tanpa transisi gelap-ke-terang (`intro={false}`), serta responsif penuh tanpa horizontal overflow di mobile maupun desktop.
- **Cek Subdomain Real-Time & Bukti Pembayaran**: Validasi subdomain `*.yipanel.my.id` berlapis (regex, blacklist + `RESERVED_SUBDOMAINS`, MariaDB, dan DNS lookup), polling status invoice otomatis, serta cetak bukti pembayaran resmi berbasis `react-pos-engine`.

---

## 3. Tech Stack & Arsitektur Singkat

| Kategori | Paket / Teknologi (`package.json`) |
| --- | --- |
| Framework & Runtime | Next.js `16.4.6` (App Router + Turbopack), React `19.3.1`, TypeScript `6.0.3` |
| Styling & UI | Tailwind CSS `4.3.5`, Radix UI `1.8.4`, Lucide React `1.86.0`, Sonner `2.0.8` |
| Database & ORM | MariaDB / MySQL (`yipanel_billing`), Prisma `6.19.3` |
| Autentikasi & Keamanan | NextAuth `4.24.15` (Google OAuth JWT), HMAC-SHA256 cookie admin, `lru-cache` `11.6.0` |
| Form, Validasi & Tabel | React Hook Form `7.93.0`, Zod `4.6.7`, TanStack Table `9.3.1`, `react-pos-engine` `2.1.6` |

### Struktur Folder Utama

```text
.
├── assets/fonts/                         # Arsip lokal file .woff2 resmi & tautan lisensi SIL OFL 1.1
├── prisma/schema.prisma                  # Skema MariaDB: yipanel_orders & user_notifications
├── public/images/                        # Aset statis termasuk QRIS (qris-yihosting.png) & login-cover.svg
├── src/
│   ├── proxy.ts                          # Guard Next.js 16 untuk /admin/orders/* & /api/admin/*
│   ├── config/packages.ts                # Single source of truth paket, diskon, & getPackagePricingBreakdown()
│   ├── data/yihosting.ts                 # Konten landing page, fitur, FAQ, & navigasi
│   ├── lib/                              # auth, admin-auth, prisma, validations, service-expiry, invoice-service, utils
│   ├── app/                              # Halaman App Router & Route Handlers API
│   └── components/                       # Landing sections, OrderFormClient, AdminDashboardClient, invoice/, ui/
├── .env.example                          # Template environment variable (tanpa kredensial asli)
└── next.config.ts                        # Konfigurasi image remotePatterns, redirects /privacy & /terms
```

---

## 4. Skema Paket, Harga & Masa Aktif

Seluruh kalkulasi di UI maupun backend (`POST /api/orders` & `POST /api/orders/renew`) memakai `getPackagePricingBreakdown()` di `src/config/packages.ts`.

### A. Durasi, Diskon & Masa Aktif Backend

| Key (`BillingCycle`) | Label | Diskon | Masa Aktif Backend (`getBillingCycleDurationDays`) |
| --- | --- | ---: | ---: |
| `monthly` | 1 Bulan | `0%` | `30 hari` |
| `quarterly` | 3 Bulan | `6%` | `90 hari` |
| `semiannual` | 6 Bulan | `13%` | `180 hari` |
| `yearly` | 1 Tahun *(default / Paling Hemat)* | `20%` | `360 hari` |

### B. Tabel Harga Real Paket

| Paket (`packageSlug`) | 1 Bulan (0%) | 3 Bulan (-6%) | 6 Bulan (-13%) | 1 Tahun (-20%) | Efektif /bln (1 Thn) |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Starter Mahasiswa** (`starter`) | `Rp 20.000` | `Rp 56.400` | `Rp 104.400` | `Rp 192.000` | `Rp 16.000 /bln` |
| **Bisnis UMKM** (`umkm`) | `Rp 45.000` | `Rp 126.900` | `Rp 234.900` | `Rp 432.000` | `Rp 36.000 /bln` |
| **Slot VPS (Tahap 3.0)** (`vps`) | `Rp 120.000` | `Rp 338.400` | `Rp 626.400` | `Rp 1.152.000` | `Rp 96.000 /bln` |

### C. Siklus Layanan Opsi B (`src/lib/service-expiry.ts`) & Idempotency

- **Order Baru (`NEW`)**: Batas bayar QRIS **10 menit** (`expiresAt`). Saat admin menandai `PAID`, `serviceExpiresAt` diisi otomatis `paidAt + durationDays` (`30 / 90 / 180 / 360` hari).
- **Fase Layanan `PAID`**: `ACTIVE` (`> H-5`), `EXPIRING_SOON` (`H-5 s/d H-0`, toast harian `RENEWAL_REMINDER`), `GRACE_PERIOD` (`H+1 s/d H+5`, toast harian `EXPIRED_WARNING`), dan `SUSPENDED` (`> H+5`, tampil sebagai `PERLU SUSPEND` di `/admin/orders` sebagai penanda suspend manual di `yipanel.my.id`).
- **Perpanjangan (`RENEWAL`)**: Jika dilunasi sebelum jatuh tempo, `serviceExpiresAt` ditambah dari jatuh tempo lama; jika saat masa tenggang/suspend, ditambah dari `paidAt`. Tarif perpanjangan mengikuti paket & durasi yang sama.
- **Anti-Race-Condition**: `PATCH /api/admin/orders/[orderCode]` memakai klaim atomik `UNPAID -> PAID`; `POST /api/orders/renew` memakai `SELECT ... FOR UPDATE`; `POST /api/orders` memakai `GET_LOCK`/`RELEASE_LOCK`; `GET /api/notifications/unread` memakai unique key harian `(userEmail, orderCode, type, notifyDate)`.

---

## 5. Tipografi / Font yang Digunakan

Seluruh font web dimuat melalui `next/font/google` di `src/app/layout.tsx` dengan `display: "swap"` sehingga Next.js otomatis melakukan **self-hosting** file `.woff2` saat build (tanpa request ke CDN eksternal saat runtime) lengkap dengan metric-matched fallback.

| Nama Font | Peran di UI | Bobot & Style | CSS Variable & Utility | Sumber & Fallback | Lisensi |
| --- | --- | --- | --- | --- | --- |
| **Schibsted Grotesk** | Display, Headline, UI, Body, Label | Variable `400–900`, `normal`, subset `latin` | `--font-schibsted` -> `--font-sans`, `--font-display`, `--font-headline`, `--font-title`, `--font-body`, `--font-label` | `next/font/google` (self-hosted) -> `Schibsted Grotesk Fallback`, `ui-sans-serif`, `system-ui`, `sans-serif` | SIL Open Font License 1.1 |
| **Chivo Mono** | Data teknis di `/order`, `/invoice`, `/pesanan-saya`, `/admin/*` (harga, kode unik, `orderCode`, domain, status) | Variable `100–900`, `normal`, subset `latin`, `preload: false` | `--font-chivo-mono` -> `--font-mono` | `next/font/google` (self-hosted) -> `Chivo Mono Fallback`, `ui-monospace`, `monospace` | SIL Open Font License 1.1 |

- **Konfigurasi runtime**: `src/app/layout.tsx` & `src/app/globals.css`.
- **Arsip file font lokal untuk desain (Figma/Canva/promo)**: Tersedia di `assets/fonts/` (`SchibstedGrotesk-Variable-Latin.woff2`, `ChivoMono-Variable-Latin.woff2`, serta tautan unduhan `.ttf` resmi di `assets/fonts/README.md`).

---

## 6. Daftar Halaman & Endpoint API Utama

### Halaman Publik
- `/` — Landing page utama (Hero, Tech Stack, Pricing Checkout-First, Fitur Utama, Detail Layanan, Cara Kerja, FAQ, Footer).
- `/order` — Konfigurasi paket, 4 kartu radio durasi, cek ketersediaan subdomain, & Ringkasan Pesanan live (guest dapat meninjau & memilih durasi; submit order mewajibkan sesi Google).
- `/login` & `/admin/login` — Halaman masuk terpadu (form admin + tombol Login Google).
- `/kebijakan-privasi` & `/syarat-ketentuan` — Halaman legal (juga menerima redirect permanen dari `/privacy` dan `/terms`).

### Halaman Terproteksi
- `/pesanan-saya` — Riwayat layanan pelanggan, status masa aktif, & tombol perpanjangan (wajib sesi Google).
- `/invoice/[orderCode]` — Halaman tagihan QRIS, zoom modal QRIS, polling status live, & cetak bukti pembayaran `react-pos-engine` (wajib pemilik order atau admin).
- `/admin/orders` — Dashboard verifikasi pembayaran & daftar invoice admin (wajib cookie `yihosting_admin_session` via `src/proxy.ts`).

### Endpoint API Utama
- `POST /api/orders` — Buat order baru (`NEW`, wajib sesi Google, harga dihitung ulang di server via `getPackagePricingBreakdown()`).
- `POST /api/orders/renew` — Buat/reuse invoice perpanjangan (`RENEWAL`, wajib sesi Google).
- `GET /api/orders/[orderCode]/status` & `POST /api/orders/[orderCode]/cancel` — Cek status invoice & batal mandiri pelanggan.
- `GET /api/domains/check` — Cek ketersediaan subdomain `*.yipanel.my.id`.
- `GET /api/notifications/unread` & `PATCH /api/notifications/[id]/read` — Notifikasi pengingat perpanjangan harian otomatis.
- `POST /api/admin/login`, `POST /api/admin/logout`, `GET /api/admin/orders`, `PATCH /api/admin/orders/[orderCode]` — Autentikasi & manajemen status order admin.
- `GET/POST /api/auth/[...nextauth]` — Handler NextAuth v4 Google OAuth.

---

## 7. Panduan Instalasi & Pengembangan Lokal

Prasyarat: **Node.js 20+**, **npm 10+**, dan **MariaDB 10.6+ / MySQL 8+**.

1. **Install dependensi**:
   ```bash
   npm install
   ```
2. **Salin template environment variable**:
   ```bash
   cp .env.example .env
   ```
   Lengkapi nilai variabel berikut di `.env` (jangan pernah commit `.env`):

   | Nama Variabel | Fungsi |
   | --- | --- |
   | `DATABASE_URL` | Connection string MariaDB/MySQL ke database `yipanel_billing` |
   | `NEXTAUTH_URL` | Base URL aplikasi (`http://localhost:3000` lokal / `https://landing.yipanel.my.id` produksi) |
   | `NEXTAUTH_SECRET` | Secret enkripsi JWT NextAuth v4 (string acak min. 32 karakter) |
   | `GOOGLE_CLIENT_ID` | Client ID Google OAuth 2.0 |
   | `GOOGLE_CLIENT_SECRET` | Client Secret Google OAuth 2.0 |
   | `ADMIN_EMAIL` | Email login admin (`/api/admin/login`) |
   | `ADMIN_SECRET` | Password admin sekaligus kunci penanda tangan cookie HMAC-SHA256 |
   | `ADMIN_WHATSAPP` | Nomor WhatsApp tujuan konfirmasi pembayaran (format `628...`) |
   | `RESERVED_SUBDOMAINS` | Daftar subdomain terlarang tambahan (dipisah koma, mis. `landing,demo,ujian`) |

3. **Siapkan database & sinkronkan Prisma**:
   ```sql
   CREATE DATABASE IF NOT EXISTS yipanel_billing;
   ```
   ```bash
   npx prisma generate && npx prisma db push
   ```
4. **Jalankan server development**:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000).

### Konfigurasi Google Cloud Console & Reverse Proxy Produksi
- **Authorized JavaScript origins**: `http://localhost:3000` (lokal), `https://landing.yipanel.my.id` (produksi).
- **Authorized redirect URIs**: `http://localhost:3000/api/auth/callback/google` (lokal), `https://landing.yipanel.my.id/api/auth/callback/google` (produksi).
- **Produksi**: Pastikan HTTPS aktif dan reverse proxy (Cloudflare Tunnel / Nginx) meneruskan header `X-Forwarded-Proto: https` dan `X-Forwarded-Host: landing.yipanel.my.id`.

---

## 8. Quality Gate & Checklist Verifikasi

Jalankan perintah berikut sebelum `git push` atau deploy produksi:

```bash
npx tsc --noEmit && npm run lint && npm run build
```

### Checklist Uji Manual Pasca-Deploy (`https://landing.yipanel.my.id`)
- [ ] Uji alur Login Google live dari `/order?paket=umkm&siklus=semiannual` -> klik **"Masuk dengan Google untuk Lanjut"** -> pastikan setelah callback kembali ke `/order` paket `umkm` dan durasi `6 Bulan` tetap terpilih.
- [ ] Buat 1 pesanan uji, pastikan nominal tagihan QRIS = `harga paket + kode unik (1–499)` dan gambar `/images/qris-yihosting.png` tampil tajam.
- [ ] Login admin di `/login`, verifikasi tombol **Tandai Lunas** menambah `serviceExpiresAt` sesuai durasi (`30 / 90 / 180 / 360` hari), lalu cek cetak **Bukti Pembayaran** di `/invoice/[orderCode]`.
