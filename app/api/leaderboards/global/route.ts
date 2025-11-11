import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest) {
  const rows = await prisma.leaderboard.findMany({ include: { user: { select: { id: true, username: true, avatar: true } } } });
  const byUser = new Map<string, { userId: string; username: string; avatar?: string | null; score: number }>();
  for (const r of rows) {
    const curr = byUser.get(r.userId) || { userId: r.userId, username: r.user.username, avatar: r.user.avatar, score: 0 };
    curr.score += r.score;
    byUser.set(r.userId, curr);
  }
  const data = Array.from(byUser.values()).sort((a, b) => b.score - a.score).slice(0, 100).map((v, i) => ({ id: v.userId, user: { id: v.userId, username: v.username, avatar: v.avatar }, score: v.score, rank: i + 1 }));
  return NextResponse.json({ success: true, data });
}

