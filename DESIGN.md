---
name: "YiHosting Obsidian Glass"
description: "Deep obsidian dark-mode design system with iOS/Google frosted glassmorphism, squircle corners, and electric blue lighting for YiHosting & yipanel."
source: "Stitch Project: YiHosting Landing Page (projects/8113526918583092904)"
dial: "ENERGY 2 / RHYTHM 2 / MOTION 1"
---

# YiHosting & yipanel Design System

## 1. Overview & Brand Character

**YiHosting** adalah penyedia Cloud Hosting & VPS modern yang ringan, terjangkau bagi mahasiswa dan developer Indonesia, serta ditenagai panel kontrol proprietary **yipanel** sebagai alternatif modern pengganti cPanel.

Arah desain ini menggabungkan ketegasan infrastruktur cloud dengan sentuhan **Apple iOS / Google Frosted Glassmorphism** di atas kanvas **Deep Obsidian (`#050508`)**. Permukaan kaca semi-transparan dengan sorotan spekular di tepi atas, sudut squircle (`24px`), serta pendaran cahaya radial biru elektrik (`#2563EB`) dan cyan (`#38BDF8`) menciptakan tampilan teknis yang presisi, mudah dipahami pemula, dan fokus pada keterbacaan harga serta spesifikasi.

## 2. Color System (True Obsidian Black)

Palet berpusat pada latar belakang hitam obsidian murni (`#000000`) agar teks putih (`#FFFFFF`), permukaan kaca gelap (`#09090D/80`), dan aksen biru elektrik (`#2563EB`) serta cyan (`#38BDF8`) tampil kontras tajam sesuai standar WCAG AA.

### Core & Semantic Tokens

```yaml
colors:
  primary: "#2563EB"
  on-primary: "#FFFFFF"
  primary-bright: "#3B82F6"
  on-primary-bright: "#00174B"
  primary-container: "#002A78"
  on-primary-container: "#DBE1FF"
  secondary: "#38BDF8"
  on-secondary: "#001E2C"
  secondary-container: "#00354A"
  on-secondary-container: "#C4E7FF"
  surface: "#000000"
  on-surface: "#FFFFFF"
  surface-container-low: "#050507"
  surface-container: "#09090D"
  surface-container-high: "#101018"
  surface-container-highest: "#161622"
  on-surface-variant: "#94A3B8"
  outline: "#242430"
  outline-variant: "#161620"
  success: "#10B981"
  on-success: "#002113"
  error: "#DE3730"
  on-error: "#070707"
```

### Usage Rules & Verified Contrast

| Token | Hex | Peran | Rasio Kontras Terukur |
|---|---|---|---|
| `surface` | `#000000` | Latar belakang utama kanvas halaman (hitam obsidian murni) | Base |
| `surface-container-low` | `#050507` | Strip tech stack, blok HUD internal, & footer backdrop | Surface |
| `surface-container` | `#09090D` | Basis warna kartu kaca (`bg-[#09090D]/80`) & panel mockup | Surface |
| `on-surface` | `#FFFFFF` | Judul utama, angka harga, teks primer | `21.00:1` di atas `#000000` |
| `on-surface-variant` | `#94A3B8` | Deskripsi, subjudul, label sekunder | `8.19:1` di atas `#000000`, `7.75:1` di atas `#09090D` |
| `primary` | `#2563EB` | Tombol CTA utama, tab aktif, border sorotan | `5.17:1` dengan teks `#FFFFFF` |
| `primary-bright` | `#3B82F6` | Hover CTA primer, border kartu populer & hover kartu | Highlight |
| `secondary` | `#38BDF8` | Harga promo, badge layanan, jalur diagram, metrik panel | `9.28:1` di atas `#09090D` |
| `success` | `#10B981` | Indikator SSL aktif, status gratis lisensi, node online | `7.84:1` di atas `#09090D` |
| `error` | `#DE3730` | Indikator kontrol jendela mockup | Status |

