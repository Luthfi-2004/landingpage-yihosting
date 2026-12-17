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
import Stepper, { Step } from "./Stepper";

const STEP_ICONS = [
  PackageCheck,
  ShoppingBag,
  CreditCard,
  Sparkles,
  FolderUp,
  Globe,
] as const;

export default function HowItWorksStepper() {
  const [activeStep, setActiveStep] = useState(1);

  return (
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
              Pilih paket Starter Mahasiswa, Bisnis UMKM, atau Slot VPS yang paling sesuai dengan kebutuhan website Anda dan kelola semuanya melalui browser.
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
  );
}
