import type { AvailableImagesMap } from "@/lib/imageSlots";
import { ImageSlot } from "./ImageSlot";

interface BentoFeaturesProps {
  images: Pick<
    AvailableImagesMap,
    "feature-panel.png" | "feature-ssl.png" | "feature-db.png" | "feature-deploy.png"
  >;
}

export function BentoFeatures({ images }: BentoFeaturesProps) {
  return (
    <section
      id="fitur-yipanel"
      className="bg-white text-[#0F172A] py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#0F172A] text-balance">
            Apa Saja di Dalam yipanel?
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-[#475569] text-pretty">
            Alat harian buat upload file, pasang SSL, kelola database, sampai minta bantuan deploy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="lg:col-span-2 apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-[#0F172A]">
                File Manager Langsung di Browser
              </h3>
              <p className="font-body text-body-md text-[#475569] max-w-xl text-pretty">
                Upload file proyek, edit .env, atau ekstrak arsip ZIP langsung tanpa ribet buka aplikasi FTP.
              </p>
            </div>

            <ImageSlot
              filename="feature-panel.png"
              available={images["feature-panel.png"]}
              alt="Ilustrasi antarmuka File Manager yipanel"
              width={800}
              height={500}
              ratioLabel="16:10"
              aspectClass="aspect-[16/10]"
              variant="light"
              title="File Manager Asset Slot"
            />
          </article>

          <article className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-[#0F172A]">
                1-Klik Pasang SSL HTTPS
              </h3>
              <p className="font-body text-body-md text-[#475569] text-pretty">
                Terbitkan sertifikat SSL Let&apos;s Encrypt langsung untuk domainmu lewat satu saklar.
              </p>
            </div>

            <ImageSlot
              filename="feature-ssl.png"
              available={images["feature-ssl.png"]}
              alt="Ilustrasi aktivasi SSL HTTPS 1-klik"
              width={800}
              height={500}
              ratioLabel="16:10"
              aspectClass="aspect-[16/10]"
              variant="light"
              title="SSL Otomatis Asset Slot"
            />
          </article>

          <article className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-[#0F172A]">
                Kelola Database MySQL &amp; MariaDB
              </h3>
              <p className="font-body text-body-md text-[#475569] text-balance">
                Buat database baru, atur user, dan buka phpMyAdmin langsung dari satu tempat.
              </p>
            </div>

            <ImageSlot
              filename="feature-db.png"
              available={images["feature-db.png"]}
              alt="Ilustrasi manajemen database MySQL dan phpMyAdmin"
              width={800}
              height={500}
              ratioLabel="16:10"
              aspectClass="aspect-[16/10]"
              variant="light"
              title="Database MySQL Asset Slot"
            />
          </article>

          <article className="lg:col-span-2 apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-sm text-[#0F172A]">
                Bantuan Deploy Sampai Jadi
              </h3>
              <p className="font-body text-body-md text-[#475569] max-w-xl text-pretty">
                Mentok error 500 atau bingung setup server? Tim YiHosting bantu bereskan lewat chat sampai web kamu jalan.
              </p>
            </div>

            <ImageSlot
              filename="feature-deploy.png"
              available={images["feature-deploy.png"]}
              alt="Ilustrasi layanan Jasa Bantu Deploy YiHosting"
              width={800}
              height={500}
              ratioLabel="16:10"
              aspectClass="aspect-[16/10]"
              variant="light"
              title="Jasa Deploy Asset Slot"
            />
          </article>
        </div>
      </div>
    </section>
  );
}
