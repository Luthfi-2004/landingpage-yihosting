import {
  ArrowDown,
  Cpu,
  Gauge,
  Globe,
  HardDrive,
  LayoutGrid,
  ShieldCheck,
  Zap,
} from "lucide-react";
import {
  ARCHITECTURE_NODES,
  WHY_FEATURES,
  type WhyFeatureItem,
  type WhyNodeItem,
} from "@/data/yihosting";
import { Reveal } from "./Reveal";

const NODE_ICONS: Record<WhyNodeItem["iconName"], typeof Globe> = {
  globe: Globe,
  shield: ShieldCheck,
  "hard-drive": HardDrive,
  cpu: Cpu,
};

const FEATURE_ICONS: Record<WhyFeatureItem["iconName"], typeof Gauge> = {
  gauge: Gauge,
  "layout-grid": LayoutGrid,
  zap: Zap,
  "shield-check": ShieldCheck,
};

export function WhyYipanel() {
  return (
    <section className="bg-[#F8FAFC] text-[#0F172A] py-16 md:py-section px-gutter-md md:px-page-margin overflow-x-clip">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left column: Editorial thesis + compact 2D request pipeline */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg lg:sticky lg:top-28">
          <Reveal delay={0}>
            <div className="flex flex-col items-start gap-gutter-sm text-left">
              <span className="font-mono text-mono-sm text-[#2563EB]">
                Arsitektur YiPanel &amp; Kebijakan Harga
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#0F172A] text-balance">
                Kenapa Tagihan Tetap Masuk Akal Saat Proyek Mulai Tumbuh
              </h2>
              <p className="font-body text-body-md text-[#475569] text-pretty">
                Di banyak penyedia hosting, biaya tersembunyi datang dari lisensi cPanel per akun dan harga renewal yang melonjak di tahun kedua. Kami memangkas dua pos biaya itu sejak awal.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="apple-card-light rounded-3xl p-5 flex flex-col gap-2">
              <span className="font-label text-label-sm text-[#475569] pb-1">
                Alur Request dari Browser ke Kontainer
              </span>
              {ARCHITECTURE_NODES.map((node, index) => {
                const Icon = NODE_ICONS[node.iconName];
                const isHighlighted = Boolean(node.highlighted);

                return (
                  <div key={node.title} className="flex flex-col items-stretch">
                    <div
                      className={`rounded-2xl px-3.5 py-3 border flex items-center justify-between gap-3 ${
                        isHighlighted
                          ? "bg-[#EFF6FF] border-[#2563EB]/50"
                          : "bg-[#F8FAFC] border-[#E2E8F0]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
                            isHighlighted
                              ? "bg-[#2563EB] border-[#2563EB] text-white"
                              : "bg-white border-[#E2E8F0] text-[#2563EB]"
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="flex flex-col min-w-0">
                          <span className="font-title text-label-lg text-[#0F172A] truncate">
                            {node.title}
                          </span>
                          <span
                            className={`font-mono text-[12px] truncate ${
                              isHighlighted ? "text-[#2563EB] font-medium" : "text-[#475569]"
                            }`}
                          >
                            {node.spec}
                          </span>
                        </div>
                      </div>

                      <span className="font-mono text-[12px] text-[#475569] tabular-nums shrink-0">
                        0{index + 1}
                      </span>
                    </div>

                    {index < ARCHITECTURE_NODES.length - 1 && (
                      <div
                        className="flex justify-center py-0.5 text-[#94A3B8]"
                        aria-hidden="true"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Right column: Hairline-divided editorial technical list (not a boxed 4-card grid) */}
        <div className="lg:col-span-7 flex flex-col border-t border-[#E2E8F0] divide-y divide-[#E2E8F0]">
          {WHY_FEATURES.map((item, index) => {
            const Icon = FEATURE_ICONS[item.iconName];
            return (
              <Reveal key={item.title} delay={index * 60}>
                <article className="py-7 sm:py-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-mono-sm text-[#475569] tabular-nums w-6">
                      0{index + 1}
                    </span>
                    <span className="w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] text-[#2563EB] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-2 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-headline text-headline-sm text-[#0F172A]">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[12px] px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#0F172A] shrink-0">
                        {item.metric}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-[#334155] text-pretty">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
