"use client";

import { useEffect, useMemo, useRef } from "react";
import { Cpu, Database, FileCode2, Folder, Globe, HardDrive, Lock, ShieldCheck } from "lucide-react";
import {
  SiDocker,
  SiLaravel,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPython,
} from "react-icons/si";
import { DISK_BENCHMARK_BARS } from "@/data/yihosting";
import AnimatedContent from "./AnimatedContent";
import MagicBento, { type MagicBentoItem } from "./MagicBento";

const RUNTIME_STACKS = [
  { label: "PHP 8.3", icon: SiPhp },
  { label: "Laravel", icon: SiLaravel },
  { label: "Node 22", icon: SiNodedotjs },
  { label: "Next.js", icon: SiNextdotjs },
  { label: "Python", icon: SiPython },
  { label: "Docker", icon: SiDocker },
] as const;

const WORKSPACE_ROWS = [
  { name: "public_html/", meta: "drwxr-xr-x", icon: Folder },
  { name: ".env", meta: "600 · Edit", icon: FileCode2 },
  { name: "mariadb_11", meta: "localhost:3306", icon: Database },
  { name: "backup_daily.sql", meta: "Otomatis", icon: HardDrive },
] as const;

function getBarStyle(tone: (typeof DISK_BENCHMARK_BARS)[number]["tone"]) {
  if (tone === "bright") {
    return "bg-gradient-to-r from-[#A1A1AA] via-[#F4F4F5] to-white shadow-[0_0_16px_rgba(255,255,255,0.45),inset_0_1px_0_rgba(255,255,255,0.95)]";
  }
  if (tone === "mid") {
    return "bg-gradient-to-r from-[#52525B] to-[#A1A1AA]";
  }
  return "bg-gradient-to-r from-[#3F3F46] to-[#52525B]";
}

