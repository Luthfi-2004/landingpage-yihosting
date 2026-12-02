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
    <section className="py-16 md:py-section px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Kenapa Harus YiHosting + yipanel?
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Alur infrastruktur modern yang menjaga website tetap cepat, aman dari serangan, dan mudah dikelola kapan saja.
          </p>
        </div>

        <div className="glass-surface rounded-xl p-gutter-md sm:p-gutter-lg md:p-gutter-xl">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-gutter-sm md:gap-gutter-md">
            {ARCHITECTURE_NODES.map((node, index) => {
              const Icon = NODE_ICONS[node.iconName];
              const isHighlighted = Boolean(node.highlighted);

              return (
                <div key={node.title} className="contents">
                  <div
                    className={`flex-1 rounded-lg p-gutter-md flex flex-col items-center text-center gap-2 ${
                      isHighlighted
                        ? "bg-primary/15 border border-primary-bright/40 shadow-[0_0_24px_rgba(37,99,235,0.2)]"
                        : "bg-surface-container/80 border border-on-surface/10"
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isHighlighted
                          ? "bg-primary text-on-primary"
                          : index === 1
                            ? "bg-secondary/15 border border-secondary/30 text-secondary"
                            : index === 2
                              ? "bg-primary/20 border border-primary-bright/30 text-primary-bright"
                              : "bg-on-surface/5 border border-on-surface/10 text-on-surface"
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-label text-label-md text-on-surface">
                      {node.title}
                    </span>
                    <span
                      className={`font-mono text-mono-sm ${
                        isHighlighted ? "text-secondary" : "text-on-surface-variant"
                      }`}
                    >
                      {node.spec}
                    </span>
                  </div>

                  {index < ARCHITECTURE_NODES.length - 1 && (
                    <>
                      <div
                        className="hidden md:flex justify-center text-secondary shrink-0"
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-5 h-5" />
                      </div>
                      <div
                        className="flex md:hidden justify-center py-1 text-secondary"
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
                className="glass-surface rounded-xl p-gutter-lg flex flex-col gap-3 h-full"
              >
                <span className="w-10 h-10 rounded-sm bg-primary/20 text-secondary flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-title text-title-md text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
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
