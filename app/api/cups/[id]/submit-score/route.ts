import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const { score } = await req.json();
  if (typeof score !== "number") return NextResponse.json({ success: false, error: "score required" }, { status: 400 });
  const part = await prisma.cupParticipant.upsert({ where: { cupId_userId: { cupId: id, userId: session.user.id } }, update: { score: { increment: score } }, create: { cupId: id, userId: session.user.id, score } });
  return NextResponse.json({ success: true, data: part });
}
