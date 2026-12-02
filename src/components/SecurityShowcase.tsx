"use client";

import { useState, type KeyboardEvent } from "react";
import { ArchiveRestore, CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";
import { SECURITY_TABS, type SecurityFeatureTab } from "@/data/yihosting";

const TAB_ICONS: Record<SecurityFeatureTab["id"], typeof ShieldCheck> = {
  firewall: ShieldCheck,
  ddos: ShieldAlert,
  backup: ArchiveRestore,
};

export function SecurityShowcase() {
  const [activeId, setActiveId] = useState<SecurityFeatureTab["id"]>("firewall");
  const activeTab =
    SECURITY_TABS.find((item) => item.id === activeId) ?? SECURITY_TABS[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      const next = SECURITY_TABS[(index + 1) % SECURITY_TABS.length];
      setActiveId(next.id);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      const prev =
        SECURITY_TABS[(index - 1 + SECURITY_TABS.length) % SECURITY_TABS.length];
      setActiveId(prev.id);
    }
  };

  return (
    <section
      id="keamanan"
      className="py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Server Dipantau 24/7, Website Tetap Aman
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Lapisan keamanan firewall, penyaring DDoS, dan cadangan otomatis berjalan di belakang layar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          {/* Left: Ambient dark monitoring mockup card */}
          <div className="lg:col-span-7 relative">
            <div
              className="ambient-hero-glow absolute -inset-4 rounded-3xl pointer-events-none opacity-85"
              aria-hidden="true"
            />

            <div className="glass-surface-elevated relative rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-success shrink-0" aria-hidden="true" />
                  <span className="font-mono text-mono-sm text-on-surface truncate">
                    {activeTab.engineLabel}
                  </span>
                </div>
                <span className="font-mono text-mono-sm px-2.5 py-0.5 rounded-full bg-primary/20 border border-primary-bright/35 text-secondary shrink-0">
                  {activeTab.badge}
                </span>
              </div>

              {/* 3 quick status cells */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                {activeTab.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl bg-[#050507] border border-white/[0.08] p-3 flex flex-col gap-1"
                  >
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {metric.label}
                    </span>
                    <span
                      className={`font-mono text-mono-md ${
                        metric.tone === "success"
                          ? "text-success"
                          : metric.tone === "secondary"
                            ? "text-secondary"
                            : "text-on-surface"
                      }`}
                    >
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Rule breakdown list */}
              <div className="rounded-2xl bg-[#050507] border border-white/[0.08] p-gutter-md flex flex-col gap-2.5">
                {activeTab.rules.map((rule) => (
                  <div
                    key={rule.label}
                    className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-sm bg-white/[0.025] border border-white/[0.05]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <CheckCircle2
                        className="w-4 h-4 text-success shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-mono-sm text-on-surface truncate">
                        {rule.label}
                      </span>
                    </div>
                    <span className="font-label text-label-sm text-success shrink-0">
                      {rule.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: 3 interactive clickable tabs */}
          <div
            role="tablist"
            aria-label="Fitur keamanan dan pemantauan server"
            className="lg:col-span-5 flex flex-col gap-gutter-md"
          >
            {SECURITY_TABS.map((item, index) => {
              const Icon = TAB_ICONS[item.id];
              const isSelected = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`text-left rounded-3xl p-gutter-lg border active:scale-[0.98] transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                    isSelected
                      ? "glass-popular border-blue-500/50"
                      : "glass-surface hover:border-blue-500/40 hover:-translate-y-0.5"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? "bg-primary text-on-primary shadow-[0_0_16px_rgba(37,99,235,0.45)]"
                          : "bg-white/[0.05] border border-white/[0.08] text-secondary"
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>

                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-title text-title-md text-on-surface">
                        {item.title}
                      </span>
                      <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
