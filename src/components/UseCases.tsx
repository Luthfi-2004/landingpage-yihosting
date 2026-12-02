import { USE_CASES, type UseCaseItem } from "@/data/yihosting";

function UseCasePreview({ id }: { id: UseCaseItem["id"] }) {
  switch (id) {
    case "skripsi":
      return (
        <div className="rounded-md bg-[#050507] border border-white/[0.08] p-3 font-mono text-mono-sm flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface-variant truncate">branch: main</span>
            <span className="text-success px-2 py-0.5 rounded-full bg-success/10 border border-success/25 shrink-0">
              Siap Sidang
            </span>
          </div>
          <div className="px-2.5 py-1.5 rounded-sm bg-white/[0.03] border border-white/[0.05] text-on-surface truncate">
            https://tugasakhir.my.id
          </div>
        </div>
      );

    case "umkm":
      return (
        <div className="rounded-md bg-[#050507] border border-white/[0.08] p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/[0.06]">
            <div className="flex items-center gap-1.5">
              <span className="w-8 h-1.5 rounded-full bg-white/30" />
              <span className="w-5 h-1.5 rounded-full bg-white/15" />
            </div>
            <span className="font-mono text-mono-sm text-success">HTTPS</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="col-span-2 h-8 rounded-sm bg-primary/15 border border-primary-bright/25" />
            <div className="h-8 rounded-sm bg-white/[0.04] border border-white/[0.06]" />
          </div>
        </div>
      );

    case "api-bot":
      return (
        <div className="rounded-md bg-[#050507] border border-white/[0.08] p-3 font-mono text-mono-sm flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface truncate">POST /webhook/wa</span>
            <span className="text-success shrink-0">200 OK</span>
          </div>
          <div className="flex items-center justify-between gap-2 text-on-surface-variant">
            <span className="truncate">GET /api/health</span>
            <span className="text-secondary shrink-0">pm2: active</span>
          </div>
        </div>
      );

    case "laravel-php":
      return (
        <div className="rounded-md bg-[#050507] border border-white/[0.08] p-3 font-mono text-mono-sm flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-secondary">PHP 8.3 FPM</span>
            <span className="text-on-surface-variant">Nginx + Composer</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-sm bg-white/[0.04] border border-white/[0.06] text-on-surface">
              artisan serve
            </span>
            <span className="text-success">.env ready</span>
          </div>
        </div>
      );

    case "staging":
      return (
        <div className="rounded-md bg-[#050507] border border-white/[0.08] p-3 font-mono text-mono-sm flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="px-2 py-0.5 rounded-sm bg-secondary/15 border border-secondary/30 text-secondary">
              staging
            </span>
            <span className="text-on-surface-variant">&rarr;</span>
            <span className="px-2 py-0.5 rounded-sm bg-white/[0.04] border border-white/[0.08] text-on-surface">
              production
            </span>
          </div>
          <span className="text-on-surface-variant truncate">snapshot: v0.9-rc tersimpan</span>
        </div>
      );

    case "landing-blog":
      return (
        <div className="rounded-md bg-[#050507] border border-white/[0.08] p-3 font-mono text-mono-sm flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-on-surface">HTTP/2 + Brotli</span>
            <span className="text-secondary">NVMe Gen4</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 flex-1 rounded-full bg-success/40" />
            <span className="h-2 w-10 rounded-full bg-primary/40" />
            <span className="text-success shrink-0">Cached</span>
          </div>
        </div>
      );
  }
}

export function UseCases() {
  return (
    <section className="py-16 md:py-section px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Dipakai Buat Apa Saja?
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Mulai dari proyek semester sampai aplikasi toko online yang dipakai pelanggan tiap hari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {USE_CASES.map((item) => (
            <article
              key={item.id}
              className="glass-surface glass-card-hover rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md h-full"
            >
              <UseCasePreview id={item.id} />

              <div className="flex flex-col gap-1.5">
                <h3 className="font-title text-title-lg text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
