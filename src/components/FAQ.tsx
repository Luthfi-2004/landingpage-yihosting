"use client";

import { useState } from "react";
import { ChevronDown, Rocket } from "lucide-react";
import { FAQ_ITEMS } from "@/data/yihosting";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Informasi lengkap seputar layanan YiHosting, yipanel, dan promo 3 bulan.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className="glass-surface rounded-xl overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full min-h-[56px] flex items-center justify-between gap-gutter-md p-gutter-md sm:p-gutter-lg text-left hover:bg-on-surface/[0.02] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-secondary"
                  >
                    <span className="font-title text-title-md text-on-surface">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-state-change ${
                        isOpen ? "rotate-180 text-secondary" : "text-on-surface-variant"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-gutter-md sm:px-gutter-lg pb-gutter-md sm:pb-gutter-lg pt-0 border-t border-on-surface/5"
                  >
                    <p className="font-body text-body-md text-on-surface-variant pt-gutter-md">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 md:mt-8 relative rounded-xl overflow-hidden glass-popular p-gutter-lg sm:p-gutter-xl md:p-12 text-center flex flex-col items-center gap-gutter-lg">
          <div
            className="ambient-cta-glow absolute inset-0 pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col items-center gap-gutter-md max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Siap Online-kan Proyekmu Hari Ini?
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              Mulai dari{" "}
              <span className="text-on-surface font-mono tabular-nums">Rp 50.000/bulan</span>{" "}
              atau hemat dengan paket 3 bulan{" "}
              <span className="text-on-surface font-mono tabular-nums">Rp 100.000</span>.
              Butuh bantuan setup? Tim kami siap bantu deploy.
            </p>
            <a
              href="#harga"
              className="glow-blue-btn mt-2 min-h-[48px] inline-flex items-center justify-center gap-gutter-sm px-8 py-3.5 rounded-full bg-primary text-on-primary border border-primary-bright/50 hover:bg-primary-bright transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <Rocket className="w-5 h-5" aria-hidden="true" />
              <span className="font-label text-label-lg">Deploy Sekarang</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
