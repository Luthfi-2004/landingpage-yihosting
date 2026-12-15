# YiHosting Landing Page & Billing System

Repositori resmi **YiHosting** (`https://landing.yipanel.my.id`) untuk landing page, pemesanan hosting, tagihan QRIS (kode unik `1–499`, batas bayar 10 menit), perpanjangan layanan 30 hari, serta dashboard verifikasi admin untuk panel server **Yipanel**.

---

## 1. Konteks & Aturan Wajib untuk AI Agent & Developer

Sebelum mengubah kode apa pun di repositori ini, **developer maupun AI coding agent (Antigravity, Cursor, Windsurf)** wajib mematuhi aturan berikut:

1. **Next.js 16 App Router (`src/proxy.ts`, bukan `middleware.ts`)**:
   - Proteksi route admin (`/admin/orders/:path*`, `/api/admin/:path*`) berada di `src/proxy.ts`. Jangan membuat `src/middleware.ts` baru atau mengganti konvensi Next.js 16 ini.
   - Baca juga `AGENTS.md` sebelum memodifikasi API Next.js (jangan hapus `AGENTS.md`).
2. **NextAuth v4 (`next-auth@^4.24.15`)**:
   - Autentikasi pelanggan menggunakan **NextAuth v4** di `src/lib/auth.ts` (`GoogleProvider`, `session.strategy: "jwt"`, `pages.signIn: "/login"`).
   - **Bukan** NextAuth v5/Auth.js: jangan menambahkan opsi `trustHost` atau variabel `AUTH_URL` / `AUTH_SECRET`. Gunakan `NEXTAUTH_URL` dan `NEXTAUTH_SECRET`.
3. **Autentikasi Admin Terpisah dari Google OAuth**:
   - Admin tidak menggunakan whitelist email Google (`ADMIN_EMAILS` tidak ada).
   - Login admin melalui form `/login` atau `/admin/login` -> `POST /api/admin/login` yang membandingkan `ADMIN_EMAIL` & `ADMIN_SECRET` via `crypto.timingSafeEqual`, lalu menerbitkan cookie HttpOnly HMAC-SHA256 `yihosting_admin_session` (`src/lib/admin-auth.ts`).
4. **Pertahankan Dynamic Route Folder**:
   - Jangan mengubah nama folder dynamic route Next.js, termasuk `src/app/invoice/[orderCode]/` dan `src/app/api/notifications/[id]/read/`.
5. **Pertahankan Mekanisme Idempotency & Locking MariaDB**:
   - Jangan menghapus `prisma.$transaction`, conditional `updateMany({ where: { paymentStatus: "UNPAID" } })`, `SELECT ... FOR UPDATE`, `GET_LOCK`/`RELEASE_LOCK`, maupun unique constraint harian `user_notifications` (`P2002` handling) pada endpoint transaksi & notifikasi.
6. **Keamanan Kredensial (`.env`)**:
   - **Dilarang keras** meng-commit file `.env` ke Git (sudah di-ignore di `.gitignore`). Gunakan `.env.example` yang hanya berisi placeholder.

---

## 2. Peta Arsitektur & Struktur Folder Proyek

