"use client";

import {
  Briefcase,
  CalendarClock,
  Check,
  Code2,
  Database,
  FolderOpen,
  GraduationCap,
  Lock,
  Mail,
  Terminal,
} from "lucide-react";
import { AUDIENCE_SEGMENTS, DETAILED_FEATURES } from "@/data/yihosting";
import AnimatedContent from "./AnimatedContent";
import { SpotlightCard } from "./SpotlightCard";

const FEATURE_ICONS = {
  "file-management": FolderOpen,
  database: Database,
  "app-compatibility": Code2,
  ssl: Lock,
  backup: CalendarClock,
  "email-hosting": Mail,
} as const;

const AUDIENCE_ICONS = {
  mahasiswa: GraduationCap,
  developer: Terminal,
  bisnis: Briefcase,
} as const;

export function DetailedFeatures() {
  return (
    <section
      id="layanan"
      aria-labelledby="detailed-features-heading"
      className="relative overflow-hidden bg-[#050505] text-white scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/3 w-[520px] h-[280px] rounded-full bg-zinc-400/[0.07] blur-3xl"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-24 flex flex-col gap-16 md:gap-20">
        {/* Detailed Capabilities */}
        <div className="flex flex-col gap-gutter-xl">
          <AnimatedContent
            distance={60}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={4}
            threshold={0.1}
          >
            <div className="flex flex-col gap-2 max-w-2xl">
              <p className="font-label text-label-md text-[#A1A1AA]">
                Detail Layanan
              </p>
              <h2
                id="detailed-features-heading"
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5"
              >
                Dirancang untuk Kemudahan dan Transparansi
              </h2>
              <p className="font-body text-body-md text-[#A1A1AA]">
                YiHosting mengelola infrastruktur hosting di balik layar agar Anda fokus pada konten, kode, dan pertumbuhan website.
              </p>
            </div>
          </AnimatedContent>

          <AnimatedContent
            distance={60}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={4}
            stagger={0.07}
            threshold={0.1}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg"
          >
            {DETAILED_FEATURES.map((feature) => {
              const Icon =
                FEATURE_ICONS[feature.id as keyof typeof FEATURE_ICONS] ?? Code2;
              return (
                <SpotlightCard
                  key={feature.id}
                  as="article"
                  className="h-full flex flex-col gap-4 rounded-2xl liquid-glass-card bg-white/[0.03] backdrop-blur-xl p-gutter-lg"
                >
                  <div className="relative z-10 flex flex-col gap-4 h-full">
                    <span className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-white shrink-0">
                      <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>

                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-headline text-title-md text-white">
                        {feature.title}
                      </h3>
                      <p className="font-body text-body-sm text-[#A1A1AA]">
                        {feature.summary}
                      </p>
                    </div>

                    <ul className="flex flex-col gap-2 pt-3 mt-auto">
                      {feature.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 font-body text-body-sm text-[#E4E4E7]"
                        >
                          <Check
                            className="w-4 h-4 text-[#A1A1AA] shrink-0 mt-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              );
            })}
          </AnimatedContent>
        </div>

        {/* Target Audience Segments */}
        <div className="flex flex-col gap-gutter-xl">
          <AnimatedContent
            distance={60}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={4}
            threshold={0.1}
          >
            <div className="flex flex-col gap-2 max-w-2xl">
              <p className="font-label text-label-md text-[#A1A1AA]">
                Cocok Untuk Siapa
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5">
                Solusi Hosting untuk Setiap Tahap Proyekmu
              </h2>
            </div>
          </AnimatedContent>

          <AnimatedContent
            distance={60}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            blur={4}
            stagger={0.08}
            threshold={0.1}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg"
          >
            {AUDIENCE_SEGMENTS.map((segment, index) => {
              const Icon =
                AUDIENCE_ICONS[segment.id as keyof typeof AUDIENCE_ICONS] ??
                Briefcase;
              const isThirdCard = index === 2;
              return (
                <SpotlightCard
                  key={segment.id}
                  as="article"
                  className={`h-full min-w-0 flex flex-col gap-4 rounded-2xl liquid-glass-card bg-white/[0.03] backdrop-blur-xl p-gutter-lg ${
                    isThirdCard ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="relative z-10 flex flex-col gap-3.5 h-full">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center text-white shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <h3 className="font-headline text-title-md text-white">
                        {segment.title}
                      </h3>
                    </div>

                    <p className="font-body text-body-md text-[#E4E4E7]">
                      &ldquo;{segment.message}&rdquo;
                    </p>

                    <ul className="flex flex-col gap-2 pt-3 mt-auto">
                      {segment.needs.map((need) => (
                        <li
                          key={need}
                          className="flex items-start gap-2 font-body text-body-sm text-[#A1A1AA]"
                        >
                          <Check
                            className="w-4 h-4 text-[#E4E4E7] shrink-0 mt-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span>{need}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              );
            })}
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
