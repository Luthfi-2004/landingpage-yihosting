import crypto from "node:crypto";
import { NextResponse } from "next/server";
import {
  createAdminSessionToken,
  getAdminCookieOptions,
} from "@/lib/admin-auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { adminLoginSchema } from "@/lib/validations";

export const dynamic = "force-dynamic";

function safeCompareSecret(input: string, secret: string): boolean {
  const inputHash = crypto.createHash("sha256").update(input).digest();
  const secretHash = crypto.createHash("sha256").update(secret).digest();
  return crypto.timingSafeEqual(inputHash, secretHash);
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `admin:login:${ip}`,
    limit: 5,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          "Terlalu banyak percobaan login. Silakan tunggu 1 menit sebelum mencoba kembali.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const adminSecret = process.env.ADMIN_SECRET;
  if (!adminSecret) {
    console.error("[POST /api/admin/login] ADMIN_SECRET is not configured.");
    return NextResponse.json(
      { error: "Konfigurasi autentikasi admin belum tersedia di server." },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Format payload JSON tidak valid." },
      { status: 400 }
    );
  }

  const parsed = adminLoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Password tidak valid." },
      { status: 400 }
    );
  }

  if (!safeCompareSecret(parsed.data.password, adminSecret)) {
    return NextResponse.json(
      { error: "Password admin salah." },
      { status: 401 }
    );
  }

  const token = await createAdminSessionToken(adminSecret);
  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set({
    ...getAdminCookieOptions(),
    value: token,
  });

  return response;
}
