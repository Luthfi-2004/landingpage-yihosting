import { Check, Minus } from "lucide-react";
import { COMPARISON_ROWS } from "@/data/yihosting";

export function ComparisonSection() {
  return (
    <section
      id="layanan"
      aria-labelledby="comparison-heading"
      className="relative overflow-hidden bg-[#050505] text-white scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/3 w-[520px] h-[280px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(161,161,170,0.06)_0%,transparent_70%)]"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-2 max-w-2xl">
          <p className="font-label text-label-md text-[#A1A1AA]">
            Perbandingan Jujur
          </p>
          <h2
            id="comparison-heading"
            className="font-headline tracking-tight text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5"
          >
            Kenapa Pindah dari Hosting Biasa ke YiHosting?
          </h2>
          <p className="font-body text-body-md text-[#A1A1AA]">
            Tanpa overhead panel berat, tanpa biaya tersembunyi, dan tanpa drama
            kenaikan tarif saat perpanjangan.
          </p>
        </div>

        <div className="hidden md:block rounded-2xl border border-white/[0.1] bg-[#0B0B0D] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08] bg-white/[0.02]">
                <th className="py-4 px-6 font-label text-xs uppercase tracking-wider text-[#A1A1AA] w-[24%]">
                  Aspek
                </th>
                <th className="py-4 px-6 font-headline text-sm font-semibold text-white bg-white/[0.04] border-x border-white/[0.08] w-[38%]">
                  YiHosting + Yipanel
                </th>
                <th className="py-4 px-6 font-label text-xs uppercase tracking-wider text-[#71717A] w-[38%]">
                  Shared Hosting Konvensional
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.id} className="align-top">
                  <td className="py-4 px-6 font-medium text-white">
                    {row.aspect}
                  </td>
                  <td className="py-4 px-6 bg-white/[0.03] border-x border-white/[0.08] text-[#F4F4F5]">
                    <div className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-white shrink-0 mt-0.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{row.yihosting}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-[#A1A1AA]">
                    <div className="flex items-start gap-2.5">
                      <Minus
                        className="w-4 h-4 text-[#52525B] shrink-0 mt-0.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">
                        {row.conventional}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <article
              key={row.id}
              className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-4 flex flex-col gap-3"
            >
              <h3 className="font-headline text-sm font-semibold text-white">
                {row.aspect}
              </h3>

              <div className="rounded-xl border border-white/[0.1] bg-white/[0.04] p-3 flex flex-col gap-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-white">
                  YiHosting + Yipanel
                </span>
                <p className="text-xs leading-relaxed text-[#F4F4F5]">
                  {row.yihosting}
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.02] p-3 flex flex-col gap-1">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#71717A]">
                  Shared Hosting Biasa
                </span>
                <p className="text-xs leading-relaxed text-[#A1A1AA]">
                  {row.conventional}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
