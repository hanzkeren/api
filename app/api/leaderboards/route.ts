import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { ssePublish } from "@/lib/realtime";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const gameType = searchParams.get("gameType") || undefined;
    const limit = parseInt(searchParams.get("limit") || "50");
    const where: any = { ...(gameType ? { gameType } : {}) };
    const entries = await prisma.leaderboard.findMany({
      where,
      include: { user: { select: { id: true, username: true, avatar: true } } },
      orderBy: [{ score: "desc" }],
      take: limit,
    });
    return NextResponse.json({ success: true, data: entries });
  } catch (e) {
    return NextResponse.json({ success: false, error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, gameType, score } = body as { userId: string; gameType: string; score: number };
    const row = await prisma.leaderboard.upsert({
      where: { userId_gameType: { userId, gameType } },
      update: { score, lastUpdated: new Date() },
      create: { userId, gameType, score, rank: 0 },
    });
    ssePublish("leaderboard", { type: "upsert", gameType, userId, score });
    return NextResponse.json({ success: true, data: row }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ success: false, error: "Upsert failed" }, { status: 400 });
  }
}
