---
name: "YiHosting Liquid Chrome & Dark Liquid Glass"
description: "100% pure monochrome dark aesthetic (#050505 canvas) with full-bleed WebGL2 LiquidChrome Hero, borderless Dark Liquid Glass surfaces, fluid clamp() typography, full-width responsive layout (max-w-[1680px]), and interactive WebGL2 GooeyNav."
source: "YiHosting Account-Based Web Hosting Design System"
dial: "ENERGY 3 / RHYTHM 2 / MOTION 3"
---

# YiHosting Liquid Chrome & Dark Liquid Glass Design System

## 1. Visual Language

Latar belakang hitam pekat `#050505` dipadukan dengan efek **Liquid Chrome** WebGL2 interaktif pada Hero (`LiquidChrome.tsx`, di-defer setelah LCP) dan permukaan **Dark Liquid Glass** tanpa border statis (`liquid-glass-card`: `bg-white/[0.032] backdrop-blur-xl` dengan inset glow halus dan bayangan dalam). Seluruh antarmuka memakai palet **100% monochrome** (hitam, abu-abu zinc, silver metalik, dan putih) kecuali warna aksen hover brand pada `LogoLoop`.

## 2. Color System (Pure Monochrome)

| Token | Hex | Peran |
|---|---|---|
| `surface` | `#050505` | Latar belakang utama seluruh halaman |
| `surface-container` | `#111111` | Permukaan modal dan kartu gelap |
| `surface-container-high` | `#1A1A1A` | State hover permukaan dan tombol sekunder |
| `primary` | `#FFFFFF` | Tombol CTA primer, pill aktif `GooeyNav`, aksen paket rekomendasi |
| `on-primary` | `#000000` / `#050505` | Teks di atas tombol dan pill putih |
| `silver-bright` | `#E4E4E7` | Teks sekunder terang dan detail fitur |
| `on-surface-variant` | `#A1A1AA` | Sub-headline, deskripsi, label navigasi non-aktif |

## 3. Typography & Layout

- **Display, Headline, UI & Body:** `Schibsted Grotesk` (variable font, `--font-schibsted`, `display: "swap"`) dengan skala fluid `clamp()`.
- **Technical Specs, Order Codes & Prices:** `Chivo Mono` (variable font, `--font-chivo-mono`, `display: "swap"`).
- **Layout Width:** Full-width kanan-kiri (`w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16`), 3-tahap responsif (Mobile `< 640px`, Tablet `640px–1023px`, Desktop `1024px+`), anti horizontal scroll (`overflow-x: clip`).

## 4. Struktur Section Utama

1. **Navbar (`Navbar.tsx`) & Hero (`Hero.tsx`):** Topbar transparan full-width saat di atas yang menyatu dengan `LiquidChrome` Hero, lalu mengecil menjadi kapsul frosted-glass transparan (`max-w-[740px]`) saat di-scroll. Menggunakan `<GooeyNav />` WebGL2 di desktop (`md+`) dan drawer berlabel `Menu` di mobile untuk 6 tautan sinkron (`Beranda`, `Hosting`, `Fitur`, `Layanan`, `Cara Kerja`, `FAQ`).
2. **Tech Stack Strip (`TechStackStrip.tsx`):** Marquee interaktif `<LogoLoop />` dengan 6 stack terverifikasi (PHP, Laravel, WordPress, MySQL, MariaDB, SSL Otomatis) memakai SVG inline ringan (`StackIcons.tsx`).
3. **Pricing (`PricingSection.tsx`):** 3 kartu paket web hosting berbasis akun dengan `<PixelCard />` dan `<Magnet />` CTA: **Mahasiswa** (`Rp50.000`), **Developer** (`Rp75.000`, Rekomendasi), dan **Pro** (`Rp150.000`). Menekan tombol membuka `OrderModal` (6 langkah, lazy-loaded, terhubung ke `POST /api/orders` & Prisma MySQL/MariaDB).
4. **Fitur Utama (`BentoFeatures.tsx`):** Grid responsif `<MagicBento />` (1 kolom mobile, 2 kolom tablet, 4 kolom desktop) dengan tinggi baris fleksibel `minmax(200px, auto)` berisi 6 kartu fitur inti berbasis browser.
5. **Detail Layanan & Segmen Pengguna (`DetailedFeatures.tsx`):** 6 kartu kapabilitas detail dan 3 kartu segmen pengguna (`Mahasiswa & Pelajar IT`, `Developer & Freelancer`, `Pemilik Bisnis & UMKM`) memakai `SpotlightCard`.
6. **Cara Kerja (`HowItWorks.tsx`) & FAQ (`FaqSection.tsx`):** Alur 6 langkah interaktif menggunakan `<Stepper />` responsif serta accordion FAQ CSS murni tanpa dependensi eksternal.
7. **Footer (`Footer.tsx`) & Halaman Legal:** Identitas brand, 6 tautan `NAV_LINKS` yang sinkron, ringkasan 3 paket hosting, tautan `/syarat-ketentuan` dan `/kebijakan-privasi`, serta wordmark metalik `YIHOSTING`.
