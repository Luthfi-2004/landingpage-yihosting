import {
  Braces,
  Code2,
  Cpu,
  Database,
  Globe,
  Server,
  Terminal,
  Zap,
} from "lucide-react";
import { TECH_STACKS, type TechStackItem } from "@/data/yihosting";

const STACK_ICONS: Record<TechStackItem["iconName"], typeof Globe> = {
  globe: Globe,
  code: Code2,
  braces: Braces,
  terminal: Terminal,
  database: Database,
  cpu: Cpu,
  zap: Zap,
  server: Server,
};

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

        <div className="flex flex-wrap items-center justify-center gap-gutter-sm md:gap-gutter-md">
          {TECH_STACKS.map((item) => {
            const Icon = STACK_ICONS[item.iconName];
            return (
              <div
                key={item.name}
                className="bg-white border border-[#E2E8F0] shadow-[0_2px_10px_rgb(0,0,0,0.03)] px-4 py-2.5 rounded-full inline-flex items-center gap-2 text-[#0F172A]"
              >
                <Icon className="w-[18px] h-[18px] text-[#2563EB] shrink-0" aria-hidden="true" />
                <span className="font-label text-label-md">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
