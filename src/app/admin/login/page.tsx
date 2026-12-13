import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";
import { LoginForm } from "@/components/login-form";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login Admin",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect("/admin/orders");
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-[#050505] p-6 md:p-10 text-white">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 self-center font-headline text-lg font-semibold text-white"
        >
          <BrandMark />
          <span>Yihosting Admin</span>
        </Link>
        <LoginForm />
      </div>
    </div>
  );
}