## 3. Glassmorphism, Elevation & Ambient Glow

Hierarki kedalaman dibentuk melalui kontras kartu kaca gelap di atas kanvas `#000000`, `backdrop-blur-2xl`, border tipis `white/[0.08]`, dan sorotan spekular atas (`inset 0 1px 0`):

- **Standard Glass Surface (`.glass-surface`):**
  - `background: rgba(9, 9, 13, 0.80)` (`bg-[#09090D]/80`)
  - `backdrop-filter: blur(40px)` (`backdrop-blur-2xl`)
  - `border: 1px solid rgba(255, 255, 255, 0.08)` (`border-white/[0.08]`)
  - `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09)`
- **Interactive Glass Card Hover (`.glass-card-hover`):**
  - `transition: transform 300ms, border-color 300ms, box-shadow 300ms cubic-bezier(0.22, 1, 0.36, 1)`
  - Hover: `border-color: rgba(59, 130, 246, 0.4)`, `transform: translateY(-4px)`, pendaran biru halus `0 18px 42px -14px rgba(37, 99, 235, 0.25)`
- **Elevated Glass Surface (`.glass-surface-elevated` - mockup utama `yipanel`):**
  - `background: rgba(9, 9, 13, 0.88)`
  - `backdrop-filter: blur(40px)`
  - `border: 1px solid rgba(255, 255, 255, 0.10)`
  - `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 28px 72px rgba(0, 0, 0, 0.88)`
- **Popular Pricing Glass (`.glass-popular` - kartu Paket Developer & banner CTA akhir):**
  - `background-color: rgba(9, 9, 13, 0.85)`
  - `background-image: linear-gradient(180deg, rgba(37, 99, 235, 0.14) 0%, rgba(9, 9, 13, 0.90) 100%)`
  - `backdrop-filter: blur(40px)`
  - `border: 1px solid rgba(59, 130, 246, 0.45)`
  - `box-shadow: inset 0 1px 0 rgba(147, 197, 253, 0.22), 0 0 36px rgba(37, 99, 235, 0.18)`
- **Floating Navbar Glass (`.glass-nav`):**
  - `background: rgba(9, 9, 13, 0.78)`
  - `backdrop-filter: blur(24px)`
  - `border: 1px solid rgba(255, 255, 255, 0.09)`
  - `box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), 0 12px 32px rgba(0, 0, 0, 0.65)`
- **Primary Button Glow & Tactile Press (`.glow-blue-btn` + `active:scale-[0.98]`):**
  - Default: `box-shadow: 0 0 24px rgba(37, 99, 235, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.24)`
  - Hover: `box-shadow: 0 0 32px rgba(59, 130, 246, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.32)`
- **Focused Ambient Radial Glows (Terbatas di Mockup Hero & Paket Developer):**
  - Mockup Hero Spotlight (`.ambient-hero-glow`): sorotan kompak `max-w-[660px] h-[240px]` tepat di belakang `#yipanel-demo`
  - Developer & CTA Spotlight (`.ambient-cta-glow`): sorotan kompak tepat di belakang kartu `Paket Developer` dan banner CTA akhir
- **Hero Backdrop Grid (`.hero-grid-bg`):**
  - Garis `48px x 48px` dengan `rgba(255, 255, 255, 0.035)` dan radial mask memudar ke tepi.

## 4. Border Radius (iOS Squircle & Pill Hierarchy)

Variasi radius membedakan kontainer induk, panel internal, dan aksi pil:

```yaml
rounded:
  sm: 8px       # Badge ikon kecil, item file browser, badge pembayaran
  DEFAULT: 12px # Item sidebar internal mockup
  md: 16px      # Chat bubble & sub-kartu
  lg: 20px      # Widget internal dashboard yipanel & node diagram
  xl: 24px      # Kartu utama, Bento Grid, tabel perbandingan, FAQ accordion, banner CTA (squircle iOS)
  full: 9999px  # Floating navbar, tombol CTA, segmented control toggle, tech stack pills
```

