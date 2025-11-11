import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  try {
    const t = await prisma.tournament.findUnique({ where: { id } });
    if (!t) return NextResponse.json({ success: false, error: "Tournament not found" }, { status: 404 });
    const count = await prisma.tournamentParticipant.count({ where: { tournamentId: id } });
    if (count >= t.maxParticipants) return NextResponse.json({ success: false, error: "Tournament full" }, { status: 400 });
    await prisma.tournamentParticipant.create({ data: { tournamentId: id, userId: session.user.id } });
    await prisma.tournament.update({ where: { id }, data: { currentParticipants: { increment: 1 } } });
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, error: "Register failed" }, { status: 400 });
  }
}

