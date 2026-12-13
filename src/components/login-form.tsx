"use client";

import { useState, type ComponentProps, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function LoginForm({ className, ...props }: ComponentProps<"div">) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!password.trim()) {
      setError("Password admin wajib diisi.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        setError(payload?.error || "Login gagal. Periksa password admin.");
        return;
      }

      router.push("/admin/orders");
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="border-[#262626] bg-[#111111] shadow-none">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-xl text-white">
            Panel Manajemen Tagihan &amp; Aktivasi Yipanel
          </CardTitle>
          <CardDescription className="text-[#A1A1AA]">
            Masukkan kata sandi admin untuk mengakses daftar tagihan dan
            verifikasi pembayaran QRIS.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} noValidate>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="admin-password" className="text-[#E4E4E7]">
                  Password Admin
                </FieldLabel>
                <Input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Masukkan ADMIN_SECRET"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 bg-[#18181B] border-[#666666] text-white placeholder:text-[#A1A1AA] focus-visible:border-white focus-visible:ring-white/40"
                />
              </Field>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg bg-[#1C1012] border border-red-400/50 px-3.5 py-2.5 flex items-start gap-2 text-xs sm:text-sm text-red-200"
                >
                  <AlertCircle
                    className="w-4 h-4 text-red-300 shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{error}</span>
                </div>
              )}

              <Field className="gap-2.5">
                <Button
                  type="submit"
                  disabled={loading}
                  className="min-h-[44px] w-full bg-white text-[#050505] hover:bg-[#E4E4E7] font-semibold"
                >
                  {loading ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      <span>Memverifikasi...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="size-4" aria-hidden="true" />
                      <span>Masuk Panel Admin</span>
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  asChild
                  className="min-h-[44px] w-full border-[#666666] bg-[#18181B] text-[#E4E4E7] hover:bg-[#242428] hover:text-white"
                >
                  <Link href="/">
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    <span>Kembali ke Beranda</span>
                  </Link>
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center text-xs text-[#A1A1AA]">
        Akses internal Yihosting dilindungi cookie HttpOnly dan rate limiter.
      </FieldDescription>
    </div>
  );
}
