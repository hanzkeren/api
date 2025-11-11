import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  const { id } = await params;
  if (!session || (session.user.id !== id && session.user.role !== "admin")) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }
  const matches = await prisma.matchParticipant.findMany({
    where: { userId: id },
    include: { match: true },
    orderBy: { match: { createdAt: "desc" } },
  });
  return NextResponse.json({ success: true, data: matches });
}
