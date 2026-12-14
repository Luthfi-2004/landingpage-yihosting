"use client";

import type { CSSProperties } from "react";
import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ theme = "dark", ...props }: ToasterProps) => {
  return (
    <Sonner
      theme={theme}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4 text-emerald-300" aria-hidden="true" />
        ),
        info: <InfoIcon className="size-4 text-[#E4E4E7]" aria-hidden="true" />,
        warning: (
          <TriangleAlertIcon className="size-4 text-[#FDE68A]" aria-hidden="true" />
        ),
        error: (
          <OctagonXIcon className="size-4 text-red-300" aria-hidden="true" />
        ),
        loading: (
          <Loader2Icon
            className="size-4 animate-spin text-[#E4E4E7]"
            aria-hidden="true"
          />
        ),
      }}
      toastOptions={{
        classNames: {
          toast:
            "font-sans border border-[#262626] bg-[#111111] text-white shadow-xl rounded-xl",
          title: "text-sm font-medium text-white",
          description: "text-xs text-[#A1A1AA]",
          success: "!border-emerald-400/45 !bg-[#0B1F16] !text-emerald-100",
          error: "!border-red-400/50 !bg-[#1C1012] !text-red-100",
          warning: "!border-[#524322] !bg-[#18140C] !text-[#FDE68A]",
          info: "!border-[#38383E] !bg-[#161619] !text-[#E4E4E7]",
        },
      }}
      style={
        {
          "--normal-bg": "#111111",
          "--normal-text": "#ffffff",
          "--normal-border": "#262626",
          "--border-radius": "12px",
        } as CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
