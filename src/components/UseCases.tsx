import {
  Bot,
  FileText,
  FlaskConical,
  GraduationCap,
  Layers,
  Store,
} from "lucide-react";
import { USE_CASES, type UseCaseItem } from "@/data/yihosting";

const USE_CASE_ICONS: Record<UseCaseItem["iconName"], typeof GraduationCap> = {
  "graduation-cap": GraduationCap,
  store: Store,
  bot: Bot,
  layers: Layers,
  flask: FlaskConical,
  "file-text": FileText,
};

export function UseCases() {
  return (
    <section className="py-16 md:py-section px-gutter-md md:px-page-margin">
      <div className="max-w-6xl mx-auto flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Cocok Untuk Berbagai Kebutuhan
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            Dari proyek tugas kuliah hingga aplikasi produksi bisnis skala UMKM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {USE_CASES.map((item) => {
            const Icon = USE_CASE_ICONS[item.iconName];
            return (
              <article
                key={item.title}
                className="glass-surface rounded-xl p-gutter-lg flex flex-col gap-3 h-full"
              >
                <span className="w-10 h-10 rounded-sm bg-primary/20 text-secondary flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-balance">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