```text
.
├── prisma/
│   └── schema.prisma                     # Skema MariaDB: yipanel_orders & user_notifications
├── public/
│   └── images/                           # Aset statis termasuk QRIS (qris-yihosting.png) & login-cover.svg
├── src/
│   ├── proxy.ts                          # Guard Next.js 16 untuk /admin/orders/* & /api/admin/*
│   ├── config/
│   │   └── packages.ts                   # Konfigurasi paket hosting (starter, umkm, vps) & harga
│   ├── data/
│   │   └── yihosting.ts                  # Konten landing page, fitur, FAQ, & navigasi
│   ├── lib/
│   │   ├── admin-auth.ts                 # Sign/verify cookie HttpOnly HMAC-SHA256 admin
│   │   ├── auth.ts                       # Konfigurasi NextAuth v4 (GoogleProvider + JWT)
│   │   ├── invoice-service.ts            # Service server otorisasi & view-model halaman invoice
│   │   ├── order-code.ts                 # Generator kode invoice (YI-XXXXXX)
│   │   ├── prisma.ts                     # Singleton PrismaClient
│   │   ├── rate-limit.ts                 # Rate limiter in-memory (lru-cache)
│   │   ├── service-expiry.ts             # Aturan siklus 30 hari Opsi B (H-5..H+5 & SUSPENDED)
│   │   ├── subdomain-availability.ts     # Cek ketersediaan subdomain (blacklist + DB + DNS lookup)
│   │   ├── utils.ts                      # Format Rupiah, masking PII, & builder URL WhatsApp
│   │   └── validations.ts                # Skema validasi Zod v4 (order, login, domain, renew)
│   ├── app/
│   │   ├── page.tsx                      # Landing page utama
│   │   ├── login/page.tsx                # Halaman login terpadu (Admin form + Google OAuth)
│   │   ├── admin/login/page.tsx          # Redirect/pintu masuk login admin
│   │   ├── admin/orders/page.tsx         # Dashboard & tabel invoice admin
│   │   ├── order/page.tsx                # Halaman pemesanan hosting
│   │   ├── pesanan-saya/page.tsx         # Riwayat layanan, sisa masa aktif, & tombol perpanjangan
│   │   ├── invoice/[orderCode]/page.tsx  # Halaman tagihan QRIS, status live, & cetak bukti lunas
│   │   ├── kebijakan-privasi/page.tsx    # Kebijakan privasi (tujuan redirect /privacy)
│   │   ├── syarat-ketentuan/page.tsx     # Syarat & ketentuan (tujuan redirect /terms)
│   │   └── api/
│   │       ├── auth/[...nextauth]/       # Handler NextAuth v4
│   │       ├── admin/login/              # POST login admin (rate-limited)
│   │       ├── admin/logout/             # POST logout admin
│   │       ├── admin/orders/             # GET daftar invoice & statistik dashboard
│   │       ├── admin/orders/[orderCode]/ # PATCH Tandai Lunas (PAID) / Batalkan (CANCELLED)
│   │       ├── domains/check/            # GET cek ketersediaan subdomain *.yipanel.my.id
│   │       ├── notifications/unread/     # GET auto-generate & ambil toast pengingat harian
│   │       ├── notifications/[id]/read/  # PATCH tandai notifikasi sudah dibaca
│   │       ├── orders/                   # POST buat order baru (NEW)
│   │       ├── orders/renew/             # POST buat/reuse invoice perpanjangan (RENEWAL)
│   │       └── orders/[orderCode]/       # GET status polling & POST cancel mandiri pelanggan
│   └── components/
│       ├── AdminDashboardClient.tsx      # Shell dashboard admin + auto-polling 5 detik
│       ├── data-table.tsx                # Tabel TanStack dengan 4 filter inti
│       ├── columns.tsx                   # 8 kolom standar invoice admin
│       ├── CustomerNotificationListener.tsx # Listener global Toast sticky top-center
│       ├── DeferredGlobalChrome.tsx      # Penunda hidrasi Toaster & notifikasi di /
│       ├── HowItWorksStepper.tsx         # Stepper interaktif cara kerja (lazy-loaded)
│       ├── NavbarAccountMenu.tsx         # Dropdown akun Google di navbar (lazy-loaded)
│       ├── OrderFormClient.tsx           # Form order + cek subdomain wajib
│       ├── InvoiceStepperClient.tsx      # Stepper QRIS, countdown, & auto-refresh status
│       ├── InvoiceReceiptPrintButton.tsx # Cetak bukti pembayaran (react-pos-engine)
│       ├── RenewOrderButton.tsx          # Tombol perpanjangan di /pesanan-saya
│       ├── invoice/                      # Sub-komponen modular halaman invoice
│       └── ui/                           # Primitif shadcn/ui & Sonner
├── .env.example                          # Template environment variable (tanpa secret asli)
├── next.config.ts                        # Image remotePatterns, redirects /privacy & /terms, headers
└── package.json                          # Dependensi & skrip build/lint
```

---

## 3. Alur Bisnis Lengkap: Billing Siklus 30 Hari (Opsi B) & Idempotency

### A. Siklus Masa Aktif 30 Hari (`src/lib/service-expiry.ts`)

