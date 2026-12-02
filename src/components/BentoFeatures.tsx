"use client";

import { useState } from "react";
import {
  Code2,
  FileText,
  FolderArchive,
  Headphones,
  Lock,
  LockOpen,
} from "lucide-react";

export function BentoFeatures() {
  const [sslActive, setSslActive] = useState(true);
  const [extractedPreview, setExtractedPreview] = useState(false);

  return (
    <section
      id="fitur-yipanel"
      className="py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Fitur Unggulan yipanel
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Semua alat penting untuk mengelola hosting dalam antarmuka kaca gelap yang responsif.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="lg:col-span-2 glass-surface rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Antarmuka Modern &amp; File Manager Cepat
              </h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
                Upload file drag-and-drop, edit kode konfigurasi langsung di browser, hingga ekstrak file ZIP proyek hanya dengan satu klik.
              </p>
            </div>

            <div className="rounded-lg bg-surface-container/80 border border-on-surface/10 p-gutter-md flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-on-surface/10">
                <span className="font-mono text-mono-sm text-on-surface">
                  /home/mahasiswa/public_html
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setExtractedPreview((prev) => !prev)}
                    className="min-h-[44px] font-label text-label-sm px-3.5 py-2 rounded-full bg-primary/20 text-secondary border border-primary-bright/30 hover:bg-primary/30 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    {extractedPreview ? "Tutup Pratinjau ZIP" : "Coba Ekstrak ZIP"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-mono-sm">
                <div className="px-3 py-2.5 rounded-sm bg-on-surface/[0.03] flex items-center gap-2 text-on-surface">
                  <FileText className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                  <span className="truncate">.env.production</span>
                </div>
                <div className="px-3 py-2.5 rounded-sm bg-on-surface/[0.03] flex items-center gap-2 text-on-surface">
                  <Code2 className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                  <span className="truncate">server.js</span>
                </div>
                <div className="px-3 py-2.5 rounded-sm bg-on-surface/[0.03] flex items-center gap-2 text-on-surface">
                  <FolderArchive className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {extractedPreview ? "build-v2/ (Diekstrak)" : "build-v2.zip"}
                  </span>
                </div>
              </div>
            </div>
          </article>

          <article className="glass-surface rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                1-Klik Install SSL &amp; Domain
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Aktifkan sertifikat HTTPS otomatis tanpa konfigurasi Certbot manual.
              </p>
            </div>

            <div
              className={`rounded-lg bg-surface-container/80 border p-gutter-md flex items-center justify-between gap-3 transition-colors duration-state-change ${
                sslActive ? "border-success/30" : "border-on-surface/10"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-state-change ${
                    sslActive
                      ? "bg-success/20 text-success shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                      : "bg-on-surface/10 text-on-surface-variant"
                  }`}
                >
                  {sslActive ? (
                    <Lock className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <LockOpen className="w-5 h-5" aria-hidden="true" />
                  )}
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-md text-on-surface">
                    {sslActive ? "HTTPS Aktif" : "HTTPS Nonaktif"}
                  </span>
                  <span
                    className={`font-mono text-mono-sm truncate ${
                      sslActive ? "text-success" : "text-on-surface-variant"
                    }`}
                  >
                    {sslActive ? "TLS 1.3 Verified" : "Klik saklar untuk aktifkan"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={sslActive}
                aria-label="Ubah status pratinjau SSL HTTPS"
                onClick={() => setSslActive((prev) => !prev)}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary shrink-0"
              >
                <span
                  className={`w-11 h-6 rounded-full border p-0.5 flex items-center transition-colors duration-state-change ${
                    sslActive
                      ? "bg-success/30 border-success/50 justify-end"
                      : "bg-on-surface/10 border-on-surface/20 justify-start"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full transition-colors duration-state-change ${
                      sslActive ? "bg-success" : "bg-on-surface-variant"
                    }`}
                  />
                </span>
              </button>
            </div>
          </article>

          <article className="glass-surface rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Manajemen Database Praktis
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-balance">
                Buat database MySQL, atur hak akses user, dan buka phpMyAdmin dalam sekali klik.
              </p>
            </div>

            <div className="rounded-lg bg-surface-container/80 border border-on-surface/10 p-gutter-md flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-on-surface">
                  db_kampus_app
                </span>
                <span className="font-label text-label-sm text-secondary">
                  Akses Penuh
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-on-surface/10">
                <span className="font-body text-body-sm text-on-surface-variant">
                  Akses GUI
                </span>
                <a
                  href="#yipanel-demo"
                  className="inline-flex items-center min-h-[44px] font-label text-label-sm px-3.5 py-2 rounded-full bg-primary/20 text-on-surface border border-primary-bright/30 hover:bg-primary/30 transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  Cek di Demo yipanel
                </a>
              </div>
            </div>
          </article>

          <article className="lg:col-span-2 glass-surface rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Bantuan Deploy &amp; Support Ramah Pemula
              </h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
                Bingung error saat migrasi atau setup environment? Tim teknis YiHosting siap membantu langsung via chat.
              </p>
            </div>

            <div className="rounded-lg bg-surface-container/80 border border-on-surface/10 p-gutter-md flex flex-col gap-3">
              <div className="self-end max-w-md rounded-md rounded-br-sm bg-primary/20 border border-primary-bright/30 px-4 py-2.5">
                <p className="font-body text-body-sm text-on-surface">
                  Kak, proyek Laravel tugas akhirku masih error 500 waktu deploy, bisa dibantu?
                </p>
              </div>
              <div className="self-start max-w-md rounded-md rounded-bl-sm bg-on-surface/[0.04] border border-on-surface/10 px-4 py-2.5 flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center shrink-0 mt-0.5">
                  <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  <span className="text-secondary">Engineer YiHosting:</span> Siap! Permission
                  storage &amp; file .env sudah kami rapikan dan SSL aktif. Silakan cek domainnya,
                  sudah online.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
