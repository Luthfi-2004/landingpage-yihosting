"use client";

import {
  SiDocker,
  SiLaravel,
  SiMariadb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiWordpress,
} from "react-icons/si";
import AnimatedContent from "./AnimatedContent";
import LogoLoop, { type LogoItem } from "./LogoLoop";

const techLogos: LogoItem[] = [
  { node: <SiPhp aria-hidden="true" />, title: "PHP", hoverColor: "#777BB4" },
  { node: <SiLaravel aria-hidden="true" />, title: "Laravel", hoverColor: "#FF2D20" },
  { node: <SiWordpress aria-hidden="true" />, title: "WordPress", hoverColor: "#21759B" },
  { node: <SiNodedotjs aria-hidden="true" />, title: "Node.js", hoverColor: "#339933" },
  { node: <SiNextdotjs aria-hidden="true" />, title: "Next.js", hoverColor: "#ffffff" },
  { node: <SiPython aria-hidden="true" />, title: "Python", hoverColor: "#3776AB" },
  { node: <SiDocker aria-hidden="true" />, title: "Docker", hoverColor: "#2496ED" },
  { node: <SiMariadb aria-hidden="true" />, title: "MariaDB", hoverColor: "#003545" },
  { node: <SiMysql aria-hidden="true" />, title: "MySQL", hoverColor: "#4479A1" },
  { node: <SiNginx aria-hidden="true" />, title: "Nginx", hoverColor: "#009639" },
];

export function TechStackStrip() {
  return (
    <section
      aria-label="Stack dan framework yang didukung"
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
        className="relative z-10 max-w-7xl mx-auto px-gutter-lg flex flex-col items-center gap-6"
      >
        <p className="font-label text-label-md text-[#A1A1AA] text-center">
          Langsung jalan untuk stack favoritmu di YiPanel
        </p>

        <div className="w-full py-2">
          <LogoLoop
            logos={techLogos}
            speed={80}
            direction="left"
            logoHeight={40}
            gap={56}
            hoverSpeed={0}
            scaleOnHover
            fadeOut
            fadeOutColor="#050505"
            fadeOutWidth={0.12}
            ariaLabel="Tech stack yang didukung YiPanel"
            className="text-zinc-400"
          />
        </div>
      </AnimatedContent>
    </section>
  );
}
