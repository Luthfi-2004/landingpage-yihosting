"use client";

import { useState } from "react";
import { CheckCircle2, Minus } from "lucide-react";
import { COMPARISON_ROWS, type ComparisonRow } from "@/data/yihosting";
import { LicenseSavingsCalculator } from "./LicenseSavingsCalculator";
import { Reveal } from "./Reveal";

function getToneClass(tone?: ComparisonRow["yihostingTone"]) {
  if (tone === "success") {
    return "font-label text-label-lg text-[#34D399]";
  }
  if (tone === "secondary") {
    return "font-mono text-mono-md text-[#38BDF8]";
  }
  return "font-mono text-mono-md text-[#93C5FD] tabular-nums";
}

function getIconToneClass(tone?: ComparisonRow["yihostingTone"]) {
  if (tone === "success") {
    return "text-[#34D399]";
  }
  if (tone === "secondary") {
    return "text-[#38BDF8]";
  }
  return "text-[#60A5FA]";
}

export function ComparisonTable() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null);
  const activeIndex = hoveredIndex ?? pinnedIndex;

  const togglePin = (index: number) => {
    setPinnedIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="perbandingan"
      data-nav-theme="dark"
      className="bg-[#09090B] text-white py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <Reveal delay={0}>
          <div className="flex flex-col items-start gap-gutter-sm max-w-2xl text-left">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
              YiHosting (YiPanel Rp 0) vs Hosting Konvensional + cPanel
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] text-pretty">
              Bandingkan langsung pengeluaran tahunan lisensi panel, kebijakan harga renewal, dan isolasi resource sebelum memutuskan pindah server.
            </p>
          </div>
        </Reveal>

        <Reveal delay={40}>
          <LicenseSavingsCalculator />
        </Reveal>

        {/* Mobile (<640px: 1 col) and Tablet (640px-1023px: 2 col) paired cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-gutter-md">
          {COMPARISON_ROWS.map((row, index) => {
            const isLastOdd = index === COMPARISON_ROWS.length - 1;
            return (
              <Reveal
                key={row.feature}
                delay={index * 60}
                className={isLastOdd ? "sm:col-span-2 h-full" : "h-full"}
              >
                <article className="apple-glass-dark card-lift hover:border-white/20 rounded-3xl p-gutter-lg flex flex-col justify-between gap-4 h-full">
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                    <span className="font-mono text-mono-sm text-[#A1A1AA] tabular-nums">
                      0{index + 1}
                    </span>
                    <h3 className="font-title text-title-md text-white flex-1">
                      {row.feature}
                    </h3>
                  </div>

                  <div className={isLastOdd ? "grid grid-cols-1 sm:grid-cols-2 gap-2.5" : "flex flex-col gap-2.5"}>
                    <div className="rounded-2xl bg-[#2563EB]/15 border border-[#38BDF8]/30 p-3.5 flex items-start gap-2.5">
                      <CheckCircle2
                        className={`w-[18px] h-[18px] shrink-0 mt-0.5 ${getIconToneClass(
                          row.yihostingTone
                        )}`}
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="font-label text-label-sm text-[#93C5FD]">
                          YiHosting (Cloud &amp; VPS)
                        </span>
                        <span className={getToneClass(row.yihostingTone)}>
                          {row.yihosting}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3.5 flex items-start gap-2.5">
                      <Minus
                        className="w-[18px] h-[18px] text-[#A1A1AA] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="font-label text-label-sm text-[#A1A1AA]">
                          Hosting Konvensional
                        </span>
                        <span className="font-body text-body-md text-[#D4D4D8]">
                          {row.cpanel}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Desktop (lg+): Asymmetric architectural side-by-side split panels */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Left recessed panel: Legacy conventional hosting */}
          <Reveal delay={40} className="lg:col-span-5 h-full">
            <div className="h-full rounded-3xl bg-[#0C0C0F] border border-white/[0.08] p-gutter-xl flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08] min-h-[60px]">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-[#A1A1AA]">
                    Arsitektur Lama
                  </span>
                  <h3 className="font-headline text-title-lg text-[#D4D4D8]">
                    Hosting Konvensional
                  </h3>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 flex-1">
                {COMPARISON_ROWS.map((row, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <button
                      key={row.feature}
                      type="button"
                      aria-pressed={pinnedIndex === index}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onFocus={() => setHoveredIndex(index)}
                      onBlur={() => setHoveredIndex(null)}
                      onClick={() => togglePin(index)}
                      className={`w-full min-h-[84px] text-left rounded-2xl px-4 py-3.5 border transition-colors duration-200 flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                        isActive
                          ? "bg-white/[0.06] border-white/20"
                          : "bg-white/[0.02] border-white/[0.06] hover:border-white/15"
                      }`}
                    >
                      <Minus
                        className="w-4 h-4 text-[#A1A1AA] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="font-label text-label-sm text-[#A1A1AA]">
                          {row.feature}
                        </span>
                        <span className="font-body text-body-md text-[#D4D4D8] tabular-nums">
                          {row.cpanel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Right featured panel: YiHosting Cloud & VPS */}
          <Reveal delay={100} className="lg:col-span-7 h-full">
            <div className="relative h-full rounded-3xl bg-[#121215] border border-[#2563EB]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] p-gutter-xl flex flex-col gap-5 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#2563EB]"
              />

              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.1] min-h-[60px]">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label text-label-sm text-[#38BDF8]">
                    YiPanel Rp 0 · Isolasi Cgroup v2
                  </span>
                  <h3 className="font-headline text-title-lg text-white">
                    YiHosting (Cloud &amp; VPS)
                  </h3>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 flex-1">
                {COMPARISON_ROWS.map((row, index) => {
                  const isActive = activeIndex === index;
                  return (
                    <button
                      key={row.feature}
                      type="button"
                      aria-pressed={pinnedIndex === index}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onFocus={() => setHoveredIndex(index)}
                      onBlur={() => setHoveredIndex(null)}
                      onClick={() => togglePin(index)}
                      className={`w-full min-h-[84px] text-left rounded-2xl px-4 py-3.5 border transition-colors duration-200 flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                        isActive
                          ? "bg-[#2563EB]/20 border-[#38BDF8]/50"
                          : "bg-white/[0.03] border-white/[0.08] hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <CheckCircle2
                          className={`w-[18px] h-[18px] shrink-0 mt-0.5 ${getIconToneClass(
                            row.yihostingTone
                          )}`}
                          aria-hidden="true"
                        />
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <span className="font-label text-label-sm text-[#A1A1AA]">
                            0{index + 1} / {row.feature}
                          </span>
                          <span className={getToneClass(row.yihostingTone)}>
                            {row.yihosting}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
