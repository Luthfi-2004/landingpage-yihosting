"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import {
  SiLaravel,
  SiMariadb,
  SiMysql,
  SiPhp,
  SiWordpress,
} from "./StackIcons";
import type { LogoItem } from "./LogoLoop";

const LogoLoop = dynamic(() => import("./LogoLoop"), { ssr: false });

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
  const [enableLoop, setEnableLoop] = useState(false);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) return undefined;

    let idleId: number | null = null;
    const timerId = window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setEnableLoop(true), {
          timeout: 1200,
        });
      } else {
        setEnableLoop(true);
      }
    }, 350);

    return () => {
      window.clearTimeout(timerId);
      if (idleId !== null && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
    };
  }, []);

  return (
    <section
      aria-label="Teknologi website yang didukung YiHosting"
      className="relative overflow-hidden bg-gradient-to-b from-[#050505] via-zinc-500/[0.04] to-[#050505] text-white py-10 sm:py-12 md:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[140px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(161,161,170,0.08)_0%,transparent_70%)]"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex flex-col items-center gap-6">
        <p className="font-label text-label-md text-[#A1A1AA] text-center">
          Mendukung teknologi website yang kompatibel: PHP, Laravel, WordPress, MySQL, MariaDB, dan SSL Otomatis
        </p>

        <div className="w-full py-2 min-h-[58px] flex items-center justify-center">
          {enableLoop ? (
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
              intro={false}
              ariaLabel="Teknologi yang didukung YiHosting"
              className="text-zinc-300"
            />
          ) : (
            <ul
              aria-label="Teknologi yang didukung YiHosting"
              className="flex flex-wrap items-center justify-center gap-7 sm:gap-12 text-zinc-400"
            >
              {techLogos.map((item) => (
                <li
                  key={item.title}
                  title={item.title}
                  aria-label={item.title}
                  className="text-[32px] sm:text-[42px] leading-none flex items-center justify-center"
                >
                  {"node" in item ? item.node : null}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
