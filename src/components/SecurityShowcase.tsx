"use client";

import { useState, type KeyboardEvent } from "react";
import { ArchiveRestore, ShieldAlert, ShieldCheck } from "lucide-react";
import { SECURITY_TABS, type SecurityFeatureTab } from "@/data/yihosting";
import { ImageSlot } from "./ImageSlot";

const TAB_ICONS: Record<SecurityFeatureTab["id"], typeof ShieldCheck> = {
  firewall: ShieldCheck,
  ddos: ShieldAlert,
  backup: ArchiveRestore,
};

interface SecurityShowcaseProps {
  securityImageAvailable: boolean;
}

export function SecurityShowcase({ securityImageAvailable }: SecurityShowcaseProps) {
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
      className="bg-[#09090B] text-white py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
            Server Dipantau 24/7, Website Tetap Aman
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] text-pretty">
            Lapisan keamanan firewall, penyaring DDoS, dan cadangan otomatis berjalan di belakang layar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
          {/* Left: Apple dark glass frame with 4:3 security-3d.png asset slot */}
          <div className="lg:col-span-7 apple-glass-dark rounded-3xl p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md">
            <ImageSlot
              filename="security-3d.png"
              available={securityImageAvailable}
              alt="Ilustrasi 3D sistem keamanan dan pemantauan server YiHosting"
              width={800}
              height={600}
              ratioLabel="4:3"
              aspectClass="aspect-[4/3]"
              variant="dark"
              title="Security 3D Asset Slot"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" aria-hidden="true" />
                <span className="font-title text-title-md text-white truncate">
                  {activeTab.title}
                </span>
              </div>
              <span className="font-mono text-mono-sm px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[#38BDF8] shrink-0">
                {activeTab.badge}
              </span>
            </div>
          </div>

          {/* Right: 3 interactive Apple soft glass tab cards */}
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
                  className={`text-left rounded-3xl p-gutter-lg active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    isSelected
                      ? "bg-white/[0.08] backdrop-blur-xl border border-[#2563EB] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                      : "apple-glass-dark hover:bg-white/[0.06] hover:border-white/15"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? "bg-[#2563EB] text-white"
                          : "bg-white/[0.06] border border-white/10 text-[#38BDF8]"
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>

                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="font-title text-title-md text-white">
                        {item.title}
                      </span>
                      <p className="font-body text-body-sm text-[#A1A1AA] text-pretty">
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
