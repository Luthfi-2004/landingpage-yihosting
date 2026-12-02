import { COMPARISON_ROWS, type ComparisonRow } from "@/data/yihosting";

function getToneClass(tone?: ComparisonRow["yihostingTone"]) {
  if (tone === "success") {
    return "font-label text-label-lg text-success";
  }
  if (tone === "secondary") {
    return "font-mono text-mono-md text-secondary";
  }
  return "font-mono text-mono-md text-on-surface tabular-nums";
}

export function ComparisonTable() {
  return (
    <section
      id="perbandingan"
      className="py-16 md:py-section px-gutter-md md:px-page-margin scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Bandingkan Sendiri dengan Hosting cPanel
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Lihat selisih biaya sewa dan penggunaan RAM sebelum kamu memilih server.
          </p>
        </div>

        {/* Mobile stacked comparison cards prevent horizontal clipping */}
        <div className="flex flex-col gap-gutter-md md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <article
              key={row.feature}
              className="glass-surface glass-card-hover rounded-xl p-gutter-md flex flex-col gap-3"
            >
              <h3 className="font-title text-title-md text-on-surface border-b border-on-surface/10 pb-2">
                {row.feature}
              </h3>
              <div className="flex flex-col gap-2">
                <div className="rounded-DEFAULT bg-primary/15 border border-primary-bright/30 p-3 flex flex-col gap-1">
                  <span className="font-label text-label-sm text-secondary">
                    YiHosting + yipanel
                  </span>
                  <span className={getToneClass(row.yihostingTone)}>{row.yihosting}</span>
                </div>
                <div className="rounded-DEFAULT bg-surface-container/60 border border-on-surface/10 p-3 flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Hosting cPanel Konvensional
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    {row.cpanel}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="hidden md:block glass-surface rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-on-surface/10">
                <th scope="col" className="py-gutter-md px-gutter-lg w-1/3">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Fitur / Keunggulan
                  </span>
                </th>
                <th
                  scope="col"
                  className="py-gutter-md px-gutter-lg w-1/3 bg-primary/15 border-x border-primary-bright/30"
                >
                  <span className="font-title text-title-md text-secondary">
                    YiHosting + yipanel
                  </span>
                </th>
                <th scope="col" className="py-gutter-md px-gutter-lg w-1/3">
                  <span className="font-label text-label-md text-on-surface-variant">
                    Hosting cPanel Konvensional
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-on-surface/5">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-gutter-md px-gutter-lg">
                    <span className="font-body text-body-md text-on-surface">
                      {row.feature}
                    </span>
                  </td>
                  <td className="py-gutter-md px-gutter-lg bg-primary/10 border-x border-primary-bright/25">
                    <span className={getToneClass(row.yihostingTone)}>
                      {row.yihosting}
                    </span>
                  </td>
                  <td className="py-gutter-md px-gutter-lg">
                    <span className="font-body text-body-md text-on-surface-variant tabular-nums">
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
