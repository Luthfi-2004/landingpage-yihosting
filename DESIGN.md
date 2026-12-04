---
name: "YiHosting Contrast & Apple Soft Glass"
description: "High-contrast Black-White rhythm inspired by modern hosting conversion flow with Apple-style soft glassmorphism, specular edge highlights, and seamless 3D assets."
source: "Stitch Project: YiHosting Landing Page (projects/8113526918583092904) + Owner Black-White Soft Glass Refinement"
dial: "ENERGY 2 / RHYTHM 3 / MOTION 1"
---

# YiHosting Cloud Hosting & VPS Design System

## 1. Overview & Brand Character

**YiHosting** adalah penyedia Cloud Hosting & VPS NVMe Gen4 harga mahasiswa dan developer Indonesia serta UMKM, tanpa biaya lisensi tambahan yang membebani resource server.

Tata letak memadukan ritme kontras Hitam-Putih yang tegas agar nyaman dibaca per bagian: blok gelap elegan (`#09090B`) memakai permukaan kaca halus ala Apple (`backdrop-blur-xl`, sorotan spekular tipis di sisi atas, tanpa neon glow menyilaukan), bergantian dengan blok putih bersih (`#FFFFFF`) dan abu-abu terang (`#F8FAFC`) dengan kartu putih/slate bersudut `rounded-3xl` dan garis tepi crisp (`#E2E8F0`).

## 2. Color System (Black & White Contrast Rhythm)

### Dark Blocks (`#09090B`: Navbar, Hero, Security 24/7, Comparison, Use Cases, Bottom CTA)

| Token | Hex | Peran | Rasio Kontras Terukur |
|---|---|---|---|
| `dark-canvas` | `#09090B` | Latar belakang utama blok gelap | Base |
| `ink-light` | `#FFFFFF` | Judul utama, angka harga, label tombol primer | `19.90:1` di atas `#09090B` |
| `ink-light-muted` | `#A1A1AA` | Subheadline, deskripsi, placeholder | `7.76:1` di atas `#09090B` |
| `primary` | `#2563EB` | Tombol aksi utama solid (`hover: #1D4ED8`) | `5.17:1` dengan teks `#FFFFFF` |
| `secondary` | `#38BDF8` | Aksen badge ekstensi & indikator ikon gelap | High contrast on `#09090B` |

### Light Blocks (`#FFFFFF` / `#F8FAFC`: Pricing, Tech Stack, Bento, WhyYipanel, FAQ, Footer)

| Token | Hex | Peran | Rasio Kontras Terukur |
|---|---|---|---|
| `light-canvas` | `#FFFFFF` | Latar belakang utama bagian putih | Base |
| `slate-canvas` | `#F8FAFC` | Latar belakang Tech Stack, WhyYipanel, Footer, & kartu ringan | Surface |
| `border-light` | `#E2E8F0` | Garis tepi crisp pada kartu dan tabel putih | Border |
| `ink-dark` | `#0F172A` | Judul, nama paket, angka harga, teks utama | `17.06:1` di atas `#F8FAFC` |
| `ink-dark-muted` | `#475569` | Deskripsi, catatan fitur, tautan sekunder | `7.24:1` di atas `#F8FAFC` |
| `primary` | `#2563EB` | Aksen harga, ikon fitur, border paket populer | `4.94:1` di atas `#F8FAFC` |
| `success-light` | `#047857` | Label bonus termasuk (SSL & Manajemen) & status unggul tabel | `5.24:1` di atas `#F8FAFC` |

## 3. Apple-Style Soft Glass, Specular Lighting & No Neon Glow

- **Tanpa Neon Glow:** Tidak ada `box-shadow` berwarna lebar/menyala pada tombol, badge, maupun kartu.
- **Dark Apple Soft Glass (`.apple-glass-dark`):**
  - `background: rgba(255, 255, 255, 0.04)`
  - `backdrop-filter: blur(24px)`
  - `border: 1px solid rgba(255, 255, 255, 0.08)`
  - `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12)`
