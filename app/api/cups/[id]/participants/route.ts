import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const rows = await prisma.cupParticipant.findMany({ where: { cupId: id }, include: { user: { select: { id: true, username: true, avatar: true } } } });
  return NextResponse.json({ success: true, data: rows });
}
