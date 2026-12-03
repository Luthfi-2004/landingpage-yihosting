import { MediaAsset } from "./MediaAsset";
import { Reveal } from "./Reveal";

export function BentoFeatures() {
  return (
    <section
      id="fitur-server"
      className="bg-white text-[#0F172A] py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <Reveal delay={0}>
          <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#0F172A] text-balance">
              Semua Fitur Server yang Kamu Butuhkan
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-[#475569] text-pretty">
              Infrastruktur NVMe Gen4 lengkap untuk manajemen file, SSL, stack pemrograman modern, hingga performa stabil.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          <Reveal delay={0} className="lg:col-span-2 h-full">
            <article className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-[#0F172A]">
                  Manajemen File &amp; Database Cepat
                </h3>
                <p className="font-body text-body-md text-[#475569] max-w-xl text-pretty">
                  Akses penuh untuk kelola file proyek, edit .env, dan atur database MySQL atau MariaDB langsung dengan respons cepat.
                </p>
              </div>

              <MediaAsset
                src="/images/feature-panel.png"
                alt="Ilustrasi manajemen file dan database Cloud Hosting YiHosting"
                width={2624}
                height={1632}
                variant="light"
                className="max-h-[260px] sm:max-h-[300px] mx-auto"
              />
            </article>
          </Reveal>

          <Reveal delay={60} className="h-full">
            <article className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-[#0F172A]">
                  Gratis SSL &amp; Domain Siap Pakai
                </h3>
                <p className="font-body text-body-md text-[#475569] text-pretty">
                  Sertifikat SSL Let&apos;s Encrypt aktif otomatis menjaga koneksi HTTPS untuk domain utama maupun subdomain tanpa biaya tambahan.
                </p>
              </div>

              <MediaAsset
                src="/images/feature-ssl.png"
                alt="Ilustrasi sertifikat SSL gratis dan kesiapan domain"
                width={2624}
                height={1632}
                variant="light"
                className="max-h-[240px] mx-auto"
              />
            </article>
          </Reveal>

          <Reveal delay={120} className="h-full">
            <article className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-[#0F172A]">
                  Deploy Mudah untuk PHP, Laravel, Node.js &amp; Python
                </h3>
                <p className="font-body text-body-md text-[#475569] text-balance">
                  Lingkungan server siap pakai untuk framework web modern, REST API, bot, hingga kontainer Docker.
                </p>
              </div>

              <MediaAsset
                src="/images/feature-db.png"
                alt="Ilustrasi dukungan deploy PHP, Laravel, Node.js, dan Python"
                width={2624}
                height={1632}
                variant="light"
                className="max-h-[240px] mx-auto"
              />
            </article>
          </Reveal>

          <Reveal delay={180} className="lg:col-span-2 h-full">
            <article className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-sm text-[#0F172A]">
                  Resource Terisolasi &amp; Stabil
                </h3>
                <p className="font-body text-body-md text-[#475569] max-w-xl text-pretty">
                  Alokasi CPU High-Freq, RAM DDR5, dan storage NVMe Gen4 khusus buat proyekmu agar tetap kencang saat trafik ramai, lengkap dengan opsi bantu deploy.
                </p>
              </div>

              <MediaAsset
                src="/images/feature-deploy.png"
                alt="Ilustrasi kestabilan resource server Cloud Hosting dan VPS YiHosting"
                width={2624}
                height={1632}
                variant="light"
                className="max-h-[260px] sm:max-h-[300px] mx-auto"
              />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