- **Order Baru (`NEW`)**: Pelanggan memilih paket (`starter`, `umkm`, `vps`) + siklus (`monthly` / `yearly`) di `/order` dan mendapatkan kode unik `1–499` dengan batas bayar **10 menit** (`expiresAt`). Saat admin menandai `PAID`, `serviceExpiresAt` otomatis diisi **`paidAt + 30 hari`**.
- **Fase Layanan `PAID` (Opsi B: H-5 s/d H+5)**:
  - `ACTIVE`: Sisa masa aktif `> 5` hari.
  - `EXPIRING_SOON` (`H-5 s/d H-0`): Sisa `0..5` hari. Sistem otomatis membuat maks. 1 notifikasi/layanan/hari (WIB) bertipe `RENEWAL_REMINDER` -> muncul Toast sticky amber (`PENGINGAT PERPANJANGAN`) di posisi `top-center` dengan tombol **Perpanjang Sekarang** dan **Nanti**.
  - `GRACE_PERIOD` (`H+1 s/d H+5`): Lewat jatuh tempo hingga `+5` hari. Sistem otomatis membuat notifikasi harian `EXPIRED_WARNING` -> muncul Toast sticky merah (`MASA TENGGANG - SEGERA NONAKTIF`). Halaman `/pesanan-saya` menampilkan badge `Masa Tenggang (X hari lagi)` dan tombol **Perpanjang**.
  - `SUSPENDED` (`> H+5`): Pembuatan toast harian berhenti. Baris di `/admin/orders` berubah status menjadi **`PERLU SUSPEND`** (tersedia pada 4 tab filter inti: `ALL`, `UNPAID`, `PAID`, `PERLU SUSPEND`) sebagai penanda admin untuk menonaktifkan panel secara manual di `yipanel.my.id`.
- **Perpanjangan (`RENEWAL`)**:
  - Jika `RENEWAL` dilunasi (`PAID`) saat `ACTIVE` atau `EXPIRING_SOON`, `serviceExpiresAt` ditambah **+30 hari dari jatuh tempo lama**.
  - Jika dilunasi saat `GRACE_PERIOD` atau `SUSPENDED`, `serviceExpiresAt` ditambah **+30 hari dari `paidAt`**.

### B. Desain Idempotency & Anti-Race-Condition (Jangan Dihapus)

1. **`PATCH /api/admin/orders/[orderCode]` (Tandai Lunas / Batalkan)**:
   - Menggunakan `prisma.$transaction` + atomic conditional claim `tx.yipanelOrder.updateMany({ where: { orderCode, paymentStatus: "UNPAID" }, ... })`.
   - Jika request duplikat datang bersamaan setelah klaim berhasil, `claimed.count === 0` dan status sudah sama (`PAID -> PAID`), maka endpoint mengembalikan `200 OK` (`idempotent: true`) tanpa menambah `+30 hari` dua kali.
2. **`POST /api/orders/renew` (Perpanjangan Layanan)**:
   - Di dalam `prisma.$transaction`, baris order induk dikunci dengan `SELECT id FROM yipanel_orders WHERE order_code = ${rootOrderCode} FOR UPDATE`.
   - Request paralel otomatis antre dan mengembalikan invoice `RENEWAL` `UNPAID` yang sudah ada (`reused: true`, `200 OK`).
3. **`POST /api/orders` (Order Baru)**:
   - Di dalam `prisma.$transaction`, menggunakan session lock MariaDB per email (`SELECT GET_LOCK(..., 5)` / `RELEASE_LOCK(...)` di `finally`) serta pengecekan domain di dalam transaksi.
   - Jika user melakukan double-click dengan `domainName` yang sama sementara invoice `UNPAID` masih aktif, endpoint mengembalikan invoice `UNPAID` tersebut (`reused: true`, `200 OK`).
4. **`GET /api/notifications/unread` (Notifikasi Harian Otomatis)**:
   - Tabel `user_notifications` memiliki constraint `@@unique([userEmail, orderCode, type, notifyDate])` dengan `notifyDate` format `YYYY-MM-DD` (WIB).
   - Handler menangkap error Prisma `P2002` secara senyap bila 2 tab browser melakukan polling bersamaan.

---

## 4. Panduan Setup Lokal Setelah `git pull` (Untuk Rekan Tim)

Prasyarat: **Node.js 20+**, **npm 10+**, dan **MariaDB 10.6+ / MySQL 8+**.

