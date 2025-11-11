import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const parts = await prisma.cupParticipant.findMany({ where: { cupId: id }, select: { userId: true, score: true } });
  const lb = parts.map((p) => ({ userId: p.userId, score: p.score })).sort((a, b) => b.score - a.score);
  return NextResponse.json({ success: true, data: lb.map((v, i) => ({ ...v, rank: i + 1 })) });
}
