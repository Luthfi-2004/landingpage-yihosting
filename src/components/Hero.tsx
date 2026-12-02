"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Search,
} from "lucide-react";
import { DOMAIN_TLD_OPTIONS } from "@/data/yihosting";
import { MediaAsset } from "./MediaAsset";

interface HeroProps {
  onSelectDomain?: (domain: string) => void;
}

type DomainCheckState =
  | { status: "idle" }
  | { status: "loading"; query: string }
  | { status: "error"; message: string }
  | {
      status: "result";
      domain: string;
      available: boolean;
      estimatedPrice: string;
      suggestion?: string;
    };

const TAKEN_DEMO_DOMAINS = new Set([
  "google.com",
  "yihosting.id",
  "contoh.com",
  "tokoku.com",
  "kampus.ac.id",
]);

function getEstimatedDomainPrice(domain: string): string {
  if (domain.endsWith(".my.id")) return "Estimasi Rp 15.000/thn";
  if (domain.endsWith(".com")) return "Estimasi Rp 145.000/thn";
  if (domain.endsWith(".id")) return "Estimasi Rp 210.000/thn";
  return "Sesuai tarif registrar resmi";
}

export function Hero({ onSelectDomain }: HeroProps) {
  const [domainInput, setDomainInput] = useState("");
  const [domainState, setDomainState] = useState<DomainCheckState>({ status: "idle" });

  const handleDomainCheck = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = domainInput
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/\/.*$/, "");

    if (!cleaned) {
      setDomainState({
        status: "error",
        message: "Masukkan nama domain dulu, misalnya proyekku.my.id.",
      });
      return;
    }

    const normalized = cleaned.includes(".") ? cleaned : `${cleaned}.my.id`;
    const isValidDomain = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9]{2,})+$/.test(
      normalized
    );

    if (!isValidDomain) {
      setDomainState({
        status: "error",
        message: "Format domain tidak valid. Gunakan huruf, angka, atau tanda hubung (-).",
      });
      return;
    }

    setDomainInput(normalized);
    setDomainState({ status: "loading", query: normalized });

    window.setTimeout(() => {
      const isTaken = TAKEN_DEMO_DOMAINS.has(normalized);
      const baseLabel = normalized.split(".")[0];
      if (!isTaken) {
        onSelectDomain?.(normalized);
      }
      setDomainState({
        status: "result",
        domain: normalized,
        available: !isTaken,
        estimatedPrice: getEstimatedDomainPrice(normalized),
        suggestion: isTaken ? `${baseLabel}.my.id` : undefined,
      });
    }, 320);
  };

  return (
    <section
      id="top"
      data-nav-theme="dark"
      className="relative bg-[#09090B] text-white pt-28 pb-16 md:pt-32 md:pb-24 px-gutter-md md:px-page-margin overflow-hidden"
    >
      {/* Very soft ambient light (8-10% opacity max) strictly behind Hero area */}
      <div
        className="hero-ambient-soft absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto flex flex-col items-center text-center gap-gutter-lg">
        <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-white max-w-4xl text-balance">
          Server &amp; Hosting Ngebut Harga Mahasiswa, Atur Semua Lewat yipanel.
        </h1>

        <p className="font-body text-body-md md:text-body-lg text-[#A1A1AA] max-w-2xl text-pretty">
          Panel kontrol ringan rasa cPanel tanpa bikin kantong jebol. Mulai{" "}
          <span className="text-white font-mono font-semibold tabular-nums">Rp 50.000/bulan</span>{" "}
          atau ambil paket hemat 3 bulan cuma{" "}
          <span className="text-white font-mono font-semibold tabular-nums">Rp 100.000</span>.
        </p>

        <div className="flex justify-center w-full pt-gutter-xs">
          <a
            href="#harga"
            className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-8 py-3.5 rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] active:scale-[0.98] transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
          >
            <span className="font-label text-label-lg text-white">
              Pilih Paket Sekarang
            </span>
            <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Domain Search Bar */}
        <div className="w-full max-w-2xl flex flex-col items-center gap-3 pt-1">
          <form
            onSubmit={handleDomainCheck}
            className="w-full apple-glass-dark rounded-full p-1.5 flex items-center gap-2 focus-within:border-white/25 transition-colors duration-200"
            noValidate
          >
            <label htmlFor="hero-domain-search" className="sr-only">
              Cari nama domain impianmu
            </label>
            <Search className="w-4 h-4 text-[#A1A1AA] ml-3.5 shrink-0" aria-hidden="true" />
            <input
              id="hero-domain-search"
              type="text"
              value={domainInput}
              onChange={(event) => {
                setDomainInput(event.target.value);
                if (domainState.status === "error") {
                  setDomainState({ status: "idle" });
                }
              }}
              placeholder="Cari nama domain impianmu (contoh: proyekku.my.id)..."
              className="flex-1 min-w-0 min-h-[44px] bg-transparent px-2 text-white placeholder:text-[#A1A1AA] font-body text-body-md focus:outline-none"
            />
            <button
              type="submit"
              disabled={domainState.status === "loading"}
              className="min-h-[44px] px-5 sm:px-6 rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] active:scale-[0.98] disabled:opacity-70 inline-flex items-center justify-center gap-2 font-label text-label-md whitespace-nowrap shrink-0 transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              {domainState.status === "loading" && (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              )}
              <span>{domainState.status === "loading" ? "Mengecek..." : "Cek Domain"}</span>
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-label text-label-sm text-[#A1A1AA]">
              Estimasi sementara:
            </span>
            {DOMAIN_TLD_OPTIONS.map((item) => (
              <span
                key={item.tld}
                className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] inline-flex items-center gap-1.5"
              >
                <span className="font-mono text-mono-sm text-[#38BDF8]">{item.tld}</span>
                <span className="font-mono text-mono-sm text-white tabular-nums">
                  {item.price}
                </span>
              </span>
            ))}
          </div>

          {domainState.status === "error" && (
            <div
              role="alert"
              className="w-full rounded-2xl bg-[#DC2626]/15 border border-[#DC2626]/40 px-4 py-2.5 flex items-center gap-2 text-left text-white"
            >
              <AlertCircle className="w-4 h-4 text-[#FCA5A5] shrink-0" aria-hidden="true" />
              <span className="font-body text-body-sm">{domainState.message}</span>
            </div>
          )}

          {domainState.status === "result" && (
            <div
              role="status"
              className={`w-full rounded-2xl px-4 py-3 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left ${
                domainState.available
                  ? "bg-[#10B981]/10 border-[#10B981]/35"
                  : "apple-glass-dark"
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                {domainState.available ? (
                  <CheckCircle2 className="w-5 h-5 text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div className="flex flex-col min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-mono-md text-white truncate">
                      {domainState.domain}
                    </span>
                    <span
                      className={`font-label text-label-sm px-2.5 py-0.5 rounded-full border ${
                        domainState.available
                          ? "bg-[#10B981]/15 border-[#10B981]/30 text-[#34D399]"
                          : "bg-white/5 border-white/15 text-[#A1A1AA]"
                      }`}
                    >
                      {domainState.available ? "Tersedia (Simulasi)" : "Sudah Terdaftar (Simulasi)"}
                    </span>
                  </div>
                  <span className="font-body text-body-sm text-[#A1A1AA] mt-0.5">
                    {domainState.available
                      ? `${domainState.estimatedPrice} (simulasi frontend). Otomatis dipakai saat kamu memilih paket di bagian Harga.`
                      : `Coba alternatif ${domainState.suggestion} dengan estimasi Rp 15.000/thn.`}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Hero 16:10 3D Server & yipanel Visual */}
        <div className="w-full max-w-4xl mt-4 md:mt-6 mx-auto">
          <MediaAsset
            src="/images/hero-3d-server.png"
            alt="Ilustrasi 3D server cloud YiHosting dan panel kontrol yipanel"
            width={2624}
            height={1632}
            variant="dark"
            priority
          />
        </div>
      </div>
    </section>
  );
}
