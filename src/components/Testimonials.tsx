import { TESTIMONIAL_PLACEHOLDERS } from "@/data/yihosting";

const AVATAR_TONES = [
  "bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]",
  "bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]",
  "bg-[#0F172A] text-white border-[#0F172A]",
  "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]",
  "bg-[#F1F5F9] text-[#0F172A] border-[#CBD5E1]",
] as const;

export function Testimonials() {
  return (
    <section
      aria-label="Testimoni pengguna YiHosting"
      className="bg-white text-[#0F172A] py-16 md:py-section px-gutter-md md:px-page-margin"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#0F172A] text-balance">
            Kata Mahasiswa &amp; Developer yang Sudah Pakai YiHosting
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-[#475569] text-pretty">
            Slot ulasan pelanggan (placeholder siap diisi nama, peran, dan ulasan nyata pengguna).
          </p>
        </div>

        {/* Social proof Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {TESTIMONIAL_PLACEHOLDERS.map((item, index) => (
            <article
              key={item.id}
              className={`apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-lg flex flex-col justify-between gap-gutter-md h-full ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-sm px-2.5 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#2563EB]">
                    {item.tag}
                  </span>
                </div>

                <p className="font-body text-body-md text-[#475569] text-pretty leading-relaxed">
                  {item.quotePlaceholder}
                </p>
              </div>

              <footer className="pt-3 border-t border-[#E2E8F0] flex items-center gap-3">
                <span
                  className={`w-10 h-10 rounded-full border flex items-center justify-center font-mono text-mono-sm shrink-0 ${
                    AVATAR_TONES[index % AVATAR_TONES.length]
                  }`}
                >
                  {item.initials}
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-[#0F172A] truncate">
                    {item.namePlaceholder}
                  </span>
                  <span className="font-body text-body-sm text-[#475569] truncate">
                    {item.rolePlaceholder}
                  </span>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
