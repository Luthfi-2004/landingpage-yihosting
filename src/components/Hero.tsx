"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Database,
  FolderArchive,
  FolderOpen,
  Globe,
  HardDrive,
  LayoutDashboard,
  Lock,
  PackageCheck,
  ShieldCheck,
  Terminal,
} from "lucide-react";

type PanelTabId = "overview" | "files" | "database" | "domains" | "installer";

interface PanelTab {
  id: PanelTabId;
  label: string;
  icon: typeof LayoutDashboard;
}

const PANEL_TABS: PanelTab[] = [
  { id: "overview", label: "Ringkasan Panel", icon: LayoutDashboard },
  { id: "files", label: "File Manager", icon: FolderOpen },
  { id: "database", label: "Database MySQL", icon: Database },
  { id: "domains", label: "Domain & SSL", icon: Lock },
  { id: "installer", label: "Auto Installer", icon: PackageCheck },
];

export function Hero() {
  const [activeTab, setActiveTab] = useState<PanelTabId>("overview");
  const [zipExtracted, setZipExtracted] = useState(false);

  return (
    <section
      id="top"
      className="relative pt-12 pb-16 md:pt-20 md:pb-24 px-gutter-md md:px-page-margin overflow-hidden"
    >
      {/* Hero-only server topology grid backdrop per owner R-37 approval */}
      <div className="hero-grid-bg absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div
        className="ambient-hero-glow absolute -top-24 left-1/2 -translate-x-1/2 w-[960px] h-[640px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center text-center gap-gutter-lg">
        <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface max-w-4xl text-balance">
          Hosting &amp; VPS Performa Tinggi Harga Mahasiswa, Kontrol Penuh dengan yipanel
        </h1>

        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-2xl text-pretty">
          Kelola website, database, SSL, dan domain semudah cPanel dengan antarmuka super ringan.
          Hemat maksimal dengan promo 3 bulan cuma{" "}
          <span className="text-on-surface font-mono font-semibold tabular-nums">Rp 100.000</span>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
          <a
            href="#harga"
            className="glow-blue-btn inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-7 py-3 rounded-full bg-primary text-on-primary border border-primary-bright/40 hover:bg-primary-bright transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <span className="font-label text-label-lg text-on-primary">
              Pilih Paket Sekarang
            </span>
            <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </a>

          <a
            href="#yipanel-demo"
            className="glass-surface inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-7 py-3 rounded-full text-on-surface hover:bg-on-surface/10 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <Terminal className="w-[18px] h-[18px] text-secondary" aria-hidden="true" />
            <span className="font-label text-label-lg text-on-surface">
              Lihat Demo yipanel
            </span>
          </a>
        </div>

        <div id="yipanel-demo" className="w-full mt-6 md:mt-8 relative scroll-mt-24">
          <div
            className="ambient-cta-glow absolute -inset-6 rounded-xl pointer-events-none opacity-80"
            aria-hidden="true"
          />

          <div className="glass-surface-elevated relative rounded-xl overflow-hidden text-left">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-md md:px-gutter-lg py-3 border-b border-on-surface/10 bg-surface-container/60">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-3 h-3 rounded-full bg-error/80 shrink-0" aria-hidden="true" />
                <span className="w-3 h-3 rounded-full bg-secondary/60 shrink-0" aria-hidden="true" />
                <span className="w-3 h-3 rounded-full bg-success/80 shrink-0" aria-hidden="true" />
                <span className="ml-2 px-3 py-1 rounded-full bg-on-surface/5 border border-on-surface/10 font-mono text-mono-sm text-on-surface-variant truncate max-w-[210px] sm:max-w-none">
                  https://panel.yihosting.id/yipanel
                </span>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <span className="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true" />
                <span className="font-mono text-mono-sm text-success">
                  Node ID-JKT-04 • Status Online
                </span>
              </div>
            </div>

            <div className="p-gutter-md md:p-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
              <aside className="lg:col-span-3 rounded-lg bg-surface-container/70 border border-on-surface/10 p-gutter-md flex flex-col justify-between gap-gutter-md">
                <div
                  role="tablist"
                  aria-label="Menu pratinjau yipanel"
                  className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0"
                >
                  {PANEL_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2.5 min-h-[44px] px-3 py-2 rounded-DEFAULT text-left whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                          isActive
                            ? "bg-primary/20 border border-primary-bright/30 text-on-surface"
                            : "text-on-surface-variant border border-transparent hover:bg-on-surface/5 hover:text-on-surface"
                        }`}
                      >
                        <Icon
                          className={`w-[18px] h-[18px] shrink-0 ${
                            isActive ? "text-secondary" : "text-on-surface-variant"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-label text-label-md">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-DEFAULT bg-on-surface/[0.04] border border-on-surface/10 p-3 flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Pratinjau Paket Contoh
                  </span>
                  <span className="font-title text-title-md text-on-surface">
                    Paket Developer
                  </span>
                  <span className="font-mono text-mono-sm text-secondary">
                    yipanel v2.4 Lite
                  </span>
                </div>
              </aside>

              <div className="lg:col-span-9 flex flex-col gap-gutter-md">
                <div className="rounded-lg bg-surface-container/70 border border-on-surface/10 p-gutter-md grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Penggunaan CPU
                      </span>
                      <span className="font-mono text-mono-sm text-secondary tabular-nums">
                        14%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-on-surface/10 overflow-hidden">
                      <div className="h-full w-[14%] rounded-full bg-secondary" />
                    </div>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      2 vCPU High-Freq
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        RAM Panel
                      </span>
                      <span className="font-mono text-mono-sm text-primary-bright tabular-nums">
                        142 MB / 2 GB
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-on-surface/10 overflow-hidden">
                      <div className="h-full w-[18%] rounded-full bg-primary-bright" />
                    </div>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      DDR5 ECC Memory
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Storage NVMe
                      </span>
                      <span className="font-mono text-mono-sm text-success tabular-nums">
                        6.4 GB / 40 GB
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-on-surface/10 overflow-hidden">
                      <div className="h-full w-[22%] rounded-full bg-success" />
                    </div>
                    <span className="font-mono text-mono-sm text-on-surface-variant">
                      NVMe Gen4 SSD
                    </span>
                  </div>
                </div>

                {activeTab === "overview" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="rounded-lg bg-surface-container/70 border border-on-surface/10 p-gutter-md flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-sm bg-primary/20 text-secondary flex items-center justify-center shrink-0">
                            <FolderArchive className="w-[18px] h-[18px]" aria-hidden="true" />
                          </span>
                          <span className="font-title text-title-md text-on-surface truncate">
                            File Manager
                          </span>
                        </div>
                        <span className="font-mono text-mono-sm text-secondary px-2.5 py-0.5 rounded-full bg-secondary/10 border border-secondary/20 shrink-0">
                          /public_html
                        </span>
                      </div>
                      <div className="flex flex-col gap-1.5 font-mono text-mono-sm text-on-surface-variant">
                        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-sm bg-on-surface/[0.03]">
                          <span className="text-on-surface truncate">app/Http/Controllers</span>
                          <span>Folder</span>
                        </div>
                        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-sm bg-on-surface/[0.03]">
                          <span className="text-on-surface truncate">project-skripsi.zip</span>
                          <span className="text-secondary shrink-0">Ekstrak 1-Klik</span>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg bg-surface-container/70 border border-on-surface/10 p-gutter-md flex flex-col justify-between gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-sm bg-success/20 text-success flex items-center justify-center shrink-0">
                            <ShieldCheck className="w-[18px] h-[18px]" aria-hidden="true" />
                          </span>
                          <span className="font-title text-title-md text-on-surface truncate">
                            1-Klik SSL
                          </span>
                        </div>
                        <span className="font-label text-label-sm text-success px-2.5 py-0.5 rounded-full bg-success/15 border border-success/30 shrink-0">
                          HTTPS Aktif
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-3 py-2.5 rounded-sm bg-on-surface/[0.03] border border-on-surface/5 gap-2">
                        <div className="flex flex-col min-w-0">
                          <span className="font-mono text-mono-sm text-on-surface truncate">
                            api.tugasakhir.my.id
                          </span>
                          <span className="font-body text-body-sm text-on-surface-variant">
                            Let&apos;s Encrypt Auto-Renew
                          </span>
                        </div>
                        <Lock className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="rounded-lg bg-surface-container/70 border border-on-surface/10 p-gutter-md flex flex-col justify-between gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-sm bg-primary/20 text-primary-bright flex items-center justify-center shrink-0">
                            <HardDrive className="w-[18px] h-[18px]" aria-hidden="true" />
                          </span>
                          <span className="font-title text-title-md text-on-surface truncate">
                            Database MySQL
                          </span>
                        </div>
                        <span className="font-label text-label-sm text-on-surface-variant px-2.5 py-0.5 rounded-full bg-on-surface/5 border border-on-surface/10 shrink-0">
                          phpMyAdmin
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-3 py-2.5 rounded-sm bg-on-surface/[0.03] border border-on-surface/5 gap-2">
                        <span className="font-mono text-mono-sm text-on-surface truncate">
                          db_ecommerce_umkm
                        </span>
                        <span className="font-mono text-mono-sm text-secondary shrink-0">
                          MariaDB 10.11
                        </span>
                      </div>
                    </div>

                    <div className="rounded-lg bg-surface-container/70 border border-on-surface/10 p-gutter-md flex flex-col justify-between gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-8 h-8 rounded-sm bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                            <Globe className="w-[18px] h-[18px]" aria-hidden="true" />
                          </span>
                          <span className="font-title text-title-md text-on-surface truncate">
                            Domain Manager
                          </span>
                        </div>
                        <span className="font-mono text-mono-sm text-on-surface-variant shrink-0">
                          3 Aktif
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-3 py-2.5 rounded-sm bg-on-surface/[0.03] border border-on-surface/5 gap-2">
                        <span className="font-mono text-mono-sm text-on-surface truncate">
                          portofolio-dev.id
                        </span>
                        <span className="font-label text-label-sm text-success shrink-0">
                          DNS Tersinkron
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "files" && (
                  <div className="rounded-lg bg-surface-container/70 border border-on-surface/10 p-gutter-md flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-on-surface/10">
                      <span className="font-mono text-mono-sm text-on-surface">
                        /home/mahasiswa/public_html
                      </span>
                      <button
                        type="button"
                        onClick={() => setZipExtracted((prev) => !prev)}
                        className="min-h-[44px] px-4 py-2 rounded-full bg-primary/20 border border-primary-bright/30 font-label text-label-sm text-secondary hover:bg-primary/30 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                      >
                        {zipExtracted ? "Reset Simulasi Ekstrak" : "Simulasikan Ekstrak ZIP"}
                      </button>
                    </div>
                    <div className="flex flex-col gap-2 font-mono text-mono-sm">
                      <div className="flex items-center justify-between px-3 py-2 rounded-sm bg-on-surface/[0.03]">
                        <span className="text-on-surface">.env.production</span>
                        <span className="text-on-surface-variant">1.8 KB • Chmod 640</span>
                      </div>
                      <div className="flex items-center justify-between px-3 py-2 rounded-sm bg-on-surface/[0.03]">
                        <span className="text-on-surface">project-skripsi.zip</span>
                        <span className="text-secondary">
                          {zipExtracted ? "Diekstrak ke /public_html" : "Siap diekstrak"}
                        </span>
                      </div>
                      {zipExtracted && (
                        <div className="flex items-center justify-between px-3 py-2 rounded-sm bg-success/10 border border-success/30 text-success">
                          <span>dist/ &amp; index.php berhasil dibuka</span>
                          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === "database" && (
                  <div className="rounded-lg bg-surface-container/70 border border-on-surface/10 p-gutter-md flex flex-col gap-3">
                    <div className="flex items-center justify-between pb-2 border-b border-on-surface/10">
                      <span className="font-title text-title-md text-on-surface">
                        Daftar Database MariaDB 10.11
                      </span>
                      <span className="font-mono text-mono-sm text-secondary">
                        2 Database Aktif
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-mono-sm">
                      <div className="p-3 rounded-sm bg-on-surface/[0.03] border border-on-surface/5 flex flex-col gap-1">
                        <span className="text-on-surface">db_ecommerce_umkm</span>
                        <span className="text-on-surface-variant">User: u_umkm_prod • 48 MB</span>
                      </div>
                      <div className="p-3 rounded-sm bg-on-surface/[0.03] border border-on-surface/5 flex flex-col gap-1">
                        <span className="text-on-surface">db_kampus_app</span>
                        <span className="text-on-surface-variant">User: u_skripsi • 12 MB</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "domains" && (
                  <div className="rounded-lg bg-surface-container/70 border border-on-surface/10 p-gutter-md flex flex-col gap-3">
                    <div className="flex items-center justify-between pb-2 border-b border-on-surface/10">
                      <span className="font-title text-title-md text-on-surface">
                        Domain &amp; Sertifikat SSL Otomatis
                      </span>
                      <span className="font-label text-label-sm text-success">
                        Auto-Renew Aktif
                      </span>
                    </div>
                    <div className="flex flex-col gap-2 font-mono text-mono-sm">
                      <div className="flex items-center justify-between px-3 py-2 rounded-sm bg-on-surface/[0.03]">
                        <span className="text-on-surface">api.tugasakhir.my.id</span>
                        <span className="text-success">TLS 1.3 Verified</span>
                      </div>
                      <div className="flex items-center justify-between px-3 py-2 rounded-sm bg-on-surface/[0.03]">
                        <span className="text-on-surface">portofolio-dev.id</span>
                        <span className="text-success">DNS Tersinkron</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "installer" && (
                  <div className="rounded-lg bg-surface-container/70 border border-on-surface/10 p-gutter-md flex flex-col gap-3">
                    <div className="flex items-center justify-between pb-2 border-b border-on-surface/10">
                      <span className="font-title text-title-md text-on-surface">
                        Template Auto Installer Siap Pakai
                      </span>
                      <span className="font-label text-label-sm text-secondary">
                        Termasuk Gratis
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-mono-sm">
                      {["Laravel 11", "WordPress", "Node.js PM2", "Next.js SSR"].map((app) => (
                        <div
                          key={app}
                          className="p-3 rounded-sm bg-on-surface/[0.03] border border-on-surface/5 text-center text-on-surface"
                        >
                          {app}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