1. **Install dependensi**:
   ```bash
   npm install
   ```
2. **Buat file `.env` lokal dari template**:
   ```bash
   cp .env.example .env
   ```
   Isi nilai `.env` untuk lingkungan lokal (lihat bagian 5).
3. **Pastikan MariaDB/MySQL aktif & database `yipanel_billing` tersedia**:
   ```sql
   CREATE DATABASE IF NOT EXISTS yipanel_billing;
   ```
4. **Sinkronkan Prisma Client & skema database**:
   ```bash
   npx prisma generate && npx prisma db push
   ```
5. **Jalankan server development**:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000).

---

## 5. Referensi Eksak 9 Variabel `.env` & Konfigurasi Google OAuth

### A. Daftar 9 Variabel Environment Aktual

| Variabel | Fungsi di Kode | Nilai Lokal (`localhost`) | Nilai Produksi (`landing.yipanel.my.id`) |
| --- | --- | --- | --- |
| `DATABASE_URL` | Koneksi MariaDB/MySQL (`prisma/schema.prisma`) | `mysql://user:pass@localhost:3306/yipanel_billing` | `mysql://USER_DB:PASS_DB@HOST_DB:3306/yipanel_billing` |
| `NEXTAUTH_URL` | Base URL callback NextAuth v4 (`src/lib/auth.ts`) | `http://localhost:3000` | `https://landing.yipanel.my.id` (wajib HTTPS) |
| `NEXTAUTH_SECRET` | Secret enkripsi JWT NextAuth v4 | `<string_acak_min_32_karakter>` | `<string_acak_min_32_karakter_produksi>` |
| `GOOGLE_CLIENT_ID` | Client ID Google OAuth | `<client_id_lokal>.apps.googleusercontent.com` | `<client_id_produksi>.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | Client Secret Google OAuth | `<client_secret_lokal>` | `<client_secret_produksi>` |
| `ADMIN_EMAIL` | Email login admin (`/api/admin/login`) | `admin@yihosting.my.id` | `admin@yihosting.my.id` |
| `ADMIN_SECRET` | Password admin & kunci HMAC cookie | `<password_admin_lokal>` | `<password_admin_acak_yang_kuat>` |
| `ADMIN_WHATSAPP` | Nomor WA tujuan konfirmasi & follow-up | `6281234567890` | `628XXXXXXXXXX` |
| `RESERVED_SUBDOMAINS` | Subdomain terlarang tambahan (dipisah koma) | `landing,demo,ujian` | `landing,demo,ujian` |

### B. Pengaturan Google Cloud Console (OAuth 2.0 Client)

- **Authorized JavaScript origins**:
  - Lokal: `http://localhost:3000`
  - Produksi: `https://landing.yipanel.my.id`
- **Authorized redirect URIs**:
  - Lokal: `http://localhost:3000/api/auth/callback/google`
  - Produksi: `https://landing.yipanel.my.id/api/auth/callback/google`
- **OAuth Consent Screen (Privacy Policy & Terms of Service)**:
  - Dapat diarahkan ke `https://landing.yipanel.my.id/kebijakan-privasi` dan `https://landing.yipanel.my.id/syarat-ketentuan` (atau `/privacy` dan `/terms`, karena `next.config.ts` sudah menyediakan permanent redirect ke kedua halaman tersebut).

---

## 6. Checklist Deployment Produksi (`https://landing.yipanel.my.id`)

1. **HTTPS Wajib Aktif**:
   - Cookie `yihosting_admin_session` menggunakan `secure: process.env.NODE_ENV === "production"` (`src/lib/admin-auth.ts`), sehingga login admin hanya tersimpan melalui HTTPS.
2. **Header Reverse Proxy (Cloudflare Tunnel / Nginx)**:
   - Pastikan proxy meneruskan header `X-Forwarded-Proto: https` dan `X-Forwarded-Host: landing.yipanel.my.id` agar NextAuth v4 membangun URL redirect dengan benar.
3. **Sinkronisasi Database & Build Produksi di Server**:
   ```bash
   git pull
   npm ci
   npx prisma generate
   npx prisma db push
   npm run build
   npm run start
   ```
4. **Verifikasi Lokal Sebelum `git push`**:
   ```bash
   npx tsc --noEmit && npm run lint && npm run build
   ```
