import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const participants = await prisma.tournamentParticipant.findMany({
    where: { tournamentId: id },
    include: { user: { select: { id: true, username: true, avatar: true } } },
    orderBy: { registeredAt: "asc" },
  });
  return NextResponse.json({ success: true, data: participants });
}

