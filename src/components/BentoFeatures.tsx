"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import {
  CalendarClock,
  Code2,
  Database,
  FileCode2,
  Folder,
  FolderOpen,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { SiLaravel, SiMariadb, SiMysql, SiPhp, SiWordpress } from "./StackIcons";
import type { MagicBentoItem } from "./MagicBento";

const MagicBento = dynamic(() => import("./MagicBento"), { ssr: false });

const FILE_MANAGER_ROWS = [
  { name: "public_html/", meta: "Folder Utama", icon: Folder },
  { name: "index.php", meta: "Edit di Browser", icon: FileCode2 },
  { name: "wp-content/", meta: "Upload & Ekstrak", icon: FolderOpen },
  { name: "assets/", meta: "Kelola File", icon: Folder },
] as const;

const COMPATIBLE_APPS = [
  { label: "PHP", icon: SiPhp },
  { label: "WordPress", icon: SiWordpress },
  { label: "Laravel", icon: SiLaravel },
] as const;

export function BentoFeatures() {
  const [enableDesktopBento, setEnableDesktopBento] = useState(false);

  useEffect(() => {
    const isDesktopFine =
      window.matchMedia("(min-width: 768px)").matches &&
      window.matchMedia("(hover: hover)").matches;
    if (!isDesktopFine) return undefined;

    let idleId: number | null = null;
    const timerId = window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(
          () => setEnableDesktopBento(true),
          { timeout: 1200 }
        );
      } else {
        setEnableDesktopBento(true);
      }
    }, 350);

    return () => {
      window.clearTimeout(timerId);
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
    };
  }, []);

  const items = useMemo<MagicBentoItem[]>(
    () => [
      {
        id: "ssl",
        label: "Keamanan HTTPS",
        icon: <Lock className="w-4 h-4" strokeWidth={1.75} />,
        title: "Free SSL",
        description: "SSL otomatis untuk koneksi HTTPS yang aman tanpa biaya tambahan.",
        colSpan: 1,
        rowSpan: 1,
        visual: (
          <div className="rounded-lg bg-black/45 px-3 py-2 flex items-center justify-between gap-2 w-full">
            <span className="text-[11px] font-medium text-white truncate">
              https://website-anda.com
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.08] px-2 py-0.5 text-[10px] font-medium text-[#E4E4E7] shrink-0">
              <ShieldCheck className="w-3 h-3" aria-hidden="true" />
              Auto
            </span>
          </div>
        ),
      },
      {
        id: "backup",
        label: "Perlindungan Data",
        icon: <CalendarClock className="w-4 h-4" strokeWidth={1.75} />,
        title: "Weekly Backup",
        description: "Backup otomatis mingguan untuk membantu menjaga data website.",
        colSpan: 1,
        rowSpan: 1,
        visual: (
          <div className="flex items-center justify-between gap-2 rounded-lg bg-black/45 px-3 py-2 w-full text-[11px] font-medium">
            <span className="text-[#E4E4E7]">Jadwal Backup</span>
            <span className="text-white">Mingguan</span>
          </div>
        ),
      },
      {
        id: "file-management",
        label: "Berbasis Browser",
        icon: <FolderOpen className="w-4 h-4" strokeWidth={1.75} />,
        title: "Easy File Management",
        description:
          "Kelola file website langsung melalui browser menggunakan File Manager tanpa perlu terminal atau SSH.",
        colSpan: 2,
        rowSpan: 2,
        visual: (
          <div className="rounded-xl bg-black/45 p-2.5 sm:p-3.5 flex flex-col gap-2 text-xs sm:text-mono-sm w-full">
            {FILE_MANAGER_ROWS.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.name}
                  className="group flex items-center justify-between gap-2 rounded-lg bg-white/[0.04] px-2.5 sm:px-3 py-2 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1 hover:bg-white/[0.08]"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Icon
                      className="w-4 h-4 text-[#E4E4E7] shrink-0 transition-all duration-200 group-hover:text-white"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="text-white truncate">{row.name}</span>
                  </span>
                  <span className="text-[#A1A1AA] text-[11px] sm:text-mono-sm shrink-0 transition-colors duration-200 group-hover:text-white">
                    {row.meta}
                  </span>
                </div>
              );
            })}
          </div>
        ),
      },
      {
        id: "database",
        label: "Database Relasional",
        icon: <Database className="w-4 h-4" strokeWidth={1.75} />,
        title: "MySQL & MariaDB",
        description:
          "Database untuk aplikasi website, CMS WordPress, proyek kuliah, dan sistem berbasis PHP yang kompatibel.",
        colSpan: 2,
        rowSpan: 2,
        visual: (
          <div className="grid grid-cols-2 gap-2.5 w-full">
            <div className="rounded-xl bg-black/45 p-4 flex flex-col items-center justify-center gap-2 text-center">
              <SiMysql className="w-7 h-7 text-white" aria-hidden="true" />
              <span className="text-mono-sm font-medium text-white">MySQL</span>
              <span className="font-body text-[11px] text-[#A1A1AA]">
                Didukung penuh
              </span>
            </div>
            <div className="rounded-xl bg-black/45 p-4 flex flex-col items-center justify-center gap-2 text-center">
              <SiMariadb className="w-7 h-7 text-white" aria-hidden="true" />
              <span className="text-mono-sm font-medium text-white">MariaDB</span>
              <span className="font-body text-[11px] text-[#A1A1AA]">
                Didukung penuh
              </span>
            </div>
          </div>
        ),
      },
      {
        id: "email",
        label: "Email Domain Sendiri",
        icon: <Mail className="w-4 h-4" strokeWidth={1.75} />,
        title: "Business Email",
        description: "Email hosting sudah termasuk dalam paket untuk komunikasi profesional.",
        colSpan: 1,
        rowSpan: 1,
        visual: (
          <div className="rounded-lg bg-black/45 px-3 py-2 text-[11px] font-medium text-[#E4E4E7] truncate w-full">
            halo@domainbisnis.com
          </div>
        ),
      },
      {
        id: "php-wp",
        label: "Kompatibilitas Web",
        icon: <Code2 className="w-4 h-4" strokeWidth={1.75} />,
        title: "PHP & WordPress Ready",
        description: "Dukungan PHP, WordPress, dan Laravel yang kompatibel.",
        colSpan: 1,
        rowSpan: 1,
        visual: (
          <div className="grid grid-cols-3 gap-1.5 w-full">
            {COMPATIBLE_APPS.map((app) => {
              const AppIcon = app.icon;
              return (
                <span
                  key={app.label}
                  title={app.label}
                  className="rounded-md bg-black/45 py-1.5 flex items-center justify-center text-[#E4E4E7]"
                >
                  <AppIcon className="w-4 h-4" aria-hidden="true" />
                </span>
              );
            })}
          </div>
        ),
      },
    ],
    []
  );

  return (
    <section
      id="fitur"
      className="relative overflow-hidden bg-[#050505] text-white scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[440px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(161,161,170,0.08)_0%,transparent_70%)]"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-2 max-w-2xl">
          <p className="font-label text-label-md text-[#A1A1AA]">
            Fitur Utama
          </p>
          <h2 className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5 self-start">
            Semua Kebutuhan Inti Website dalam Satu Akun
          </h2>
          <p className="font-body text-body-md text-[#A1A1AA]">
            Kelola website melalui browser tanpa harus mengurus administrasi server sendiri.
          </p>
        </div>

        {enableDesktopBento ? (
          <MagicBento
            items={items}
            columns={4}
            rowHeight={200}
            gap={12}
            radius={20}
            glowColor="#ffffff"
            enableBorderGlow={false}
            enableSpotlight
            spotlightRadius={300}
            clickEffect
            enableStars={false}
            particleCount={24}
            enableTilt={false}
            enableMagnetism={false}
            textAutoHide={false}
            intro={false}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {items.map((item) => (
              <article
                key={item.id}
                className={`rounded-[20px] border border-white/[0.08] bg-white/[0.03] p-5 flex flex-col justify-between gap-4 ${
                  item.colSpan === 2 ? "lg:col-span-2" : ""
                } ${item.rowSpan === 2 ? "lg:row-span-2" : ""}`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-zinc-400">
                    <span className="font-label text-xs text-zinc-400">
                      {item.label}
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-white/[0.06] text-zinc-200 flex items-center justify-center shrink-0">
                      {item.icon}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-headline text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-[#A1A1AA] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
                {item.visual ? <div className="w-full pt-1">{item.visual}</div> : null}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
