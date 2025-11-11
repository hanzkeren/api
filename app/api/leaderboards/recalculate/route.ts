import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function PUT(_req: NextRequest) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  // Recalculate leaderboard from matches per gameType
  const tournaments = await prisma.tournament.findMany({ select: { id: true, gameType: true } });
  const byGameUser = new Map<string, Map<string, number>>();
  for (const t of tournaments) {
    const parts = await prisma.matchParticipant.findMany({ where: { match: { tournamentId: t.id } } });
    let gameMap = byGameUser.get(t.gameType);
    if (!gameMap) {
      gameMap = new Map();
      byGameUser.set(t.gameType, gameMap);
    }
    for (const p of parts) {
      gameMap.set(p.userId, (gameMap.get(p.userId) || 0) + p.score);
    }
  }
  for (const [gameType, userMap] of byGameUser) {
    for (const [userId, score] of userMap) {
      await prisma.leaderboard.upsert({ where: { userId_gameType: { userId, gameType } }, update: { score, lastUpdated: new Date() }, create: { userId, gameType, score, rank: 0 } });
    }
  }
  return NextResponse.json({ success: true });
}
