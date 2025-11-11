import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const rows = await prisma.leaderboard.findMany({ where: { lastUpdated: { gte: since } }, orderBy: { score: "desc" }, take: 100, include: { user: { select: { id: true, username: true, avatar: true } } } });
  return NextResponse.json({ success: true, data: rows });
}

