import {
  CalendarClock,
  Code2,
  Database,
  FileCode2,
  Folder,
  FolderOpen,
  Globe,
  Lock,
  ShieldCheck,
  Terminal,
} from "lucide-react";

const FILE_ROWS = [
  { name: "public_html", meta: "Folder • 755", kind: "folder" },
  { name: "composer.json", meta: "2.4 KB", kind: "file" },
  { name: ".env.production", meta: "640 B • 600", kind: "file" },
] as const;

const DB_ROWS = [
  { name: "db_skripsi_app", tables: "18 tabel", status: "Active" },
  { name: "db_umkm_store", tables: "24 tabel", status: "Active" },
] as const;

export function BentoFeatures() {
  return (
    <section
      id="fitur"
      aria-labelledby="bento-features-heading"
      className="relative overflow-hidden bg-[#050505] text-white scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(161,161,170,0.08)_0%,transparent_70%)]"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-2 max-w-2xl">
          <p className="font-label text-label-md text-[#A1A1AA]">
            Di Dalam Yipanel
          </p>
          <h2
            id="bento-features-heading"
            className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5 self-start"
          >
            Kontrol Penuh Server, Tanpa Pusing Konfigurasi CLI.
          </h2>
          <p className="font-body text-body-md text-[#A1A1AA]">
            Semua yang dibutuhkan untuk deploy tugas akhir, proyek klien, hingga
            aplikasi produksi—langsung dari browser lewat Yipanel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <article className="md:col-span-2 rounded-[20px] border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.16] hover:bg-white/[0.045] transition-colors p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-[#E4E4E7]">
                  <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>File Manager + Web Terminal</span>
                </span>
                <span className="text-[11px] text-[#A1A1AA]">
                  Tanpa setup VPS dari nol
                </span>
              </div>
              <h3 className="font-headline text-xl font-semibold text-white pt-1">
                Upload &amp; Jalankan Proyek Langsung dari Browser
              </h3>
              <p className="font-body text-body-sm text-[#A1A1AA] leading-relaxed">
                Unggah kode, atur file `.env`, lalu jalankan migrasi atau
                perintah build lewat Web Terminal tanpa perlu konfigurasi SSH
                rumit.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] overflow-hidden">
              <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.07] bg-white/[0.02]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2 rounded-full bg-white/25" />
                  <span className="size-2 rounded-full bg-white/15" />
                  <span className="size-2 rounded-full bg-white/10" />
                </div>
                <span className="text-[11px] text-[#A1A1AA] truncate">
                  yipanel.my.id / workspace
                </span>
                <span className="text-[10px] font-medium text-white/80 rounded bg-white/[0.08] px-1.5 py-0.5">
                  Online
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07]">
                <div className="p-3 flex flex-col gap-1.5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#71717A] px-1">
                    File Manager
                  </span>
                  {FILE_ROWS.map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] px-2.5 py-1.5 text-xs"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0 text-white">
                        {row.kind === "folder" ? (
                          <Folder
                            className="w-3.5 h-3.5 text-[#D4D4D8] shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <FileCode2
                            className="w-3.5 h-3.5 text-[#A1A1AA] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span className="truncate">{row.name}</span>
                      </span>
                      <span className="text-[11px] text-[#71717A] shrink-0 tabular-nums">
                        {row.meta}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="p-3 flex flex-col gap-1.5 bg-black/40">
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#71717A]">
                    <Terminal className="w-3 h-3" aria-hidden="true" />
                    <span>Web Terminal</span>
                  </span>
                  <div className="flex flex-col gap-1 text-[11px] leading-relaxed text-[#D4D4D8] tabular-nums">
                    <p className="truncate">
                      <span className="text-[#71717A]">$</span> composer install
                      --no-dev
                    </p>
                    <p className="truncate">
                      <span className="text-[#71717A]">$</span> php artisan
                      migrate --force
                    </p>
                    <p className="text-white font-medium pt-0.5 truncate">
                      ✓ Deployed → projek.yipanel.my.id
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="md:col-span-2 rounded-[20px] border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.16] hover:bg-white/[0.045] transition-colors p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-[#E4E4E7]">
                  <Database className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>MariaDB + Penyimpanan SSD</span>
                </span>
                <span className="text-[11px] text-[#A1A1AA]">
                  Anti lemot saat demo
                </span>
              </div>
              <h3 className="font-headline text-xl font-semibold text-white pt-1">
                Database Siap Pakai, Responsif Saat Sidang &amp; Presentasi
              </h3>
              <p className="font-body text-body-sm text-[#A1A1AA] leading-relaxed">
                Buat dan kelola database MariaDB terisolasi di atas storage SSD
                (hingga ZFS di Slot VPS) supaya query aplikasi tetap cepat saat
                diakses penguji maupun klien.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-3.5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.07]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="size-2 rounded-full bg-white shrink-0" />
                  <span className="text-xs font-medium text-white truncate">
                    MariaDB Instance
                  </span>
                </div>
                <span className="text-[11px] text-[#A1A1AA] tabular-nums shrink-0">
                  Local Socket • SSD
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {DB_ROWS.map((db) => (
                  <div
                    key={db.name}
                    className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Database
                        className="w-3.5 h-3.5 text-[#D4D4D8] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-white font-medium truncate">
                        {db.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 tabular-nums">
                      <span className="text-[11px] text-[#A1A1AA]">
                        {db.tables}
                      </span>
                      <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[10px] font-medium text-white">
                        {db.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="rounded-[20px] border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.16] hover:bg-white/[0.045] transition-colors p-5 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-white">
                <Lock className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="font-headline text-title-md text-white pt-1">
                HTTPS Aktif Otomatis
              </h3>
              <p className="font-body text-body-sm text-[#A1A1AA] leading-relaxed">
                Sertifikat SSL terpasang otomatis tanpa biaya tambahan—bebas
                peringatan &ldquo;Not Secure&rdquo; di browser penguji dan klien.
              </p>
            </div>
            <div className="rounded-lg bg-black/45 px-3 py-2 flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#E4E4E7] truncate">
                https://domainanda.id
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.08] px-2 py-0.5 text-[10px] font-medium text-white shrink-0">
                <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                SSL
              </span>
            </div>
          </article>

          <article className="rounded-[20px] border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.16] hover:bg-white/[0.045] transition-colors p-5 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-white">
                <Globe className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="font-headline text-title-md text-white pt-1">
                Subdomain Gratis Siap Pakai
              </h3>
              <p className="font-body text-body-sm text-[#A1A1AA] leading-relaxed">
                Belum punya domain? Langsung online dengan alamat{" "}
                <span className="text-[#E4E4E7]">*.yipanel.my.id</span> gratis,
                atau arahkan domain sendiri kapan saja.
              </p>
            </div>
            <div className="rounded-lg bg-black/45 px-3 py-2 text-[11px] text-[#E4E4E7] truncate">
              tokobudi.yipanel.my.id
            </div>
          </article>

          <article className="rounded-[20px] border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.16] hover:bg-white/[0.045] transition-colors p-5 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-white">
                <CalendarClock
                  className="w-4 h-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <h3 className="font-headline text-title-md text-white pt-1">
                Backup Mingguan Otomatis
              </h3>
              <p className="font-body text-body-sm text-[#A1A1AA] leading-relaxed">
                Tenang saat eksperimen fitur baru atau salah hapus file—data
                proyek dicadangkan secara berkala setiap minggu.
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 rounded-lg bg-black/45 px-3 py-2 text-[11px]">
              <span className="text-[#A1A1AA]">Jadwal Snapshot</span>
              <span className="text-white font-medium">Mingguan</span>
            </div>
          </article>

          <article className="rounded-[20px] border border-white/[0.08] bg-white/[0.03] hover:border-white/[0.16] hover:bg-white/[0.045] transition-colors p-5 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-white">
                <Code2 className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="font-headline text-title-md text-white pt-1">
                PHP, Laravel, WP &amp; Docker
              </h3>
              <p className="font-body text-body-sm text-[#A1A1AA] leading-relaxed">
                Fleksibel dari website tugas kuliah berbasis PHP/WordPress hingga
                custom port dan container Docker pada Slot VPS.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {["PHP", "Laravel", "WordPress", "Docker (VPS)"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-black/45 px-2 py-1 text-[11px] text-[#E4E4E7]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
