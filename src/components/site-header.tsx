"use client";

import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

interface SiteHeaderProps {
  totalOrders: number;
}

export function SiteHeader({ totalOrders }: SiteHeaderProps) {
  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b border-[#242428] bg-[#050505] transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-2 px-4 lg:px-6">
        <SidebarTrigger className="-ml-1 min-h-[44px] min-w-[44px] text-white hover:bg-[#1A1A1A]" />
        <Separator
          orientation="vertical"
          className="mx-1 data-[orientation=vertical]:h-4 bg-[#2E2E32]"
        />
        <div className="flex items-center gap-2.5 min-w-0">
          <h1 className="font-headline tracking-tight text-sm sm:text-base font-semibold text-white truncate">
            Daftar Pesanan
          </h1>
          <span className="hidden sm:inline-flex font-mono text-xs text-[#E4E4E7] rounded-md border border-[#2E2E32] bg-[#141416] px-2 py-0.5 shrink-0 tabular-nums">
            {totalOrders}
          </span>
        </div>
      </div>
    </header>
  );
}
