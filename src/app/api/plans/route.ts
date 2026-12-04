import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const plans = await prisma.hostingPlan.findMany({
      where: { isActive: true },
      orderBy: { priceIdr: "asc" },
      select: {
        id: true,
        name: true,
        priceIdr: true,
      },
    });

    return NextResponse.json({ plans }, { status: 200 });
  } catch (error) {
    const isInitError =
      error instanceof Prisma.PrismaClientInitializationError ||
      error instanceof Prisma.PrismaClientRustPanicError;

    console.error("[GET /api/plans] Database query failed", {
      code:
        error instanceof Prisma.PrismaClientKnownRequestError
          ? error.code
          : isInitError
            ? "DB_UNAVAILABLE"
            : "UNKNOWN",
    });

    return NextResponse.json(
      {
        error:
          "Layanan database sedang tidak tersedia. Silakan coba beberapa saat lagi.",
      },
      { status: isInitError ? 503 : 500 }
    );
  }
}
