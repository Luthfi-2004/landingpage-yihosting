"use client";

import { useState, type KeyboardEvent } from "react";
import {
  ArchiveRestore,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { SECURITY_TABS, type SecurityFeatureTab } from "@/data/yihosting";
import { Reveal } from "./Reveal";

const TAB_ICONS: Record<SecurityFeatureTab["id"], typeof ShieldCheck> = {
  firewall: ShieldCheck,
  ddos: ShieldAlert,
  backup: ArchiveRestore,
};

function getMetricToneClass(
  tone?: SecurityFeatureTab["metrics"][number]["tone"]
) {
  if (tone === "success") return "text-[#34D399]";
  if (tone === "secondary") return "text-[#38BDF8]";
  return "text-white";
}

export function SecurityShowcase() {
  const [activeId, setActiveId] = useState<SecurityFeatureTab["id"]>(
    SECURITY_TABS[0].id
  );

  const activeIndex = SECURITY_TABS.findIndex((item) => item.id === activeId);
  const activeTab = SECURITY_TABS[activeIndex] ?? SECURITY_TABS[0];
  const ActiveIcon = TAB_ICONS[activeTab.id];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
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
      data-nav-theme="dark"
      className="bg-[#09090B] text-white py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <Reveal delay={0}>
          <div className="flex flex-col items-start gap-gutter-sm max-w-2xl text-left">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
              Konfigurasi Keamanan Bawaan di Setiap Node
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] text-pretty">
              Port database ditutup dari publik secara bawaan, percobaan brute-force SSH diblokir otomatis oleh Fail2Ban, dan snapshot file beserta SQL dicadangkan tiap pukul 02:00 WIB.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* Interactive 2D layer selector */}
          <div
            role="tablist"
            aria-label="Lapisan keamanan server"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {SECURITY_TABS.map((item, index) => {
              const Icon = TAB_ICONS[item.id];
              const isSelected = item.id === activeTab.id;
              return (
                <button
                  key={item.id}
                  id={`security-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`security-panel-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`w-full min-h-[44px] text-left rounded-3xl p-gutter-md sm:p-gutter-lg border transition-colors duration-200 flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    isSelected
                      ? "bg-[#121215] border-[#2563EB]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                      : "bg-white/[0.03] border-white/[0.08] hover:border-white/20"
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected
                        ? "bg-[#2563EB]/20 border-[#38BDF8]/40 text-[#38BDF8]"
                        : "bg-white/[0.05] border-white/10 text-[#A1A1AA]"
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>

                  <div className="flex flex-col gap-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-title text-title-md text-white">
                        {item.title}
                      </span>
                      <span className="font-mono text-mono-sm px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[#38BDF8] shrink-0">
                        {item.badge}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-[#A1A1AA] text-pretty">
                      {item.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Clean 2D security architecture blueprint panel */}
          <Reveal delay={80} className="lg:col-span-7">
            <div
              id={`security-panel-${activeTab.id}`}
              role="tabpanel"
              aria-labelledby={`security-tab-${activeTab.id}`}
              className="rounded-3xl bg-[#121215] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] p-gutter-lg sm:p-gutter-xl flex flex-col gap-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-11 h-11 rounded-2xl bg-[#2563EB]/15 border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <h3 className="font-headline text-headline-sm text-white">
                      {activeTab.title}
                    </h3>
                    <span className="font-mono text-mono-sm text-[#A1A1AA] truncate">
                      {activeTab.engineLabel}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-[#34D399]">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[#34D399]"
                    aria-hidden="true"
                  />
                  <span>Terpantau</span>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeTab.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 flex flex-col gap-1"
                  >
                    <span className="font-label text-label-sm text-[#A1A1AA]">
                      {metric.label}
                    </span>
                    <span
                      className={`font-mono text-title-md tabular-nums ${getMetricToneClass(
                        metric.tone
                      )}`}
                    >
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="font-label text-label-sm text-[#A1A1AA]">
                  Aturan Perlindungan Aktif
                </span>
                <ul className="flex flex-col gap-2">
                  {activeTab.rules.map((rule) => (
                    <li
                      key={rule.label}
                      className="rounded-2xl bg-white/[0.02] border border-white/[0.07] px-4 py-3 flex flex-wrap items-center justify-between gap-2"
                    >
                      <span className="inline-flex items-center gap-2.5 font-mono text-mono-sm text-[#E4E4E7]">
                        <CheckCircle2
                          className="w-4 h-4 text-[#34D399] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{rule.label}</span>
                      </span>
                      <span className="font-label text-label-sm text-[#38BDF8]">
                        {rule.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
