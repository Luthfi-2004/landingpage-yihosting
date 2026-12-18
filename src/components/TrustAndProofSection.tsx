import { CheckCircle2, Cpu, ShieldCheck, Wrench, Zap } from "lucide-react";
import { TRUST_GUARANTEES } from "@/data/yihosting";

const GUARANTEE_ICONS = {
  "explicit-resources": Cpu,
  "deploy-assistance": Wrench,
  "zero-hidden-fees": Zap,
  "manual-verification": ShieldCheck,
} as const;

const INFRASTRUCTURE_SPECS = [
  { label: "Control Panel", value: "Yipanel (ringan & berbasis browser)" },
  { label: "Penyimpanan", value: "SSD (Starter & UMKM) / ZFS (Slot VPS)" },
  { label: "Database", value: "MariaDB terisolasi per akun" },
  { label: "Isolasi VPS", value: "Container LXD + Root Linux + Docker" },
  { label: "Pembayaran", value: "QRIS harga asli (Biaya Setup Rp 0)" },
  { label: "Aktivasi & Support", value: "Verifikasi admin & bantuan via WhatsApp" },
] as const;

export function TrustAndProofSection() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="relative overflow-hidden bg-[#050505] text-white"
    >
      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <p className="font-label text-label-md text-[#A1A1AA]">
                Transparansi &amp; Jaminan
              </p>
              <h2
                id="trust-heading"
                className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5"
              >
                Transparan Soal Infrastruktur, Jujur Soal Batas Layanan.
              </h2>
              <p className="font-body text-body-md text-[#A1A1AA]">
                Tidak ada testimoni rekayasa atau klaim &ldquo;unlimited&rdquo;
                palsu. Ini komitmen teknis yang benar-benar Anda terima di
                YiHosting.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TRUST_GUARANTEES.map((item) => {
                const Icon =
                  GUARANTEE_ICONS[item.id as keyof typeof GUARANTEE_ICONS] ??
                  CheckCircle2;
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 flex flex-col gap-2.5"
                  >
                    <span className="w-9 h-9 rounded-xl bg-white/[0.06] flex items-center justify-center text-white shrink-0">
                      <Icon
                        className="w-4 h-4"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <h3 className="font-headline text-sm sm:text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-[20px] border border-white/[0.1] bg-[#0B0B0D] p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <span className="font-label text-xs uppercase tracking-wider text-[#A1A1AA]">
                Ringkasan Infrastruktur Aktual
              </span>
              <h3 className="font-headline text-lg font-semibold text-white">
                Spesifikasi &amp; Kebijakan Operasional
              </h3>
            </div>

            <dl className="divide-y divide-white/[0.07] text-sm">
              {INFRASTRUCTURE_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                >
                  <dt className="text-xs text-[#A1A1AA]">{spec.label}</dt>
                  <dd className="text-xs sm:text-sm font-medium text-white sm:text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5 text-xs text-[#D4D4D8] leading-relaxed">
              Setiap pesanan memiliki batas bayar 10 menit dan masa tenggang
              perpanjangan 5 hari (H+1 s/d H+5) agar proyek Anda tidak langsung
              mati mendadak saat lupa memperpanjang.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
