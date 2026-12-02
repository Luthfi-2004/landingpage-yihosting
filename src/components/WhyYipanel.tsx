import {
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

function HorizontalGlowingConnector() {
  return (
    <div
      className="hidden md:flex items-center justify-center w-12 lg:w-16 shrink-0 relative"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 24"
        fill="none"
        className="w-full h-6 overflow-visible"
      >
        <defs>
          <linearGradient id="nodeGlowLine" x1="0" y1="12" x2="64" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="1" />
          </linearGradient>
        </defs>
        <line
          x1="2"
          y1="12"
          x2="58"
          y2="12"
          stroke="url(#nodeGlowLine)"
          strokeWidth="4"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
        <line
          x1="2"
          y1="12"
          x2="58"
          y2="12"
          stroke="url(#nodeGlowLine)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="4" cy="12" r="2.5" fill="#2563EB" />
        <path
          d="M53 7L59 12L53 17"
          stroke="#38BDF8"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function VerticalGlowingConnector() {
  return (
    <div
      className="flex md:hidden items-center justify-center h-7 shrink-0"
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 28" fill="none" className="w-6 h-7">
        <line
          x1="12"
          y1="2"
          x2="12"
          y2="24"
          stroke="#2563EB"
          strokeWidth="4"
          strokeOpacity="0.3"
          strokeLinecap="round"
        />
        <line
          x1="12"
          y1="2"
          x2="12"
          y2="24"
          stroke="#38BDF8"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M8 20L12 25L16 20"
          stroke="#38BDF8"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function WhyYipanel() {
  return (
    <section className="py-16 md:py-section px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Kenapa Pakai YiHosting + yipanel?
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Alur server langsung dari request pengunjung ke panel kontrol ringan, tanpa beban lisensi mahal.
          </p>
        </div>

        <div className="glass-surface rounded-xl p-gutter-md sm:p-gutter-lg md:p-gutter-xl">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-1 md:gap-0">
            {ARCHITECTURE_NODES.map((node, index) => {
              const Icon = NODE_ICONS[node.iconName];
              const isHighlighted = Boolean(node.highlighted);

              return (
                <div key={node.title} className="contents">
                  <div
                    className={`flex-1 rounded-lg p-gutter-md flex flex-col items-center text-center gap-2 transition-all duration-300 ease-out hover:-translate-y-0.5 ${
                      isHighlighted
                        ? "bg-primary/15 border border-primary-bright/45 shadow-[0_0_24px_rgba(37,99,235,0.22)]"
                        : "bg-[#050507] border border-white/[0.08] hover:border-blue-500/40"
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        isHighlighted
                          ? "bg-primary text-on-primary shadow-[0_0_16px_rgba(37,99,235,0.5)]"
                          : index === 1
                            ? "bg-secondary/15 border border-secondary/30 text-secondary"
                            : index === 2
                              ? "bg-primary/20 border border-primary-bright/30 text-primary-bright"
                              : "bg-white/[0.05] border border-white/10 text-on-surface"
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
                      <HorizontalGlowingConnector />
                      <VerticalGlowingConnector />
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
                className="glass-surface glass-card-hover rounded-xl p-gutter-lg flex flex-col gap-3 h-full"
              >
                <span className="w-10 h-10 rounded-sm bg-primary/15 border border-primary-bright/25 text-secondary flex items-center justify-center">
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
