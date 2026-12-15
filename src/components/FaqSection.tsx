import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/yihosting";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-[#050505] text-white scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 w-[560px] h-[280px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(161,161,170,0.07)_0%,transparent_70%)]"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-2 text-center items-center">
          <p className="font-label text-label-md text-[#A1A1AA]">FAQ</p>
          <h2
            id="faq-heading"
            className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5"
          >
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="font-body text-body-md text-[#A1A1AA] max-w-xl">
            Informasi transparan seputar layanan, kompatibilitas, dan alur penggunaan YiHosting.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, index) => (
            <details
              key={item.id}
              name="yihosting-faq"
              open={index === 0}
              className="group rounded-2xl bg-white/[0.032] open:bg-white/[0.055] hover:bg-white/[0.05] shadow-[inset_0_0_28px_0_rgba(255,255,255,0.025),0_18px_40px_-24px_rgba(0,0,0,0.9)] transition-colors duration-200"
            >
              <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer w-full min-h-[56px] px-gutter-lg py-4 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-2xl">
                <span className="font-title text-title-md text-white">
                  {item.question}
                </span>
                <ChevronDown
                  className="w-5 h-5 shrink-0 text-[#A1A1AA] transition-transform duration-200 group-open:rotate-180 group-open:text-white"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </summary>
              <div className="px-gutter-lg pb-5 pt-0">
                <p className="font-body text-body-md text-[#A1A1AA] pt-1 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
