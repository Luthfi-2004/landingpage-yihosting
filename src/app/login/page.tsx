import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { LoginForm } from "@/components/login-form";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { authOptions } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Masuk ke Yihosting",
  description: "Kelola layanan hosting dan tagihan Anda.",
};

interface LoginPageProps {
  searchParams: Promise<{
    callbackUrl?: string;
    error?: string;
  }>;
}

function resolveSafeCallbackUrl(raw?: string): string {
  if (!raw) return "/";
  const trimmed = raw.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  return "/";
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const callbackUrl = resolveSafeCallbackUrl(params.callbackUrl);

  const [session, adminAuthed] = await Promise.all([
    getServerSession(authOptions),
    isAdminAuthenticated(),
  ]);

  if (session?.user?.email) {
    redirect(callbackUrl);
  }

  if (adminAuthed && !params.callbackUrl) {
    redirect("/admin/orders");
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-[#050505] p-6 md:p-10 text-white">
      <div className="w-full max-w-sm md:max-w-4xl">
        <LoginForm callbackUrl={callbackUrl} authError={params.error} />
      </div>
    </div>
  );
}
