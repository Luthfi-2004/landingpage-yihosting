# YiHosting Landing Page & Billing System

Landing page resmi serta sistem pemesanan, tagihan QRIS, dan perpanjangan layanan web hosting **YiHosting** (panel server **Yipanel**).

## 1. Ringkasan Tech Stack & Arsitektur

- **Framework**: Next.js `16.4.6` (App Router + Turbopack), React `19.3.1`, TypeScript
- **Styling & UI**: Tailwind CSS v4, shadcn/ui, Lucide React, Sonner Toast (`top-center`), `react-pos-engine` (cetak bukti pembayaran)
- **Database & ORM**: MariaDB / MySQL (`yipanel_billing`) dengan Prisma ORM (`@prisma/client` v6), tabel `yipanel_orders` dan `user_notifications`
- **Autentikasi Pelanggan**: **NextAuth v4** (`next-auth` `^4.24.15`, `GoogleProvider`, JWT session) melalui `/login`
- **Autentikasi Admin**: Sistem terpisah berbasis cookie HttpOnly HMAC-SHA256 (`yihosting_admin_session`) yang diverifikasi di `src/proxy.ts` dan `POST /api/admin/login` (mendukung `/login` dan `/admin/login`)
- **Validasi & Keamanan**: Zod v4, rate limiter in-memory (`lru-cache`), DNS lookup subdomain (`node:dns/promises`), serta security headers di `next.config.ts`

## 2. Panduan Setup Lokal (Setelah `git pull`)

Pastikan perangkat sudah terpasang **Node.js 20+**, **npm 10+**, dan **MariaDB / MySQL**.

1. **Install dependensi**:
   ```bash
   npm install
   ```

2. **Salin template environment**:
   ```bash
   cp .env.example .env
   ```
   Lalu isi nilai `.env` sesuai konfigurasi MariaDB lokal dan Google OAuth Anda (lihat tabel pada bagian 3).

3. **Pastikan service MariaDB / MySQL aktif** dan database `yipanel_billing` sudah dibuat:
   ```sql
   CREATE DATABASE IF NOT EXISTS yipanel_billing;
   ```

4. **Sinkronkan Prisma Client & skema database**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Jalankan server development**:
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.

> **Catatan Repository:** Jangan hapus file `AGENTS.md` (berisi aturan Next.js 16 untuk AI coding agent) dan pastikan file `.env` tidak pernah di-commit ke Git (`.env` sudah masuk `.gitignore`, hanya `.env.example` yang dilacak).

## 3. Referensi Variabel Environment (`.env`)

Proyek ini membaca **9 variabel environment** berikut (jangan gunakan `AUTH_URL`, `AUTH_SECRET`, atau `ADMIN_EMAILS` karena tidak dibaca oleh kode):

