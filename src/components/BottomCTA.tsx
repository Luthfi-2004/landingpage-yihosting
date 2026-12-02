"use client";

import { ArrowRight, CheckCircle2, Lock, Rocket } from "lucide-react";

interface BottomCTAProps {
  onSelectDeployAddon: () => void;
}

export function BottomCTA({ onSelectDeployAddon }: BottomCTAProps) {
  return (
    <section className="pb-16 md:pb-section px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden glass-popular glass-card-hover p-gutter-lg sm:p-gutter-xl md:p-12">
          <div
            className="ambient-cta-glow absolute top-0 left-1/3 w-[65%] h-[220px] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md text-left">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Siap Bawa Proyekmu Online Hari Ini?
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-xl text-pretty">
                Mulai dari{" "}
                <span className="text-on-surface font-mono tabular-nums">Rp 50.000/bulan</span>{" "}
                atau ambil paket hemat 3 bulan{" "}
                <span className="text-on-surface font-mono tabular-nums">Rp 100.000</span>.
                Gak sempat setup? Tim kami bantu deploy sampai beres.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-sm pt-2 w-full sm:w-auto">
                <a
                  href="#harga"
                  className="glow-blue-btn min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary text-on-primary border border-primary-bright/50 hover:bg-primary-bright active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <span className="font-label text-label-lg">Pilih Paket Sekarang</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onSelectDeployAddon}
                  className="glass-surface min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-on-surface hover:bg-white/[0.08] hover:border-blue-500/40 active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <Rocket className="w-[18px] h-[18px] text-secondary" aria-hidden="true" />
                  <span className="font-label text-label-lg">Pesan Jasa Deploy</span>
                </button>
              </div>
            </div>

            {/* Right: Compact yipanel UI Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#050507]/95 border border-white/[0.1] p-gutter-md flex flex-col gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/[0.08]">
                  <span className="font-mono text-mono-sm text-on-surface">
                    yipanel v2.4 Lite
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-success px-2.5 py-0.5 rounded-full bg-success/10 border border-success/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                    Online
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-on-surface-variant">
                      RAM Panel
                    </span>
                    <span className="font-mono text-mono-md text-secondary tabular-nums">
                      &lt; 150 MB
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-on-surface-variant">
                      Sertifikat SSL
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-mono-md text-success">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      HTTPS Aktif
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2
                      className="w-4 h-4 text-success shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-mono-sm text-on-surface truncate">
                      proyekmu.my.id siap diakses
                    </span>
                  </div>
                  <span className="font-mono text-mono-sm text-secondary shrink-0">
                    TLS 1.3
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
