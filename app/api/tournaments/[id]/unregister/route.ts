import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  try {
    await prisma.tournamentParticipant.delete({ where: { tournamentId_userId: { tournamentId: id, userId: session.user.id } } });
    await prisma.tournament.update({ where: { id }, data: { currentParticipants: { decrement: 1 } } });
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ success: false, error: "Unregister failed" }, { status: 400 });
  }
}