| Variabel | Fungsi di Kode | Contoh Nilai Lokal | Contoh Nilai Produksi (`landing.yipanel.my.id`) |
| --- | --- | --- | --- |
| `DATABASE_URL` | Koneksi MariaDB/MySQL (`prisma/schema.prisma`) | `mysql://user:pass@localhost:3306/yipanel_billing` | `mysql://USER_DB:PASS_DB@HOST_DB:3306/yipanel_billing` |
| `NEXTAUTH_URL` | Base URL callback NextAuth v4 | `http://localhost:3000` | `https://landing.yipanel.my.id` (wajib HTTPS) |
| `NEXTAUTH_SECRET` | Secret enkripsi JWT NextAuth v4 (`src/lib/auth.ts`) | `<string_acak_min_32_karakter>` | `<string_acak_min_32_karakter_produksi>` |
| `GOOGLE_CLIENT_ID` | Client ID Google OAuth (`src/lib/auth.ts`) | `<client_id_lokal>.apps.googleusercontent.com` | `<client_id_produksi>.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | Client Secret Google OAuth (`src/lib/auth.ts`) | `<client_secret_lokal>` | `<client_secret_produksi>` |
| `ADMIN_EMAIL` | Email login admin (`/api/admin/login`) | `admin@yihosting.my.id` | `admin@yihosting.my.id` |
| `ADMIN_SECRET` | Password admin & kunci HMAC cookie (`src/lib/admin-auth.ts`) | `<password_admin_lokal>` | `<password_admin_acak_yang_kuat>` |
| `ADMIN_WHATSAPP` | Nomor WA tujuan konfirmasi & follow-up (`628...`) | `6281234567890` | `628XXXXXXXXXX` |
| `RESERVED_SUBDOMAINS` | Subdomain tambahan yang dilarang (opsional, dipisah koma) | `landing,demo,ujian` | `landing,demo,ujian` |

## 4. Alur Siklus Layanan & Penagihan (Opsi B)

Siklus layanan dikelola otomatis di `src/lib/service-expiry.ts`, `GET /api/notifications/unread`, `POST /api/orders/renew`, dan `PATCH /api/admin/orders/[orderCode]`:

1. **Order Baru (`NEW`)**:
   - Pelanggan memesan di `/order` -> mendapatkan kode unik QRIS (`1` sampai `499`) dengan batas waktu bayar **10 menit** (`expiresAt`).
   - Saat admin menandai `PAID` di `/admin/orders`, `serviceExpiresAt` otomatis diset **+30 hari** dari waktu `paidAt`.
2. **Pengingat Otomatis H-5 s/d H-0 (`EXPIRING_SOON`)**:
   - Ketika sisa masa aktif `0..5` hari dan belum ada invoice `RENEWAL` berstatus `UNPAID`, sistem otomatis membuat maksimal 1 notifikasi per layanan per hari (WIB) bertipe `RENEWAL_REMINDER`.
   - Pelanggan yang sedang login melihat Toast sticky beraksen amber (`PENGINGAT PERPANJANGAN`) di posisi `top-center` dengan tombol **Perpanjang Sekarang** dan **Nanti**.
3. **Masa Tenggang H+1 s/d H+5 (`GRACE_PERIOD`)**:
   - Setelah melewati `serviceExpiresAt` hingga `+5 hari`, sistem mengirim notifikasi harian bertipe `EXPIRED_WARNING` dan menampilkan Toast sticky beraksen merah (`MASA TENGGANG - SEGERA NONAKTIF`).
   - Di `/pesanan-saya`, status tampil sebagai `Masa Tenggang (X hari lagi)` bersama tombol **Perpanjang**.
4. **Lewat H+5 (`PERLU SUSPEND` / `SUSPENDED`)**:
   - Pembuatan toast pengingat harian dihentikan.
   - Di `/admin/orders`, status baris berubah menjadi **`PERLU SUSPEND`** (tersedia pada 4 tab filter inti: `ALL`, `UNPAID`, `PAID`, `PERLU SUSPEND`) sebagai penanda bagi tim admin untuk menonaktifkan akun secara manual di `yipanel.my.id`.
5. **Perpanjangan (`RENEWAL`)**:
   - Jika `RENEWAL` dilunasi sebelum jatuh tempo (`ACTIVE` / `EXPIRING_SOON`), `serviceExpiresAt` ditambah **+30 hari dari tanggal jatuh tempo lama**.
   - Jika dilunasi saat `GRACE_PERIOD` atau `SUSPENDED`, `serviceExpiresAt` ditambah **+30 hari dari `paidAt`**.

## 5. Checklist Deployment Produksi (`https://landing.yipanel.my.id`)

1. **Google Cloud Console (OAuth 2.0 Client)**:
   - **Authorized JavaScript origins**: `https://landing.yipanel.my.id`
   - **Authorized redirect URIs**: `https://landing.yipanel.my.id/api/auth/callback/google`
   - **OAuth Consent Screen (Privacy & Terms)**: dapat memakai `https://landing.yipanel.my.id/privacy` dan `https://landing.yipanel.my.id/terms` (otomatis redirect permanen ke `/kebijakan-privasi` dan `/syarat-ketentuan` via `next.config.ts`).
2. **Reverse Proxy (Cloudflare Tunnel / Nginx)**:
   - Pastikan aplikasi diakses melalui **HTTPS** agar cookie `yihosting_admin_session` (`secure: true` di production) dan callback Google OAuth berjalan normal.
   - Teruskan header `X-Forwarded-Proto: https` dan `X-Forwarded-Host: landing.yipanel.my.id`.
3. **Build & Jalankan di Server**:
   ```bash
   git pull
   npm ci
   npx prisma generate
   npx prisma db push
   npm run build
   npm run start
   ```
4. **Verifikasi Kode Sebelum Push**:
   ```bash
   npm run build && npx tsc --noEmit && npm run lint
   ```
