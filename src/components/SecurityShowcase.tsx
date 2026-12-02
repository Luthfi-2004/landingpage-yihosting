import { ArchiveRestore, ShieldAlert, ShieldCheck } from "lucide-react";
import { SECURITY_TABS, type SecurityFeatureTab } from "@/data/yihosting";
import { MediaAsset } from "./MediaAsset";

const TAB_ICONS: Record<SecurityFeatureTab["id"], typeof ShieldCheck> = {
  firewall: ShieldCheck,
  ddos: ShieldAlert,
  backup: ArchiveRestore,
};

export function SecurityShowcase() {
  return (
    <section
      id="keamanan"
      data-nav-theme="dark"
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
          <div className="lg:col-span-7">
            <MediaAsset
              src="/images/security-3d.png"
              alt="Ilustrasi 3D sistem keamanan dan pemantauan server YiHosting"
              width={2400}
              height={1792}
              variant="dark"
              className="max-h-[420px] mx-auto"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            {SECURITY_TABS.map((item) => {
              const Icon = TAB_ICONS[item.id];
              return (
                <article
                  key={item.id}
                  className="apple-glass-dark rounded-3xl p-gutter-lg flex items-start gap-3.5"
                >
                  <span className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 text-[#38BDF8] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>

                  <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-title text-title-md text-white">
                        {item.title}
                      </h3>
                      <span className="font-mono text-mono-sm px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[#38BDF8] shrink-0">
                        {item.badge}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-[#A1A1AA] text-pretty">
                      {item.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
