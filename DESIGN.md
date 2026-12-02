---
name: "YiHosting Contrast & Apple Soft Glass"
description: "High-contrast Black-White rhythm inspired by modern hosting conversion flow with Apple-style soft glassmorphism, specular edge highlights, and custom 3D/2D image slots."
source: "Stitch Project: YiHosting Landing Page (projects/8113526918583092904) + Owner Black-White Soft Glass Refinement"
dial: "ENERGY 2 / RHYTHM 3 / MOTION 1"
---

# YiHosting & yipanel Design System

## 1. Overview & Brand Character

**YiHosting** adalah penyedia Cloud Hosting & VPS ringan harga mahasiswa dan developer Indonesia, dilengkapi panel kontrol proprietary **yipanel** sebagai alternatif modern pengganti cPanel.

Tata letak memadukan ritme kontras Hitam-Putih yang tegas agar nyaman dibaca per bagian: blok gelap elegan (`#09090B`) memakai permukaan kaca halus ala Apple (`backdrop-blur-xl`, sorotan spekular tipis di sisi atas, tanpa neon glow menyilaukan), bergantian dengan blok putih bersih (`#FFFFFF`) dan abu-abu terang (`#F8FAFC`) dengan kartu putih/slate bersudut `rounded-3xl` dan garis tepi crisp (`#E2E8F0`).

## 2. Color System (Black & White Contrast Rhythm)

### Dark Blocks (`#09090B`: Navbar, Hero, Security 24/7, Bottom CTA)

| Token | Hex | Peran | Rasio Kontras Terukur |
|---|---|---|---|
| `dark-canvas` | `#09090B` | Latar belakang utama blok gelap | Base |
| `ink-light` | `#FFFFFF` | Judul utama, angka harga, label tombol primer | `19.90:1` di atas `#09090B` |
| `ink-light-muted` | `#A1A1AA` | Subheadline, deskripsi, placeholder | `7.76:1` di atas `#09090B` |
| `primary` | `#2563EB` | Tombol aksi utama solid (`hover: #1D4ED8`) | `5.17:1` dengan teks `#FFFFFF` |
| `secondary` | `#38BDF8` | Aksen badge ekstensi & indikator ikon gelap | High contrast on `#09090B` |

### Light Blocks (`#FFFFFF` / `#F8FAFC`: Pricing, Tech Stack, Bento, WhyYipanel, Comparison, Use Cases, Testimonials, FAQ, Footer)

| Token | Hex | Peran | Rasio Kontras Terukur |
|---|---|---|---|
| `light-canvas` | `#FFFFFF` | Latar belakang utama bagian putih | Base |
| `slate-canvas` | `#F8FAFC` | Latar belakang Tech Stack, WhyYipanel, Footer, & kartu ringan | Surface |
| `border-light` | `#E2E8F0` | Garis tepi crisp pada kartu dan tabel putih | Border |
| `ink-dark` | `#0F172A` | Judul, nama paket, angka harga, teks utama | `17.06:1` di atas `#F8FAFC` |
| `ink-dark-muted` | `#475569` | Deskripsi, catatan fitur, tautan sekunder | `7.24:1` di atas `#F8FAFC` |
| `primary` | `#2563EB` | Aksen harga, ikon fitur, border paket populer | `4.94:1` di atas `#F8FAFC` |
| `success-light` | `#047857` | Label bonus termasuk (Gratis yipanel & SSL) & status unggul tabel | `5.24:1` di atas `#F8FAFC` |

## 3. Apple-Style Soft Glass, Specular Lighting & No Neon Glow

- **Tanpa Neon Glow:** Tidak ada `box-shadow` berwarna lebar/menyala pada tombol, badge, maupun kartu.
- **Dark Apple Soft Glass (`.apple-glass-dark`):**
  - `background: rgba(255, 255, 255, 0.04)`
  - `backdrop-filter: blur(24px)`
  - `border: 1px solid rgba(255, 255, 255, 0.08)`
  - `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12)`
