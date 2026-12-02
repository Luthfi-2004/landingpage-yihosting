"use client";

import { useState } from "react";
import { Check, Lock, LockOpen, Upload } from "lucide-react";

const FILE_ROWS = [
  { name: "index.js", size: "14.2 KB", perm: "644", status: "Synced" },
  { name: ".env", size: "412 B", perm: "600", status: "Protected" },
  { name: "package.json", size: "1.9 KB", perm: "644", status: "Loaded" },
] as const;

const DB_ROWS = [
  { table: "users", rows: "1.240", index: "BTREE" },
  { table: "orders", rows: "3.890", index: "BTREE" },
  { table: "sessions", rows: "412", index: "HASH" },
] as const;

export function BentoFeatures() {
  const [sslActive, setSslActive] = useState(true);
  const [uploadDone, setUploadDone] = useState(false);

  return (
    <section
      id="fitur-yipanel"
      className="py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Apa Saja di Dalam yipanel?
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Alat harian buat upload file, pasang SSL, kelola database, sampai minta bantuan deploy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {/* Card 1: File Manager Micro-UI */}
          <article className="lg:col-span-2 glass-surface glass-card-hover rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                File Manager Langsung di Browser
              </h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
                Upload file proyek, edit .env, atau ekstrak arsip ZIP langsung tanpa ribet buka aplikasi FTP.
              </p>
            </div>

            <div className="rounded-lg bg-[#050507] border border-white/[0.08] p-gutter-md flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true" />
                  <span className="font-mono text-mono-sm text-on-surface truncate">
                    /home/mahasiswa/public_html
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-mono-sm text-success px-2.5 py-1 rounded-full bg-success/10 border border-success/25">
                    Siap Upload
                  </span>
                  <button
                    type="button"
                    onClick={() => setUploadDone((prev) => !prev)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 font-label text-label-sm px-3.5 py-2 rounded-full bg-primary text-on-primary border border-primary-bright/40 hover:bg-primary-bright active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                  >
                    <Upload className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{uploadDone ? "Reset Upload" : "Simulasi Upload"}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 font-mono text-mono-sm">
                {FILE_ROWS.map((file) => (
                  <div
                    key={file.name}
                    className="px-3 py-2 rounded-sm bg-white/[0.025] border border-white/[0.05] flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" aria-hidden="true" />
                      <span className="text-on-surface truncate">{file.name}</span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline text-on-surface-variant">
                        chmod {file.perm}
                      </span>
                      <span className="text-on-surface-variant tabular-nums">{file.size}</span>
                      <span className="text-success px-2 py-0.5 rounded-full bg-success/10 border border-success/25">
                        {file.status}
                      </span>
                    </div>
                  </div>
                ))}

                {uploadDone && (
                  <div className="px-3 py-2 rounded-sm bg-success/10 border border-success/30 flex items-center justify-between gap-2 text-success">
                    <span className="truncate">build-proyek.zip berhasil diunggah &amp; diekstrak</span>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </div>
                )}
              </div>
            </div>
          </article>

          {/* Card 2: 1-Click SSL Browser Address Bar Micro-UI */}
          <article className="glass-surface glass-card-hover rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                1-Klik Pasang SSL HTTPS
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Terbitkan sertifikat SSL Let&apos;s Encrypt langsung untuk domainmu lewat satu saklar.
              </p>
            </div>

            <div className="rounded-lg bg-[#050507] border border-white/[0.08] p-gutter-md flex flex-col gap-3">
              {/* Simulated browser address bar */}
              <div
                className={`rounded-full px-3 py-2 bg-black border flex items-center justify-between gap-2 transition-colors duration-200 ${
                  sslActive ? "border-success/40" : "border-white/10"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      sslActive
                        ? "bg-success/20 text-success shadow-[0_0_14px_rgba(16,185,129,0.5)]"
                        : "bg-white/5 text-on-surface-variant"
                    }`}
                  >
                    {sslActive ? (
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <LockOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface truncate">
                    {sslActive ? "https://namadomain.id" : "http://namadomain.id"}
                  </span>
                </div>
                <span
                  className={`font-mono text-mono-sm shrink-0 ${
                    sslActive ? "text-success" : "text-on-surface-variant"
                  }`}
                >
                  {sslActive ? "TLS 1.3" : "HTTP"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-md text-on-surface">
                    {sslActive ? "SSL Aktif" : "SSL Mati"}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {sslActive ? "Koneksi terenkripsi otomatis" : "Klik saklar untuk aktifkan"}
                  </span>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={sslActive}
                  aria-label="Ubah status pratinjau SSL HTTPS"
                  onClick={() => setSslActive((prev) => !prev)}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full active:scale-[0.98] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary shrink-0"
                >
                  <span
                    className={`w-11 h-6 rounded-full border p-0.5 flex items-center transition-colors duration-150 ${
                      sslActive
                        ? "bg-success/30 border-success/50 justify-end"
                        : "bg-white/10 border-white/20 justify-start"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full transition-colors duration-150 ${
                        sslActive ? "bg-success" : "bg-on-surface-variant"
                      }`}
                    />
                  </span>
                </button>
              </div>
            </div>
          </article>

          {/* Card 3: MySQL Database Table Micro-UI */}
          <article className="glass-surface glass-card-hover rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Kelola Database MySQL &amp; MariaDB
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-balance">
                Buat database baru, atur user, dan buka phpMyAdmin langsung dari satu tempat.
              </p>
            </div>

            <div className="rounded-lg bg-[#050507] border border-white/[0.08] p-gutter-md flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-success shrink-0" aria-hidden="true" />
                  <span className="font-mono text-mono-sm text-on-surface truncate">
                    db_kampus_app
                  </span>
                </div>
                <span className="font-mono text-mono-sm text-secondary shrink-0">
                  Query Cepat
                </span>
              </div>

              <div className="flex flex-col gap-1 font-mono text-mono-sm">
                <div className="grid grid-cols-3 text-on-surface-variant px-2 py-1">
                  <span>Tabel</span>
                  <span className="text-right">Baris</span>
                  <span className="text-right">Index</span>
                </div>
                {DB_ROWS.map((row) => (
                  <div
                    key={row.table}
                    className="grid grid-cols-3 items-center px-2 py-1.5 rounded-sm bg-white/[0.025] border border-white/[0.04]"
                  >
                    <span className="text-on-surface truncate">{row.table}</span>
                    <span className="text-right text-on-surface-variant tabular-nums">
                      {row.rows}
                    </span>
                    <span className="text-right text-success">{row.index}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Card 4: Jasa Bantu Deploy Terminal Log Micro-UI */}
          <article className="lg:col-span-2 glass-surface glass-card-hover rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-on-surface">
                Bantuan Deploy Sampai Jadi
              </h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
                Mentok error 500 atau bingung setup server? Tim YiHosting bantu bereskan lewat chat sampai web kamu jalan.
              </p>
            </div>

            <div className="rounded-lg bg-[#050507] border border-white/[0.08] p-gutter-md font-mono text-mono-sm flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.08]">
                <span className="text-on-surface-variant">
                  deploy-worker@id-jkt-04 (Simulasi Log)
                </span>
                <span className="inline-flex items-center gap-1.5 text-success px-2.5 py-0.5 rounded-full bg-success/10 border border-success/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                  Online
                </span>
              </div>

              <div className="flex flex-col gap-1.5 leading-relaxed">
                <p className="text-on-surface-variant">
                  <span className="text-secondary">&gt;</span> Deploying app (Laravel / Node.js)...
                </p>
                <p className="text-on-surface">
                  <span className="text-secondary">&gt;</span> Database &amp; .env synchronized
                </p>
                <p className="text-secondary">
                  <span>&gt;</span> SSL Configured (Let&apos;s Encrypt TLS 1.3)
                </p>
                <p className="text-success font-semibold">
                  <span>&gt;</span> Live in 28s &rarr; https://proyekmu.my.id
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
