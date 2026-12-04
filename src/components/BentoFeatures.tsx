import {
  Cpu,
  Database,
  FileCode2,
  FolderOpen,
  HardDrive,
  Lock,
  MemoryStick,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "./Reveal";

const RUNTIME_STACKS = [
  "PHP 8.3",
  "Laravel 11",
  "Node.js 22 LTS",
  "Next.js",
  "Python 3.12",
  "Docker",
] as const;

const WORKSPACE_ROWS = [
  { name: "public_html/", type: "Batas 250K - 500K Inode", icon: FolderOpen },
  { name: ".env", type: "Edit Langsung di YiPanel", icon: FileCode2 },
  { name: "mariadb_11_prod", type: "MariaDB 11 / MySQL 8", icon: Database },
] as const;

const RESOURCE_SPECS = [
  {
    label: "CPU High-Freq",
    note: "Batas Cgroup v2 per akun",
    icon: Cpu,
  },
  {
    label: "RAM DDR5",
    note: "Bebas overhead daemon cPanel",
    icon: MemoryStick,
  },
  {
    label: "Storage NVMe Gen4",
    note: "Target I/O hingga 3.500 MB/s",
    icon: HardDrive,
  },
] as const;

export function BentoFeatures() {
  return (
    <section
      id="fitur-server"
      className="bg-white text-[#0F172A] py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <Reveal delay={0}>
          <div className="flex flex-col items-start gap-gutter-sm max-w-2xl text-left">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#0F172A] text-balance">
              Spesifikasi Teknis yang Dipakai Developer Setiap Hari
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-[#475569] text-pretty">
              Tidak perlu utak-atik panel lawas atau terjebak limit inode kecil saat memasang dependensi Composer dan npm.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          <Reveal delay={0} className="lg:col-span-2 h-full">
            <article className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-[#0F172A]">
                  Kelola File, .env, &amp; Database MariaDB 11 via YiPanel
                </h3>
                <p className="font-body text-body-md text-[#475569] max-w-xl text-pretty">
                  Unggah arsip proyek, ubah variabel environment, jalankan cron job, serta impor dump SQL langsung tanpa biaya lisensi tambahan.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 flex flex-col gap-2.5">
                {WORKSPACE_ROWS.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.name}
                      className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <Icon
                          className="w-4 h-4 text-[#2563EB] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-mono-sm text-[#0F172A] truncate">
                          {row.name}
                        </span>
                      </span>
                      <span className="font-mono text-mono-sm text-[#475569] shrink-0">
                        {row.type}
                      </span>
                    </div>
                  );
                })}
              </div>
            </article>
          </Reveal>

          <Reveal delay={60} className="h-full">
            <article className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-[#0F172A]">
                  SSL Let&apos;s Encrypt TLS 1.3 Terbit Otomatis
                </h3>
                <p className="font-body text-body-md text-[#475569] text-pretty">
                  Arahkan DNS A-record ke IP server, lalu sertifikat HTTPS terpasang dan diperbarui otomatis sebelum kedaluwarsa.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 flex flex-col gap-3">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2.5 flex items-center gap-2">
                  <Lock
                    className="w-4 h-4 text-[#047857] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-mono-sm text-[#0F172A] truncate">
                    https://domainkamu.id
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-body-sm">
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-[#047857]">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>TLS 1.3 · Auto-Renew</span>
                  </span>
                  <span className="font-mono text-mono-sm text-[#475569]">
                    Rp 0
                  </span>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={120} className="h-full">
            <article className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-[#0F172A]">
                  PHP 8.3, Node.js 22 LTS, Python 3.12 &amp; Docker
                </h3>
                <p className="font-body text-body-md text-[#475569] text-balance">
                  Jalankan proyek Laravel, API Express, Next.js SSR, bot Python, atau kontainer Docker tanpa terkunci di PHP lama.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 grid grid-cols-2 gap-2">
                {RUNTIME_STACKS.map((runtime) => (
                  <span
                    key={runtime}
                    className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2 text-center font-mono text-mono-sm text-[#0F172A]"
                  >
                    {runtime}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <Reveal delay={180} className="lg:col-span-2 h-full">
            <article className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-[#0F172A]">
                  Isolasi Cgroup v2 Supaya Bebas Gangguan Tetangga Server
                </h3>
                <p className="font-body text-body-md text-[#475569] max-w-xl text-pretty">
                  Batas CPU, memori DDR5, dan antrean I/O NVMe dipisahkan per akun. Lonjakan pengunjung di situs pengguna lain tidak menyedot jatah servermu.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {RESOURCE_SPECS.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 flex flex-col gap-2"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <span className="font-title text-label-lg text-[#0F172A]">
                          {spec.label}
                        </span>
                        <span className="font-body text-body-sm text-[#475569]">
                          {spec.note}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