## 5. Typography

Sistem tipografi memadukan tiga keluarga Google Fonts:

1. **Plus Jakarta Sans (`font-display` / `font-headline`):** Judul hero, heading seksi, dan nama paket dengan letter-spacing rapat agar tampilan modern dan tegas.
2. **Inter (`font-title` / `font-body` / `font-label`):** Teks antarmuka, deskripsi fitur, navigasi, dan label tombol.
3. **JetBrains Mono (`font-mono`):** Angka harga Rupiah (`Rp`), spesifikasi hardware (`vCPU`, `RAM`, `NVMe`), path direktori, dan metrik teknis dengan `font-variant-numeric: tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 62px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -1.0px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  mono-lg:
    fontFamily: "JetBrains Mono"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -1.0px
  mono-lg-mobile:
    fontFamily: "JetBrains Mono"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## 6. Layout, Spacing & Grid Scale

- **Container Utama:** Centered `max-w-6xl` (`1152px`) untuk sebagian besar seksi, dan `max-w-5xl` (`1024px`) untuk tabel perbandingan serta `max-w-4xl` (`896px`) untuk FAQ & CTA akhir.
- **Padding Horizontal Halaman:** `16px` (`gutter-md`) di mobile, `24px` (`page-margin`) di tablet/desktop.
- **Ritme Vertikal Antar-Seksi:** `80px` (`py-20`) di mobile/tablet, `96px` (`section`) di desktop; strip tech stack `48px` (`py-12`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 96px
  page-margin: 24px
```

## 7. Motion & Micro-interactions

Transisi terbatas pada `transform`, `opacity`, dan `color` (tanpa animasi layout dan tanpa animasi loop terus-menerus):

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## 8. Page Structure & Components (Stitch Reference)

1. **Navbar (`Navbar`):** Floating glass pil (`fixed top-4 inset-x-0 z-50`, kapsul `w-[calc(100%-2rem)] max-w-5xl rounded-full backdrop-blur-xl`), logo geometris Y-node YiHosting, tautan seksi (`Paket Harga`, `Fitur yipanel`, `Jasa Deploy`, `Perbandingan`, `FAQ`), tombol `Masuk` dan `Mulai Sekarang`, serta menu drawer responsif di mobile.
2. **Hero & Domain Search (`Hero`):** Headline utama, subheadline harga promo, dual CTA, kotak pencarian domain interaktif berbentuk pil kaca dengan pill tarif estimasi (`.my.id Rp 15.000`, `.com Rp 145.000`, `.id Rp 210.000`), dan mockup interaktif dashboard `yipanel`.
3. **Pricing & Jasa Deploy (`PricingSection`):** Segmented control toggle `Bulanan` vs `3 Bulan (Hemat Rp 50rb!)`, 3 kartu paket (`rounded-3xl`) dengan badge hemat akurat di pojok kanan atas (`HEMAT 33%`, `HEMAT 55%`, `HEMAT 22%`), pengelompokan `Spesifikasi Server` dan `Bonus Termasuk (Gratis yipanel & SSL)`, serta banner lebar `Jasa Bantu Deploy`.
4. **Tech Stack Strip (`TechStackStrip`):** Strip horizontal pill untuk WordPress, Laravel, Node.js, PHP 8.3, MySQL/MariaDB, Python, Next.js, Nginx.
5. **Architecture & Why yipanel (`WhyYipanel`):** Diagram alur 4 node dengan garis konektor bercahaya (`User` -> `Anti-DDoS` -> `NVMe Server` -> `yipanel`) dan 4 kartu keunggulan.
6. **Bento Grid Features (`BentoFeatures`):** Grid asimetris 3 kolom berisi micro-UI HUD File Manager, bar alamat browser 1-Klik SSL, mini tabel MySQL, dan simulasi log terminal Jasa Bantu Deploy.
7. **Security & Monitoring Showcase (`SecurityShowcase`):** Bagian ambient gelap berjudul `Server Dipantau 24/7, Website Tetap Aman` dengan mockup monitoring dan 3 tab interaktif (`Firewall Aktif`, `Proteksi DDoS`, `Auto-Backup Harian`).
8. **Comparison Table (`ComparisonTable`):** Tabel perbandingan `YiHosting + yipanel` vs `Hosting cPanel Konvensional` dalam container glass.
9. **Use Cases (`UseCases`):** Grid 3x2 dengan micro-wireframe HUD khusus di setiap skenario penggunaan.
10. **Social Proof Bento Grid (`Testimonials`):** Grid kartu kaca placeholder testimoni (`[NAMA]`, `[REAL DATA]`) tepat sebelum FAQ sesuai aturan antislop R-18/R-23/R-38.
11. **FAQ (`FAQ`):** Akordeon pertanyaan seputar yipanel, promo 3 bulan, Jasa Bantu Deploy, dan metode pembayaran.
12. **Bottom CTA Card (`BottomCTA`):** Kartu kaca lebar dengan sorotan biru, ajakan langsung pilih paket atau Jasa Deploy, serta pratinjau ringkas `yipanel` di sisi kanan.
13. **Footer (`Footer`):** Brand summary, tautan layanan & platform, badge metode pembayaran Indonesia, serta tautan `Syarat & Ketentuan` dan `Kebijakan Privasi`.

