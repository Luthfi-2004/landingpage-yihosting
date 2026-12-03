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
import { TECH_STACKS, type TechStackItem } from "@/data/yihosting";

const STACK_LOGOS: Record<TechStackItem["id"], IconType> = {
  wordpress: SiWordpress,
  laravel: SiLaravel,
  nodejs: SiNodedotjs,
  php: SiPhp,
  mysql: SiMysql,
  mariadb: SiMariadb,
  python: SiPython,
  nextjs: SiNextdotjs,
  docker: SiDocker,
  nginx: SiNginx,
};

function TechStackRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 items-center gap-10 md:gap-14 pr-10 md:pr-14 ${
        hidden
          ? "motion-reduce:hidden"
          : "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-8 motion-reduce:gap-y-4 motion-reduce:pr-0"
      }`}
    >
      {TECH_STACKS.map((item) => {
        const BrandLogo = STACK_LOGOS[item.id];
        return (
          <div
            key={item.id}
            className="inline-flex items-center gap-3 shrink-0 opacity-90 hover:opacity-100 transition-opacity duration-200 select-none"
          >
            <BrandLogo
              className="w-7 h-7 shrink-0"
              style={{ color: item.brandColor }}
              aria-hidden="true"
            />
            <span className="font-headline text-title-md text-[#0F172A] whitespace-nowrap">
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
      className="bg-[#F8FAFC] text-[#0F172A] py-10 md:py-12 px-gutter-md md:px-page-margin border-y border-[#E2E8F0]"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-gutter-lg">
        <p className="font-label text-label-md text-[#475569] text-center">
          Langsung Jalan untuk Stack Favoritmu
        </p>

        <div className="w-full overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] motion-reduce:[mask-image:none]">
          <div className="animate-tech-marquee hover:[animation-play-state:paused] flex w-max motion-reduce:w-full">
            <TechStackRow />
            <TechStackRow hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
