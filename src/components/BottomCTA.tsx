import { ArrowRight } from "lucide-react";
import { MediaAsset } from "./MediaAsset";
import { Reveal } from "./Reveal";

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

              <div className="pt-2 w-full sm:w-auto">
                <a
                  href="#harga"
                  className="group min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <span className="font-label text-label-lg">Mulai Sekarang</span>
                  <ArrowRight
                    className="w-[18px] h-[18px] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 max-w-sm w-full mx-auto lg:ml-auto">
              <MediaAsset
                src="/images/cta-rocket-3d.png"
                alt="Ilustrasi 3D aktivasi cloud server YiHosting"
                width={2048}
                height={2048}
                variant="dark"
                className="max-w-[320px] sm:max-w-[360px] mx-auto"
              />
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
