import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const cup = await prisma.cup.findUnique({ where: { id } });
  if (!cup) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
  await prisma.cupParticipant.upsert({ where: { cupId_userId: { cupId: id, userId: session.user.id } }, update: {}, create: { cupId: id, userId: session.user.id } });
  const updated = await prisma.cup.findUnique({ where: { id }, include: { participants: true } });
  return NextResponse.json({ success: true, data: updated });
}