- **Floating Navbar Glass (`.apple-glass-nav`):**
  - `background: rgba(9, 9, 11, 0.82)`
  - `backdrop-filter: blur(24px)`
  - `border: 1px solid rgba(255, 255, 255, 0.10)`
  - `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 12px 32px rgba(0, 0, 0, 0.22)`
- **Light Elevated Cards (`.apple-card-light` / `.apple-card-slate`):**
  - Latar `#FFFFFF` atau `#F8FAFC`, garis tepi `1px solid #E2E8F0`, dan bayangan halus `0 8px 30px rgb(0 0 0 / 0.04)`.
- **Hero Soft Ambient Light (`.hero-ambient-soft`):**
  - Cahaya radial sangat lembut (`rgba(37, 99, 235, 0.09)` / `rgba(56, 189, 248, 0.04)`, opasitas maks 8-10%) khusus di belakang area Hero `#09090B`.

## 4. Custom 3D/2D Image Slots (`public/images/`)

Ilustrasi visual halaman menggunakan komponen `ImageSlot` yang mengecek keberadaan file di `public/images/` pada server agar tidak menimbulkan 404 saat file belum ditambahkan, serta menampilkan placeholder bersih berisi nama file dan dimensi piksel:

| Slot File | Lokasi | Ukuran Piksel | Rasio |
|---|---|---|---|
| `public/images/hero-3d-server.png` | Hero Section | `1200 x 750 px` | `16:10` |
| `public/images/feature-panel.png` | Bento Card 1 (File Manager) | `800 x 500 px` | `16:10` |
| `public/images/feature-ssl.png` | Bento Card 2 (1-Klik SSL) | `800 x 500 px` | `16:10` |
| `public/images/feature-db.png` | Bento Card 3 (Database MySQL) | `800 x 500 px` | `16:10` |
| `public/images/feature-deploy.png` | Bento Card 4 (Jasa Deploy) | `800 x 500 px` | `16:10` |
| `public/images/security-3d.png` | Seksi Keamanan 24/7 | `800 x 600 px` | `4:3` |
| `public/images/cta-rocket-3d.png` | Bottom CTA Card | `600 x 600 px` | `1:1` |

## 5. Border Radius, Typography & Spacing

- **Squircle Cards:** `rounded-3xl` (`24px`) untuk seluruh kartu utama, slot gambar `rounded-2xl` (`16px`), pil & tombol aksi `rounded-full` (`9999px`).
- **Typography:** `Plus Jakarta Sans` (heading), `Inter` (body/label UI), `JetBrains Mono` (`Rp`, spec teknis, path file aset).
- **Container & Rhythm:** `max-w-6xl` (`1152px`), padding horizontal `16px` mobile / `24px` desktop, ritme vertikal `py-16 md:py-section` (`96px`).

## 6. Section Order (Alternating Black-White Contrast)

1. `Navbar` (Floating `.apple-glass-nav`)
2. `Hero` (`#09090B`, CTA terpusat, Domain Search, & `hero-3d-server.png`)
3. `PricingSection` (`#FFFFFF`, toggle Bulanan/3 Bulan, badge hemat akurat, sub-grup Spesifikasi & Bonus, Jasa Deploy `#F8FAFC`)
4. `TechStackStrip` (`#F8FAFC`)
5. `SecurityShowcase` (`#09090B`, `security-3d.png` & 3 tab interaktif)
6. `BentoFeatures` (`#FFFFFF`, 4 kartu `#F8FAFC` dengan slot `feature-*.png`)
7. `WhyYipanel` (`#F8FAFC`, alur 4 node & 4 kartu keunggulan)
8. `ComparisonTable` (`#FFFFFF`)
9. `UseCases` (`#FFFFFF`, 6 kartu `#F8FAFC`)
10. `Testimonials` (`#FFFFFF`, Bento grid `#F8FAFC` dengan placeholder jujur `[REAL DATA]`)
11. `FAQ` (`#FFFFFF`, akordeon `#F8FAFC`)
12. `BottomCTA` (`#09090B`, Apple soft glass & `cta-rocket-3d.png`)
13. `Footer` (`#F8FAFC`)
