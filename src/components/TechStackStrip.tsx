import type { IconType } from "react-icons";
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
import { TECH_STACKS, type TechStackId } from "@/data/yihosting";

const STACK_LOGOS: Record<TechStackId, IconType> = {
  php: SiPhp,
  laravel: SiLaravel,
  wordpress: SiWordpress,
  nodejs: SiNodedotjs,
  nextjs: SiNextdotjs,
  python: SiPython,
  docker: SiDocker,
  mariadb: SiMariadb,
  mysql: SiMysql,
  nginx: SiNginx,
};

function TechStackTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center gap-3.5 sm:gap-4 pr-3.5 sm:pr-4 ${
        hidden
          ? "motion-reduce:hidden"
          : "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0"
      }`}
    >
      {TECH_STACKS.map((item) => {
        const BrandLogo = STACK_LOGOS[item.id];
        return (
          <div
            key={item.id}
            className="group inline-flex items-center gap-3 shrink-0 rounded-xl bg-white/[0.03] backdrop-blur-xl border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)] px-4 py-2.5 select-none transition-all duration-200 ease-out hover:-translate-y-1 hover:bg-white/[0.06] hover:border-white/30 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.42),0_12px_28px_-12px_rgba(255,255,255,0.24)]"
          >
            <BrandLogo
              className="w-6 h-6 shrink-0 text-[#A1A1AA] transition-all duration-200 ease-out group-hover:text-white group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.55)]"
              aria-hidden="true"
            />
            <span className="font-headline text-title-md text-[#E4E4E7] transition-colors duration-200 group-hover:text-white whitespace-nowrap">
              {item.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function TechStackStrip() {
  return (
    <section
      aria-label="Stack dan framework yang didukung"
      className="relative overflow-hidden border-b border-white/10 bg-[#050505] text-white py-10 sm:py-12 md:py-14"
    >
      {/* Ambient Silver Glow behind TechStackStrip frosted glass pills */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[140px] rounded-full bg-zinc-400/10 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg flex flex-col items-center gap-6">
        <p className="font-label text-label-md text-[#A1A1AA] text-center">
          Langsung jalan untuk stack favoritmu di YiPanel
        </p>

        <div className="tech-marquee-viewport w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:[mask-image:none]">
          <div className="animate-tech-marquee flex w-max motion-reduce:w-full">
            <TechStackTrack />
            <TechStackTrack hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
