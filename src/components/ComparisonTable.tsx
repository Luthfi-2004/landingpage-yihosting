import { COMPARISON_ROWS, type ComparisonRow } from "@/data/yihosting";
import { Reveal } from "./Reveal";

function getToneClass(tone?: ComparisonRow["yihostingTone"]) {
  if (tone === "success") {
    return "font-label text-label-lg text-[#34D399]";
  }
  if (tone === "secondary") {
    return "font-mono text-mono-md text-[#38BDF8]";
  }
  return "font-mono text-mono-md text-white tabular-nums";
}

export function ComparisonTable() {
  return (
    <section
      id="perbandingan"
      data-nav-theme="dark"
      className="bg-[#09090B] text-white py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
        <Reveal delay={0}>
          <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-balance">
              Bandingkan YiHosting dengan Hosting Konvensional
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] text-pretty">
              Lihat selisih efisiensi biaya, alokasi RAM, dan kecepatan NVMe Gen4 sebelum memilih layanan server.
            </p>
          </div>
        </Reveal>

        {/* Mobile stacked comparison cards prevent horizontal clipping */}
        <div className="flex flex-col gap-gutter-md md:hidden">
          {COMPARISON_ROWS.map((row, index) => (
            <Reveal key={row.feature} delay={index * 60}>
              <article className="apple-glass-dark card-lift hover:border-white/20 rounded-3xl p-gutter-md flex flex-col gap-3">
                <h3 className="font-title text-title-md text-white border-b border-white/[0.08] pb-2">
                  {row.feature}
                </h3>
                <div className="flex flex-col gap-2">
                  <div className="rounded-2xl bg-blue-600/15 border border-blue-500/30 p-3 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-[#93C5FD]">
                      YiHosting (Cloud &amp; VPS)
                    </span>
                    <span className={getToneClass(row.yihostingTone)}>{row.yihosting}</span>
                  </div>
                  <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-[#A1A1AA]">
                      Hosting Konvensional
                    </span>
                    <span className="font-body text-body-md text-[#A1A1AA]">
                      {row.cpanel}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80} className="hidden md:block">
          <div className="apple-glass-dark rounded-3xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th scope="col" className="py-gutter-md px-gutter-lg w-1/3">
                  <span className="font-label text-label-md text-[#A1A1AA]">
                    Fitur / Keunggulan
                  </span>
                </th>
                <th
                  scope="col"
                  className="py-gutter-md px-gutter-lg w-1/3 bg-blue-600/15 border-x border-blue-500/30"
                >
                  <span className="font-title text-title-md text-white">
                    YiHosting (Cloud &amp; VPS)
                  </span>
                </th>
                <th scope="col" className="py-gutter-md px-gutter-lg w-1/3">
                  <span className="font-label text-label-md text-[#A1A1AA]">
                    Hosting Konvensional
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.08]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-gutter-md px-gutter-lg">
                    <span className="font-body text-body-md text-white font-medium">
                      {row.feature}
                    </span>
                  </td>
                  <td className="py-gutter-md px-gutter-lg bg-blue-600/15 border-x border-blue-500/30">
                    <span className={getToneClass(row.yihostingTone)}>
                      {row.yihosting}
                    </span>
                  </td>
                  <td className="py-gutter-md px-gutter-lg">
                    <span className="font-body text-body-md text-[#A1A1AA] tabular-nums">
                      {row.cpanel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
