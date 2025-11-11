import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const rows = await prisma.leaderboard.findMany({ orderBy: { score: "desc" }, take: 100, include: { user: { select: { id: true, username: true, avatar: true } } } });
  return NextResponse.json({ success: true, data: rows });
}

