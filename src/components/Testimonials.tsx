import { TESTIMONIAL_PLACEHOLDERS } from "@/data/yihosting";
import { Reveal } from "./Reveal";

const AVATAR_TONES = [
  "bg-blue-500/15 text-[#93C5FD] border-blue-400/30",
  "bg-emerald-500/15 text-[#6EE7B7] border-emerald-400/30",
  "bg-white/10 text-white border-white/20",
  "bg-sky-500/15 text-[#7DD3FC] border-sky-400/30",
  "bg-zinc-500/20 text-[#E4E4E7] border-zinc-400/30",
] as const;

export function Testimonials() {
  return (
    <section
      aria-label="Testimoni pengguna YiHosting"
      data-nav-theme="dark"
      className="bg-[#09090B] text-white py-16 md:py-section px-gutter-md md:px-page-margin"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <Reveal delay={0}>
          <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
              Kata Mahasiswa &amp; Developer yang Sudah Pakai YiHosting
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] text-pretty">
              Slot ulasan pelanggan (placeholder siap diisi nama, peran, dan ulasan nyata pengguna).
            </p>
          </div>
        </Reveal>

        {/* Social proof Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {TESTIMONIAL_PLACEHOLDERS.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 60}
              className={index === 0 ? "lg:col-span-2 h-full" : "h-full"}
            >
              <article className="apple-glass-dark card-lift hover:border-white/20 rounded-3xl p-gutter-lg flex flex-col justify-between gap-gutter-md h-full">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-mono-sm px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[#38BDF8]">
                      {item.tag}
                    </span>
                  </div>

                  <p className="font-body text-body-md text-[#E4E4E7] text-pretty leading-relaxed">
                    {item.quotePlaceholder}
                  </p>
                </div>

                <footer className="pt-3 border-t border-white/[0.08] flex items-center gap-3">
                  <span
                    className={`w-10 h-10 rounded-full border flex items-center justify-center font-mono text-mono-sm shrink-0 ${
                      AVATAR_TONES[index % AVATAR_TONES.length]
                    }`}
                  >
                    {item.initials}
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-white truncate">
                      {item.namePlaceholder}
                    </span>
                    <span className="font-body text-body-sm text-[#A1A1AA] truncate">
                      {item.rolePlaceholder}
                    </span>
                  </div>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