function NvmeBenchmarkVisual() {
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = barsRef.current;
    if (!node) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || typeof IntersectionObserver === "undefined") {
      node.dataset.barsActive = "true";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          node.dataset.barsActive = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={barsRef}
      data-bars-active="false"
      className="group/bars rounded-xl border border-white/10 bg-black/45 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] p-4 flex flex-col gap-4 w-full"
    >
      {DISK_BENCHMARK_BARS.map((bar, index) => (
        <div key={bar.label} className="flex flex-col gap-1.5">
          <div className="flex justify-between font-mono text-mono-sm">
            <span className={bar.tone === "bright" ? "text-white" : "text-[#A1A1AA]"}>
              {bar.label}
            </span>
            <span
              className={`tabular-nums ${
                bar.tone === "bright" ? "text-white" : "text-[#A1A1AA]"
              }`}
            >
              {bar.speedLabel}
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/[0.05] shadow-[inset_0_1px_3px_rgba(0,0,0,0.85)] overflow-visible p-[1px]">
            <div
              className={`h-full rounded-full origin-left scale-x-0 group-data-[bars-active=true]/bars:scale-x-100 motion-reduce:scale-x-100 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${getBarStyle(
                bar.tone
              )}`}
              style={{
                width: `${bar.percent}%`,
                transitionDelay: `${index * 140}ms`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function BentoFeatures() {
  const items = useMemo<MagicBentoItem[]>(
    () => [
      {
        id: "ssl",
        label: "Keamanan",
        icon: <Lock className="w-4 h-4" strokeWidth={1.75} />,
        title: "SSL Otomatis",
        description: "HTTPS Let's Encrypt TLS 1.3 aktif otomatis Rp 0.",
        colSpan: 1,
        rowSpan: 1,
        visual: (
          <div className="rounded-lg border border-white/10 bg-black/45 px-3 py-2 flex items-center justify-between gap-2 w-full">
            <span className="font-mono text-[11px] text-white truncate">
              https://domain.id
            </span>
            <span className="rounded-full border border-white/20 bg-white/[0.08] px-2 py-0.5 font-mono text-[10px] text-[#E4E4E7] shrink-0">
              TLS 1.3
            </span>
          </div>
        ),
      },
      {
        id: "isolation",
        label: "Isolasi Resource",
        icon: <Cpu className="w-4 h-4" strokeWidth={1.75} />,
        title: "Cgroup v2 Dedicated",
        description: "CPU dan RAM terisolasi penuh tanpa rebutan node.",
        colSpan: 1,
        rowSpan: 1,
        visual: (
          <div className="flex items-center gap-2 w-full">
            <span className="flex-1 rounded-lg border border-white/10 bg-black/45 px-2.5 py-2 text-center font-mono text-[11px] text-[#E4E4E7]">
              vCPU Lock
            </span>
            <span className="flex-1 rounded-lg border border-white/10 bg-black/45 px-2.5 py-2 text-center font-mono text-[11px] text-[#E4E4E7]">
              DDR5 RAM
            </span>
          </div>
        ),
      },
      {
        id: "yipanel",
        label: "Panel Tanpa Lisensi",
        icon: <ShieldCheck className="w-4 h-4" strokeWidth={1.75} />,
        title: "YiPanel Gratis Rp 0",
        description:
          "Kelola file proyek, .env, MariaDB, dan backup harian tanpa biaya lisensi cPanel.",
        colSpan: 2,
        rowSpan: 2,
        visual: (
          <div className="rounded-xl border border-white/10 bg-black/45 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)] p-3.5 flex flex-col gap-2 font-mono text-mono-sm w-full">
            {WORKSPACE_ROWS.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.name}
                  className="group flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1.5 hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    <Icon
                      className="w-4 h-4 text-[#E4E4E7] shrink-0 transition-all duration-200 group-hover:text-white group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="text-white truncate">{row.name}</span>
                  </span>
                  <span className="text-[#A1A1AA] shrink-0 transition-colors duration-200 group-hover:text-white">
                    {row.meta}
                  </span>
                </div>
              );
            })}
          </div>
        ),
      },
      {
        id: "nvme",
        label: "Storage Gen4",
        icon: <HardDrive className="w-4 h-4" strokeWidth={1.75} />,
        title: "Storage NVMe Gen4",
        description:
          "Kecepatan baca-tulis hingga 3.500 MB/s untuk query database dan deploy lebih gesit.",
        colSpan: 2,
        rowSpan: 2,
        visual: <NvmeBenchmarkVisual />,
      },
      {
        id: "runtime",
        label: "Multi-Runtime",
        icon: <FileCode2 className="w-4 h-4" strokeWidth={1.75} />,
        title: "PHP, Node.js & Docker",
        description: "Deploy Laravel, Next.js, Python, dan kontainer.",
        colSpan: 1,
        rowSpan: 1,
        visual: (
          <div className="grid grid-cols-3 gap-1.5 w-full">
            {RUNTIME_STACKS.map((runtime) => {
              const RuntimeIcon = runtime.icon;
              return (
                <span
                  key={runtime.label}
                  title={runtime.label}
                  className="rounded-md border border-white/10 bg-black/45 py-1.5 flex items-center justify-center text-[#E4E4E7]"
                >
                  <RuntimeIcon className="w-4 h-4" aria-hidden="true" />
                </span>
              );
            })}
          </div>
        ),
      },
      {
        id: "nodes",
        label: "Jaringan",
        icon: <Globe className="w-4 h-4" strokeWidth={1.75} />,
        title: "Node Jakarta & SG",
        description: "Routing domestik IIX Jakarta dan node Singapore.",
        colSpan: 1,
        rowSpan: 1,
        visual: (
          <div className="flex items-center gap-2 w-full">
            <span className="flex-1 rounded-lg border border-white/10 bg-black/45 px-2.5 py-2 text-center font-mono text-[11px] text-white">
              ID · IIX
            </span>
            <span className="flex-1 rounded-lg border border-white/10 bg-black/45 px-2.5 py-2 text-center font-mono text-[11px] text-[#E4E4E7]">
              SG · SIN
            </span>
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
      {/* Strategic Ambient Silver Glow behind MagicBento Dark Liquid Glass Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[440px] rounded-full bg-zinc-400/10 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
        <AnimatedContent
          distance={60}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={4}
          stagger={0.08}
          threshold={0.1}
        >
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5 self-start">
              Fitur Utama
            </h2>
            <p className="font-body text-body-md text-[#A1A1AA]">
              Kebutuhan inti developer dalam satu panel ringan.
            </p>
          </div>
        </AnimatedContent>

        <MagicBento
          items={items}
          columns={4}
          rowHeight={200}
          gap={12}
          radius={20}
          glowColor="#ffffff"
          enableBorderGlow
          enableSpotlight
          spotlightRadius={300}
          clickEffect
          enableStars={false}
          particleCount={24}
          enableTilt={false}
          enableMagnetism={false}
          textAutoHide={false}
          intro
        />
      </div>
    </section>
  );
}
