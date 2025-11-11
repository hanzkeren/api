import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ gameType: string }> }) {
  const { gameType } = await params;
  const entries = await prisma.leaderboard.findMany({
    where: { gameType },
    include: { user: { select: { id: true, username: true, avatar: true } } },
    orderBy: { score: "desc" },
    take: 100,
  });
  return NextResponse.json({ success: true, data: entries });
}

