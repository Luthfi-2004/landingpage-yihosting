import {
  Bot,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  Store,
} from "lucide-react";
import { USE_CASES, type UseCaseItem } from "@/data/yihosting";
import { Reveal } from "./Reveal";

const USE_CASE_ICONS: Record<UseCaseItem["id"], typeof GraduationCap> = {
  skripsi: GraduationCap,
  umkm: Store,
  "api-bot": Bot,
  "laravel-php": Layers,
  staging: FlaskConical,
  "landing-blog": FileText,
};

export function UseCases() {
  return (
    <section
      data-nav-theme="dark"
      className="bg-[#09090B] text-white py-16 md:py-section px-gutter-md md:px-page-margin"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <Reveal delay={0}>
          <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
              Dipakai Buat Apa Saja?
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] text-pretty">
              Mulai dari proyek semester sampai aplikasi toko online yang dipakai pelanggan tiap hari.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {USE_CASES.map((item, index) => {
            const Icon = USE_CASE_ICONS[item.id];
            return (
              <Reveal key={item.id} delay={index * 60} className="h-full">
                <article className="apple-glass-dark card-lift hover:border-white/20 rounded-3xl p-gutter-lg flex flex-col gap-3 h-full">
                  <span className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-title text-title-lg text-white">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-[#A1A1AA] text-pretty">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