## 9. Voice & Content Strategy

- **Bahasa & Mata Uang:** 100% Bahasa Indonesia yang lugas dan teknis namun ramah pemula, menggunakan format Rupiah (`Rp 50.000`, `Rp 100.000`, `Rp 35.000`).
- **CTA Spesifik:** Gunakan label aksi yang jelas tujuannya (`Pilih Paket Sekarang`, `Lihat Demo yipanel`, `Pilih Paket Mahasiswa`, `Ambil Promo 3 Bulan`, `Pilih Paket Pro`, `Pesan Jasa Deploy`, `Deploy Sekarang`).
- **Kebersihan Teks:** Tanpa karakter em dash (`—`) dan tanpa istilah pemasaran klise.

## 10. Antislop Governance & Owner Overrides (R-37)

- **Design Read:** Cloud hosting & control panel product landing page for Indonesian students and developers, in a deep-obsidian iOS frosted glass style, dial `ENERGY 2 / RHYTHM 2 / MOTION 1`.
- **Poin 1 (Eyebrow Pill & Sparkle di atas H1):** Disesuaikan dengan antislop (R-09, R-04); badge dan ikon sparkle di atas H1 dihapus agar hero langsung dibuka oleh judul utama.
- **Poin 2 (Hero Background Grid):** Dipertahankan oleh pemilik khusus di bagian Hero sebagai motif infrastruktur server (R-07 override).
- **Poin 3 (Klaim Angka Uptime):** Disesuaikan dengan antislop (R-17, R-36); angka persentase tanpa sumber terverifikasi diganti dengan pernyataan non-angka yang jujur mengenai stabilitas dan pemantauan server.
- **Poin 4 (Cakupan Glassmorphism & Glow):** Dipertahankan oleh pemilik di seluruh kartu dengan latar hitam obsidian murni (`#000000`), kartu gelap `bg-[#09090D]/80`, dan ambient glow terfokus di mockup Hero serta Paket Developer (R-10, R-13 override).
- **Poin 5 (Ilustrasi Micro-UI HUD & Log Terminal Deploy):** Pemilik secara eksplisit meminta komponen wireframe/HUD micro-UI di dalam kartu BentoFeatures dan UseCases serta simulasi log terminal singkat di kartu Jasa Bantu Deploy (`> Deploying app... > SSL Configured > Live in 28s`), menggantikan ikon polos (R-05 / R-14 / R-17 override).

