"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import {
  LICENSE_CALCULATOR_PRESETS,
  type LicenseCalculatorPreset,
} from "@/data/yihosting";

function formatIdr(value: number): string {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

export function LicenseSavingsCalculator() {
  const [selectedSites, setSelectedSites] =
    useState<LicenseCalculatorPreset["sites"]>(5);

  const preset =
    LICENSE_CALCULATOR_PRESETS.find((item) => item.sites === selectedSites) ??
    LICENSE_CALCULATOR_PRESETS[1];

  const yihostingAnnual = preset.yihostingMonthly * 12;
  const cpanelMonthlyTotal =
    preset.cpanelServerMonthly + preset.cpanelLicenseMonthly;
  const cpanelAnnual = cpanelMonthlyTotal * 12;
  const annualSavings = cpanelAnnual - yihostingAnnual;
  const savingsPercent = Math.round((annualSavings / cpanelAnnual) * 100);
  const yihostingBarPct = Math.max(
    10,
    Math.round((yihostingAnnual / cpanelAnnual) * 100)
  );

  return (
    <div className="rounded-3xl bg-[#121215] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] p-gutter-lg sm:p-gutter-xl flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
        <div className="flex flex-col gap-1.5 max-w-xl">
          <span className="inline-flex items-center gap-2 font-mono text-mono-sm text-[#38BDF8]">
            <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kalkulator Biaya Lisensi Panel (Tahunan)</span>
          </span>
          <h3 className="font-headline text-headline-md text-white text-balance">
            Hitung Penghematan Tanpa Lisensi cPanel
          </h3>
          <p className="font-body text-body-sm text-[#A1A1AA] text-pretty">
            Pilih jumlah website atau akun klien yang kamu kelola. YiPanel selalu Rp 0 per bulan tanpa biaya tambahan per akun.
          </p>
        </div>

        <div
          role="group"
          aria-label="Pilih jumlah website"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 shrink-0"
        >
          {LICENSE_CALCULATOR_PRESETS.map((item) => {
            const isSelected = item.sites === preset.sites;
            return (
              <button
                key={item.sites}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedSites(item.sites)}
                className={`min-h-[44px] px-3.5 py-2 rounded-full font-mono text-mono-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] whitespace-nowrap ${
                  isSelected
                    ? "bg-white text-[#09090B] font-semibold"
                    : "bg-white/[0.05] border border-white/10 text-[#D4D4D8] hover:bg-white/[0.1]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        aria-live="polite"
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
      >
        {/* Left breakdown bars */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <div className="rounded-2xl bg-white/[0.03] border border-[#38BDF8]/30 p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-title-md text-white">
                  YiHosting ({preset.yihostingPlanName})
                </span>
                <span className="font-body text-body-sm text-[#A1A1AA]">
                  Server {formatIdr(preset.yihostingMonthly)}/bln + Lisensi YiPanel{" "}
                  <span className="text-[#34D399] font-mono">Rp 0</span>
                </span>
              </div>
              <span className="font-mono text-headline-sm text-[#38BDF8] tabular-nums">
                {formatIdr(yihostingAnnual)}
                <span className="text-body-sm text-[#A1A1AA] font-body"> /thn</span>
              </span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#38BDF8] transition-all duration-300"
                style={{ width: `${yihostingBarPct}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#0D0D10] border border-white/[0.08] p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-title text-title-md text-[#D4D4D8]">
                  Hosting Konvensional + {preset.cpanelTierName}
                </span>
                <span className="font-body text-body-sm text-[#A1A1AA]">
                  VPS setara {formatIdr(preset.cpanelServerMonthly)}/bln + Lisensi cPanel{" "}
                  <span className="text-[#FCA5A5] font-mono">
                    {formatIdr(preset.cpanelLicenseMonthly)}/bln
                  </span>
                </span>
              </div>
              <span className="font-mono text-headline-sm text-[#D4D4D8] tabular-nums">
                {formatIdr(cpanelAnnual)}
                <span className="text-body-sm text-[#A1A1AA] font-body"> /thn</span>
              </span>
            </div>

            <div className="h-2.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
              <div className="h-full w-full rounded-full bg-white/25" />
            </div>
          </div>
        </div>

        {/* Right annual savings callout */}
        <div className="lg:col-span-5 rounded-2xl bg-[#162240]/65 border border-[#38BDF8]/30 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-[#93C5FD]">
              Estimasi Selisih Hemat Tahunan ({preset.label})
            </span>
            <span className="font-mono text-[32px] sm:text-[36px] leading-tight font-bold text-white tabular-nums">
              {formatIdr(annualSavings)}
            </span>
            <p className="font-body text-body-sm text-[#D4D4D8] text-pretty">
              Biaya tahunan lebih ringan sekitar{" "}
              <span className="font-mono text-[#34D399] font-semibold">
                {savingsPercent}%
              </span>{" "}
              karena tidak perlu membayar tagihan lisensi panel bulanan.
            </p>
          </div>

          <p className="pt-3 border-t border-white/10 font-body text-[12px] leading-relaxed text-[#A1A1AA]">
            Estimasi berbasis tarif bulanan normal YiHosting (tanpa diskon promo 3 bulan) dibandingkan estimasi kurs lisensi publik cPanel Solo/Admin/Pro (~Rp 16.000/USD) ditambah server setara.
          </p>
        </div>
      </div>
    </div>
  );
}
