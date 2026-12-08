"use client";

import { ShieldCheck } from "lucide-react";
import {
  SiLaravel,
  SiMariadb,
  SiMysql,
  SiPhp,
  SiWordpress,
} from "./StackIcons";
import AnimatedContent from "./AnimatedContent";
import LogoLoop, { type LogoItem } from "./LogoLoop";

const techLogos: LogoItem[] = [
  { node: <SiPhp aria-hidden="true" />, title: "PHP", hoverColor: "#8892BF" },
  {
    node: <SiLaravel aria-hidden="true" />,
    title: "Laravel",
    hoverColor: "#FF2D20",
  },
  {
    node: <SiWordpress aria-hidden="true" />,
    title: "WordPress",
    hoverColor: "#3897C8",
  },
  { node: <SiMysql aria-hidden="true" />, title: "MySQL", hoverColor: "#5E97C0" },
  {
    node: <SiMariadb aria-hidden="true" />,
    title: "MariaDB",
    hoverColor: "#C0765A",
  },
  {
    node: <ShieldCheck className="w-[1em] h-[1em]" strokeWidth={1.75} aria-hidden="true" />,
    title: "SSL Otomatis",
    hoverColor: "#FFFFFF",
  },
];

export function TechStackStrip() {
  return (
    <section
      aria-label="Teknologi website yang didukung YiHosting"
      className="relative overflow-hidden bg-gradient-to-b from-[#050505] via-zinc-500/[0.04] to-[#050505] text-white py-10 sm:py-12 md:py-14"
    >
      {/* Ambient Silver Glow behind LogoLoop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[140px] rounded-full bg-zinc-400/10 blur-3xl"
      />

      <AnimatedContent
        distance={60}
        direction="vertical"
        duration={0.8}
        ease="power3.out"
        blur={4}
        stagger={0.08}
        threshold={0.1}
        className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex flex-col items-center gap-6"
      >
        <p className="font-label text-label-md text-[#A1A1AA] text-center">
          Mendukung teknologi website yang kompatibel: PHP, Laravel, WordPress, MySQL, MariaDB, dan SSL Otomatis
        </p>

        <div className="w-full py-2">
          <LogoLoop
            logos={techLogos}
            speed={64}
            direction="left"
            logoHeight={42}
            gap={64}
            hoverSpeed={0}
            scaleOnHover
            magnify={0.35}
            muted={0.45}
            labels="hover"
            draggable
            scrollBoost={0.25}
            fadeOut
            fadeOutWidth={0.14}
            ariaLabel="Teknologi yang didukung YiHosting"
            className="text-zinc-300"
          />
        </div>
      </AnimatedContent>
    </section>
  );
}
