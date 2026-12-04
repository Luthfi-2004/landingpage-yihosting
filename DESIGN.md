---
name: "YiHosting Liquid Chrome & Dark Liquid Glass"
description: "100% pure monochrome dark aesthetic (#050505 canvas) elevated with procedural 3D-like Liquid Chrome in Hero, Control Center Dark Liquid Glass (bg-white/[0.03] backdrop-blur-xl, border-white/15, inset top specular highlight), metallic silver gradient typography, and specular sheen buttons."
source: "Stitch Monochrome Base + Owner Liquid Chrome & Dark Liquid Glass Direction"
dial: "ENERGY 3 / RHYTHM 2 / MOTION 3"
---

# YiHosting Liquid Chrome & Dark Liquid Glass Design System

## 1. Visual Language

Latar belakang hitam pekat `#050505` dipadukan dengan elemen cairan logam perak mengilap (**Liquid Chrome**, dibangun 100% dari kode via WebGL raymarched metaball shader + fallback SVG `feTurbulence`/`feSpecularLighting`) dan permukaan **Dark Liquid Glass** ala Control Center iOS (`bg-white/[0.03] backdrop-blur-xl border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]`).

Catatan arah pemilik (R-37): penggunaan `backdrop-blur-xl` serentak pada kapsul Navbar melayang dan kartu Dark Liquid Glass (override R-10) serta gerak organik kontinu pada objek Liquid Chrome dan marquee (dial `MOTION 3`, dengan `prefers-reduced-motion` penuh) mengikuti instruksi eksplisit pemilik proyek.

## 2. Color System (Pure Monochrome)

| Token | Hex | Peran | Rasio Kontras Terukur |
|---|---|---|---|
| `surface` | `#050505` | Latar belakang utama seluruh halaman | Base |
| `surface-container` | `#111111` | Kartu fitur, kartu paket standar, modal | Card surface |
| `surface-container-high` | `#1A1A1A` | Hover permukaan dan tombol sekunder | Elevated |
| `outline` | `#262626` | Garis pemisah struktural & bingkai kartu dekoratif | Structural hairline |
| `outline-variant` | `#666666` | Border tombol sekunder, input form, tablist, dan hover kartu | `3.55:1` (`#050505`), `3.29:1` (`#111111`) |
| `primary` | `#FFFFFF` | Tombol CTA primer & kartu Paket Developer | `20.38:1` di atas `#050505` |
| `on-primary` | `#000000` | Teks di atas tombol & kartu putih solid | `21.00:1` di atas `#FFFFFF` |
| `on-surface-variant` | `#A1A1AA` | Sub-headline, deskripsi, placeholder input, link sekunder | `7.95:1` (`#050505`), `7.37:1` (`#111111`) |

## 3. Typography

- **Display & Headline:** `Space Grotesk` (`500`, `600`, `700`)
- **UI & Body:** `Geist` (`400`, `500`, `600`, `700`)
- **Technical Specs & Prices:** `Geist Mono` (`400`, `500`, `600`)

## 4. 4 Core Sections

1. **Navbar & Hero (`Navbar.tsx` + `Hero.tsx`):** Sticky navbar (`Harga`, `Fitur`, `Kontak`, `Client Area`) + centered hero (`Cloud Hosting & VPS NVMe.`) tanpa eyebrow pill atau decorative status dot, dengan `.hero-grid-lines`, 1 focal `.hero-radial-glow`, ornamen garis silang silver geometris, CTA `Lihat Harga` & `Chat WhatsApp`, serta 3 metrik singkat responsif.
2. **Pricing (`PricingSection.tsx`) & Tech Stack Strip (`TechStackStrip.tsx`):** Toggle `Bulanan` / `3 Bulan (Hemat 55%)`, 3 kartu paket responsif (1 kolom mobile, 2 kolom tablet, 3 kolom desktop; `Paket Developer` berlatar putih solid `#FFFFFF` teks `#000000` + label `Paling Laris`), bar tipis `Jasa Bantu Deploy · Rp 35.000`, serta strip marquee monokrom 10 logo SVG tech stack (`react-icons/si`: PHP, Laravel, WordPress, Node.js, Next.js, Python, Docker, MariaDB, MySQL, Nginx) dengan hover-pause dan hover-lift.
3. **4 Fitur Utama (`BentoFeatures.tsx`):** Grid 2x2 monokrom matte (`YiPanel Gratis`, `SSL Otomatis`, `PHP, Node.js & Docker`, `Storage NVMe Gen4`) dengan preview UI grayscale minimalis.
4. **Footer Minimalis (`Footer.tsx`):** Tombol kontak `WhatsApp Support` & `Telegram Support`, navigasi ringkas (tap target 44px), grid 12 logo SVG metode pembayaran asli (`public/images/payments/*.svg`) dalam perlakuan monokrom (`grayscale invert brightness-110`), hak cipta, dan wordmark raksasa `YIHOSTING` bergradasi silver metalik.
