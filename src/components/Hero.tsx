import { MediaAsset } from "./MediaAsset";

export function Hero() {
  return (
    <section
      id="top"
      data-nav-theme="dark"
      className="relative bg-[#09090B] text-white pt-32 pb-16 md:pt-36 md:pb-24 px-gutter-md md:px-page-margin overflow-hidden"
    >
      {/* Very soft ambient light (8-10% opacity max) strictly behind Hero area */}
      <div
        className="hero-ambient-soft absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto flex flex-col items-center text-center">
        <div className="flex flex-col items-center gap-gutter-md max-w-4xl">
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-white text-balance">
            Server &amp; Hosting Ngebut Harga Mahasiswa, Atur Semua Lewat yipanel.
          </h1>

          <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] max-w-2xl text-pretty">
            Panel kontrol ringan rasa cPanel tanpa bikin kantong jebol. Mulai{" "}
            <span className="text-white font-mono font-semibold tabular-nums">
              Rp 50.000/bulan
            </span>{" "}
            atau ambil paket hemat 3 bulan cuma{" "}
            <span className="text-white font-mono font-semibold tabular-nums">
              Rp 100.000
            </span>
            .
          </p>
        </div>

        {/* Hero 16:10 3D Server & yipanel Visual */}
        <div className="w-full max-w-4xl mt-10 md:mt-12 mx-auto">
          <MediaAsset
            src="/images/hero-3d-server.png"
            alt="Ilustrasi 3D server cloud YiHosting dan panel kontrol yipanel"
            width={2624}
            height={1632}
            variant="dark"
            priority
          />
        </div>
      </div>
    </section>
  );
}
