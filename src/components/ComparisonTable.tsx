import { COMPARISON_ROWS, type ComparisonRow } from "@/data/yihosting";

function getToneClass(tone?: ComparisonRow["yihostingTone"]) {
  if (tone === "success") {
    return "font-label text-label-lg text-[#047857]";
  }
  if (tone === "secondary") {
    return "font-mono text-mono-md text-[#2563EB]";
  }
  return "font-mono text-mono-md text-[#0F172A] tabular-nums";
}

export function ComparisonTable() {
  return (
    <section
      id="perbandingan"
      className="bg-white text-[#0F172A] py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-[#0F172A] text-balance">
            Bandingkan Sendiri dengan Hosting cPanel
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-[#475569] text-pretty">
            Lihat selisih biaya sewa dan penggunaan RAM sebelum kamu memilih server.
          </p>
        </div>

        {/* Mobile stacked comparison cards prevent horizontal clipping */}
        <div className="flex flex-col gap-gutter-md md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <article
              key={row.feature}
              className="apple-card-slate card-lift hover:border-[#CBD5E1] rounded-3xl p-gutter-md flex flex-col gap-3"
            >
              <h3 className="font-title text-title-md text-[#0F172A] border-b border-[#E2E8F0] pb-2">
                {row.feature}
              </h3>
              <div className="flex flex-col gap-2">
                <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-3 flex flex-col gap-1">
                  <span className="font-label text-label-sm text-[#2563EB]">
                    YiHosting + yipanel
                  </span>
                  <span className={getToneClass(row.yihostingTone)}>{row.yihosting}</span>
                </div>
                <div className="rounded-2xl bg-white border border-[#E2E8F0] p-3 flex flex-col gap-1">
                  <span className="font-label text-label-sm text-[#475569]">
                    Hosting cPanel Konvensional
                  </span>
                  <span className="font-body text-body-md text-[#475569]">
                    {row.cpanel}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="hidden md:block apple-card-light rounded-3xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E8F0]">
                <th scope="col" className="py-gutter-md px-gutter-lg w-1/3">
                  <span className="font-label text-label-md text-[#475569]">
                    Fitur / Keunggulan
                  </span>
                </th>
                <th
                  scope="col"
                  className="py-gutter-md px-gutter-lg w-1/3 bg-[#EFF6FF] border-x border-[#BFDBFE]"
                >
                  <span className="font-title text-title-md text-[#2563EB]">
                    YiHosting + yipanel
                  </span>
                </th>
                <th scope="col" className="py-gutter-md px-gutter-lg w-1/3">
                  <span className="font-label text-label-md text-[#475569]">
                    Hosting cPanel Konvensional
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-gutter-md px-gutter-lg">
                    <span className="font-body text-body-md text-[#0F172A] font-medium">
                      {row.feature}
                    </span>
                  </td>
                  <td className="py-gutter-md px-gutter-lg bg-[#EFF6FF]/60 border-x border-[#BFDBFE]">
                    <span className={getToneClass(row.yihostingTone)}>
                      {row.yihosting}
                    </span>
                  </td>
                  <td className="py-gutter-md px-gutter-lg">
                    <span className="font-body text-body-md text-[#475569] tabular-nums">
                      {row.cpanel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
