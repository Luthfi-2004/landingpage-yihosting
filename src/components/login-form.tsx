"use client";

import { useState, type ComponentProps, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface LoginFormProps extends ComponentProps<"div"> {
  callbackUrl?: string;
  authError?: string;
}

function mapAuthError(code?: string): string {
  if (!code) return "";
  if (code === "OAuthSignin" || code === "OAuthCallback") {
    return "Gagal masuk dengan Google. Periksa konfigurasi OAuth atau coba lagi.";
  }
  if (code === "AccessDenied") {
    return "Akses masuk Google dibatalkan.";
  }
  return "Terjadi kendala saat autentikasi. Silakan coba lagi.";
}

export function LoginForm({
  className,
  callbackUrl = "/",
  authError,
  ...props
}: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [adminLoading, setAdminLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const visibleError = errorMessage || mapAuthError(authError);

  const handleAdminSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Email dan password wajib diisi.");
      return;
    }

    setAdminLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        setErrorMessage(payload?.error || "Email atau password salah.");
        return;
      }

      toast.success("Login berhasil");
      router.push("/admin/orders");
      router.refresh();
    } catch {
      setErrorMessage("Tidak dapat terhubung ke server.");
    } finally {
      setAdminLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMessage("");
    setGoogleLoading(true);
    try {
      await signIn("google", { callbackUrl });
    } catch {
      toast.error("Gagal membuka login Google");
      setGoogleLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden border-[#262626] bg-[#111111] p-0 shadow-none">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form onSubmit={handleAdminSubmit} noValidate className="p-6 md:p-8">
            <FieldGroup className="gap-5">
              <div className="flex flex-col items-center text-center">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 font-headline text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-full"
                >
                  <BrandMark />
                  <span>Yihosting</span>
                </Link>
                <h1 className="sr-only">Login Yihosting</h1>
              </div>

              <Field className="gap-1.5">
                <FieldLabel htmlFor="email" className="text-[#E4E4E7]">
                  Email
                </FieldLabel>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 rounded-xl bg-[#18181B] border-[#38383E] text-white placeholder:text-[#71717A] focus-visible:border-white focus-visible:ring-white/35"
                />
              </Field>

              <Field className="gap-1.5">
                <FieldLabel htmlFor="password" className="text-[#E4E4E7]">
                  Password
                </FieldLabel>
                <Input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 rounded-xl bg-[#18181B] border-[#38383E] text-white placeholder:text-[#71717A] focus-visible:border-white focus-visible:ring-white/35"
                />
              </Field>

              {visibleError && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#1C1012] border border-red-400/50 px-3.5 py-2.5 flex items-start gap-2 text-xs text-red-200"
                >
                  <AlertCircle
                    className="w-4 h-4 text-red-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{visibleError}</span>
                </div>
              )}

              <Field>
                <Button
                  type="submit"
                  disabled={adminLoading || googleLoading}
                  className="min-h-[44px] w-full rounded-xl bg-white text-[#050505] hover:bg-[#E4E4E7] font-semibold text-sm"
                >
                  {adminLoading ? (
                    <>
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Memverifikasi...</span>
                    </>
                  ) : (
                    <span>Login</span>
                  )}
                </Button>
              </Field>

              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-[#111111] *:data-[slot=field-separator-content]:text-[#A1A1AA] text-xs">
                Atau lanjutkan dengan
              </FieldSeparator>

              <Field>
                <Button
                  variant="outline"
                  type="button"
                  disabled={adminLoading || googleLoading}
                  onClick={() => void handleGoogleSignIn()}
                  className="min-h-[44px] w-full rounded-xl border-[#38383E] bg-[#18181B] text-white hover:bg-[#222227] hover:text-white font-medium text-sm inline-flex items-center justify-center gap-2.5"
                >
                  {googleLoading ? (
                    <>
                      <Loader2
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Menghubungkan Google...</span>
                    </>
                  ) : (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className="size-4 shrink-0"
                        aria-hidden="true"
                      >
                        <path
                          d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                          fill="currentColor"
                        />
                      </svg>
                      <span>Masuk dengan Google</span>
                    </>
                  )}
                </Button>
              </Field>
            </FieldGroup>
          </form>

          <div className="relative hidden bg-[#09090B] border-l border-[#222226] md:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/login-cover.svg"
              alt="Yihosting"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
