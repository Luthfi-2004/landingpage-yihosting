import { CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";

const CLOSING_HIGHLIGHTS = [
  {
    label: "Paket Bulanan Fleksibel",
    value: "Mulai Rp 50.000/bln",
  },
  {
    label: "Promo Hemat 3 Bulan",
    value: "Rp 100.000 / 3 bln",
  },
  {
    label: "Opsi Jasa Bantu Deploy",
    value: "Rp 35.000 terima beres",
  },
] as const;

export function BottomCTA() {
  return (
    <section
      data-nav-theme="dark"
      className="bg-[#09090B] text-white py-16 md:py-section px-gutter-md md:px-page-margin"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal delay={0}>
          <div className="bg-[#121215] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] rounded-3xl p-gutter-lg sm:p-gutter-xl md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md text-left">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
                  Siap Bawa Proyekmu Online Hari Ini?
                </h2>
                <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] max-w-xl text-pretty">
                  Mulai dari{" "}
                  <span className="text-white font-mono tabular-nums">Rp 50.000/bulan</span>{" "}
                  atau ambil paket hemat 3 bulan{" "}
                  <span className="text-white font-mono tabular-nums">Rp 100.000</span>.
                  Gak sempat setup? Tim kami bantu deploy sampai beres.
                </p>
              </div>

              <div className="lg:col-span-5 w-full rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 sm:p-6 flex flex-col gap-3.5">
                {CLOSING_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 pb-3 last:pb-0 border-b last:border-b-0 border-white/[0.07]"
                  >
                    <CheckCircle2
                      className="w-[18px] h-[18px] text-[#38BDF8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-label text-label-sm text-[#A1A1AA]">
                        {item.label}
                      </span>
                      <span className="font-mono text-title-md text-white tabular-nums">
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
