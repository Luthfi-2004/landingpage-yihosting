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
      className="py-10 md:py-12 px-gutter-md md:px-page-margin border-y border-on-surface/5 bg-surface-container-low/50"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-gutter-lg">
        <p className="font-label text-label-md text-on-surface-variant text-center">
          Siap Menjalankan Stack &amp; Framework Favoritmu
        </p>

        <div className="flex flex-wrap items-center justify-center gap-gutter-sm md:gap-gutter-md">
          {TECH_STACKS.map((item) => {
            const Icon = STACK_ICONS[item.iconName];
            return (
              <div
                key={item.name}
                className="glass-surface px-4 py-2.5 rounded-full inline-flex items-center gap-2 text-on-surface"
              >
                <Icon className="w-[18px] h-[18px] text-secondary shrink-0" aria-hidden="true" />
                <span className="font-label text-label-md">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
