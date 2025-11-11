import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const parts = await prisma.matchParticipant.findMany({
    where: { match: { tournamentId: id } },
    include: { user: { select: { id: true, username: true } } },
  });
  const scores = new Map<string, { userId: string; username: string; score: number }>();
  for (const p of parts) {
    const curr = scores.get(p.userId) || { userId: p.userId, username: p.user.username, score: 0 };
    curr.score += p.score;
    scores.set(p.userId, curr);
  }
  const data = Array.from(scores.values()).sort((a, b) => b.score - a.score).map((v, i) => ({ id: `${id}-${v.userId}`, user: { id: v.userId, username: v.username }, score: v.score, rank: i + 1 }));
  return NextResponse.json({ success: true, data });
}

