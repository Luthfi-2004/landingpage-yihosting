import {
  ArrowDown,
  ArrowRight,
  Cpu,
  Gauge,
  LayoutGrid,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  User,
  Zap,
} from "lucide-react";
import {
  ARCHITECTURE_NODES,
  WHY_FEATURES,
  type WhyFeatureItem,
  type WhyNodeItem,
} from "@/data/yihosting";

const NODE_ICONS: Record<WhyNodeItem["iconName"], typeof User> = {
  user: User,
  shield: Shield,
  cpu: Cpu,
  sliders: SlidersHorizontal,
};

const FEATURE_ICONS: Record<WhyFeatureItem["iconName"], typeof Gauge> = {
  gauge: Gauge,
  "layout-grid": LayoutGrid,
  zap: Zap,
  "shield-check": ShieldCheck,
};

export function WhyYipanel() {
  return (
    <section className="bg-[#F8FAFC] text-[#0F172A] py-16 md:py-section px-gutter-md md:px-page-margin border-y border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#0F172A] text-balance">
            Kenapa Pakai YiHosting + yipanel?
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-[#475569] text-pretty">
            Alur server langsung dari request pengunjung ke panel kontrol ringan, tanpa beban lisensi mahal.
          </p>
        </div>

        <div className="apple-card-light rounded-3xl p-gutter-md sm:p-gutter-lg md:p-gutter-xl">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2 md:gap-3">
            {ARCHITECTURE_NODES.map((node, index) => {
              const Icon = NODE_ICONS[node.iconName];
              const isHighlighted = Boolean(node.highlighted);

              return (
                <div key={node.title} className="contents">
                  <div
                    className={`flex-1 rounded-2xl p-gutter-md flex flex-col items-center text-center gap-2 transition-colors duration-200 ${
                      isHighlighted
                        ? "bg-[#EFF6FF] border border-[#2563EB]"
                        : "bg-[#F8FAFC] border border-[#E2E8F0]"
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isHighlighted
                          ? "bg-[#2563EB] text-white"
                          : "bg-white border border-[#E2E8F0] text-[#2563EB]"
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-label text-label-md text-[#0F172A]">
                      {node.title}
                    </span>
                    <span
                      className={`font-mono text-mono-sm ${
                        isHighlighted ? "text-[#2563EB]" : "text-[#475569]"
                      }`}
                    >
                      {node.spec}
                    </span>
                  </div>

                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <>
                      <div
                        className="hidden md:flex items-center justify-center text-[#2563EB] shrink-0 px-1"
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </div>
                      <div
                        className="flex md:hidden items-center justify-center py-1 text-[#2563EB]"
                        aria-hidden="true"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {WHY_FEATURES.map((item) => {
            const Icon = FEATURE_ICONS[item.iconName];
            return (
              <article
                key={item.title}
                className="apple-card-light card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg flex flex-col gap-3 h-full"
              >
                <span className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-title text-title-md text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-[#475569]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
