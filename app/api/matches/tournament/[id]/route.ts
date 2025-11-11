import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const matches = await prisma.match.findMany({
    where: { tournamentId: id },
    include: { participants: { include: { user: { select: { id: true, username: true } } } } },
    orderBy: [{ roundNumber: "asc" }, { matchNumber: "asc" }],
  });
  return NextResponse.json({ success: true, data: matches });
}

