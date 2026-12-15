"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { LogOut, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavbarAccountMenuProps {
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

export function NavbarAccountMenu({
  name,
  email,
  image,
}: NavbarAccountMenuProps) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Menu akun Google"
          className="size-10 rounded-full border border-white/15 bg-white/[0.08] hover:bg-white/[0.15] inline-flex items-center justify-center overflow-hidden transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white shrink-0"
        >
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={name || "Avatar Google"}
              referrerPolicy="no-referrer"
              className="size-full object-cover"
            />
          ) : (
            <span className="font-mono text-xs font-bold text-white">
              {(name || email || "U").charAt(0).toUpperCase()}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-56 rounded-xl border-[#262626] bg-[#111111] p-1.5 text-white shadow-2xl"
      >
        <DropdownMenuLabel className="px-2.5 py-2 font-normal">
          <p className="text-xs font-semibold text-white truncate">
            {name || "Pelanggan Yihosting"}
          </p>
          <p className="font-mono text-[11px] text-[#A1A1AA] truncate">
            {email}
          </p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-[#242428]" />
        <DropdownMenuItem
          asChild
          className="min-h-[38px] rounded-lg px-2.5 text-xs sm:text-sm text-[#E4E4E7] focus:bg-[#1E1E24] focus:text-white cursor-pointer"
        >
          <Link href="/order">
            <Plus className="size-4 shrink-0" aria-hidden="true" />
            <span>Pesan Hosting</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-[#242428]" />
        <DropdownMenuItem
          onClick={() => void signOut({ callbackUrl: "/" })}
          className="min-h-[38px] rounded-lg px-2.5 text-xs sm:text-sm text-red-200 focus:bg-[#1C1012] focus:text-red-100 cursor-pointer"
        >
          <LogOut className="size-4 shrink-0" aria-hidden="true" />
          <span>Keluar</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
