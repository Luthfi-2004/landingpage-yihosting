---
name: "YiHosting Liquid Chrome & Dark Liquid Glass"
description: "100% pure monochrome dark aesthetic (#050505 canvas) with desktop WebGL2 LiquidChrome Hero, borderless Dark Liquid Glass surfaces, fluid clamp() typography, full-width responsive layout (max-w-[1680px]), and interactive WebGL2 GooeyNav."
source: "YiHosting Account-Based Web Hosting Design System"
dial: "ENERGY 3 / RHYTHM 2 / MOTION 3"
---

# YiHosting Liquid Chrome & Dark Liquid Glass Design System

## 1. Visual Language

Latar belakang hitam pekat `#050505` dipadukan dengan efek **Liquid Chrome** WebGL2 interaktif pada Hero (`LiquidChrome.tsx`, dimuat khusus desktop `md+` setelah idle) dan permukaan **Dark Liquid Glass** tanpa border statis (`liquid-glass-card`: `bg-white/[0.032] backdrop-blur-xl` dengan inset glow halus dan bayangan dalam). Seluruh antarmuka memakai palet **100% monochrome** (hitam, abu-abu zinc, silver metalik, dan putih) kecuali warna aksen hover brand pada `LogoLoop` dan badge status transaksi/notifikasi (`UNPAID`, `PAID`, `RENEWAL_REMINDER`, `EXPIRED_WARNING`).

## 2. Color System (Pure Monochrome)

| Token | Hex | Peran |
|---|---|---|
| `surface` | `#050505` | Latar belakang utama seluruh halaman |
| `surface-container` | `#111111` | Permukaan modal, invoice, dan kartu gelap |
| `surface-container-high` | `#1A1A1A` | State hover permukaan dan tombol sekunder |
| `primary` | `#FFFFFF` | Tombol CTA primer, pill aktif `GooeyNav`, aksen paket rekomendasi |
| `on-primary` | `#000000` / `#050505` | Teks di atas tombol dan pill putih |
| `silver-bright` | `#E4E4E7` | Teks sekunder terang dan detail fitur |
| `on-surface-variant` | `#A1A1AA` | Sub-headline, deskripsi, label navigasi non-aktif |

## 3. Typography & Layout

- **Display, Headline, UI & Body:** `Schibsted Grotesk` (variable font, `--font-schibsted`, `display: "optional"`) dengan skala fluid `clamp()`.
- **Technical Specs, Order Codes & Prices:** `Chivo Mono` (variable font, `--font-chivo-mono`, `display: "optional"`, `preload: false`), digunakan selektif pada data teknis di `/order`, `/invoice/[orderCode]`, `/pesanan-saya`, dan `/admin/orders` (tidak dimuat pada landing page `/` agar critical path tetap ringan).
- **Layout Width:** Full-width kanan-kiri (`w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16`), 3-tahap responsif (Mobile `< 640px`, Tablet `640px–1023px`, Desktop `1024px+`), anti horizontal scroll (`overflow-x: clip`).

## 4. Struktur Section Utama

1. **Navbar (`Navbar.tsx`) & Hero (`Hero.tsx`):** Topbar transparan full-width saat di atas yang menyatu dengan Hero, lalu mengecil menjadi kapsul frosted-glass (`max-w-[920px]`) saat di-scroll. Menggunakan `<GooeyNav />` di desktop (`md+`), drawer berlabel `Menu` di mobile untuk 6 tautan sinkron (`Beranda`, `Hosting`, `Fitur`, `Layanan`, `Cara Kerja`, `FAQ`), serta tombol `Masuk` / `Pesanan` + `NavbarAccountMenu` (lazy-loaded saat terautentikasi).
2. **Tech Stack Strip (`TechStackStrip.tsx`):** Strip ikon statis ringan pada SSR/mobile dan marquee interaktif `<LogoLoop />` pada desktop setelah idle (PHP, Laravel, WordPress, MySQL, MariaDB, SSL Otomatis) memakai SVG inline (`StackIcons.tsx`).
3. **Pricing (`PricingSection.tsx`):** 3 kartu paket hosting dari `src/config/packages.ts` dengan toggle siklus Bulanan/Tahunan serta `<PixelCard />` dan `<Magnet />` khusus desktop (`hover: hover`): **Starter Mahasiswa** (`Rp20.000/bln`), **Bisnis UMKM** (`Rp45.000/bln`, Populer), dan **Slot VPS (Tahap 3.0)** (`Rp120.000/bln`). Tombol CTA mengarah ke `/order?paket=<slug>` lalu ke halaman tagihan `/invoice/[orderCode]`.
4. **Fitur Utama (`BentoFeatures.tsx`):** Grid Tailwind semantik pada SSR/mobile dan `<MagicBento />` interaktif khusus desktop (`hover: hover`, 4 kolom desktop) berisi 6 kartu fitur inti berbasis browser.
5. **Detail Layanan & Segmen Pengguna (`DetailedFeatures.tsx`):** Server Component dengan 6 kartu kapabilitas detail dan 3 kartu segmen pengguna (`Mahasiswa & Pelajar IT`, `Developer & Freelancer`, `Pemilik Bisnis & UMKM`) memakai `SpotlightCard`.
6. **Cara Kerja (`HowItWorks.tsx`) & FAQ (`FaqSection.tsx`):** Alur 6 langkah dengan fallback grid statis + `<HowItWorksStepper />` lazy-loaded via `IntersectionObserver`, serta `FaqSection` Server Component memakai `<details>/<summary>` bawaan browser (0 KB JS).
7. **Footer (`Footer.tsx`) & Halaman Legal:** Server Component berisi identitas brand, tautan navigasi, `/pesanan-saya`, ringkasan 3 paket hosting, tautan `/syarat-ketentuan` dan `/kebijakan-privasi`, serta wordmark metalik `YIHOSTING`.
