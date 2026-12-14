import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function PATCH(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  const sessionEmail = session?.user?.email?.trim().toLowerCase() ?? "";

  if (!sessionEmail) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = Number.parseInt(rawId, 10);

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json(
      { error: "ID notifikasi tidak valid." },
      { status: 400 }
    );
  }

  try {
    const updated = await prisma.userNotification.updateMany({
      where: {
        id,
        userEmail: sessionEmail,
      },
      data: {
        isRead: true,
      },
    });

    if (updated.count === 0) {
      return NextResponse.json(
        { error: "Notifikasi tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("[PATCH /api/notifications/[id]/read] Failed:", error);
    return NextResponse.json(
      { error: "Gagal menandai notifikasi sudah dibaca." },
      { status: 500 }
    );
  }
}
