import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const tournaments = await prisma.tournamentParticipant.findMany({
    where: { userId: id },
    include: { tournament: true },
    orderBy: { registeredAt: "desc" },
  });
  return NextResponse.json({ success: true, data: tournaments });
}
