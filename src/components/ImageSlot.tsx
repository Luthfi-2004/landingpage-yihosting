"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";
import type { AssetSlotFilename } from "@/lib/imageSlots";

interface ImageSlotProps {
  filename: AssetSlotFilename;
  available: boolean;
  alt: string;
  width: number;
  height: number;
  ratioLabel: string;
  aspectClass: "aspect-[16/10]" | "aspect-[4/3]" | "aspect-square";
  variant: "dark" | "light";
  title?: string;
}

export function ImageSlot({
  filename,
  available,
  alt,
  width,
  height,
  ratioLabel,
  aspectClass,
  variant,
  title,
}: ImageSlotProps) {
  const [loadFailed, setLoadFailed] = useState(false);
  const showImage = available && !loadFailed;
  const isDark = variant === "dark";

  return (
    <div
      className={`w-full ${aspectClass} rounded-2xl overflow-hidden relative ${
        isDark
          ? "bg-white/[0.03] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
          : "bg-white border border-[#E2E8F0] shadow-[0_4px_20px_rgb(0,0,0,0.03)]"
      }`}
    >
      {showImage ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={`/images/${filename}`}
          alt={alt}
          width={width}
          height={height}
          onError={() => setLoadFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className={`w-full h-full p-4 flex flex-col items-center justify-center text-center gap-2 border border-dashed rounded-2xl ${
            isDark
              ? "border-white/15 text-[#A1A1AA]"
              : "border-[#CBD5E1] text-[#475569]"
          }`}
        >
          <span
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              isDark
                ? "bg-white/[0.05] border border-white/10 text-white"
                : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]"
            }`}
          >
            <ImageIcon className="w-5 h-5" aria-hidden="true" />
          </span>

          {title && (
            <span
              className={`font-label text-label-sm ${
                isDark ? "text-white" : "text-[#0F172A]"
              }`}
            >
              {title}
            </span>
          )}

          <code
            className={`font-mono text-mono-sm px-2.5 py-0.5 rounded-full break-all ${
              isDark
                ? "bg-white/[0.06] text-white/90 border border-white/10"
                : "bg-[#F8FAFC] text-[#0F172A] border border-[#E2E8F0]"
            }`}
          >
            public/images/{filename}
          </code>

          <span className="font-mono text-mono-sm">
            {width} x {height} px &bull; Rasio {ratioLabel}
          </span>
        </div>
      )}
    </div>
  );
}
