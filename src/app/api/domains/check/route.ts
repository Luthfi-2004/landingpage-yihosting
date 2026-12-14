import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { checkSubdomainAvailability } from "@/lib/subdomain-availability";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit({
    key: `domains:check:${ip}`,
    limit: 30,
    windowMs: 60_000,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      {
        available: false,
        error:
          "Terlalu banyak pengecekan subdomain. Silakan tunggu beberapa detik.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const { searchParams } = new URL(request.url);
  const rawSubdomain = searchParams.get("subdomain") ?? "";

  try {
    const result = await checkSubdomainAvailability(rawSubdomain);

    if (!result.available) {
      return NextResponse.json(
        {
          available: false,
          reason: result.reason,
          subdomain: result.subdomain,
          domainName: result.domainName,
          error: result.error,
        },
        { status: result.status === 400 ? 400 : 200 }
      );
    }

    return NextResponse.json({
      available: true,
      subdomain: result.subdomain,
      domainName: result.domainName,
      message: result.message,
    });
  } catch (error) {
    console.error("Subdomain availability check failed:", error);
    return NextResponse.json(
      {
        available: false,
        error: "Gagal memeriksa ketersediaan subdomain.",
      },
      { status: 500 }
    );
  }
}
