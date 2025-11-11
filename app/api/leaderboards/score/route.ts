import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ssePublish } from "@/lib/realtime";
import { getSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { userId, gameType, score } = await req.json();
  if (!userId || !gameType || typeof score !== "number") return NextResponse.json({ success: false, error: "Invalid input" }, { status: 400 });
  const row = await prisma.leaderboard.upsert({ where: { userId_gameType: { userId, gameType } }, update: { score, lastUpdated: new Date() }, create: { userId, gameType, score, rank: 0 } });
  ssePublish("leaderboard", { type: "upsert", gameType, userId, score });
  return NextResponse.json({ success: true, data: row }, { status: 201 });
}
