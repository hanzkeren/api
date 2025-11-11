import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const rows = await prisma.tournamentParticipant.findMany({
    where: { tournamentId: id },
    include: { user: { select: { id: true, username: true } } },
  });
  const standings = rows
    .map((r) => ({ userId: r.userId, username: r.user.username, finalRank: r.finalRank ?? 0, prizeWon: r.prizeWon }))
    .sort((a, b) => (a.finalRank || 9999) - (b.finalRank || 9999));
  return NextResponse.json({ success: true, data: standings });
}