- **Floating Navbar Frosted Glass (iOS Style):**
  - Latar gelap (`#09090B`): `bg-white/10 backdrop-blur-2xl backdrop-saturate-150 border-white/20` dengan `shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_32px_rgba(0,0,0,0.2)]` dan teks putih.
  - Latar terang (`#FFFFFF` / `#F8FAFC`): `bg-white/55 backdrop-blur-2xl backdrop-saturate-150 border-slate-900/10` dan teks adaptif `text-slate-900` / `text-slate-700`.
- **Light Elevated Cards (`.apple-card-light` / `.apple-card-slate`):**
  - Latar `#FFFFFF` atau `#F8FAFC`, garis tepi `1px solid #E2E8F0`, dan bayangan halus `0 8px 30px rgb(0 0 0 / 0.04)`.
- **Hero Soft Ambient Light (`.hero-ambient-soft`):**
  - Cahaya radial sangat lembut (`rgba(37, 99, 235, 0.09)` / `rgba(56, 189, 248, 0.04)`, opasitas maks 8-10%) khusus di belakang area Hero `#09090B`.

## 4. Lightweight 2D Vector & UI Visual System

Seluruh halaman bebas dari WebGL, Three.js, animasi 3D berat, dan aset render PNG berukuran besar agar muat instan:

- **Ikon Antarmuka & Diagram 2D:** Menggunakan vektor SVG ringan (`lucide-react` dan `react-icons/si`) serta pratinjau komponen 2D HTML/CSS murni.
- **Logo Pembayaran (`public/images/payments/*.svg`):** 12 aset vektor SVG lokal ringan (`qris`, `bca`, `mandiri`, `bni`, `bri`, `gopay`, `dana`, `ovo`, `shopeepay`, `visa`, `mastercard`, `jcb`) dirender via `next/image` (`unoptimized`).

## 5. Border Radius, Typography & Spacing

- **Squircle Cards:** `rounded-3xl` (`24px`) untuk seluruh kartu utama, media visual `rounded-2xl` (`16px`), pil & tombol aksi `rounded-full` (`9999px`).
- **Typography:** `Plus Jakarta Sans` (heading), `Inter` (body/label UI), `JetBrains Mono` (`Rp`, spec teknis, path file aset).
- **Container & Rhythm:** `max-w-6xl` (`1152px`), padding horizontal `16px` mobile / `24px` desktop, ritme vertikal `py-16 md:py-section` (`96px`).

## 6. Section Order (Alternating Black-White Contrast)

1. `Navbar` (Floating iOS frosted glass adaptif)
2. `Hero` (`#09090B`, split 7/5 asimetris dengan headline + spec teknis di kiri dan widget interaktif `LatencyTester` Jakarta/Singapore di kanan)
3. `PricingSection` (`#FFFFFF`, toggle Bulanan/3 Bulan, badge hemat akurat, spesifikasi Cgroup v2/NVMe/Inode, Jasa Deploy `#F8FAFC`)
4. `TechStackStrip` (`#F8FAFC`, infinite marquee logo brand SVG resmi `react-icons/si` tanpa box putih)
5. `SecurityShowcase` (`#09090B`, header rata kiri + panel tab interaktif 2D Firewall, Filter DDoS, dan Snapshot Harian)
6. `BentoFeatures` (`#FFFFFF`, header rata kiri + 4 kartu `#F8FAFC` dengan pratinjau skematik teknis 2D, id `#fitur-server`)
7. `ComparisonTable` (`#09090B`, `LicenseSavingsCalculator` interaktif 1/5/15/30 website + perbandingan split asimetris 2 panel YiPanel vs cPanel)
8. `WhyYipanel` (`#F8FAFC`, split editorial 5/7 dengan alur request vertikal di kiri dan daftar teknis bernomor bersekat hairline di kanan)
9. `UseCases` (`#09090B`, 6 kartu `.apple-glass-dark` dengan `data-nav-theme="dark"`)
10. `FAQ` (`#FFFFFF`, akordeon `.apple-card-slate` `#F8FAFC`)
11. `BottomCTA` (`#09090B`, permukaan solid `#121215`, ringkasan penawaran penutup 2D)
12. `Footer` (`#F8FAFC`, 12 logo SVG metode pembayaran lokal)
