"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  FolderUp,
  Globe,
  PackageCheck,
  RotateCcw,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/yihosting";
import AnimatedContent from "./AnimatedContent";
import Stepper, { Step } from "./Stepper";

const STEP_ICONS = [
  PackageCheck,
  ShoppingBag,
  CreditCard,
  Sparkles,
  FolderUp,
  Globe,
] as const;

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section
      id="cara-kerja"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-[#050505] text-white scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/2 -translate-y-1/2 w-[540px] h-[280px] rounded-full bg-zinc-400/[0.08] blur-3xl"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-24 flex flex-col gap-gutter-xl">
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
              Cara Kerja
            </p>
            <h2
              id="how-it-works-heading"
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-liquid-chrome pb-0.5"
            >
              Dari Pilih Paket Hingga Website Online
            </h2>
            <p className="font-body text-body-md text-[#A1A1AA]">
              Enam langkah sederhana untuk mulai menggunakan akun web hosting YiHosting. Klik langkah mana saja untuk meninjau alurnya.
            </p>
          </div>
        </AnimatedContent>

        <AnimatedContent
          distance={50}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={4}
          threshold={0.1}
        >
          <Stepper
            step={activeStep}
            onStepChange={setActiveStep}
            onFinalStepCompleted={() => setActiveStep(HOW_IT_WORKS_STEPS.length + 1)}
            orientation="vertical"
            transition="slide"
            theme="dark"
            accentColor="#ffffff"
            frame
            radius={24}
            width="100%"
            backButtonText="Sebelumnya"
            nextButtonText="Langkah Berikutnya"
            completeButtonText="Selesai"
            className="yihosting-stepper"
            completedContent={
              <div className="flex flex-col gap-5 py-4">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.08] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="font-mono text-mono-sm text-[#A1A1AA]">
                    SIAP MEMULAI
                  </p>
                  <h3 className="font-headline text-headline-md text-white">
                    Website Anda Siap Online Bersama YiHosting
                  </h3>
                  <p className="font-body text-body-md text-[#A1A1AA] max-w-xl">
                    Pilih paket Mahasiswa, Developer, atau Pro yang paling sesuai dengan kebutuhan website Anda dan kelola semuanya melalui browser.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <a
                    href="#hosting"
                    className="group w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full btn-liquid-primary px-6 py-2.5 font-label text-label-lg whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Pilih Paket Hosting</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveStep(1)}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full btn-liquid-glass px-5 py-2.5 font-label text-label-md whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>Ulangi Langkah</span>
                  </button>
                </div>
              </div>
            }
          >
            {HOW_IT_WORKS_STEPS.map((item, index) => {
              const Icon = STEP_ICONS[index] ?? Globe;
              return (
                <Step
                  key={item.step}
                  title={item.title}
                  description={`Langkah ${item.step}`}
                >
                  <div className="flex flex-col gap-5 py-3 sm:py-4">
                    <div className="flex items-center gap-3.5">
                      <span className="w-12 h-12 rounded-2xl bg-white/[0.08] text-white flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div className="flex flex-col">
                        <span className="font-mono text-mono-sm text-[#A1A1AA]">
                          LANGKAH {item.step} DARI 0{HOW_IT_WORKS_STEPS.length}
                        </span>
                        <h3 className="font-headline text-headline-md text-white">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    <p className="font-body text-body-lg text-[#E4E4E7] max-w-xl leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Step>
              );
            })}
          </Stepper>
        </AnimatedContent>
      </div>
    </section>
  );
}
