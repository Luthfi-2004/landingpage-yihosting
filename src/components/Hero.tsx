import { LatencyTester } from "./LatencyTester";

const HERO_SPECS = [
  {
    label: "Storage NVMe Gen4",
    value: "hingga 3.500 MB/s",
    detail: "Batas 250K - 500K inode",
  },
  {
    label: "Runtime Bawaan",
    value: "PHP 8.3 · Node 22 · Py 3.12",
    detail: "MariaDB 11 & Docker siap jalan",
  },
  {
    label: "Biaya Panel & Renewal",
    value: "YiPanel Rp 0 · Tarif Flat",
    detail: "Tidak naik saat perpanjangan",
  },
] as const;

export function Hero() {
  return (
    <section
      id="top"
      data-nav-theme="dark"
      className="relative bg-[#09090B] text-white pt-28 sm:pt-32 md:pt-36 pb-16 md:pb-24 px-gutter-md md:px-page-margin overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-ambient-soft"
      />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left editorial value proposition */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          <p className="font-mono text-mono-sm text-[#38BDF8]">
            Node Jakarta (IIX) &amp; Singapore · Isolasi Cgroup v2 · YiPanel Rp 0
          </p>

          <h1 className="font-headline text-display-lg-mobile sm:text-[44px] sm:leading-[50px] md:text-[56px] md:leading-[62px] font-extrabold tracking-[-0.03em] text-white text-balance">
            Cloud Hosting &amp; VPS NVMe.
            <span className="block text-[#38BDF8] mt-1.5">
              Rp 100.000 / 3 Bulan.
            </span>
          </h1>

          <p className="font-body text-body-md sm:text-body-lg text-[#D4D4D8] max-w-2xl text-pretty">
            Mulai Rp 50.000/bulan dengan tarif perpanjangan flat tanpa jebakan renewal. Pakai YiPanel tanpa biaya lisensi cPanel, lengkap dengan isolasi CPU dan RAM agar proyekmu tidak melambat karena beban website tetangga satu server.
          </p>

          <div className="w-full pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {HERO_SPECS.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-[#A1A1AA]">
                  {spec.label}
                </span>
                <span className="font-mono text-label-lg text-white tabular-nums">
                  {spec.value}
                </span>
                <span className="font-body text-[12px] text-[#A1A1AA]">
                  {spec.detail}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right interactive 2D node ping simulator */}
        <div className="lg:col-span-5 w-full">
          <LatencyTester />
        </div>
      </div>
    </section>
  );
}
